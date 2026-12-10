"""
View handlers for the landing contact-form backend.
"""
import json
import logging
import os
import smtplib
from datetime import datetime, timezone
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from flask import request, jsonify
import base as settings

logger = logging.getLogger(__name__)

# «How did you hear about us?» — keys sent by the landing form.
SOURCE_LABELS = {
    'linkedin': 'LinkedIn',
    'youtube': 'YouTube',
    'search': 'Поисковик',
    'community': 'Инженерный форум или сообщество',
    'event': 'Выставка или мероприятие',
    'referral': 'Рекомендация коллеги',
    'blog': 'Блог на сайте',
    'other': 'Другое',
}


def health():
    return _json({'status': 'ok'})


def contact_send():
    """Accept a JSON POST from the landing form and send it by email."""
    if request.method == 'OPTIONS':
        return _cors_preflight()

    data = request.get_json(silent=True) or {}

    # Honeypot: the "website" field is hidden from people; bots fill it in.
    if str(data.get('website', '')).strip():
        logger.info('Contact form: honeypot filled, request ignored')
        return _json({'status': 'ok'})

    def field(key: str, limit: int) -> str:
        return str(data.get(key, '')).strip()[:limit]

    name = field('name', 200)
    company = field('company', 200)
    email = field('email', 254)
    phone = field('phone', 50)
    message = field('message', 5000)
    source_key = field('source', 100)
    source = SOURCE_LABELS.get(source_key, source_key)

    if not name or not email:
        return _json({'error': 'Имя и email обязательны для заполнения.'}, 400)

    subject = (
        f'Заявка с сайта SCADA — {name} ({company})'
        if company
        else f'Заявка с сайта SCADA — {name}'
    )
    body = (
        'Новая заявка с лендинга SCADA\n'
        f'{"=" * 40}\n\n'
        f'Имя:       {name}\n'
        f'Компания:  {company or "не указана"}\n'
        f'Email:     {email}\n'
        f'Телефон:   {phone or "не указан"}\n'
        f'Источник:  {source or "не указан"}\n\n'
        'Описание задачи:\n'
        f'{message or "не указано"}\n'
    )

    saved = _save_submission({
        'received_at': datetime.now(timezone.utc).isoformat(timespec='seconds'),
        'name': name,
        'company': company,
        'email': email,
        'phone': phone,
        'source': source_key,
        'message': message,
    })

    try:
        _send_email(subject, body, recipient=settings.CONTACT_FORM_EMAIL, reply_to=email)
        logger.info('Contact form email sent to %s (reply-to: %s)', settings.CONTACT_FORM_EMAIL, email)
    except Exception as exc:
        logger.error('Failed to send contact form email: %s', exc)
        if not saved:
            return _json({'error': 'Не удалось отправить заявку. Попробуйте позже.'}, 500)
        # The request is on disk, so the visitor does not need to resend it.
        logger.warning('Contact form request kept in %s only', settings.SUBMISSIONS_FILE)
    return _json({'status': 'ok'})


def _save_submission(record: dict) -> bool:
    """Append one request to the JSON Lines file. Returns False if it could not be written."""
    path = settings.SUBMISSIONS_FILE
    try:
        os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
        with open(path, 'a', encoding='utf-8') as fh:
            fh.write(json.dumps(record, ensure_ascii=False) + '\n')
        return True
    except OSError as exc:
        logger.error('Failed to save contact form request to %s: %s', path, exc)
        return False


def _send_email(subject: str, body: str, recipient: str, reply_to: str = '') -> None:
    msg = MIMEMultipart()
    msg['From'] = settings.EMAIL_HOST_USER
    msg['To'] = recipient
    msg['Subject'] = subject
    if reply_to:
        msg['Reply-To'] = reply_to
    msg.attach(MIMEText(body, 'plain', 'utf-8'))

    password = settings.EMAIL_HOST_PASSWORD.replace(' ', '')
    with smtplib.SMTP(settings.EMAIL_HOST, settings.EMAIL_PORT) as smtp:
        if settings.EMAIL_USE_TLS:
            smtp.starttls()
        if settings.EMAIL_HOST_USER and password:
            smtp.login(settings.EMAIL_HOST_USER, password)
        smtp.sendmail(msg['From'], [recipient], msg.as_string())


def _json(data: dict, status: int = 200):
    resp = jsonify(data)
    resp.status_code = status
    resp.headers['Access-Control-Allow-Origin'] = '*'
    return resp


def _cors_preflight():
    resp = jsonify({})
    resp.headers['Access-Control-Allow-Origin'] = '*'
    resp.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    resp.headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
    return resp

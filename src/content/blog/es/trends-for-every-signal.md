---
title: "Tendencias para cada señal, desde el primer día"
description: "Cuando algo falla en una línea, la primera pregunta siempre es «¿qué pasó antes?». Por qué archivamos todas las señales por defecto y cómo encontrar una causa en unos pocos clics."
date: 2026-12-03
category: article
cover: trends
---

*«¿Puedes añadir una tendencia para esta temperatura?»*

En muchos proyectos SCADA esa frase significa: configurar el registro de la variable, crear un objeto de gráfico, colocarlo en una pantalla, ajustar los ejes, probar, desplegar. Y solo sirve a partir de ese momento.

## La pregunta que siempre llega demasiado tarde

Cuando algo falla en una línea, la primera pregunta siempre es *¿qué pasó antes?* ¿Qué presión había cuando se paró la bomba? ¿Con qué rapidez bajó la temperatura durante el lote de la noche?

Si las tendencias hay que configurarlas de antemano, la respuesta es demasiado a menudo «eso no lo estábamos registrando». La causa se pierde, y el siguiente paso son conjeturas.

## Todas las señales se archivan

En OBJECTSCADA cada señal tiene histórico desde el momento en que se configura el dispositivo. No hay nada que activar variable por variable. Para investigar un evento:

1. Abra **Tendencias** y elija dos o tres variables.
2. Retroceda hasta el turno de noche y haga zoom sobre la caída.
3. Mire la línea de tiempo de estados bajo el gráfico: los pasos, programas y válvulas se dibujan como bandas de colores, así que ve qué paso estaba en marcha y qué válvula se cerró en ese momento.
4. Vuelva al tiempo real: es el mismo gráfico.

Los grupos de sensores se pueden guardar para la próxima vez, y cualquier periodo se puede exportar a Excel.

## Tendencias donde trabaja el operador

Los gráficos no están solo en la página Tendencias. Un gráfico se puede colocar en un sinóptico, y la ventana de programa tiene su propia pestaña **Tendencias** que muestra los dispositivos del paso actual o el programa completo. Desde la versión 5.1 estos gráficos se actualizan a través del socket y comparten zoom y desplazamiento con la línea de tiempo, y al arrastrar hacia el pasado se carga ese periodo.

## El histórico integrado es la forma de encontrar la causa

No tratamos el histórico como una función que se compra o se configura. Es lo que permite a un ingeniero responder la primera pregunta tras un incidente, y debería estar ya ahí cuando llega esa pregunta.

¿Quiere verlo con sus datos? [Solicite una demo](/es/#contact).

---
title: "El coste de un pequeño cambio en una secuencia de producción"
description: "Añadir un paso a una secuencia lleva minutos. Todo lo que lo rodea lleva días. Adónde se va ese tiempo y qué lógica debe —y cuál no debe— salir del PLC."
date: 2026-12-08
category: article
cover: dashboard
---

¿Cuánto cuesta añadir un paso a una secuencia de producción?

No las horas de ingeniería. Todo el conjunto.

## Adónde se va el tiempo

La planta quiere cambiar una sola cosa: añadir una espera antes del vaciado, intercambiar el orden de dos válvulas, cambiar un parámetro de receta que se dejó fijo en el código hace años. Una petición sencilla. En la práctica se convierte en una cadena:

1. La línea sigue funcionando a la antigua mientras todos esperan al integrador.
2. Alguien se desplaza a planta, o se conecta en remoto y confía en que nada se rompa.
3. Cambia el código del PLC, cambian las pantallas del HMI, cambian los textos de alarma. La documentación normalmente no.
4. La próxima vez tiene que volver el mismo ingeniero, porque solo él conoce el proyecto.

El cambio en sí es pequeño. Todo lo que lo rodea lleva días, y la planta paga cada uno de ellos: en horas de contratista, en un proceso que funciona de forma subóptima mientras espera y en la dependencia de una sola persona.

## Tres formas en que las plantas lo resuelven

**Una matriz de pasos en el PLC.** Las tablas de parámetros expuestas en el HMI permiten a los operadores ajustar tiempos y, a veces, el orden de los pasos. Flexible, hasta que la matriz crece y ya nadie es capaz de leerla.

**Un sistema batch completo.** Potente y estandarizado, y normalmente con un precio y una dotación de personal pensados para grandes plantas, no para una central lechera con dos ingenieros.

**Llamar al integrador cada vez.** La opción por defecto. Funciona, es lenta y mantiene la propia lógica de la planta fuera del alcance de la planta.

## Qué hace OBJECTSCADA de otra manera

En OBJECTSCADA una secuencia es una lista de pasos con condiciones que se edita en el navegador. Un tecnólogo abre el programa, inserta un paso, define su condición de transición y guarda. Los sinópticos, el registro de eventos, las tendencias y las alarmas se adaptan solos, porque se generan a partir de los mismos objetos: no hay pantallas aparte que redibujar.

Los roles deciden quién puede cambiar la lógica, quién puede operar y quién solo puede observar. Cada cambio se escribe en el registro de actividad: quién cambió qué, cuándo y desde qué dirección. La siguiente persona puede leer la lógica como una lista de pasos en lugar de hacer ingeniería inversa del ladder de otro.

## Qué se queda en el PLC

La objeción más habitual es razonable: *«la lógica va en el PLC»*. Para todo lo relacionado con la seguridad estamos completamente de acuerdo. Enclavamientos, paradas de emergencia y protecciones se quedan en el controlador, siempre.

Lo que pasa a la capa SCADA es la lógica de proceso que la gente realmente quiere cambiar: orden de los pasos, tiempos, parámetros de receta y condiciones de transición. El PLC sigue haciendo lo que mejor sabe hacer —E/S rápidas y deterministas y protección— y la planta obtiene el control sobre las partes que cambian cada mes.

Y cuando una instalación necesita que la propia secuencia se ejecute en el controlador, OBJECTSCADA genera el programa de Siemens a partir de la misma configuración, de modo que el SCADA y el PLC se construyen desde una única fuente.

## Pruébelo en su proceso

Si tiene una secuencia que cambia varias veces al año, [envíenos una breve descripción](/es/#contact) y le mostraremos cómo queda en OBJECTSCADA.

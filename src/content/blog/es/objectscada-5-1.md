---
title: "OBJECTSCADA 5.1: novedades"
description: "Enclavamientos de arranque, pasos que se congelan durante una alarma, control de relación con PID, una línea de tiempo de estados en las tendencias, grupos y edición masiva en el editor de sinópticos y un editor de secciones de tanque."
date: 2026-12-10
category: update
cover: editor
---

En la versión 5.1 el panel del operador, los sinópticos y los gráficos se comportan de otra manera, así que conviene dar a los operadores una breve explicación antes de actualizar. Esto es lo que ha cambiado.

## Lógica de proceso

- **Enclavamientos de arranque del programa.** Un programa puede tener condiciones de arranque. Mientras no se cumplan, no arranca: ni desde un botón, ni desde un evento, ni desde una línea de producción. En modo PLC las condiciones se exportan al controlador, de modo que el PLC aplica la misma regla.
- **Congelar un paso durante una alarma.** Una nueva opción de paso detiene el reloj del paso mientras esté activa una alarma ERROR que el paso vigila: no se dispara ninguna transición, y los retardos y temporizadores se desplazan el tiempo que dure la congelación. Cuando la alarma desaparece, el paso continúa donde se detuvo. El worker del servidor y el PLC se comportan igual.
- **Histéresis para las condiciones de alarma.** Las condiciones numéricas de alarma tienen histéresis de activación y de desactivación, como ya tenían los eventos. Por ejemplo, «presión < 0,3 bar» con una histéresis de desactivación de 1,4 se dispara por debajo de 0,3 bar y solo se restablece a 1,7 bar.
- **PID: desde dónde empieza la regulación.** La acción de SP puede partir de un valor fijo, una variable de receta, una función o la última salida activa del regulador, en lugar de partir siempre de cero.
- **PID con una función matemática como variable de proceso.** Así se construye el control de relación: la función calcula, por ejemplo, `100 * caudal de agua / caudal de cerveza`, y la consigna sigue siendo un número normal de la receta. Funciona en el servidor y en el PLC.

## Panel del operador

- Cada usuario define el orden y la visibilidad de las áreas y líneas de producción en el panel principal.
- El paso activo se puede cambiar desde una lista de pasos o con un botón **Paso siguiente**, ambos con confirmación.
- La ventana de programa en un sinóptico incorpora controles de arranque, pausa y parada, **Paso siguiente** y una pestaña **Tendencias** que muestra los dispositivos del paso o el programa completo.
- Un nuevo botón de campana en el visor de sinópticos rearma de una vez todos los dispositivos en alarma del sinóptico abierto. Los dispositivos controlados por el PLC se dejan al controlador, que borra su alarma en cuanto desaparece la causa.

## Tendencias

- Las señales discretas —pasos, programas, válvulas— se dibujan como una línea de tiempo de estados con nombres y colores: verde para en marcha o abierta, rojo para alarma, naranja para modo manual.
- Los gráficos y las líneas de tiempo comparten zoom y desplazamiento. Al arrastrar hacia el pasado se carga ese periodo, con una ventana de hasta 31 días.
- Los gráficos de los sinópticos tienen el mismo aspecto que la página Tendencias y se actualizan a través del socket en lugar de con un temporizador.

## Editor de sinópticos

- **Grupos:** copiar como grupo, escalar con los tiradores de las esquinas y volver a vincular un grupo copiado a otros dispositivos, áreas, líneas y variables de receta mediante máscaras de nombre, también al pegar.
- **Condiciones de visibilidad:** un elemento puede ocultarse en el visor o mostrarse solo mientras se cumplan sus condiciones.
- **Edición masiva:** seleccione varios elementos del mismo tipo y edítelos desde un único panel de propiedades completo. Un campo modificado se aplica a todos ellos; todo lo demás sigue siendo propio de cada elemento.
- **Ctrl+Z** deshace la última acción. El panel de propiedades puede situarse a la derecha, abajo o flotar.
- Las herramientas colocan ahora los elementos donde se hace clic, no en una posición fija.

## Tanques

- Un tanque geométrico incorpora un **editor de secciones**: las secciones van de abajo arriba, cada una con un tipo, una altura y unos diámetros: cilindros, conos, cúpulas y fondos toriesféricos. Al guardarlas se fijan la altura total y el volumen máximo del tanque, y el PLC calcula el volumen con la misma geometría.
- Los campos de unidad admiten una unidad personalizada escrita por el usuario.
- Los tanques sin sensor de nivel pueden ocultar la escala de nivel y la etiqueta de llenado.

## Proyecto y administración

- La importación de proyectos puede **fusionar** con el proyecto actual (los objetos nuevos reciben ID libres, los existentes se mantienen) o **sobrescribirlo**.
- Una copia de seguridad de la base de datos puede incluir la biblioteca de imágenes y los sonidos de alarma en un único archivo.
- Los administradores eligen qué elementos del menú lateral ve cada usuario.
- La página de puntos de E/S muestra valores en tiempo real.

## Antes de actualizar

Reinicie el backend con las migraciones y vuelva a compilar el worker y el frontend. Para los objetos en modo PLC, regenere el proyecto PLC y cárguelo en el controlador: las tablas del programa han cambiado y, de lo contrario, no coincidirán con el programa antiguo del controlador.

La lista completa de cambios está en el registro de cambios que acompaña a la versión. Para dudas sobre cómo actualizar una planta en funcionamiento, [escríbanos](/es/#contact).

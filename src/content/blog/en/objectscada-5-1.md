---
title: "OBJECTSCADA 5.1: what's new"
description: "Start interlocks, steps that freeze during an alarm, ratio control with PID, a state timeline on trends, groups and bulk editing in the diagram editor, and a tank section editor."
date: 2026-12-10
category: update
cover: editor
---

In version 5.1 the operator console, diagrams and charts behave differently, so operators should get a short briefing before the update. Here is what changed.

## Process logic

- **Program start interlocks.** A program can have start conditions. Until they are met, it does not start — not from a button, an event or a production line. In PLC mode the conditions are exported to the controller, so the PLC enforces the same rule.
- **Freeze a step during an alarm.** A new step option stops the step's clock while an ERROR alarm it watches is active: no transitions fire, and delays and timers shift by the frozen time. When the alarm clears, the step continues where it stopped. The server worker and the PLC behave the same way.
- **Hysteresis for alarm conditions.** Numeric alarm conditions get activation and deactivation hysteresis, like events already had. For example, “pressure < 0.3 bar” with a deactivation hysteresis of 1.4 trips below 0.3 bar and clears only at 1.7 bar.
- **PID: where regulation starts.** The SP action can start from a fixed value, a recipe variable, a function, or the controller's last active output — instead of always from zero.
- **PID with a math function as the process variable.** This is how ratio control is built: the function computes, say, `100 * water flow / beer flow`, and the setpoint stays an ordinary number from the recipe. Works on the server and in the PLC.

## Operator console

- Each user sets the order and visibility of areas and production lines on the dashboard.
- The active step can be changed from a step list or with a **Next step** button, both with confirmation.
- The program window on a diagram gets start, pause and stop controls, **Next step**, and a **Trends** tab that shows either the step's devices or the whole program.
- A new bell button in the diagram viewer resets every device in alarm on the open diagram at once. Devices controlled by the PLC are left to the controller, which clears their alarm once the cause is gone.

## Trends

- Discrete signals — steps, programs, valves — are drawn as a state timeline with names and colours: green for running or open, red for alarm, orange for manual mode.
- Charts and timelines share zoom and pan. Dragging into the past loads that period, up to a 31-day window.
- Charts on diagrams look like the Trends page and update over the socket instead of a timer.

## Diagram editor

- **Groups:** copy as a group, scale by the corner handles, and re-bind a copied group to other devices, areas, lines and recipe variables by name masks — including on paste.
- **Visibility conditions:** an element can be hidden in the viewer or shown only while its conditions are met.
- **Bulk editing:** select several elements of one kind and edit them through one full properties panel. A changed field applies to all of them; everything else stays each element's own.
- **Ctrl+Z** undoes the last action. The properties panel can sit on the right, at the bottom or float.
- Tools now place elements where you click, not at a fixed spot.

## Tanks

- A geometric tank gets a **section editor**: sections run bottom to top, each with a type, height and diameters — cylinders, cones, domes and dished heads. Saving them sets the tank's total height and maximum volume, and the PLC computes the volume by the same geometry.
- Unit fields accept a custom unit typed by the user.
- Tanks without a level sensor can hide the level scale and the fill badge.

## Project and administration

- Project import can **merge** into the current project (new objects get free IDs, existing ones stay) or **overwrite** it.
- A database backup can include the image library and alarm sounds in one archive.
- Administrators choose which side-menu items each user sees.
- The I/O points page shows live values.

## Before you update

Restart the backend with migrations and rebuild the worker and the frontend. For objects in PLC mode, regenerate the PLC project and download it to the controller: the program tables changed and will not match the old controller program otherwise.

The full list of changes is in the changelog that ships with the release. Questions about updating a running plant — [write to us](/#contact).

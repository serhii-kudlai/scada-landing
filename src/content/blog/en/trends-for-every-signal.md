---
title: "Trends for every signal, from day one"
description: "When something goes wrong on a line, the first question is always “what happened before?”. Why we archive every signal by default and how to find a cause in a few clicks."
date: 2026-12-03
category: article
cover: trends
---

*“Can you add a trend for this temperature?”*

In many SCADA projects that sentence means: configure logging for the tag, create a chart object, place it on a screen, set the axes, test, deploy. And it only helps from now on.

## The question that always comes too late

When something goes wrong on a line, the first question is always *what happened before?* What was the pressure when the pump stopped? How fast did the temperature fall during the night batch?

If trends have to be set up in advance, the answer is too often “we weren't logging that”. The cause is lost, and the next step is guesswork.

## Every signal is archived

In OBJECTSCADA every signal has history from the moment the device is configured. There is nothing to enable per tag. To look into an event:

1. Open **Trends** and pick two or three tags.
2. Scroll back to the night shift and zoom into the drop.
3. Look at the state timeline under the chart: steps, programs and valves are drawn as coloured bands, so you see which step was running and which valve closed at that moment.
4. Switch back to live — it is the same chart.

Sensor groups can be saved for the next time, and any period can be exported to Excel.

## Trends where the operator works

Charts are not only on the Trends page. A chart can be placed on a mimic diagram, and the program window has its own **Trends** tab that shows either the devices of the current step or the whole program. Since version 5.1 these charts update over the socket and share zoom and pan with the timeline, and dragging into the past loads that period.

## Built-in history is how you find the cause

We don't treat history as a feature you buy or configure. It is what lets an engineer answer the first question after an incident — and it should already be there when that question comes.

Want to see it on your data? [Request a demo](/#contact).

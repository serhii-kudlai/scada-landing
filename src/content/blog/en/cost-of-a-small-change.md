---
title: "The cost of a small change in a production sequence"
description: "Adding one step to a sequence takes minutes. Everything around it takes days. Where that time goes, and which logic should — and should not — move out of the PLC."
date: 2026-12-08
category: article
cover: dashboard
---

How much does it cost to add one step to a production sequence?

Not the engineering hours. The whole thing.

## Where the time goes

The plant wants to change one thing: add a hold before draining, swap the order of two valves, change a recipe parameter that was hard-coded years ago. A simple request. In practice it turns into a chain:

1. The line keeps running the old way while everyone waits for the integrator.
2. Someone travels to site — or connects remotely and hopes nothing breaks.
3. The PLC code changes, the HMI screens change, the alarm texts change. The documentation usually doesn't.
4. Next time the same engineer has to come back, because only they know the project.

The change itself is small. Everything around it takes days, and the plant pays for each of them — in contractor hours, in a process that runs suboptimally while it waits, and in dependence on one person.

## Three ways plants deal with it

**A step matrix in the PLC.** Parameter tables exposed on the HMI let operators adjust timings and sometimes step order. Flexible — until the matrix grows and nobody can read it any more.

**A full batch system.** Powerful and standardised, and usually priced and staffed for large plants, not for a dairy with two engineers.

**Calling the integrator every time.** The default. It works, it is slow, and it keeps the plant's own logic out of the plant's hands.

## What OBJECTSCADA does differently

In OBJECTSCADA a sequence is a list of steps with conditions, edited in the browser. A technologist opens the program, inserts a step, sets its transition condition and saves. The diagrams, the event log, the trends and the alarms follow, because they are generated from the same objects — there are no separate screens to redraw.

Roles decide who may change logic, who may operate and who may only watch. Every change is written to the activity log: who changed what, when and from which address. The next person can read the logic as a list of steps instead of reverse-engineering someone's ladder.

## What stays in the PLC

The most common objection is fair: *“logic belongs in the PLC.”* For anything safety-related we agree completely. Interlocks, emergency stops and protections stay in the controller, always.

What moves to the SCADA layer is the process logic people actually want to change: step order, timings, recipe parameters and transition conditions. The PLC keeps doing what it does best — fast, deterministic I/O and protection — and the plant gets control over the parts that change every month.

And where a site needs the sequence itself to run in the controller, OBJECTSCADA generates the Siemens program from the same configuration, so the SCADA and the PLC are built from one source.

## Try it on your process

If you have a sequence that changes several times a year, [send us a short description](/#contact) — we will show how it looks in OBJECTSCADA.

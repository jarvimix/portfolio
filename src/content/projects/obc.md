---
title: CubeSat On-Board Computer Simulator
summary: A software model of a small satellite's flight computer, built from scratch and test-first.
cardLine: A processor, memory, sensor, scheduler and assembler for a small satellite's flight computer, built from scratch and test-first.
listLine: flight computer model, test-first, growing towards fault detection and a microcontroller port.
listMeta: C#, .NET 9 · 2026–present
metrics: ['133 tests', '95% coverage', '8 design records']
tags: ['C#', '.NET', 'testing']
tools: ['C#', '.NET 9', 'xUnit', 'Architecture Decision Records']
period: January 2026 – present
role: Solo project
status: in-progress
group: flight-embedded
featured: true
order: 1
code: { label: 'gitlab.com/jarvimix/jarvimix-project', href: 'https://gitlab.com/jarvimix/jarvimix-project' }
figure: obc-architecture
figureCaption: 'Simplified architecture. The scheduler runs CPU tasks; the processor reaches RAM, ROM and the temperature sensor through one memory bus; the assembler turns text into programs.'
problem: "A satellite's on-board computer has to behave the same way every time, because nobody can reach it once it is in orbit."
built:
  - "A processor with its own 11-instruction set, eight 32-bit registers and status flags, and a two-pass assembler so programs are written in assembly."
  - "A memory bus where RAM, ROM and memory-mapped I/O share one address space, with a simulated temperature sensor read the way real flight software talks to hardware."
  - "A deterministic cooperative scheduler, modelled on NASA's cFS and JPL's F Prime, so the same input always gives the same result and every fault can be reproduced."
results:
  - { value: "133", label: "automated tests, all run in under 0.1 s" }
  - { value: "95%", label: "line coverage (92% of branches)" }
  - { value: "2.2×", label: "more test code than program code" }
  - { value: "8", label: "design decisions recorded as ADRs" }
next:
  - "Fault detection, isolation and recovery (FDIR): monitors for a stuck sensor, an out-of-range value and a hung task, with safe-mode recovery. Also my planned bachelor's thesis topic."
  - "The core in C on a Raspberry Pi Pico 2, checked against the same test vectors, with hardware-in-the-loop fault injection over USB."
---

## The problem

A satellite's on-board computer runs everything the spacecraft does, and it has to behave the same way every time, because nobody can reach it once it is in orbit. I wanted to understand how that software is built, from the processor up, so I started building one.

## What I built

- **A processor** with its own 11-instruction set (LOAD, STORE, MOV, ADD, SUB, CMP, JMP, JE, JNE, JGT, HALT), eight 32-bit registers and status flags, including signed overflow.
- **A memory bus** where RAM, ROM and memory-mapped I/O share one address space, with bounds and alignment checks.
- **A simulated temperature sensor** that the processor reads through memory-mapped I/O, the way real flight software talks to hardware.
- **A deterministic cooperative scheduler**, modelled on how NASA's cFS and JPL's F Prime schedule tasks, so the same input always gives the same result, and every fault can be reproduced.
- **A two-pass text assembler** with labels and forward references, so programs are written in assembly instead of being hand-coded.

## How I work on it

I grow the system in layers and start a layer only when the previous one passes its tests. I write the tests first. Every design choice, from the memory model to the scheduler, is written down as an Architecture Decision Record, so I can explain why it is built the way it is.

## Results

<dl class="metrics">
  <div><dt>automated tests, all run in under 0.1&nbsp;s</dt><dd>133</dd></div>
  <div><dt>line coverage (92% of branches)</dt><dd>95%</dd></div>
  <div><dt>more test code than program code</dt><dd>2.2×</dd></div>
</dl>

One end-to-end test assembles a sensor-polling program and runs it through the processor, memory bus, sensor and scheduler until it halts.

## What I learned

- Determinism is a design decision, not a side effect: it is what makes a fault reproducible.
- Tests make changes safe: when I fixed a bug in the assembler, the suite grew from 114 to 133 tests and everything else kept passing.
- Writing down decisions forces me to compare alternatives before I commit.

## What's next

- **Fault detection, isolation and recovery (FDIR):** monitors for a stuck sensor, an out-of-range value and a hung task, with safe-mode recovery and fault injection in tests. FDIR is also my planned bachelor's thesis topic.
- **C port and hardware-in-the-loop:** the core in C on a Raspberry Pi Pico 2, checked against the same test vectors as the C# version, with a Python script that feeds sensor data and injects faults over USB.
- Later: subsystem services, CCSDS telemetry and telecommand, and a mission-day simulation.

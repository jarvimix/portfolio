---
title: CubeSat On-Board Computer Simulator
period: January 2026 – present
role: Solo project
featured: true
order: 1
tools: ['C#', '.NET 9', 'xUnit', 'Architecture Decision Records']
code: { label: 'github.com/jarvimix/cubesat-obc-simulator', href: 'https://github.com/jarvimix/cubesat-obc-simulator' }
figure: obc-architecture
problem: "A satellite's on-board computer has to behave the same way every time, because nobody can reach it once it is in orbit."
built:
  - "A processor with its own 11-instruction set, eight 32-bit registers and status flags, and a two-pass assembler so programs are written in assembly."
  - "A memory bus where RAM, ROM and memory-mapped I/O share one address space, with a simulated temperature sensor read the way real flight software talks to hardware."
  - "A deterministic cooperative scheduler, modelled on NASA's cFS and JPL's F Prime, so the same input always gives the same result and every fault can be reproduced."
results:
  - { value: "133", label: "automated tests, all run in under 0.1\u00a0s" }
  - { value: "95%", label: "line coverage (92% of branches)" }
  - { value: "2.2×", label: "more test code than program code" }
  - { value: "8", label: "design decisions recorded as ADRs" }
next:
  - "Fault detection, isolation and recovery (FDIR): monitors for a stuck sensor, an out-of-range value and a hung task, with safe-mode recovery. Also my planned bachelor's thesis topic."
  - "The core in C on a Raspberry Pi Pico 2, checked against the same test vectors, with hardware-in-the-loop fault injection over USB."
---

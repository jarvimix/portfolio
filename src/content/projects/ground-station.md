---
title: LoRa Satellite Ground Station
period: September 2026 – January 2027
role: Solo research project at INSA Lyon (10 ECTS), supervised
featured: true
order: 2
tools: ['ESP32', 'LoRa', "868 and 433\u00a0MHz", 'TinyGS', 'RF', 'measurement']
code: { label: 'github.com/jarvimix/tinygs-868-ground-station', href: 'https://github.com/jarvimix/tinygs-868-ground-station' }
figure: ground-station
problem: "Community networks like TinyGS let anyone receive small satellites with a cheap LoRa board, but what actually limits such a station: the antenna, the amplifier or the noise around it?"
built:
  - "A station on a Heltec WiFi LoRa 32 V3 board (ESP32-S3 + SX1262) running TinyGS, listening on 868\u00a0MHz to satellites such as ConnectaIoT and KOSAR."
  - "A quarter-wave ground plane antenna with four radials at 45°, tuned with a vector network analyser to an SWR of 1.3 (S11 −17.6\u00a0dB) at 868.3\u00a0MHz."
  - "Noise measurements at three sites, which showed noise 9–28\u00a0dB above the theoretical floor. Because of them, the station is moving to 433\u00a0MHz, where most LoRa satellites transmit."
results:
  - { value: "SWR 1.3", label: "antenna, measured with a network analyser" }
  - { value: "9–28\u00a0dB", label: "noise above the theoretical floor, three sites" }
  - { value: "10 ECTS", label: "research project at INSA Lyon" }
resultsNote: "Next: the 433\u00a0MHz station and its first received packets. Results follow in January 2027."
---

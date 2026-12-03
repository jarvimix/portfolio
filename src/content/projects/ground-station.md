---
title: LoRa Satellite Ground Station
period: September 2026 – January 2027
role: Solo research project at INSA Lyon (10 ECTS), supervised
featured: true
order: 2
tools: ['ESP32', 'LoRa', "868\u00a0MHz", 'TinyGS', 'RF', 'measurement']
codeNote: Private repository
figure: ground-station
problem: "Community networks like TinyGS let anyone receive small satellites with a cheap LoRa board, but how much do the antenna and the amplifier actually matter?"
built:
  - "A station on a Heltec WiFi LoRa 32 V3 board (ESP32-S3 + SX1262) running TinyGS, listening on 868\u00a0MHz to satellites such as ConnectaIoT and KOSAR."
  - "A quarter-wave ground plane antenna for 869.5\u00a0MHz with four radials at 45°, close to 50\u00a0Ω without a matching network. The board sits next to it to keep cable loss below 0.5\u00a0dB."
  - "A reproducible data set: every log is stored with the station setup and the orbit data (TLE) valid at the time, so each pass can be checked against prediction."
results:
  - { value: "10 ECTS", label: "research project at INSA Lyon" }
  - { value: "A/B test", label: "antenna × amplifier, by messages, RSSI, SNR and passes" }
resultsNote: "Measurements are in progress; results follow in January 2027."
---

---
title: LoRa Satellite Ground Station
summary: A low-cost ground station that receives radio packets from satellites in low Earth orbit.
cardLine: A low-cost station that receives packets from satellites in low Earth orbit, with a measurement campaign on antennas and amplifiers.
listLine: receiving satellites in low Earth orbit and measuring what antenna and amplifier choices change.
listMeta: ESP32, LoRa, TinyGS · INSA Lyon research project · 2026–2027
metrics: ['868 MHz', 'ESP32', 'TinyGS']
tags: ['Embedded', 'RF', 'data']
tools: ['ESP32', 'LoRa', '868 MHz', 'TinyGS', 'RF', 'measurement']
period: September 2026 – January 2027
role: Solo research project at INSA Lyon (10 ECTS), supervised
status: in-progress
group: flight-embedded
featured: true
order: 2
codeNote: Private repository
figure: ground-station
problem: "Community networks like TinyGS let anyone receive small satellites with a cheap LoRa board, but how much do the antenna and the amplifier actually matter?"
built:
  - "A station on a Heltec WiFi LoRa 32 V3 board (ESP32-S3 + SX1262) running TinyGS, listening on 868 MHz to satellites such as ConnectaIoT and KOSAR."
  - "A quarter-wave ground plane antenna for 869.5 MHz with four radials at 45°, close to 50 Ω without a matching network. The board sits next to it to keep cable loss below 0.5 dB."
  - "A reproducible data set: every log is stored with the station setup and the orbit data (TLE) valid at the time, so each pass can be checked against prediction."
results:
  - { value: "10 ECTS", label: "research project at INSA Lyon" }
  - { value: "A/B test", label: "antenna × amplifier, by messages, RSSI, SNR and passes" }
resultsNote: "Measurements are in progress; results follow in January 2027."
---

## The problem

Small satellites increasingly talk to the ground over LoRa, the same low-power radio used in IoT. Community networks like TinyGS let anyone receive them with a cheap board. But how much do the antenna and the amplifier actually matter? I am building a station and measuring it.

## What I built

- **A station** on a Heltec WiFi LoRa 32 V3 board (ESP32-S3 + SX1262 radio) running TinyGS, listening on 868 MHz to satellites such as ConnectaIoT and KOSAR.
- **An antenna** designed for 869.5 MHz: a quarter-wave ground plane with four radials at 45°, which brings its impedance close to 50 Ω without a matching network. The board sits next to the antenna to keep cable loss below 0.5 dB.
- **A reproducible data set:** each log is stored with the station setup and the orbit data (TLE) valid at the time, so every pass can be checked against prediction.

## The measurement campaign

An A/B comparison: home-built antenna versus stock antenna, and a low-noise amplifier on versus off, compared by messages received, signal strength (RSSI, SNR) and satellite passes.

## Results

Measurements are in progress. Results follow in January 2027: messages received per satellite pass, the amplifier's effect on messages per pass, and the antenna's reflection at 869.5 MHz.

## What's next

Results report to INSA Lyon's Telecommunications department in January 2027.

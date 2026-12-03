---
title: Sports Analytics Platform
summary: Why 35 of 40 leagues had no data, and two bugs that taught me how to debug a data pipeline.
listLine: 'a debugging case study: why 35 of 40 leagues had no data.'
listMeta: Java, Spring Boot, PostgreSQL · team of 2 · 2026–present
tags: ['Java', 'Spring Boot', 'debugging']
tools: ['Java', 'Spring Boot', 'JavaFX', 'PostgreSQL', 'debugging']
period: March 2026 – present
role: Team of 2. I built much of the JavaFX client and started the Spring Boot backend
status: in-progress
group: data-image
order: 4
codeNote: Private repository
brief: "A desktop app that turns live odds data into match probabilities; I built much of its JavaFX client and started its Spring Boot backend. Expected-goals data was missing for 35 of 40 leagues. I followed one match end to end and found two causes: our filter asked for “Expected Goals” while the API returned “expected_goals”, and a nightly job spent 7,168 of our 7,500 daily API calls retrying matches that had no data."
result: "Both causes fixed: the nightly job no longer spends 95% of the daily quota on retries that could never succeed."
---

## Context

A desktop app that turns live odds data into match probabilities. I started its server backend and moved the calculations there, which removed about 2,600 lines from the client.

## Bug 1: the missing leagues

Expected-goals data covered only 15% of matches, and 35 of 40 leagues had none. Instead of guessing, I followed one match through the whole path: API request, response, storage and the nightly job.

- **First cause:** our filter asked for `Expected Goals`, while the API returned `expected_goals`. Fixing it moved coverage only from 15% to 18%, which told me something else was still wrong.
- **Second cause:** the nightly job spent 7,168 of our 7,500 daily API calls retrying matches that had no data, so new matches were never fetched. Marking those matches as unavailable freed the quota.

## Bug 2: impossible numbers from AI-written code

I used an AI agent to add closing-line value, a measure of how well predictions beat the market. The code ran, but some values reached +7,424%. I traced it to closing odds mapped to the wrong match outcome, fixed the mapping, added a guard that rejects impossible ratios and switched reporting to medians.

## What I learned

- Follow one record end to end before changing anything.
- A fix that moves the number a little is a clue, not a success.
- AI-written code needs the same checks as my own, and sanity checks catch what tests miss.

---
title: Sports Analytics Platform
period: March 2026 – present
role: Team of 2. I built much of the JavaFX client and started the Spring Boot backend
order: 4
tools: ['Java', 'Spring Boot', 'JavaFX', 'PostgreSQL', 'debugging']
codeNote: Private repository
brief: "A desktop app that turns live odds data into match probabilities. Expected-goals data was missing for 35 of 40 leagues. I followed one match end to end and found two causes: our filter asked for “Expected Goals” while the API returned “expected_goals”, and a nightly job spent 7,168 of our 7,500 daily API calls retrying matches that had no data."
result: "Both causes fixed: the nightly job no longer spends 95% of the daily quota on retries that could never succeed. Also tuned an Elo rating model: 64 settings tested on 27,000 past matches, log-loss down 1.4%."
---

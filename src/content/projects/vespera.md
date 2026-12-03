---
title: Vespera HQ
summary: Bringing an encrypted desktop app to macOS in a four-person venture.
listLine: the macOS version of an encrypted desktop app.
listMeta: Rust, Tauri, React/TypeScript · team of 4 · 2026–present
tags: ['Rust', 'Tauri', 'TypeScript']
tools: ['Rust', 'Tauri 2', 'React/TypeScript', 'SQLCipher', 'CI']
period: 2026 – present
role: One of two developers. I own the macOS version
status: in-progress
group: product
order: 5
codeNote: Private repository
brief: "The macOS version of an encrypted desktop app in a four-person venture, where I am one of two developers. I brought its core features to macOS: native project folders, local and remote Git, GitHub integration and file sync."
result: "All enabled in the stable build, with pull-request checks that build every change on both Windows and macOS."
---

## What I did

- Brought the app's core features to macOS: native project folders, local and remote Git (stage, commit, init, origin), GitHub integration and file sync, all enabled in the stable build.
- Added pull-request checks that build the app on both Windows and macOS before anything is merged.
- Ran acceptance tests on a physical MacBook. A Keychain test showed that macOS releases need Apple Developer ID signing, which shaped our release plan.
- Prepared the 1.0.6 release for both platforms from the same source commit.

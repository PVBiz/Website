---
name: FoxESS
logo: /img/brands/foxess.png
logoWidth: 570
logoHeight: 320
answer: "PVBiz reads your plant's solar strings, battery, load and grid figures from FoxESS Cloud about every five minutes, refreshes energy totals hourly and keeps 15-minute history, read-only."
description: FoxESS monitoring with PVBiz. Paste an API key from FoxESS Cloud for live flow, battery and grid alerts and 15-minute history. Read-only.
connectionMethod: Paste an API key from the FoxESS Cloud website. PVBiz reads your system with it and never needs your password. Available to homeowners today.
steps:
  - title: Choose FoxESS Cloud in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick FoxESS Cloud.'
  - title: Make an API key on FoxESS Cloud
    body: Sign in to the FoxESS Cloud website in a browser. Open your profile, then API Management. Make an API key and copy it straight away, because FoxESS shows it only once.
  - title: Paste it in PVBiz
    body: Come back to PVBiz and paste the key. PVBiz stores the key encrypted and uses it to read your system's data. Remove it on the Connections page and PVBiz deletes it. PVBiz finds your system and adds it, then backfills totals from the year the plant was created and 15-minute history from creation.
dataRead:
  - metric: Live power flow
    detail: Solar power, load power, grid net power (import minus export), grid frequency and phase voltage, current and power.
  - metric: Solar strings
    detail: Per-string MPPT voltage, current and power for strings 1 to 10.
  - metric: Battery
    detail: Power, state of charge, voltage, current and temperature.
  - metric: Inverter
    detail: Inverter, boost and ambient temperature, and the status of the inverter, logger and meter.
  - metric: History and totals
    detail: Solar, load, import, export, charge and discharge by day, month and year, plus 15-minute energy, backfilled from the plant's creation.
control: false
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault and inverter offline
  - Logger offline and communication failure
  - Thresholds on battery, grid and solar metrics you choose
limits:
  - FoxESS connects with an API key from the FoxESS Cloud website, not your password.
  - PVBiz is read-only on FoxESS.
  - Available to homeowners today.
faq:
  - q: What do I need to connect FoxESS?
    a: An API key from your FoxESS Cloud account. PVBiz reads your system with it and never needs your password.
  - q: Where do I find the FoxESS API key?
    a: Sign in to the FoxESS Cloud website in a browser, open your profile, then API Management, and make a key. Copy it straight away, because FoxESS shows it only once.
  - q: What does PVBiz do with my FoxESS API key?
    a: PVBiz stores the key encrypted and uses it to read your system's data. Remove it on the Connections page and PVBiz deletes it.
updated: 2026-12-26
---

FoxESS connects with an API key. You make the key on the FoxESS Cloud website and paste it in PVBiz, so PVBiz never sees your password. PVBiz stores the key encrypted and uses it to read your system's data, and the connection is read-only.

## Getting your API key

In PVBiz, choose "Connect your system" and pick FoxESS Cloud. Then sign in to the FoxESS Cloud website in a browser, open your profile, then API Management, and make an API key. Copy it straight away, because FoxESS shows it only once. Come back to PVBiz and paste it. PVBiz finds your system and adds it.

## What PVBiz reads

FoxESS gives a detailed picture. PVBiz reads solar power with per-string MPPT voltage, current and power for strings 1 to 10, load power, grid net power (import minus export), grid frequency, per-phase voltage, current and power, battery power, state of charge, voltage, current and temperature, and the inverter, boost and ambient temperatures. Status of the inverter, logger and meter is read too. Live readings poll about every five minutes and totals refresh hourly.

## History

Daily, monthly and yearly totals for solar, load, import, export, charge and discharge backfill from the year the plant was created. FoxESS is one of three brands where PVBiz also records 15-minute energy, collected overnight and backfilled from the plant's creation. Once history has loaded, switch on the default rules and add your own.

## Solar strings and battery

PVBiz reads per-string MPPT voltage, current and power for strings 1 to 10, so you can compare strings against each other. For the battery it reads power, state of charge, voltage, current and temperature. Battery alerts run on the state of charge level you set.

## Grid and inverter

Grid net power is read as import minus export, together with grid frequency and per-phase voltage, current and power. For the inverter PVBiz reads inverter, boost and ambient temperature, and the status of the inverter, logger and meter.

## Alerts

PVBiz raises grid disconnected and restored, battery state of charge below a level you set, inverter fault and offline, logger offline and communication failure. You can also set thresholds on the battery, grid and solar metrics you choose.

## Before you connect

Have your FoxESS Cloud login to hand, so you can make an API key on the FoxESS Cloud website. PVBiz is read-only on FoxESS, and Sunsynk is the only brand where it can change inverter settings.

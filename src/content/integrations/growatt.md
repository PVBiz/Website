---
name: Growatt
logo: /img/brands/growatt.png
logoWidth: 182
logoHeight: 31
answer: "PVBiz reads your plant's solar, battery, load and grid figures from the Growatt API about every ten minutes and builds hourly energy totals, read-only, using a Growatt API token."
description: Growatt monitoring with PVBiz. Paste the API token from your ShinePhone app for live solar, battery, load and grid readings, alerts and daily totals.
connectionMethod: Paste the API token from your ShinePhone app. PVBiz reads your system with it and never needs your password. Available to homeowners today.
steps:
  - title: Choose ShinePhone in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick ShinePhone.'
  - title: Copy your API token in ShinePhone
    body: Open ShinePhone and tap Me. Tap your name at the top. Tap API Token, then copy the token. You copy it once.
  - title: Paste it in PVBiz
    body: 'Come back to PVBiz and paste the token. PVBiz asks where your Growatt account is. Choose Global, United States, China or Australia, or leave it on "I''m not sure" and PVBiz works it out. PVBiz stores the token encrypted and uses it to read your system''s data. Remove it on the Connections page and PVBiz deletes it. PVBiz finds your system and adds it, and the default rules switch on, with your own thresholds on top.'
dataRead:
  - metric: Live readings
    detail: Solar power, battery power, state of charge, voltage and temperature, and load output power.
  - metric: Grid
    detail: Grid frequency, status, power, and today's import and export.
  - metric: Inverter
    detail: Inverter and DC temperature.
  - metric: History and totals
    detail: Daily energy from Growatt's counters, with monthly and yearly figures built from the daily records, refreshed hourly.
control: false
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault and inverter offline
  - Communication failure when no data arrives
  - Thresholds on battery, load, grid and solar power
limits:
  - Live readings are refreshed every 10 minutes and energy totals hourly.
  - Growatt connects with the API token from your ShinePhone app, not your password.
  - PVBiz is read-only on Growatt.
faq:
  - q: How often does PVBiz refresh Growatt?
    a: Live readings are refreshed every 10 minutes. Energy totals are refreshed hourly.
  - q: Does PVBiz need my Growatt password?
    a: No. It uses the API token from your ShinePhone app. Open ShinePhone, tap Me, tap your name at the top, then tap API Token and copy it. PVBiz stores the token encrypted.
updated: 2026-12-26
---

Growatt connects through an API token rather than a username and password. You copy the token from your ShinePhone app and paste it in PVBiz, and PVBiz reads through Growatt's open API. Your password is never used. The token is stored encrypted and is write-only in the app. Growatt is available to homeowners today.

## Refresh rate

Live readings update every 10 minutes and energy totals refresh hourly. Alerts run on those readings, so a grid or battery event is picked up on the next refresh.

## Connecting

In PVBiz, choose "Connect your system" and pick ShinePhone. Open ShinePhone, tap Me, tap your name at the top, then tap API Token and copy the token. Come back to PVBiz and paste it. PVBiz asks where your Growatt account is. Choose Global, United States, China or Australia, or leave it on "I'm not sure" and PVBiz works it out. PVBiz finds your system and adds it, and the default rules switch on, with your own thresholds on top.

## Getting started in three steps

First, choose "Connect your system" in PVBiz and pick ShinePhone. Second, copy your API token. In ShinePhone, tap Me, tap your name at the top, then tap API Token and copy it. PVBiz connects with this token, not your password. Third, paste the token in PVBiz. It is stored encrypted and never shown again. PVBiz finds your system and adds it, and the default rules switch on, with your own thresholds on top.

## What PVBiz reads

From your plant's inverter come solar power, battery power, state of charge, voltage and temperature, and load output power. From the grid PVBiz reads frequency, status and power, plus today's import and export. It also reads inverter and DC temperature, so you can follow the health of the hardware alongside the energy figures.

## Energy totals

Daily energy comes from Growatt's own counters, and the figures are refreshed hourly. Monthly and yearly figures are built from the daily records PVBiz keeps, so you can follow your solar, battery and grid energy from day to day and season to season.

## Alerts

The standard alerts run on Growatt. Grid disconnected and grid restored tell you when the mains drops out and returns. Battery state of charge below a level you set warns you before the battery runs flat. Inverter fault, inverter offline and communication failure when no data arrives cover the hardware. You can also set thresholds on battery, load, grid and solar power.

## Before you connect

Have the ShinePhone app on your phone, so you can copy your API token. PVBiz does not need your Growatt password. PVBiz is read-only on Growatt. There is no control, and Sunsynk is the only brand where PVBiz changes settings.

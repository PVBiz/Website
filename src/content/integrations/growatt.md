---
name: Growatt
logo: /img/brands/growatt.png
logoWidth: 182
logoHeight: 31
answer: "PVBiz reads your plant's solar, battery, load and grid figures from the Growatt API about every ten minutes and builds hourly energy totals, read-only, using a Growatt API token."
description: Growatt monitoring with PVBiz. Connect a Growatt API token and server region for live solar, battery, load and grid readings, alerts and daily totals.
connectionMethod: Add a Growatt API token and choose your server region (Global, United States, China or Australia). Available to homeowners today.
steps:
  - title: Get your Growatt API token
    body: PVBiz connects with a Growatt API token, not your password. The app's connect screen shows where to find the token for your account.
  - title: Add it in PVBiz with your region
    body: Sign in to PVBiz, choose Growatt, paste the token and pick the server region your account is on - Global, United States, China or Australia. The token is stored encrypted and never shown again.
  - title: Pick your plant and set your rules
    body: Choose the plant to sync. The default rules switch on, with your own thresholds on top.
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
  - Growatt connects with an API token and your server region, not your password.
  - PVBiz is read-only on Growatt.
faq:
  - q: How often does PVBiz refresh Growatt?
    a: Live readings are refreshed every 10 minutes. Energy totals are refreshed hourly.
  - q: Does PVBiz need my Growatt password?
    a: No. It uses a Growatt API token and your server region. The app's connect screen shows where to find the token, and PVBiz stores it encrypted.
updated: 2026-11-11
---

Growatt connects through an API token rather than a username and password. You choose the server region your account lives on, either Global, United States, China or Australia, paste the token, and PVBiz reads through Growatt's open API. Your password is never used. The token is stored encrypted and is write-only in the app. Growatt is available to homeowners today.

## Refresh rate

Live readings update every 10 minutes and energy totals refresh hourly. Alerts run on those readings, so a grid or battery event is picked up on the next refresh.

## Connecting

Open the app's connect screen, which shows where to find the token for your account. Then sign in to PVBiz, choose Growatt, paste the token and pick the server region your account is on. Choose the plant to sync, and the default rules switch on, with your own thresholds on top.

## Getting started in three steps

First, get your Growatt API token. PVBiz connects with a token, not your password, and the app's connect screen shows where to find it for your account. Second, add it in PVBiz with your region. Sign in to PVBiz, choose Growatt, paste the token and pick the server region your account is on, whether Global, United States, China or Australia. The token is stored encrypted and never shown again. Third, pick your plant and set your rules. Choose the plant to sync, and the default rules switch on, with your own thresholds on top.

## What PVBiz reads

From your plant's inverter come solar power, battery power, state of charge, voltage and temperature, and load output power. From the grid PVBiz reads frequency, status and power, plus today's import and export. It also reads inverter and DC temperature, so you can follow the health of the hardware alongside the energy figures.

## Energy totals

Daily energy comes from Growatt's own counters, and the figures are refreshed hourly. Monthly and yearly figures are built from the daily records PVBiz keeps, so you can follow your solar, battery and grid energy from day to day and season to season.

## Alerts

The standard alerts run on Growatt. Grid disconnected and grid restored tell you when the mains drops out and returns. Battery state of charge below a level you set warns you before the battery runs flat. Inverter fault, inverter offline and communication failure when no data arrives cover the hardware. You can also set thresholds on battery, load, grid and solar power.

## Before you connect

You need a Growatt API token and to know which server region your account is on. PVBiz does not need your Growatt password. PVBiz is read-only on Growatt. There is no control, and Sunsynk is the only brand where PVBiz changes settings.

---
name: LuxPower
logo: /img/brands/luxpower.webp
logoWidth: 1030
logoHeight: 186
answer: "PVBiz reads your main inverter's solar, battery, load and grid figures from the LuxPower portal about every five minutes and refreshes energy totals hourly, read-only, with your LuxPower login."
description: LuxPower monitoring with PVBiz. Sign in with your LuxPower View or LuxCloud login for live flow, battery and grid alerts and full yearly history.
connectionMethod: Sign in with the username and password you use in the LuxPower View or LuxCloud app. An installer login or the homeowner's own login both work. Available to homeowners today.
steps:
  - title: Choose LuxPower View in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick LuxPower View.'
  - title: Sign in with your LuxPower login
    body: Type the same username and password you use in the LuxPower View or LuxCloud app. The username may not be your email. PVBiz stores the password encrypted and uses it to read your system's data. Remove it on the Connections page and PVBiz deletes it.
  - title: See your first reading, then set your rules
    body: PVBiz finds your system, adds it and shows its first reading, usually within a few minutes. If the login holds more systems than your plan covers, you choose which to add. History is backfilled, and the default rules switch on, with your own thresholds on top.
dataRead:
  - metric: Live readings
    detail: For the master inverter, solar power, load (consumption and essential), and today's yield, usage, import, export, charge and discharge.
  - metric: Battery
    detail: Power, state of charge, voltage and temperature.
  - metric: Grid
    detail: Frequency, status and net power.
  - metric: Inverter
    detail: Inverter and radiator temperature, and lifetime yield.
  - metric: History and totals
    detail: Solar, load, export, import, charge and discharge, refreshed hourly and backfilled for every year LuxPower reports.
control: false
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault and inverter offline
  - Communication failure when no data arrives
  - Thresholds on battery, load, grid and solar power
limits:
  - Only the master inverter of each plant is read.
  - Sign in with the username and password of your LuxPower View or LuxCloud app. An installer login or the homeowner's own login both work.
  - PVBiz is read-only on LuxPower.
faq:
  - q: Can I use my installer's LuxPower login?
    a: Yes. An installer's login or your own homeowner login both work, and plants shared with a homeowner account are read the same way.
  - q: How far back does LuxPower history go?
    a: PVBiz backfills totals for every year LuxPower reports, with no fixed limit, and it skips months it already has.
updated: 2026-12-26
---

LuxPower connects with the username and password you use in the LuxPower View or LuxCloud app. The username may not be your email. Either the installer's login or the homeowner's own login works, and plants that have been shared with a homeowner account are read the same way. PVBiz stores the password encrypted and never shows it again. LuxPower is available to homeowners today.

## Connecting

In PVBiz, choose "Connect your system", pick LuxPower View and type your login. PVBiz finds your system and adds it. History is backfilled, and the default rules switch on, with your own thresholds on top. Access is read-only, so PVBiz never changes anything on your inverter.

## Getting started in three steps

First, choose "Connect your system" in PVBiz and pick LuxPower View. Second, sign in with the username and password you use in the LuxPower View or LuxCloud app. A homeowner's own login works, and so does an installer's, including for plants shared with a homeowner account. The password is stored encrypted and never shown again. Third, see your first reading and set your rules. PVBiz finds your system and adds it, and if the login holds more systems than your plan covers, you choose which to add. History is backfilled, and the default rules switch on, with your own thresholds on top.

## What PVBiz reads

For each plant PVBiz reads the master inverter. That gives solar power, load consumption and essential load, battery power, state of charge, voltage and temperature, grid frequency, status and net power, inverter and radiator temperatures, and today's yield, usage, import, export, charge and discharge, along with lifetime yield. Live readings poll about every five minutes and energy totals refresh hourly. Totals cover solar, load, export, import, charge and discharge.

## History

LuxPower has one of the deepest backfills. When a plant is connected PVBiz pulls totals for every year the portal reports, with no fixed floor, and skips months it already holds. That makes analysis and seasonal comparisons useful from the start.

## Reading summary

PVBiz reads solar power, load, battery, grid and inverter figures from LuxPower, along with today's yield and lifetime yield. Battery readings cover power, state of charge, voltage and temperature. Grid readings cover frequency, status and net power. Inverter readings cover inverter and radiator temperature. Totals for solar, load, export, import, charge and discharge refresh hourly and are backfilled for every year LuxPower reports.

## Alerts and control

The standard alerts run on LuxPower. Grid disconnected and grid restored tell you when the mains drops out and returns. Battery state of charge below a level you set warns you before the battery runs flat. Inverter fault, inverter offline and communication failure when no data arrives cover the hardware. You can also set thresholds on battery, load, grid and solar power. PVBiz is read-only on LuxPower, and Sunsynk is the only brand where it can change inverter settings.

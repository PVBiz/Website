---
name: GoodWe
logo: /img/brands/goodwe.svg
logoWidth: 120
logoHeight: 36
answer: 'PVBiz reads solar generation, grid and inverter figures from your GoodWe SEMS account about every five minutes, refreshes solar totals hourly and pulls in SEMS alarms, read-only.'
description: GoodWe monitoring with PVBiz. Sign in with your SEMS+ login for solar generation, grid and inverter data, SEMS alarms and history. Read-only.
connectionMethod: Sign in with the email and password you use in the SEMS+ app. Available to homeowners today, and on the PVBiz Installer Platform.
steps:
  - title: Choose SEMS+ in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick SEMS+.'
  - title: Sign in with your SEMS+ login
    body: Type the same email and password you use in the SEMS+ app. GoodWe can keep a separate account for each country, so use the password that works in the SEMS+ app today. PVBiz stores the password encrypted and uses it to read your system's data. Remove it on the Connections page and PVBiz deletes it.
  - title: Let the first sync run
    body: PVBiz finds your system and adds it, then backfills solar totals from the plant start year. Then switch on your alerts.
dataRead:
  - metric: Solar generation
    detail: PV power from MPPT inputs 1 to 4, with voltage, current and power for each.
  - metric: Inverter
    detail: Inverter temperature and online or offline status.
  - metric: Grid
    detail: Grid frequency, per-phase voltage, current and power, total power (export shown as negative) and grid status.
  - metric: SEMS alarms
    detail: The last 72 hours of alarms with severity from the warning level, closed automatically when GoodWe reports the recovery time.
  - metric: History and totals
    detail: Solar generation by day, month and year, refreshed hourly.
control: false
alerts:
  - Inverter offline and plant offline
  - Communication failure when no data arrives
  - GoodWe SEMS alarms raised as PVBiz events
  - Thresholds on the solar, grid and temperature metrics PVBiz reads
limits:
  - Sign in with the email and password of your SEMS+ app. Installers use the SEMS+ login that holds their customers' plants.
  - PVBiz is read-only on GoodWe.
  - Available to homeowners, and on the PVBiz Installer Platform.
faq:
  - q: How do I connect GoodWe to PVBiz?
    a: 'In PVBiz, choose "Connect your system", pick SEMS+ and sign in with the email and password you use in the SEMS+ app. Installers add their SEMS+ login on the PVBiz Installer Platform.'
  - q: What does PVBiz read from GoodWe?
    a: Solar generation, inverter and grid readings, and SEMS alarms, read-only.
  - q: Does PVBiz show GoodWe SEMS alarms?
    a: Yes. SEMS alarms from the last 72 hours are brought in as events, and they close when GoodWe reports recovery.
updated: 2026-12-26
---

GoodWe monitoring on PVBiz covers solar generation, the inverter, the grid connection and GoodWe's own alarms. Homeowners sign in with their SEMS+ login, and installers and O&M teams watch fleets that include GoodWe next to other brands on the PVBiz Installer Platform. Access is read-only, so PVBiz never changes anything on your inverters.

## Connecting

In PVBiz, choose "Connect your system" and pick SEMS+. Type the same email and password you use in the SEMS+ app. GoodWe can keep a separate account for each country, so use the password that works in the SEMS+ app today. PVBiz stores the password encrypted and never shows it again. It signs in against the right regional server and finds your system. Installers add the SEMS+ login that holds their customers' plants under Integrations on the PVBiz Installer Platform, and choose which plants to sync.

## Getting started in three steps

First, choose "Connect your system" in PVBiz and pick SEMS+. Second, sign in with the same email and password you use in the SEMS+ app. Regional servers are handled automatically, and the password is stored encrypted and never shown again. Third, let the first sync run. PVBiz finds your system and its inverters and backfills solar totals from the plant start year. Then switch on your alerts.

## What PVBiz reads

Solar power is read from MPPT inputs 1 to 4, each with voltage, current and power. From the inverter PVBiz reads temperature and online or offline status. From the grid it reads frequency, per-phase voltage, current and power, and total power with export shown as negative, plus grid status. Readings are polled about every five minutes. Solar totals are refreshed hourly and shown by day, month and year. After the first sync, they are backfilled from the plant's start year.

## Alarms

SEMS alarms from the last 72 hours are imported as events, with severity taken from GoodWe's warning level. They close automatically when GoodWe reports the recovery time, so the events list follows what the SEMS portal shows.

## Alerts

On top of the SEMS alarms, PVBiz rules give you inverter offline, plant offline and communication failure alerts when no data arrives. You can also set thresholds on the solar, grid and temperature metrics listed above, and switch the alerts on once the first sync has finished.

## Before you connect

Have your SEMS+ email and password ready. This is your GoodWe login, not your PVBiz one. PVBiz is read-only on GoodWe. Sunsynk is the only brand where PVBiz can change inverter settings. Installers can book a demo of the PVBiz Installer Platform from the installers page.

---
installerOnly: true
name: GoodWe
logo: /img/brands/goodwe.svg
logoWidth: 120
logoHeight: 36
answer: 'PVBiz reads solar generation, grid and inverter figures from your GoodWe SEMS account about every five minutes, refreshes solar totals hourly and pulls in SEMS alarms, read-only, on the PVBiz Installer Platform.'
description: GoodWe monitoring on the PVBiz Installer Platform. Connect a SEMS login for PV generation, grid and inverter data, SEMS alarms and history. Read-only.
connectionMethod: Add a GoodWe SEMS account email and password under Integrations on the PVBiz Installer Platform. Available on the PVBiz Installer Platform.
steps:
  - title: Have your SEMS login ready
    body: Use the email and password of the GoodWe SEMS or SemsPlus account that can see the plants you want to monitor. Regional servers are handled automatically.
  - title: Add it on the Installer Platform
    body: In the PVBiz Installer Platform choose Integrations, add GoodWe and enter the email and password. They are stored encrypted and never shown again. Choose which plants to sync.
  - title: Let the first sync run
    body: PVBiz discovers your plants and inverters and backfills solar totals from the plant start year. Then switch on alerts for the fleet.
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
  - Use the email and password of a GoodWe SEMS or SemsPlus account that can see your plants.
  - PVBiz is read-only on GoodWe.
  - Available on the PVBiz Installer Platform.
faq:
  - q: Where is GoodWe available?
    a: GoodWe is available on the PVBiz Installer Platform. Installers can book a demo from the installers page.
  - q: What does PVBiz read from GoodWe?
    a: Solar generation, inverter and grid readings, and SEMS alarms, read-only.
  - q: Does PVBiz show GoodWe SEMS alarms?
    a: Yes. SEMS alarms from the last 72 hours are brought in as events, and they close when GoodWe reports recovery.
updated: 2026-11-11
---

GoodWe monitoring on PVBiz covers solar generation, the inverter, the grid connection and GoodWe's own alarms. It is available on the PVBiz Installer Platform, where installers and O&M teams watch fleets that include GoodWe next to other brands. Access is read-only, so PVBiz never changes anything on your inverters.

## Connecting

You add the email and password of a GoodWe SEMS or SemsPlus account under Integrations. The account needs to be able to see the plants you want to monitor. PVBiz stores the password encrypted and never shows it again. It signs in against the right regional server, and lists the plants the account can see so you choose which to sync.

## Getting started in three steps

First, have your SEMS login ready. Use the email and password of the GoodWe SEMS or SemsPlus account that can see the plants you want to monitor. Regional servers are handled automatically. Second, in the PVBiz Installer Platform choose Integrations, add GoodWe and enter the email and password. They are stored encrypted and never shown again, and you choose which plants to sync. Third, let the first sync run. PVBiz discovers your plants and inverters and backfills solar totals from the plant start year. Then switch on alerts for the fleet.

## What PVBiz reads

Solar power is read from MPPT inputs 1 to 4, each with voltage, current and power. From the inverter PVBiz reads temperature and online or offline status. From the grid it reads frequency, per-phase voltage, current and power, and total power with export shown as negative, plus grid status. Readings are polled about every five minutes. Solar totals are refreshed hourly and shown by day, month and year. After the first sync, they are backfilled from the plant's start year.

## Alarms

SEMS alarms from the last 72 hours are imported as events, with severity taken from GoodWe's warning level. They close automatically when GoodWe reports the recovery time, so the events list follows what the SEMS portal shows.

## Alerts

On top of the SEMS alarms, PVBiz rules give you inverter offline, plant offline and communication failure alerts when no data arrives. You can also set thresholds on the solar, grid and temperature metrics listed above, and switch the alerts on for the whole fleet once the first sync has finished.

## Before you connect

Have the SEMS or SemsPlus email and password ready, and make sure the account can see the plants you want to monitor. PVBiz is read-only on GoodWe. Sunsynk is the only brand where PVBiz can change inverter settings. GoodWe is available on the PVBiz Installer Platform, and installers can book a demo from the installers page.

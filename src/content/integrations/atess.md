---
installerOnly: true
name: ATESS
logo: /img/brands/atess.svg
logoWidth: 120
logoHeight: 36
answer: "PVBiz reads your hybrid inverter's solar, battery and grid figures from the ATESS cloud about every five minutes and refreshes energy totals hourly, read-only, on the PVBiz Installer Platform."
description: 'ATESS monitoring on the PVBiz Installer Platform: connect an ATESS cloud login for HPS inverter solar, battery and grid data, history and alerts. Read-only.'
connectionMethod: Add an ATESS cloud username and password under Integrations on the PVBiz Installer Platform. Available on the PVBiz Installer Platform.
steps:
  - title: Have your ATESS login ready
    body: Use the username and password of the ATESS cloud account that can see the plants you want to monitor. There is no share route on ATESS; PVBiz uses the login itself.
  - title: Add it on the Installer Platform
    body: In the PVBiz Installer Platform choose Integrations, add ATESS and enter the username and password. They are stored encrypted and never shown again. Choose which plants to sync.
  - title: Let the first sync run
    body: PVBiz discovers the plants and inverters and backfills totals back to the first year in ATESS's yearly chart. Then switch on alerts for the fleet.
dataRead:
  - metric: Live power flow
    detail: For each HPS inverter, the latest point of ATESS's history, giving output power and phases, frequency, solar power, and today's and lifetime yield.
  - metric: Solar strings
    detail: Up to 10 MPPT strings.
  - metric: Battery
    detail: Power, state of charge, voltage, current, temperature, and today's charge and discharge.
  - metric: Grid
    detail: Frequency, status, import, export and total power, plus AC and DC temperature.
  - metric: History and totals
    detail: Solar, load, import, export, charge and discharge from ATESS's month, year and total energy charts, refreshed hourly.
control: false
alerts:
  - Inverter offline and plant offline
  - Communication failure when no data arrives
  - Thresholds on the solar, battery, grid and temperature metrics PVBiz reads
limits:
  - Use the username and password of an ATESS cloud account that can see your plants; there is no share route on ATESS.
  - PVBiz is read-only on ATESS.
  - Available on the PVBiz Installer Platform.
faq:
  - q: Where is ATESS available?
    a: ATESS is available on the PVBiz Installer Platform. Installers can book a demo from the installers page.
  - q: Does ATESS include battery data in PVBiz?
    a: Yes. For HPS hybrid inverters PVBiz reads battery power, state of charge, voltage, current, temperature and today's charge and discharge.
  - q: Which alerts does PVBiz raise for ATESS?
    a: PVBiz raises alerts from its own rules, such as inverter offline, plant offline, communication failure and your thresholds.
updated: 2026-11-11
---

ATESS plants are read through the ATESS cloud with a username and password. There is no share option, so PVBiz uses the login itself and stores it encrypted. ATESS is available on the PVBiz Installer Platform, where installers and O&M teams monitor fleets across brands. Connecting takes three steps: have the login ready, add it under Integrations, and let the first sync run.

## Connecting ATESS

Use the username and password of the ATESS cloud account that can see the plants you want to monitor. In the PVBiz Installer Platform choose Integrations, add ATESS and enter the details. They are stored encrypted and never shown again. Then choose which plants to sync. PVBiz discovers the plants and inverters and backfills totals back to the first year in ATESS's yearly chart. After that, switch on alerts for the fleet.

## What PVBiz reads

PVBiz focuses on ATESS HPS inverters and takes the latest point of the inverter's history. That yields output power and phases, frequency, solar power, today's and lifetime yield, up to 10 MPPT strings, battery power, state of charge, voltage, current and temperature, today's charge and discharge, AC and DC temperature, and grid frequency, status, import, export and total power. Readings poll about every five minutes and totals refresh hourly.

## Battery and grid

For HPS hybrid inverters PVBiz reads battery power, state of charge, voltage, current and temperature, plus today's charge and discharge. On the grid side it reads frequency, status, import, export and total power, with AC and DC temperature. Solar power is read alongside output power and phases, so you see the whole flow of energy through the plant in one place.

## Solar strings

PVBiz reads up to 10 MPPT strings for each inverter, so you can compare strings against each other. Today's and lifetime yield are read from the same latest point of the inverter's history.

## History

Totals are built from ATESS's month, year and total energy charts for solar, load, import, export, charge and discharge. On first connect PVBiz goes back to the first year that appears in the yearly chart. Totals are refreshed hourly, so the history stays current.

## Alerts

PVBiz's own rules provide inverter offline, plant offline, communication failure and thresholds on the solar, battery, grid and temperature metrics it reads. Switch them on for the whole fleet once the first sync has run.

## Before you connect

Have an ATESS cloud login that can see your plants. PVBiz is read-only on ATESS, and Sunsynk is the only brand where it can change inverter settings.

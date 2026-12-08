---
installerOnly: true
name: Canadian Solar
logo: /img/brands/canadiansolar.png
logoWidth: 631
logoHeight: 118
answer: 'PVBiz reads inverter, string and grid-meter figures from the Canadian Solar SmartEnergy Portal about every five minutes, refreshes energy totals hourly and pulls in portal alarms, read-only, on the PVBiz Installer Platform.'
description: 'Canadian Solar monitoring on the PVBiz Installer Platform via the SmartEnergy Portal (EU): inverter, MPPT and meter data, alarms and history. Read-only.'
connectionMethod: Add your Canadian Solar SmartEnergy Portal (EU) username and password under Integrations on the PVBiz Installer Platform. Available on the PVBiz Installer Platform.
steps:
  - title: Have your SmartEnergy Portal login ready
    body: Use the username and password for the Canadian Solar SmartEnergy Portal (EU). PVBiz hashes the password locally before it signs in, and there is no share route.
  - title: Add it on the Installer Platform
    body: In the PVBiz Installer Platform choose Integrations, add Canadian Solar and enter the username and password. They are stored encrypted and never shown again. Choose which plants to sync.
  - title: Let the first sync run
    body: PVBiz discovers the plants and inverters and backfills totals from each plant's creation year, from 2020 onwards. Then switch on alerts for the fleet.
dataRead:
  - metric: Inverter live data
    detail: Output power, phase power, voltage and current, frequency, solar power, lifetime yield and daily energy, with AC and boost temperature.
  - metric: Solar strings
    detail: Up to 10 MPPT strings with voltage, current and power.
  - metric: Grid meter
    detail: Grid frequency, power, voltage, current and per-phase power.
  - metric: Portal alarms
    detail: Alerts from the last 6 hours, graded critical, warning or info and de-duplicated by alert.
  - metric: History and totals
    detail: Solar, load, import and export, refreshed hourly.
control: false
alerts:
  - Inverter offline and plant offline
  - Communication failure when no data arrives
  - Canadian Solar portal alarms raised as PVBiz events with their severity
  - Thresholds on the inverter, solar and grid metrics PVBiz reads
limits:
  - Use your Canadian Solar SmartEnergy Portal (EU) username and password; there is no share route.
  - PVBiz is read-only on Canadian Solar.
  - Available on the PVBiz Installer Platform.
faq:
  - q: Where is Canadian Solar available?
    a: Canadian Solar is available on the PVBiz Installer Platform. Installers can book a demo from the installers page.
  - q: What does PVBiz read from Canadian Solar?
    a: Inverter output, up to 10 MPPT strings and grid meter readings every five minutes, with solar, load, import and export totals refreshed hourly.
  - q: Are SmartEnergy Portal alarms shown in PVBiz?
    a: Yes. Alarms from the last 6 hours are brought in as events with their severity.
updated: 2026-11-11
---

Canadian Solar plants are read from the SmartEnergy Portal (EU) with a portal username and password. PVBiz hashes the password locally before signing in and stores the credentials encrypted. There is no share route. Canadian Solar is available on the PVBiz Installer Platform, where installers and O&M teams monitor fleets across brands.

## Connecting Canadian Solar

Have your SmartEnergy Portal (EU) username and password ready. In the PVBiz Installer Platform choose Integrations, add Canadian Solar and enter them. They are stored encrypted and never shown again. Then choose which plants to sync. PVBiz discovers the plants and inverters and backfills totals from each plant's creation year, from 2020 onwards. After that, switch on alerts for the fleet.

## What PVBiz reads

From each inverter PVBiz reads output power, per-phase power, voltage and current, frequency, solar power, lifetime yield and daily energy, plus AC and boost temperature. It reads up to 10 MPPT strings with voltage, current and power. From the grid meter it reads frequency, power, voltage, current and per-phase power. Readings poll about every five minutes and totals refresh hourly. Totals cover solar, load, import and export.

## Inverter live data

For each inverter PVBiz reads output power, phase power, voltage and current, frequency and solar power. It also reads lifetime yield and daily energy, with AC and boost temperature. Together these give a clear live picture of how each inverter is performing, refreshed about every five minutes.

## Solar strings

PVBiz reads up to 10 MPPT strings with voltage, current and power, so you can compare strings against each other and see which one stands out.

## Grid meter

From the grid meter PVBiz reads grid frequency, power, voltage, current and per-phase power. Grid thresholds you set are checked against these readings, alongside the inverter and solar metrics.

## History

Totals for solar, load, import and export are refreshed hourly. On first connect PVBiz backfills them from each plant's creation year, from 2020 onwards, so your history is ready as soon as the first sync finishes.

## Alarms

Canadian Solar's own alarms are brought in. PVBiz pulls the alerts from the last 6 hours, grades them critical, warning or info, and de-duplicates them by alert. They appear in PVBiz as events with their severity. On top, PVBiz's own rules give inverter offline, plant offline, communication failure and your thresholds on the inverter, solar and grid metrics.

## Before you connect

Have a SmartEnergy Portal (EU) login ready. PVBiz is read-only on Canadian Solar, and Sunsynk is the only brand where it can change inverter settings.

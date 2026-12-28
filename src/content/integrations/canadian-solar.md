---
name: Canadian Solar
logo: /img/brands/canadiansolar.png
logoWidth: 631
logoHeight: 118
answer: 'PVBiz reads inverter, string and grid-meter figures from the Canadian Solar SmartEnergy Portal about every five minutes, refreshes energy totals hourly and pulls in portal alarms, read-only.'
description: Canadian Solar monitoring with PVBiz. Sign in with your CSI SmartEnergy login for inverter, MPPT and meter data, alarms and history. Read-only.
connectionMethod: Sign in with the username or email and password you use in the CSI SmartEnergy app. Available to homeowners today, and on the PVBiz Installer Platform.
steps:
  - title: Choose CSI SmartEnergy in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick CSI SmartEnergy.'
  - title: Sign in with your CSI SmartEnergy login
    body: Type the same username or email and password you use in the CSI SmartEnergy app. An older CSI Cloud login does not work here, so use your CSI SmartEnergy one. PVBiz stores the password encrypted and uses it to read your system's data. Remove it on the Connections page and PVBiz deletes it.
  - title: Let the first sync run
    body: PVBiz finds your system and adds it, then backfills totals from the plant's creation year, from 2020 onwards. Then switch on your alerts.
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
  - Sign in with the username or email and password of your CSI SmartEnergy app. Installers use the CSI SmartEnergy login that holds their customers' plants.
  - PVBiz is read-only on Canadian Solar.
  - Available to homeowners, and on the PVBiz Installer Platform.
faq:
  - q: How do I connect Canadian Solar to PVBiz?
    a: 'In PVBiz, choose "Connect your system", pick CSI SmartEnergy and sign in with the username or email and password you use in the CSI SmartEnergy app. Installers add their CSI SmartEnergy login on the PVBiz Installer Platform.'
  - q: What does PVBiz read from Canadian Solar?
    a: Inverter output, up to 10 MPPT strings and grid meter readings every five minutes, with solar, load, import and export totals refreshed hourly.
  - q: Are SmartEnergy Portal alarms shown in PVBiz?
    a: Yes. Alarms from the last 6 hours are brought in as events with their severity.
updated: 2026-12-26
---

Canadian Solar plants are read from CSI SmartEnergy, with the same username or email and password you use in the CSI SmartEnergy app. PVBiz hashes the password locally before signing in and stores the credentials encrypted. Homeowners sign in from PVBiz, and installers and O&M teams monitor fleets across brands on the PVBiz Installer Platform.

## Connecting Canadian Solar

In PVBiz, choose "Connect your system" and pick CSI SmartEnergy. Type the same username or email and password you use in the CSI SmartEnergy app. An older CSI Cloud login does not work here, so use your CSI SmartEnergy one. The login is stored encrypted and never shown again. PVBiz finds your system and its inverters and backfills totals from the plant's creation year, from 2020 onwards. After that, switch on your alerts. Installers add the CSI SmartEnergy login that holds their customers' plants under Integrations on the PVBiz Installer Platform, and choose which plants to sync.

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

Have your CSI SmartEnergy login ready. PVBiz is read-only on Canadian Solar, and Sunsynk is the only brand where it can change inverter settings.

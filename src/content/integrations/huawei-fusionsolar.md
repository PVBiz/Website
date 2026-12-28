---
installerOnly: true
name: Huawei FusionSolar
logo: /img/brands/huawei.png
logoWidth: 266
logoHeight: 60
answer: 'PVBiz reads inverter, battery and grid-meter figures from FusionSolar about every five minutes, refreshes energy totals hourly and pulls in FusionSolar alarms, read-only, on the PVBiz Installer Platform.'
description: 'Huawei FusionSolar monitoring on the PVBiz Installer Platform: live inverter, battery and meter data, vendor alarms, history and fleet reports.'
connectionMethod: Add a FusionSolar Northbound API username and password under Integrations on the PVBiz Installer Platform. Available on the PVBiz Installer Platform.
steps:
  - title: Get a Northbound API account
    body: PVBiz signs in with a Northbound API account for FusionSolar, not your FusionSolar portal login. Your company administrator creates it in the FusionSolar web portal under System, Company Management, Northbound Management, with Basic API on and your plants assigned. Huawei allows one sign-in at a time, so give PVBiz an account of its own. A large fleet can be spread across several accounts.
  - title: Add it on the Installer Platform
    body: In the PVBiz Installer Platform choose Integrations, add Huawei FusionSolar and enter the Northbound API username and password. They are stored encrypted and never shown again. PVBiz lists the plants the account can reach so you pick which to sync.
  - title: Let the first sync run
    body: PVBiz discovers the plants and inverters, then backfills daily and monthly totals back to the earliest plant creation date. Switch on rules and alerts for the fleet.
dataRead:
  - metric: Inverter live data
    detail: Output power, phase voltage and current, today's and lifetime energy, frequency and inverter temperature.
  - metric: Solar strings
    detail: String readings, shown as up to 10 channels.
  - metric: Battery
    detail: On battery inverters, power, state of charge, voltage, temperature, current, and charge and discharge energy.
  - metric: Grid meter
    detail: Grid power, import and export where a meter is installed.
  - metric: FusionSolar alarms
    detail: Current alarms matched to the inverter, ranked critical, warning or info, and closed automatically when FusionSolar clears them.
  - metric: History and totals
    detail: Solar, load, import, export, charge and discharge, refreshed hourly and backfilled to the plant's creation date.
control: false
alerts:
  - Inverter offline and plant offline
  - Communication failure when no data arrives
  - FusionSolar alarms raised as PVBiz events with their severity
  - Thresholds on the inverter, battery and grid metrics PVBiz reads
limits:
  - PVBiz signs in with a Northbound API account that has Basic API on and your plants assigned.
  - A large fleet can be spread across several Northbound API accounts.
  - PVBiz is read-only on FusionSolar.
  - Available on the PVBiz Installer Platform.
faq:
  - q: Where is Huawei FusionSolar available?
    a: FusionSolar is available on the PVBiz Installer Platform. Installers can book a demo from the installers page.
  - q: Are FusionSolar alarms shown in PVBiz?
    a: Yes. Active alarms are brought in as events with severity, and they close automatically once FusionSolar clears them.
updated: 2026-12-26
---

Huawei FusionSolar is available on the PVBiz Installer Platform, which is where installers and O&M teams monitor fleets across brands. Access is read-only, and a large fleet can be spread across several Northbound API accounts.

## Connecting

You add a Northbound API username and password under Integrations. This is not your FusionSolar portal login. Your company administrator creates the account in the FusionSolar web portal under System, Company Management, Northbound Management, with Basic API on and your plants assigned. PVBiz stores the details encrypted and never shows them again. It lists every plant that account can reach, and lets you choose which to sync. Read-only access is all that is used, and nothing is written back to your inverters. Huawei allows one sign-in at a time on a Northbound API account, so give PVBiz an account of its own. If you run a large fleet, you can add more than one account and spread the plants across them.

## Getting started in three steps

First, get a Northbound API account with Basic API on and your plants assigned. Second, add it on the Installer Platform. Choose Integrations, add Huawei FusionSolar and enter the Northbound API username and password. They are stored encrypted and never shown again, and PVBiz lists the plants the account can reach so you pick which to sync. Third, let the first sync run. PVBiz discovers the plants and inverters, then backfills daily and monthly totals back to the earliest plant creation date. Switch on rules and alerts for the fleet.

## What PVBiz reads

String inverters and battery inverters are both covered, and a grid meter is read where fitted. From the inverter PVBiz takes output power, per-phase voltage and current, today's and lifetime energy, frequency and temperature. Solar string readings are included for up to 20 strings. Battery inverters also give battery power, state of charge, voltage, temperature, current and charge and discharge energy. Where a grid meter is installed, PVBiz reads grid power, import and export.

## Refresh and totals

Readings poll about every five minutes. Totals for solar, load, import, export, charge and discharge refresh hourly. After you connect, PVBiz backfills daily and monthly totals to the earliest plant creation date, so history is there from the start.

## Alarms

FusionSolar's own alarms are brought in as events. Each is matched to its inverter, tagged critical, warning or info, and closed automatically when FusionSolar reports it cleared. On top of that, PVBiz's own rules give inverter offline, plant offline, communication failure and custom thresholds on the inverter, battery and grid metrics above.

## Before you connect

Have a Northbound API username and password ready, with your plants assigned to the account. PVBiz is read-only on FusionSolar, and there is no control. Sunsynk is the only brand where PVBiz can change settings. Huawei FusionSolar is available on the PVBiz Installer Platform.

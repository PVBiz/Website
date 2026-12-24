---
installerOnly: true
name: AlphaESS
logo: /img/brands/alphaess.svg
logoWidth: 120
logoHeight: 36
answer: 'PVBiz reads your AlphaESS systems through the AlphaESS Open API, refreshing solar, load, grid and battery figures about every 5 minutes and keeping daily, monthly and yearly totals, monitoring only.'
description: AlphaESS monitoring with PVBiz. Connect the AlphaESS Open API for live solar, load, grid and battery figures, 15-minute history and alerts. Read-only.
connectionMethod: Add your AlphaESS Open API Developer ID (AppId) and Developer key (AppSecret) and a site name under Integrations on the PVBiz Installer Platform. Available on the PVBiz Installer Platform.
steps:
  - title: Get your AppId and AppSecret
    body: Sign in at open.alphaess.com and open Developer information. It shows the Developer ID (AppId) and the Developer key (AppSecret).
  - title: Add each system to your AppId
    body: The system's owner chooses Developer information, My system information, then Add system, and enters the system serial, its check code and the verification code AlphaESS emails to the system owner.
  - title: Add the connection in PVBiz
    body: On the Installer Platform choose Integrations, add AlphaESS and enter the AppId, AppSecret and a site name. List system serials to choose which systems the connection includes, or leave the field empty to include every system on the AppId.
  - title: Test the connection and switch on alerts
    body: Test connection reports how many systems are bound to the AppId. After the first sync, switch on the default rules and add your own thresholds.
dataRead:
  - metric: Solar
    detail: PV power, in total and per MPPT string input, refreshed about every 5 minutes.
  - metric: Load and grid
    detail: Load power and grid import and export power, in total and per phase.
  - metric: Battery
    detail: Battery charge and discharge power and state of charge.
  - metric: Inverter status
    detail: Online or offline for each system, based on how recent its readings are.
  - metric: History and totals
    detail: Daily, monthly and yearly energy totals for solar, load, grid import and export and battery charge and discharge, plus 15-minute history. Load energy is calculated from the other figures.
control: false
alerts:
  - Inverter offline and plant offline
  - Communication failure when no data arrives
  - Low battery, from the battery state of charge
  - Thresholds on the solar, load, grid and battery readings PVBiz reads
limits:
  - Each system is first added at open.alphaess.com by its owner, under Developer information, using its serial, check code and the verification code AlphaESS emails.
  - 'One AlphaESS connection covers one site: every system bound to the AppId appears on it, or only the serials you list.'
  - PVBiz is monitoring only on AlphaESS.
faq:
  - q: What do I need to connect AlphaESS?
    a: The Developer ID (AppId) and Developer key (AppSecret) shown under Developer information at open.alphaess.com, a site name, and each system added to that AppId by its owner.
  - q: How do several AlphaESS systems on one site appear?
    a: One connection is one plant in PVBiz, and each system appears as one inverter on it. With the serial list left empty, a system added later in the AlphaESS console appears on the next sync.
  - q: Does PVBiz bring in earlier history?
    a: Yes. PVBiz fills in earlier daily history gradually in the background after you connect, and builds monthly and yearly totals from the daily figures.
  - q: Where is AlphaESS available?
    a: AlphaESS is available on the PVBiz Installer Platform, where installers and O&M teams monitor mixed-brand fleets.
updated: 2026-12-24
---

AlphaESS connects through the AlphaESS Open API, using the Developer ID (AppId) and Developer key (AppSecret) from your account at open.alphaess.com. PVBiz reads the systems that have been added to that AppId and shows them alongside the rest of your fleet. There is no hardware to install and nothing on the system changes. AlphaESS is available on the PVBiz Installer Platform, which is where installers and O&M teams monitor mixed-brand fleets.

## Connecting

Sign in at open.alphaess.com and open Developer information to find your AppId and AppSecret. Each system is then added there by its owner: under My system information, choose Add system and enter the system serial, its check code and the verification code that AlphaESS emails to the system owner. In PVBiz, choose Integrations, add AlphaESS and enter the AppId, AppSecret and a site name. Test connection reports how many systems are bound to the AppId.

## Sites and systems

One AlphaESS connection is one site, which becomes one plant in PVBiz. Each system on it appears as one inverter on that plant, and the plant's figures are the systems added together. List serials in System serials to choose which systems belong to the connection, or leave the field empty to include every system on the AppId. With the field empty, a system you add to the AppId later appears on the next sync with no change in PVBiz.

## What PVBiz reads

About every 5 minutes PVBiz reads PV power for the system and its string inputs, load power, grid import and export, battery power and battery state of charge. Load and grid power are read in total and per phase. Each system also shows as online or offline, based on how recent its readings are.

## History and totals

PVBiz keeps daily, monthly and yearly energy totals for solar, load, grid import and export and battery charge and discharge. Load is calculated from the other figures, and monthly and yearly totals are built from the daily ones. PVBiz also collects 15-minute history, and after you connect it fills in earlier daily history gradually in the background.

## Alerts

PVBiz's own rules watch AlphaESS readings: inverter offline, plant offline, communication failure when no data arrives, low battery, and your own thresholds on the solar, load, grid and battery figures. Alerts reach your team by email, Slack, Microsoft Teams, Discord or webhook.

## One fleet view for mixed brands

AlphaESS sites sit in the same PVBiz fleet view as Sunsynk, Huawei, Victron and the other supported platforms, with the same alert rules, event list, energy reports and plant pages. Your team works from one dashboard instead of signing in to each manufacturer's portal.

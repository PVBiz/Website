---
name: SolarEdge
logo: /img/brands/solaredge.svg
logoWidth: 120
logoHeight: 36
answer: "PVBiz reads your site's power flow, inverter and storage figures from the SolarEdge monitoring portal about every five minutes and refreshes energy totals hourly, read-only, with your SolarEdge email and password."
description: SolarEdge monitoring with PVBiz. Sign in with your mySolarEdge email and password for live flow, 15-minute history, alerts and reports.
connectionMethod: Sign in with the email and password you use in the mySolarEdge app. Available to homeowners today.
steps:
  - title: Choose mySolarEdge in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick mySolarEdge.'
  - title: Sign in with your mySolarEdge login
    body: Type the same email and password you use in the mySolarEdge app. SolarEdge can take a minute or two to connect. PVBiz stores the password encrypted and uses it to read your system's data. Remove it on the Connections page and PVBiz deletes it.
  - title: See your first reading, then set your rules
    body: PVBiz finds your site and adds it. History is backfilled, and the default rules switch on, with your own thresholds on top.
dataRead:
  - metric: Inverter live data
    detail: Active power, AC voltage and current on each phase, AC frequency, temperature, DC voltage and lifetime energy.
  - metric: Site power flow
    detail: Solar, load, grid and storage flows for the site, plus today's import and export.
  - metric: History and totals
    detail: Production, consumption, export (feed-in) and import (purchased) by day, month and year, refreshed hourly and backfilled from the year the site was created.
  - metric: Intraday energy
    detail: 15-minute energy including self-consumption, backfilled from site creation or up to 730 days.
control: false
alerts:
  - Plant offline when the site stops communicating
  - Inverter offline
  - Communication failure when no data arrives
  - Thresholds on the power flow and inverter metrics PVBiz reads
limits:
  - Sign in with the email and password of your mySolarEdge app.
  - PVBiz is read-only on SolarEdge.
faq:
  - q: What do I need to connect SolarEdge?
    a: The email and password you use in the mySolarEdge app. The login is stored encrypted.
  - q: What does PVBiz read from SolarEdge?
    a: Inverter live data, the site's solar, load, grid and storage flows, daily, monthly and yearly totals, and 15-minute energy including self-consumption.
  - q: Can PVBiz change my SolarEdge settings?
    a: No. SolarEdge is monitored and alerted on only. Sunsynk is the only brand with inverter control.
updated: 2026-12-26
---

PVBiz connects to SolarEdge the way you would yourself, with the email and password you use in the mySolarEdge app. Installers use their SolarEdge monitoring portal login. Your login is stored encrypted and is write-only in the app, so it is never displayed again. PVBiz is read-only on SolarEdge.

## Connect in three steps

In PVBiz, choose "Connect your system" and pick mySolarEdge. Type the same email and password you use in the mySolarEdge app. SolarEdge can take a minute or two to connect. PVBiz finds your site and adds it. History is backfilled and the default rules switch on, with your own thresholds on top.

## What PVBiz reads

From each inverter PVBiz reads active power, AC voltage and current on each phase, frequency, temperature, DC voltage and lifetime energy. From the site's power-flow view it reads solar, load, grid and storage flows, plus today's import and export. Live readings are polled about every five minutes and totals are refreshed every hour. Totals are production, consumption, export (feed-in) and import (purchased) by day, month and year, backfilled from the year the site was created.

## Intraday history

SolarEdge is one of three brands where PVBiz also keeps 15-minute energy, including self-consumption. It is collected overnight and resumes from where it last stopped. On first connection it backfills from the site's creation or up to 730 days.

## Alerts

The standard alerts run on SolarEdge. PVBiz raises plant offline when the site stops communicating, inverter offline, and communication failure when no data arrives. You can also set thresholds on the power flow and inverter metrics PVBiz reads. Alerts, history and reports are built on these readings.

## Before you connect

Have your mySolarEdge email and password ready. PVBiz is read-only on SolarEdge, and for control Sunsynk is the only supported brand.

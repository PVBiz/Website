---
name: SolarEdge
logo: /img/brands/solaredge.svg
logoWidth: 120
logoHeight: 36
answer: "PVBiz reads your site's power flow, inverter and storage figures from the SolarEdge monitoring portal about every five minutes and refreshes energy totals hourly, read-only, with your portal email and password."
description: SolarEdge monitoring with PVBiz. Connect with your monitoring-portal email and password for live flow, 15-minute history, alerts and reports.
connectionMethod: Sign in with the email and password you use at monitoring.solaredge.com. Available to homeowners today.
steps:
  - title: Use your monitoring-portal login
    body: PVBiz connects with the same email and password you use at monitoring.solaredge.com. The login is stored encrypted and never shown again.
  - title: Add it in PVBiz
    body: Sign in to PVBiz, choose SolarEdge and enter the login.
  - title: Pick your site and set your rules
    body: Choose the site to sync. History is backfilled, and the default rules switch on, with your own thresholds on top.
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
  - Connection is by monitoring-portal email and password.
  - PVBiz is read-only on SolarEdge.
faq:
  - q: What do I need to connect SolarEdge?
    a: The email and password you use for the SolarEdge monitoring portal at monitoring.solaredge.com. The login is stored encrypted.
  - q: What does PVBiz read from SolarEdge?
    a: Inverter live data, the site's solar, load, grid and storage flows, daily, monthly and yearly totals, and 15-minute energy including self-consumption.
  - q: Can PVBiz change my SolarEdge settings?
    a: No. SolarEdge is monitored and alerted on only. Sunsynk is the only brand with inverter control.
updated: 2026-11-11
---

PVBiz connects to SolarEdge the way you would yourself, with the email and password for the SolarEdge monitoring portal at monitoring.solaredge.com. Your login is stored encrypted and is write-only in the app, so it is never displayed again. PVBiz is read-only on SolarEdge.

## Connect in three steps

Use the same email and password you use at monitoring.solaredge.com. Sign in to PVBiz, choose SolarEdge and enter the login. Then choose the site to sync. History is backfilled and the default rules switch on, with your own thresholds on top.

## What PVBiz reads

From each inverter PVBiz reads active power, AC voltage and current on each phase, frequency, temperature, DC voltage and lifetime energy. From the site's power-flow view it reads solar, load, grid and storage flows, plus today's import and export. Live readings are polled about every five minutes and totals are refreshed every hour. Totals are production, consumption, export (feed-in) and import (purchased) by day, month and year, backfilled from the year the site was created.

## Intraday history

SolarEdge is one of three brands where PVBiz also keeps 15-minute energy, including self-consumption. It is collected overnight and resumes from where it last stopped. On first connection it backfills from the site's creation or up to 730 days.

## Alerts

The standard alerts run on SolarEdge. PVBiz raises plant offline when the site stops communicating, inverter offline, and communication failure when no data arrives. You can also set thresholds on the power flow and inverter metrics PVBiz reads. Alerts, history and reports are built on these readings.

## Before you connect

Connection is by monitoring-portal email and password. PVBiz is read-only on SolarEdge, and for control Sunsynk is the only supported brand.

---
installerOnly: true
name: Victron Energy (VRM)
logo: /img/brands/victron.svg
logoWidth: 120
logoHeight: 36
answer: "PVBiz reads your Victron site's solar, battery, load and grid figures from the VRM portal with a VRM access token, at the interval your GX device logs, and works out daily energy totals, monitoring only."
description: Victron VRM monitoring with PVBiz. Paste a VRM access token for live flow, battery and grid alerts and daily history. Monitoring only, nothing installed.
connectionMethod: Create a VRM access token and paste it into PVBiz, then choose which sites to monitor. Monitoring only.
steps:
  - title: Create a VRM access token
    body: In the VRM portal open Preferences, then Integrations, then Access tokens, and create a token. Copy it straight away, because VRM shows it only once. VRM issues every token with full access, so treat it like a password. PVBiz only reads with it.
  - title: Add the token in PVBiz and choose sites
    body: Sign in to PVBiz, choose Victron VRM and paste the token, which is stored encrypted and never shown again. Each VRM installation appears as a plant and you pick which sites to monitor. Sites you do not select are never synced.
  - title: Set the site time zone in VRM
    body: Set each site's time zone in VRM so daily totals are cut on local days. Then switch on the default rules and add your own thresholds.
dataRead:
  - metric: Live power flow
    detail: Solar power, load power and output per phase, and AC and DC temperature, as logged by the GX device.
  - metric: Solar strings
    detail: Per-string MPPT voltage, current and power.
  - metric: Battery
    detail: Power, state of charge, voltage, current, temperature, capacity, charge and discharge limits and today's charge and discharge.
  - metric: Grid and generator
    detail: Grid status, frequency, import, export, total and per-phase values, plus generator power. A site with a generator on an AC input is flagged as generator-backed.
  - metric: History and totals
    detail: Daily energy in kWh from VRM, cut on the site's local days, with monthly and yearly totals summed from those days.
control: false
controlNote: PVBiz offers monitoring only on Victron VRM. It reads sites, live readings and energy totals and does not change inverter settings.
alerts:
  - Grid disconnected and grid restored, where the site has a Multi or Quattro with a grid input
  - Battery state of charge below a level you set
  - Plant offline when the site stops reporting
  - Communication failure when a site is still logging but sends no usable values
  - Thresholds on battery, load, grid, generator and temperature metrics
limits:
  - PVBiz is read-only on Victron VRM.
  - Set each site's time zone in VRM so daily totals are cut on local days.
faq:
  - q: Where do I find the VRM access token?
    a: In the VRM portal, open Preferences, then Integrations, then Access tokens, and create a token. Copy it straight away, because VRM shows it only once, and paste it into PVBiz. VRM issues every token with full access, so keep it private.
  - q: Do I need to install anything for Victron?
    a: No. There is no share step and nothing is installed. You create an access token in VRM, paste it into PVBiz and choose which sites to monitor.
updated: 2026-12-26
---

Victron Energy sites reach PVBiz through the VRM portal. There is no share step: you create an access token in VRM and paste it into PVBiz, and PVBiz uses it to read your sites. Each VRM installation appears as a plant, and you choose which sites to monitor. Nothing is installed and nothing at the site changes. PVBiz is monitoring only on Victron VRM.

## What PVBiz reads

PVBiz reads solar power, load power and output per phase, per-string MPPT voltage, current and power, and battery power, state of charge, voltage, current, temperature, capacity and charge and discharge limits. It also reads grid status, frequency, import, export and per-phase values, plus generator power and AC and DC temperature. VRM stores what the GX device logs, which is every 15 minutes by default, so the readings follow that interval.

## How totals work

Daily energy comes from VRM and is cut on the site's local days, which is why the site's time zone should be set in VRM. Monthly and yearly totals are summed from those daily rows.

## Grid status and generators

Grid status shows whether grid voltage is present at the Multi or Quattro's grid input. A site that runs on its battery by choice while the grid is up shows the grid as connected, with the grid reading idle rather than no data. When the grid input has no voltage, PVBiz shows the grid as disconnected and can raise the grid-disconnect alert. A site with a generator configured on an AC input is flagged as generator-backed.

## Alerts

The standard alerts run on Victron: grid loss, low battery, a plant going offline and loss of communication, plus thresholds on the metrics above. A site that stops reporting is marked offline and goes back online, closing the alert, on its next reading. A site that is still logging but sends no usable values stays online and raises a no-data alert instead.

## Before you connect

Create a VRM access token under Preferences, then Integrations, then Access tokens, and copy it straight away, because VRM shows it only once. VRM issues every token with full access, so treat it like a password. PVBiz only reads with it, and it is stored encrypted and never shown again. Sites you do not select are never synced. Set each site's time zone in VRM so daily totals are cut on local days. PVBiz is read-only on Victron VRM, and Sunsynk is the only brand where it can change settings.

---
name: Solis
logo: /img/brands/solis.png
logoWidth: 166
logoHeight: 60
answer: "PVBiz reads your plant's solar, load, battery and grid figures from SolisCloud about every five minutes and refreshes energy totals hourly, through a read-only share."
description: Solis monitoring with PVBiz. Share your SolisCloud plant with the PVBiz account for live flow, battery and grid alerts, history from 2020 and reports.
connectionMethod: Share the plant from SolisCloud with the PVBiz account shown in the app, then add it by its Station ID. Available to homeowners today (share only).
steps:
  - title: Share the plant on SolisCloud
    body: In SolisCloud open the plant, go to Sharing and share it with the PVBiz account shown in the PVBiz app. This is read access only.
  - title: Find the Station ID and claim the plant
    body: The Station ID is at the end of the plant's URL when you open it in SolisCloud. Add the plant in PVBiz by entering that ID. A PVBiz administrator approves the claim.
  - title: Let history load and set your rules
    body: PVBiz backfills your energy totals back to 2020, or to when the plant began if later. Then switch on the default rules and add your own thresholds.
dataRead:
  - metric: Live power flow
    detail: Load power, essential and non-essential load, per-phase output voltage and current, solar power, today's yield and lifetime yield.
  - metric: Solar strings
    detail: MPPT strings 1 to 4 with voltage, current and power.
  - metric: Battery
    detail: Power, state of charge, voltage, current, temperature, and today's charge and discharge.
  - metric: Grid
    detail: Frequency, grid status, import, export, total power and per-phase voltage and current, plus AC temperature.
  - metric: History and totals
    detail: Solar, load, export, import, charge and discharge totals by month and year, refreshed hourly and backfilled from 2020.
control: false
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault and inverter offline
  - Communication failure when no data arrives
  - Thresholds on battery, load, grid and solar metrics you choose
limits:
  - Homeowner connections are by share. Share the plant with the PVBiz account, then add it by its Station ID.
  - PVBiz is read-only on Solis.
faq:
  - q: Where do I find my Solis Station ID?
    a: Open the plant in SolisCloud. The Station ID is at the end of the plant's address in your browser.
  - q: How do homeowners connect Solis?
    a: Homeowners connect Solis by sharing the plant with the PVBiz account and entering the Station ID. Installers can use their own SolisCloud API Key ID and Key Secret.
  - q: How far back does Solis history go?
    a: PVBiz backfills energy totals from 2020 to today when a plant is first connected, or from when the plant started if that is later.
updated: 2026-11-11
---

SolisCloud makes the first step slightly different from other brands: you share the plant with PVBiz and then add it by its Station ID. You share it with the PVBiz account shown in the app, copy the Station ID from the end of the plant's URL, and add that ID in PVBiz. A PVBiz administrator then approves the claim, and the plant starts to fill with data.

## Homeowners and installers

Homeowners connect Solis by share. Installers who manage many plants can instead use their own business API Key ID and Key Secret from SolisCloud; the app's connect screen shows where to find them, and customers share their plants with the SolisCloud account that owns the key. Both routes are read-only, and secrets you enter are stored encrypted.

## What PVBiz reads

For each inverter PVBiz reads load power, essential and non-essential load, per-phase output, solar power with today and lifetime yield, strings 1 to 4, and the battery: power, state of charge, voltage, current, temperature and today's charge and discharge. On the grid side it reads frequency, status, import, export, total power and per-phase values, plus AC temperature. Readings are polled about every five minutes and energy totals hourly.

## History

When a Solis plant is first connected, monthly and yearly totals are backfilled from 2020 to now, or from when the plant began if that is later. This gives analysis and seasonal comparisons real depth immediately. Totals cover solar, load, export, import, charge and discharge.

## Alerts

PVBiz switches on default rules for grid disconnected and grid restored, battery state of charge below a level you set, inverter fault and inverter offline, and communication failure when no data arrives. You can add your own thresholds on battery, load, grid and solar metrics, and choose the channels that receive them.

## Before you connect

Have your SolisCloud login ready so you can share the plant from the Sharing page, and find the Station ID at the end of the plant's address in your browser. PVBiz is read-only on Solis: it monitors, alerts and reports, and does not change inverter settings. For inverter control, Sunsynk is the only supported brand.

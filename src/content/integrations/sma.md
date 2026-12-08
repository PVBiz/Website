---
installerOnly: true
name: SMA Sunny Portal
logo: /img/brands/sma.svg
logoWidth: 98
logoHeight: 61
answer: 'PVBiz reads your SMA plant from Sunny Portal powered by ennexOS with your SMA ID, refreshing live power, voltage, current and grid figures about every 5 minutes and filling in daily totals and 15-minute history, monitoring only.'
description: SMA Sunny Portal (ennexOS) monitoring with PVBiz. Sign in with your SMA ID for live power, grid alerts, SMA events and 15-minute history. Monitoring only.
connectionMethod: Sign in with an SMA ID (email and password) without two-factor sign-in, then choose which plants to monitor. Monitoring only.
steps:
  - title: Check your plant is on ennexOS
    body: PVBiz connects to plants on SMA's current Sunny Portal powered by ennexOS. Plants that only exist on the classic Sunny Portal cannot be connected yet.
  - title: Use an SMA ID without two-factor sign-in
    body: PVBiz cannot complete a second sign-in step. Switch two-factor sign-in off, or create a dedicated monitoring user without it in Sunny Portal and share your plants with that user.
  - title: Add the login in PVBiz and choose plants
    body: Sign in to PVBiz, choose SMA Sunny Portal and enter the SMA ID email and password, which are stored encrypted. PVBiz lists the plants on the account and you pick which to monitor. Plants you do not select are never synced.
  - title: Switch on alerts
    body: Switch on the default rules and add your own thresholds. History back to the plant's commissioning is filled in automatically in the background.
dataRead:
  - metric: Live power
    detail: AC power, per-phase voltage and current, and grid frequency, refreshed about every 5 minutes.
  - metric: Grid
    detail: Grid import and export and grid status, taken from the plant's energy meter. A plant without a meter shows no grid status.
  - metric: Energy
    detail: PV energy today and the lifetime energy counter.
  - metric: History and totals
    detail: Daily, monthly and yearly energy totals for PV, load, import and export, plus 15-minute energy history cut on the plant's local days.
  - metric: Events
    detail: SMA's own event messages and event numbers, with the device they came from and when they began and ended.
control: false
controlNote: PVBiz offers monitoring only on SMA Sunny Portal. It reads plants, live readings, energy totals and events and does not change inverter settings.
alerts:
  - Grid disconnected and grid restored, where the plant has an SMA energy meter
  - Inverter faults and warnings raised from SMA's own events
  - Plant offline and communication failure when Sunny Portal stops receiving data
  - Thresholds on power, voltage, current and grid metrics
limits:
  - Only plants on Sunny Portal powered by ennexOS are supported. Classic Sunny Portal plants cannot be connected yet.
  - The SMA ID must not use two-factor sign-in.
  - PVBiz is read-only on SMA Sunny Portal.
faq:
  - q: Which SMA plants can PVBiz monitor?
    a: Plants on SMA's current Sunny Portal powered by ennexOS. If your plant only exists on the classic Sunny Portal, it cannot be connected yet.
  - q: Why does PVBiz need two-factor sign-in switched off?
    a: PVBiz signs in to Sunny Portal on your behalf and cannot complete a second sign-in step. Switch two-factor off, or create a dedicated monitoring user without it and share your plants with that user.
  - q: How do SMA events appear in PVBiz?
    a: Each SMA event shows SMA's own message and event number, the device it came from and when it began. PVBiz closes the event automatically once SMA reports it has cleared.
  - q: Can I monitor SMA plants alongside other brands?
    a: Yes. SMA plants sit in the same fleet view as every other brand on the Installer Platform, with the same alert rules, events and reports.
updated: 2026-12-08
---

SMA plants reach PVBiz through Sunny Portal powered by ennexOS, the portal SMA's current inverters and data managers report to. There is no share step: you sign in with an SMA ID, and PVBiz uses that login to read your plants. Each plant on the account appears in PVBiz and you choose which ones to monitor. Nothing is installed at the site and nothing on the inverter changes.

## What PVBiz reads

PVBiz reads the plant's AC power, per-phase voltage and current and grid frequency, refreshing them about every 5 minutes. Where the plant has an SMA energy meter, it also reads grid import and export and works out whether the grid is present. PV energy today and the lifetime energy counter come from the inverters.

## How totals work

Daily, monthly and yearly energy totals for PV, load, import and export come from Sunny Portal and are cut on the plant's local days. PVBiz also fills in 15-minute energy history, and on a new connection it works back through the plant's history to commissioning in the background, so long-running plants take a while to fill completely. The 15-minute history adds up to the daily totals.

## Grid status

Grid status comes from the frequency the SMA energy meter reports. When the meter sees no grid, PVBiz shows the grid as disconnected and can raise the grid-disconnect alert, then closes it when the grid returns. A plant with no meter reading shows no grid status at all, rather than a false grid loss.

## Events and alerts

SMA events arrive with SMA's own message text and event number, the device they came from and the time they began. PVBiz closes each event automatically once SMA reports it has cleared, so the event list reflects what is still open at the site. The standard alerts run on SMA too: grid loss where there is a meter, a plant going offline, loss of communication and thresholds on the metrics above.

## One fleet view for mixed brands

Installers rarely run a single brand. SMA plants sit in the same PVBiz fleet view as Sunsynk, Huawei, Victron and the other supported platforms, with the same alert rules, event list, energy reports and plant pages. Your team works from one dashboard instead of switching between Sunny Portal and every other manufacturer's portal.

## Before you connect

Only plants on Sunny Portal powered by ennexOS can be connected today; classic Sunny Portal plants cannot. The SMA ID must not use two-factor sign-in. PVBiz is read-only on SMA Sunny Portal, and Sunsynk is the only brand where it can change settings.

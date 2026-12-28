---
name: Solarman
logo: /img/brands/solarman.svg
logoWidth: 1037
logoHeight: 235
answer: "PVBiz reads your plant's solar, load, battery and grid figures from Solarman about every five minutes and refreshes energy totals hourly, through a read-only share."
description: Solarman monitoring with PVBiz. Share your plant with the business PVBiz in SOLARMAN Smart for live flow, alerts, history and reports.
connectionMethod: Share the plant with the business PVBiz from SOLARMAN Smart, then give PVBiz your inverter serial number. Installers add a SOLARMAN Business login. Available to homeowners today.
steps:
  - title: Choose SOLARMAN Smart in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick SOLARMAN Smart. PVBiz then shows the steps below.'
  - title: Share the plant in SOLARMAN Smart
    body: Open SOLARMAN Smart and tap your plant. Tap ··· then Authorization, and choose Share with merchant. Search for PVBiz, choose Standard Member, then tap Add. Choose the business PVBiz, the one with the PVBiz logo, not a user or an email address. You stay the owner, and PVBiz can only view.
  - title: Give PVBiz your inverter serial number
    body: 'Back in PVBiz, type your inverter serial number and press "I''ve shared it". The number is on your inverter''s page in the SOLARMAN Smart app, and the number printed on your Wi-Fi stick works too. If you are at the inverter, you can choose "Read it from a photo" instead. PVBiz reads the number from the photo once and does not keep the photo. PVBiz looks for your system, which usually takes under a minute. If you cannot find the number, choose "I can''t find it". PVBiz then looks for the system you have just shared, checks that it is yours and emails you, usually within a few hours.'
  - title: Let the first sync run
    body: PVBiz pulls your history from the year the plant was created, then the plant appears with its readings. Switch on the default rules for grid loss, low battery and inverter faults, and add your own thresholds.
dataRead:
  - metric: Live power flow
    detail: Load power and today's load, per-phase output voltage, current and power, frequency, solar power, today's yield and lifetime yield.
  - metric: Solar strings
    detail: Per-string MPPT voltage, current and power for strings 1 to 10.
  - metric: Battery
    detail: Power, state of charge, voltage, current, temperature, capacity, limits and today's charge and discharge.
  - metric: Grid
    detail: Frequency, status, per-phase voltage, current and power, total power, and today's import and export, plus AC and DC temperature.
  - metric: History and totals
    detail: Daily, monthly and yearly energy for solar, import, export, charge, discharge and load, refreshed hourly and backfilled from the year the plant was created.
control: false
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault and inverter offline
  - Communication failure when no data arrives
  - Thresholds on battery, grid and inverter metrics you choose
limits:
  - Homeowners connect by sharing the plant with the business PVBiz. Installers add a SOLARMAN Business login.
  - PVBiz is read-only on Solarman.
faq:
  - q: How do I share a Solarman plant with PVBiz?
    a: 'In SOLARMAN Smart, open your plant, tap ··· then Authorization, choose Share with merchant, search for PVBiz, choose Standard Member and tap Add. Then type your inverter serial number in PVBiz and press "I''ve shared it".'
  - q: Can I connect Solarman with my own username and password as a homeowner?
    a: Homeowners connect Solarman by sharing the plant, so PVBiz never needs your password. Installers add a SOLARMAN Business login, which can cover several businesses and lists plants grouped by business.
  - q: Which number can I give PVBiz for a Solarman plant?
    a: Your inverter serial number, which is on your inverter's page in the SOLARMAN Smart app. The number printed on your Wi-Fi stick works too.
  - q: What happens to the photo of my inverter or Wi-Fi stick label?
    a: PVBiz reads the serial number from the photo once and does not keep the photo. You see the number and check it before PVBiz looks for your system.
  - q: Does PVBiz show per-string solar data for Solarman?
    a: Yes. Strings 1 to 10 are read with voltage, current and power.
updated: 2026-12-26
---

Solarman is a platform used by many inverter makers, and PVBiz reads from its cloud rather than from the inverter. For homeowners the route is a share: you share the plant with the business PVBiz, from the plant in SOLARMAN Smart. PVBiz never holds your Solarman password on this route, and read-only is all it needs.

## How to connect

In PVBiz, choose "Connect your system" and pick SOLARMAN Smart. Then open SOLARMAN Smart and tap your plant, tap ··· then Authorization, choose Share with merchant, search for PVBiz, choose Standard Member and tap Add. Choose the business PVBiz, the one with the PVBiz logo. Back in PVBiz, type your inverter serial number and press "I've shared it". The number printed on your Wi-Fi stick works too. PVBiz looks for your system, which usually takes under a minute. If you cannot find the number, choose "I can't find it". PVBiz then looks for the system you have just shared, checks that it is yours and emails you, usually within a few hours. It then pulls your history from the year the plant was created, and the plant appears with its readings. Switch on the default rules for grid loss, low battery and inverter faults, and add your own thresholds.

## Installers and multiple businesses

Installers connect Solarman a different way: they add a SOLARMAN Business login to the PVBiz Installer Platform. One login can span several businesses, and PVBiz lists the plants grouped by business so you choose which to sync. That route stores the password encrypted. Homeowners connect by sharing the plant.

## What PVBiz reads

PVBiz reads load power and today's load, per-phase output, solar power, today's yield and lifetime yield, strings 1 to 10 with voltage, current and power, and the full battery picture: power, state of charge, voltage, current, temperature, capacity, limits and today's charge and discharge. On the grid side PVBiz reads frequency, status, per-phase voltage, current and power, total power and today's import and export, plus AC and DC temperature. Readings are polled about every five minutes and totals are refreshed hourly. History covers daily, monthly and yearly energy for solar, import, export, charge, discharge and load, backfilled from the year the plant was created.

## Alerts

The standard PVBiz alerts work on Solarman: grid disconnected and restored, battery state of charge below a level you set, inverter fault and offline, and loss of communication, plus custom thresholds on battery, grid and inverter metrics you choose. They arrive by push, email and Telegram, with WhatsApp as an optional add-on.

## Before you connect

Have SOLARMAN Smart open on your phone. Your inverter serial number is on your inverter's page in the app. If your installer holds the plant, choose "My installer looks after it" in PVBiz and send them the link, which shows them the same steps. PVBiz is read-only on Solarman and does not change inverter settings.

## If your customer sent you a link

Some plants sit on the installer's Solarman account, so only the installer can share them. The homeowner then sends you a link from PVBiz. It opens a page that shows their first name and the steps, and you need no PVBiz account. Open SOLARMAN Smart and tap the plant. Tap ··· then Authorization, choose Share with merchant, search for PVBiz, choose Standard Member and tap Add. Choose the business PVBiz, the one with the PVBiz logo. You can add the inverter serial number so PVBiz finds the right system sooner. Then press "I've shared it". PVBiz sees that one plant and nothing else on your account, you never give PVBiz a password, and you can remove the share at any time. The link works once, within 14 days, and your customer gets an email when the system is connected.

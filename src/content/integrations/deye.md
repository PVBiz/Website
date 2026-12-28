---
name: Deye
logo: /img/brands/deye.svg
logoWidth: 120
logoHeight: 36
answer: "PVBiz reads your plant's solar, load, battery and grid figures from Deye Cloud about every five minutes and refreshes energy totals hourly, read-only."
description: Deye monitoring with PVBiz. Share your plant from Deye Cloud for live flow, battery and grid alerts, history and reports. Read-only.
connectionMethod: Share the plant with admin@pvbiz.co.za from Deye Cloud, then give PVBiz your inverter serial number. Installers add a Deye Cloud login with developer keys. Available to homeowners today.
steps:
  - title: Choose Deye Cloud in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick Deye Cloud. PVBiz then shows the steps below, with the address to copy.'
  - title: Share the plant in Deye Cloud
    body: Open Deye Cloud and tap your plant. Tap ··· then Manage Access, then +Add. Type admin@pvbiz.co.za and tap Search. Choose Only view, then tap OK. You stay the owner, and PVBiz can only view.
  - title: Give PVBiz your inverter serial number
    body: 'Back in PVBiz, type your inverter serial number and press "I''ve shared it". To find the number in Deye Cloud, open your plant, then Device, then your inverter. The number is at the top. If you are at the inverter, you can choose "Read it from a photo" instead. PVBiz reads the number from the photo once and does not keep the photo. PVBiz looks for your system, which usually takes under a minute. If you cannot find the number, choose "I can''t find it". PVBiz then looks for the system you have just shared, checks that it is yours and emails you, usually within a few hours.'
  - title: Check the first figures and set your rules
    body: Once the first sync completes the plant shows its readings. The default rules cover grid loss, low battery and inverter faults, and you can add your own thresholds.
dataRead:
  - metric: Plant snapshot
    detail: Solar power, load power, battery power, state of charge and voltage, grid power, and today's generation, consumption, import, export, charge and discharge.
  - metric: Solar strings
    detail: Voltage, current and power for each MPPT string, up to ten per inverter.
  - metric: Grid and load per phase
    detail: Grid voltage, current and power on every phase, single-phase or three-phase, plus load voltage, current and power per phase, grid frequency and status.
  - metric: Battery and inverter
    detail: Battery current, capacity, temperature and charge and discharge current limits, AC and DC temperature, generator power, essential (UPS) power and lifetime solar yield.
  - metric: History and totals
    detail: Daily, monthly and yearly energy for solar, load, import, export, charge and discharge, refreshed hourly.
control: false
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault and inverter offline
  - Communication failure when no data arrives
  - Thresholds on the metrics Deye reports, including temperatures, generator power and essential load
limits:
  - PVBiz is read-only on Deye.
  - Homeowners connect by sharing the plant from Deye Cloud with Only view. Installers add a Deye Cloud login with developer keys.
  - Available to homeowners today.
faq:
  - q: How do I share my Deye plant with PVBiz?
    a: 'Open Deye Cloud and tap your plant. Tap ··· then Manage Access, tap +Add, type admin@pvbiz.co.za and tap Search, then choose Only view and tap OK. Then type your inverter serial number in PVBiz and press "I''ve shared it". PVBiz never holds your Deye password.'
  - q: Where do I find my Deye serial number?
    a: In Deye Cloud, open your plant, then Device, then your inverter. The number is at the top.
  - q: What happens to the photo of my inverter label?
    a: PVBiz reads the serial number from the photo once and does not keep the photo. You see the number and check it before PVBiz looks for your system.
  - q: Does PVBiz show per-string solar data for Deye?
    a: Yes. PVBiz reads voltage, current and power for each MPPT string on every Deye inverter, and grid and load readings for each phase on three-phase models.
  - q: Can PVBiz change my Deye inverter settings?
    a: No. Only Sunsynk supports inverter control. Deye is monitored and alerted on only.
updated: 2026-12-26
---

Deye plants are read through Deye Cloud, the same service behind the Deye app. Homeowners connect by sharing. You share the plant with PVBiz from Deye Cloud with Only view, so PVBiz holds none of your credentials. Installers add their Deye Cloud login with the App ID and App Secret of an application they create in the Deye Cloud developer portal, and every business on the login is included. Either way the connection is read-only.

## Connecting Deye

In PVBiz, choose "Connect your system" and pick Deye Cloud. Then open Deye Cloud and tap your plant, tap ··· then Manage Access, tap +Add, type admin@pvbiz.co.za and tap Search, then choose Only view and tap OK. Back in PVBiz, type your inverter serial number and press "I've shared it". PVBiz looks for your system, which usually takes under a minute. If you cannot find the number, choose "I can't find it". PVBiz then looks for the system you have just shared, checks that it is yours and emails you, usually within a few hours. If your installer holds the plant, choose "My installer looks after it" and send them the link, which shows them the same steps. Once the first sync completes the plant shows its readings, and the default rules cover grid loss, low battery and inverter faults.

## What PVBiz reads

PVBiz builds a plant-level snapshot of solar power, load, battery power and state of charge, battery voltage and grid power, along with today's generation, consumption, import, export, charge and discharge. For each inverter it adds AC and DC temperature, battery temperature, generator power, essential (UPS) power, grid frequency and grid status. These are polled about every five minutes, and energy totals are refreshed every hour. Totals cover solar, load, export, import, charge and discharge.

## Alerts

All the standard PVBiz alerts run on Deye: grid disconnected and restored, low battery, inverter fault and offline, and loss of communication. Custom rules can use any metric PVBiz reads, such as battery temperature or generator power. Alerts go out by push, email and Telegram, with WhatsApp as an optional add-on.

## Strings and phases

PVBiz reads every Deye inverter's MPPT strings separately, so a string that is shaded, soiled or disconnected stands out against the others. On three-phase models it reads grid voltage, current and power on each phase, and load per phase, which makes an unbalanced or missing phase easy to spot.

## History

Daily, monthly and yearly energy for solar, load, import, export, charge and discharge is refreshed hourly. PVBiz is read-only on Deye, and Sunsynk is the only supported brand where it can change inverter settings.

## If your customer sent you a link

Some plants sit on the installer's Deye Cloud account, so only the installer can share them. The homeowner then sends you a link from PVBiz. It opens a page that shows their first name and the steps, and you need no PVBiz account. Open Deye Cloud and tap the plant. Tap ··· then Manage Access, tap +Add, type admin@pvbiz.co.za and tap Search, then choose Only view and tap OK. You can add the inverter serial number so PVBiz finds the right system sooner. Then press "I've shared it". PVBiz sees that one plant and nothing else on your account, you never give PVBiz a password, and you can remove the share at any time. The link works once, within 14 days, and your customer gets an email when the system is connected.

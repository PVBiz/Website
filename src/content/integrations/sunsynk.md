---
name: Sunsynk
logo: /img/brands/sunsynk.png
logoWidth: 1509
logoHeight: 782
logoTall: true
answer: "PVBiz reads your plant's live power flow, battery, grid and inverter figures from the Sunsynk cloud about every five minutes, adds hourly energy totals, and is the only brand where it can also change inverter settings."
description: Sunsynk monitoring with PVBiz. Sign in with your Sunsynk Connect login for live flow, battery and grid alerts, history and inverter control.
connectionMethod: Sign in with the email and password you use in the Sunsynk Connect app. If your installer holds the plant, PVBiz makes a link they use to share it with PVBiz. Available to homeowners today.
steps:
  - title: Choose Sunsynk Connect in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick Sunsynk Connect.'
  - title: Sign in with your Sunsynk Connect login
    body: Type the same email and password you use in the Sunsynk Connect app. PVBiz stores the password encrypted and uses it to read your system's data, and to change settings when you ask. Remove it on the Connections page and PVBiz deletes it.
  - title: See your first reading, then set your rules
    body: PVBiz finds your system, adds it and shows its first reading, usually within a few minutes. It then pulls your totals and recent intraday history. The default rules cover grid loss, low battery and inverter faults; add your own thresholds and pick the channels.
dataRead:
  - metric: Live power flow
    detail: 'Solar generation, battery power, grid power and home load, read about every five minutes per inverter from separate load, solar, battery and grid readings.'
  - metric: Solar strings
    detail: Per-string MPPT voltage, current and power for strings 1 to 10, plus lifetime and today's yield.
  - metric: Battery
    detail: State of charge, power, voltage, current, temperature, today's charge and discharge, capacity and current limits.
  - metric: Grid and load
    detail: Grid frequency and status, today's import and export, per-phase voltage, current and power, essential and non-essential load, and generator power.
  - metric: Inverter
    detail: AC and DC temperatures.
  - metric: History and totals
    detail: Daily, monthly and yearly energy (solar, load, import, export, charge, discharge) refreshed hourly, backfilled from the year the plant was created. Intraday 15-minute energy is kept too.
control: true
controlNote: 'Sunsynk is the only brand where PVBiz can change inverter settings. Settings available are force charge, work mode, energy mode, solar export, grid peak shaving, battery charge current and a six-slot battery timer, with schedules and automations on top. Control needs the plant shared with Manager permission or your own Sunsynk login added in PVBiz. A view-only share is for monitoring.'
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault, inverter warning and inverter offline
  - Communication failure when no data arrives for a period you choose
  - AC temperature, essential load and other inverter metrics against your own thresholds
limits:
  - Daily, monthly and yearly totals go back to the year the plant was created.
  - A view-only share is for monitoring. Manager permission or your own Sunsynk login lets PVBiz change settings.
faq:
  - q: Do I need any hardware to connect Sunsynk to PVBiz?
    a: No. PVBiz reads from the Sunsynk cloud through the login you add or the plant that is shared with it. Nothing is installed and no wiring changes.
  - q: My installer set up my Sunsynk plant on their account. How do I connect it?
    a: 'In PVBiz, choose "My installer looks after it", pick Sunsynk and send your installer the link. It shows them the steps. In Sunsynk Connect they tap Plant List, tap ··· next to the plant, then Share, type admin@pvbiz.co.za, choose Manager or Visitor and tap Confirm. The link works for 14 days, and PVBiz emails you when your system is connected.'
  - q: What permission should the plant be shared with?
    a: Visitor, which is view-only, is enough for monitoring, alerts, forecasts, analysis and reports. Choose Manager only if you want to change inverter settings from PVBiz.
  - q: Can PVBiz control my Sunsynk inverter?
    a: Yes, and Sunsynk is the only brand where it can. Control needs a Manager share or your own Sunsynk login. Every other brand is read-only.
updated: 2026-12-26
---

Connecting Sunsynk is one of the simplest set-ups PVBiz offers: there is nothing to install and no wiring changes. You sign in with the email and password you use in the Sunsynk Connect app, and PVBiz finds your system. If your installer holds the plant on their account, PVBiz makes a link for them and they share the plant with PVBiz, so no password changes hands.

## What you get on Sunsynk

Sunsynk exposes one of the fullest sets of readings of any brand PVBiz supports. Load, solar, battery and grid are read separately for each inverter, so the live flow diagram and the alert rules can use per-string solar data, per-phase grid figures, essential and non-essential load, battery temperature and generator power where your system reports them. All the alert rules PVBiz offers can be pointed at Sunsynk metrics.

Live readings are refreshed about every five minutes. Hourly, PVBiz refreshes energy totals for solar, load, grid import, grid export, battery charge and battery discharge. When a plant is first connected, totals are backfilled from the year the plant was created, so analysis and seasonal comparisons have real history from day one.

## Control is a Sunsynk-only feature

PVBiz is read-only on every other brand. On Sunsynk it can also write settings, but only with Manager permission on the share or your own login. Force charge, work mode, energy mode, solar export, grid peak shaving, battery charge current and the six-slot battery timer can all be changed from PVBiz, and schedules and automation rules can drive them. A view-only share is for monitoring, with alerts, forecasts, analysis and reports.

## Alerts

The default rules cover grid disconnected and grid restored, battery state of charge below a level you set, and inverter fault, inverter warning and inverter offline. You can also raise communication failure when no data arrives for a period you choose, and set your own thresholds on AC temperature, essential load and other inverter metrics, then pick the channels.

## Before you connect

Have your Sunsynk Connect email and password ready. This is your Sunsynk login, not your PVBiz one. If you would rather not type your password, choose "Connect without your password" on the sign-in step. PVBiz then shows you how to share the plant with it in Sunsynk Connect instead. If your installer holds the plant, choose "My installer looks after it" in PVBiz and send them the link. They open Sunsynk Connect, tap Plant List, tap ··· next to the plant, then Share, type admin@pvbiz.co.za, choose Manager to let PVBiz change settings or Visitor to only look, and tap Confirm. Only the owner of the system sees Share. A Visitor share is enough for monitoring, alerts, forecasts, analysis and reports. PVBiz emails you when your system is connected. Daily, monthly and yearly totals go back to the year the plant was created.

## If your customer sent you a link

Some plants sit on the installer's Sunsynk account, so only the installer can share them. The homeowner then sends you a link from PVBiz. It opens a page that shows their first name and the steps, and you need no PVBiz account. Open Sunsynk Connect and tap Plant List. Tap ··· next to the plant, then Share, type admin@pvbiz.co.za, choose Manager to let PVBiz change settings or Visitor to only look, and tap Confirm. You can add the inverter serial number so PVBiz finds the right system sooner. Then press "I've shared it". PVBiz sees that one plant and nothing else on your account, you never give PVBiz a password, and you can remove the share at any time. The link works once, within 14 days, and your customer gets an email when the system is connected.

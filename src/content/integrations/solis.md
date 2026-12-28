---
name: Solis
logo: /img/brands/solis.png
logoWidth: 166
logoHeight: 60
answer: "PVBiz reads your plant's solar, load, battery and grid figures from SolisCloud about every five minutes and refreshes energy totals hourly, through a read-only share."
description: Solis monitoring with PVBiz. Share your SolisCloud plant with PVBiz for live flow, battery and grid alerts, history from 2020 and reports.
connectionMethod: Share the plant with admin@pvbiz.co.za from SolisCloud, then give PVBiz your inverter serial number. Installers add a SolisCloud API key. Available to homeowners today.
steps:
  - title: Choose SolisCloud in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick SolisCloud. PVBiz then shows the steps below, with the address to copy.'
  - title: Share the plant in SolisCloud
    body: Open SolisCloud and tap your plant. Tap ··· then Edit information. Tap Link Account, then Add visitor. Enter admin@pvbiz.co.za, tap Next, then Confirm association. You stay the owner, and PVBiz can only view.
  - title: Give PVBiz your inverter serial number
    body: 'Back in PVBiz, type your inverter serial number and press "I''ve shared it". The number is on your inverter''s page in the SolisCloud app. If you are at the inverter, you can choose "Read it from a photo" instead. PVBiz reads the number from the photo once and does not keep the photo. If the email on your SolisCloud account is the one you use for PVBiz, your system is added at once. If it is a different email, PVBiz checks that the system is yours and emails you, usually within a few hours.'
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
  - Homeowners connect by sharing the plant from SolisCloud and giving PVBiz the inverter serial number.
  - PVBiz is read-only on Solis.
faq:
  - q: What do I enter to add my Solis plant?
    a: Your inverter serial number, which is on your inverter's page in the SolisCloud app. You can type it, or choose "Read it from a photo" if you are at the inverter. PVBiz reads the number from the photo once and does not keep the photo.
  - q: How do homeowners connect Solis?
    a: Homeowners share the plant from SolisCloud with admin@pvbiz.co.za and give PVBiz the inverter serial number. If the email on the SolisCloud account is the one used for PVBiz, the system is added at once. Installers use their own SolisCloud API Key ID and Key Secret.
  - q: How far back does Solis history go?
    a: PVBiz backfills energy totals from 2020 to today when a plant is first connected, or from when the plant started if that is later.
updated: 2026-12-26
---

Solis plants are read through SolisCloud. You share the plant with PVBiz from the SolisCloud app, then give PVBiz your inverter serial number. If the email on your SolisCloud account is the one you use for PVBiz, your system is added at once and starts to fill with data. If it is a different email, PVBiz first checks that the system is yours and emails you, usually within a few hours.

## Homeowners and installers

Homeowners connect Solis by sharing the plant. Installers who manage many plants can instead use their own business API Key ID and Key Secret from SolisCloud. Solis support switches on API access for the account, and the keys are then in the SolisCloud web portal under Service, then API Management. Customers share their plants with the SolisCloud account that owns the key. Both routes are read-only, and secrets you enter are stored encrypted.

## What PVBiz reads

For each inverter PVBiz reads load power, essential and non-essential load, per-phase output, solar power with today and lifetime yield, strings 1 to 4, and the battery: power, state of charge, voltage, current, temperature and today's charge and discharge. On the grid side it reads frequency, status, import, export, total power and per-phase values, plus AC temperature. Readings are polled about every five minutes and energy totals hourly.

## History

When a Solis plant is first connected, monthly and yearly totals are backfilled from 2020 to now, or from when the plant began if that is later. This gives analysis and seasonal comparisons real depth immediately. Totals cover solar, load, export, import, charge and discharge.

## Alerts

PVBiz switches on default rules for grid disconnected and grid restored, battery state of charge below a level you set, inverter fault and inverter offline, and communication failure when no data arrives. You can add your own thresholds on battery, load, grid and solar metrics, and choose the channels that receive them.

## Before you connect

Have the SolisCloud app open on your phone. In PVBiz, choose "Connect your system" and pick SolisCloud. To share, open the plant in SolisCloud, tap ··· then Edit information, tap Link Account, then Add visitor, enter admin@pvbiz.co.za, then tap Next and Confirm association. Your inverter serial number is on your inverter's page in the SolisCloud app. If your installer holds the plant, choose "My installer looks after it" in PVBiz and send them the link, which shows them the same steps. PVBiz is read-only on Solis: it monitors, alerts and reports, and does not change inverter settings. For inverter control, Sunsynk is the only supported brand.

## If your customer sent you a link

Some plants sit on the installer's SolisCloud account, so only the installer can share them. The homeowner then sends you a link from PVBiz. It opens a page that shows their first name and the steps, and you need no PVBiz account. Open SolisCloud and tap the plant. Tap ··· then Edit information, tap Link Account, then Add visitor, enter admin@pvbiz.co.za, tap Next, then Confirm association. You can add the inverter serial number so PVBiz finds the right system sooner. Then press "I've shared it". PVBiz sees that one plant and nothing else on your account, you never give PVBiz a password, and you can remove the share at any time. The link works once, within 14 days, and your customer gets an email when the system is connected.

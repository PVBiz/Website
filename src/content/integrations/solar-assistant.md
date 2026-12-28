---
name: Solar Assistant
logo: /img/brands/solarassistant.png
logoWidth: 503
logoHeight: 300
logoTall: true
answer: "PVBiz reads your site's solar, battery, load and grid figures from your Solar Assistant gateway about every five minutes and works out energy totals hourly, through a read-only share."
description: Solar Assistant monitoring with PVBiz. Share your site with PVBiz as a Viewer for live flow, battery and grid alerts and history from the first sample.
connectionMethod: Invite admin@pvbiz.co.za to the Solar Assistant site as a Viewer, then tell PVBiz you have shared it. There is nothing to type. Available to homeowners today.
steps:
  - title: Choose Solar Assistant in PVBiz
    body: 'Sign in to PVBiz and choose "Connect your system". PVBiz asks which app you check your solar on. Pick Solar Assistant. PVBiz then shows the steps below, with the address to copy.'
  - title: Share the site in Solar Assistant
    body: Sign in to Solar Assistant and open Sites. Tap Edit on your site, then Invite user. Type admin@pvbiz.co.za, choose Viewer, then send the invite. You stay the owner, and PVBiz can only view.
  - title: Tell PVBiz you have shared it
    body: 'Back in PVBiz, press "I''ve shared it". There is nothing to type. If you sign in to Solar Assistant with the email you use for PVBiz, your system is added as soon as you have shared it, usually in under a minute. If your Solar Assistant email is a different one, tell us and we will check it for you.'
  - title: Let history load and set your rules
    body: PVBiz backfills from the earliest sample in the site's database. Then switch on the default rules and add your own thresholds.
dataRead:
  - metric: Live power flow
    detail: Solar power, load, essential and non-essential load, battery state of charge, power, temperature and voltage, grid power, voltage and frequency, and generator power.
  - metric: Solar strings
    detail: Per-inverter MPPT voltage, current and power for strings 1 to 10.
  - metric: Inverter
    detail: Inverter temperature and DC temperature.
  - metric: History and totals
    detail: Solar, load, import, export, charge and discharge, worked out by PVBiz from one-minute power data, backfilled from the site's earliest sample.
control: false
alerts:
  - Grid disconnected and grid restored
  - Battery state of charge below a level you set
  - Inverter fault and inverter offline
  - Communication failure when no data arrives
  - Thresholds on battery, load, grid, generator and temperature metrics
limits:
  - The Solar Assistant gateway must be online for PVBiz to read the site.
  - Totals are calculated by PVBiz from one-minute power readings.
  - Homeowners connect by sharing the site with PVBiz as a Viewer.
  - PVBiz is read-only on Solar Assistant.
faq:
  - q: How do I share my Solar Assistant site with PVBiz?
    a: 'Sign in to Solar Assistant and open Sites. Tap Edit on your site, then Invite user, type admin@pvbiz.co.za, choose Viewer and send the invite. Then press "I''ve shared it" in PVBiz. There is nothing to type. If you sign in to Solar Assistant with the email you use for PVBiz, your system is added as soon as you have shared it, usually in under a minute. If your Solar Assistant email is a different one, tell us and we will check it for you.'
  - q: Does my Solar Assistant unit need to be online?
    a: Yes. PVBiz reads the site through the gateway, so the unit must be online.
  - q: Where do Solar Assistant energy totals come from?
    a: PVBiz works them out from the site's one-minute power data.
updated: 2026-12-26
---

Solar Assistant is a gateway you run on your own site, and PVBiz reads it through the site's web interface and its own database. For homeowners the route is a share: you invite PVBiz to the site as a Viewer, then tell PVBiz you have shared it. PVBiz reads the site and changes nothing on it. Use the same email in Solar Assistant and PVBiz, and your system is added as soon as you have shared it.

## How to connect

In PVBiz, choose "Connect your system" and pick Solar Assistant. Then sign in to Solar Assistant and open Sites, tap Edit on your site, then Invite user, type admin@pvbiz.co.za, choose Viewer and send the invite. Back in PVBiz, press "I've shared it". There is nothing to type. If you sign in to Solar Assistant with the email you use for PVBiz, your system is added as soon as you have shared it, usually in under a minute. If your Solar Assistant email is a different one, tell us and we will check it for you. Once the site is connected, PVBiz backfills from the earliest sample in the site's database. Switch on the default rules and add your own thresholds.

## What PVBiz reads

From the site's database PVBiz reads solar power, load, essential and non-essential load, battery state of charge, power, temperature and voltage, grid power, voltage and frequency, generator power, inverter temperature and DC temperature, plus per-inverter MPPT strings 1 to 10 with voltage, current and power. Readings poll about every five minutes. Daily energy shown in the live view is taken from PVBiz's own daily totals.

## How totals work

PVBiz works out energy itself from one-minute power data: solar, load, import, export, charge and discharge. Totals are calculated from one-minute readings, and history backfills from the earliest sample in the site's database, which can be far deeper than most cloud brands.

## Alerts

The standard alerts run on Solar Assistant: grid disconnected and grid restored, battery state of charge below a level you set, inverter fault and offline, and communication failure when no data arrives. You can also set thresholds on battery, load, grid, generator and temperature metrics.

## Before you connect

The Solar Assistant gateway must be online for PVBiz to read the site. If your installer holds the site, choose "My installer looks after it" in PVBiz and send them the link, which shows them the same steps. PVBiz is read-only on Solar Assistant, and Sunsynk is the only brand where it can change settings.

## If your customer sent you a link

Some plants sit on the installer's Solar Assistant account, so only the installer can share them. The homeowner then sends you a link from PVBiz. It opens a page that shows their first name and the steps, and you need no PVBiz account. Sign in to Solar Assistant and open Sites. Tap Edit on the site, then Invite user, type admin@pvbiz.co.za, choose Viewer and send the invite. Then press "I've shared it". PVBiz sees that one plant and nothing else on your account, you never give PVBiz a password, and you can remove the share at any time. The link works once, within 14 days, and your customer gets an email when the system is connected.

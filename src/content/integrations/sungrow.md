---
installerOnly: true
name: Sungrow
logo: /img/brands/sungrow.svg
logoWidth: 120
logoHeight: 36
answer: 'PVBiz reads inverter solar, AC and meter figures from Sungrow iSolarCloud about every five minutes and refreshes solar totals hourly, read-only, on the PVBiz Installer Platform.'
description: Sungrow monitoring on the PVBiz Installer Platform. Connect iSolarCloud for inverter, MPPT and meter data and history.
connectionMethod: Create an app on the iSolarCloud developer portal and wait for Sungrow to approve it, which can take a week or more. Then add its App Key and Secret Key, your iSolarCloud region and your iSolarCloud login under Integrations on the PVBiz Installer Platform. Available on the PVBiz Installer Platform.
steps:
  - title: Create an app on the iSolarCloud developer portal
    body: Sign in to the iSolarCloud developer portal and create an app. Sungrow has to approve the app, which can take a week or more, so do this first.
  - title: Gather your iSolarCloud details
    body: You need your iSolarCloud region (International, Europe, Australia or China), the App Key and Secret Key of your app, and your iSolarCloud user email or username and password. Use the iSolarCloud login that holds your customers' plants.
  - title: Add it on the Installer Platform
    body: In the PVBiz Installer Platform choose Integrations, add Sungrow iSolarCloud and enter the five values. They are stored encrypted and never shown again. Choose which plants to sync.
  - title: Let the first sync run
    body: PVBiz discovers the plants and devices and backfills solar totals from each plant's install date. Then switch on alerts for the fleet.
dataRead:
  - metric: Inverter
    detail: DC and AC power, today's and total yield, frequency, air temperature, per-phase voltage and current.
  - metric: Solar strings
    detail: MPPT voltage and current, with power worked out as voltage times current.
  - metric: Grid meter
    detail: If a meter is installed, grid power, frequency, import and export.
  - metric: History and totals
    detail: Solar by day, month and year, plus import and export where a meter is installed. Hourly refresh, backfilled from the install date.
control: false
alerts:
  - Inverter offline and plant offline
  - Communication failure when no data arrives
  - Thresholds on the solar, grid and temperature metrics PVBiz reads
limits:
  - Connecting needs your iSolarCloud region, an App Key and a Secret Key, as well as your user credentials.
  - PVBiz is read-only on Sungrow.
  - Alerts come from PVBiz rules evaluated on the readings.
  - Available on the PVBiz Installer Platform.
faq:
  - q: What do I need to connect Sungrow iSolarCloud?
    a: Your iSolarCloud region, an App Key and Secret Key, and your iSolarCloud user login. The App Key and Secret Key belong to an app you create on the iSolarCloud developer portal. Sungrow has to approve the app, which can take a week or more.
  - q: How long does it take to connect Sungrow?
    a: It depends on Sungrow. You create an app on the iSolarCloud developer portal, and Sungrow has to approve it, which can take a week or more. Once you have the App Key and Secret Key, adding them in PVBiz takes a few minutes.
  - q: Where is Sungrow available?
    a: Sungrow is available on the PVBiz Installer Platform, where installers and O&M teams monitor mixed-brand fleets.
updated: 2026-12-26
---

Sungrow connects through the iSolarCloud OpenAPI, which means five values rather than a simple login: the region of your account (International, Europe, Australia or China), an App Key, a Secret Key, and your iSolarCloud user email or username and password. PVBiz stores all five encrypted and never shows them again. The App Key and Secret Key belong to an app you create on the iSolarCloud developer portal. Sungrow has to approve the app, which can take a week or more, so start there. Sungrow is available on the PVBiz Installer Platform, which is where installers and O&M teams monitor mixed-brand fleets.

## Connecting

First create an app on the iSolarCloud developer portal and wait for Sungrow to approve it, which can take a week or more. Then, on the PVBiz Installer Platform, choose Integrations, add Sungrow iSolarCloud and enter the five values. You then choose which plants to sync. PVBiz discovers the plants and devices and runs a first sync that backfills solar totals from each plant's install date. When the first sync has finished, you can switch on alerts for the whole fleet.

## What PVBiz reads

PVBiz reads from the inverter: DC and AC power, today's and total yield, frequency, air temperature, and per-phase voltage and current. For strings it reads MPPT voltage and current, with power calculated as voltage times current. Where a grid meter is installed, PVBiz overlays grid power, frequency, import and export. Readings poll about every five minutes. Totals are refreshed hourly.

## History

Solar totals are kept by day, month and year, and they backfill from each plant's install date. Where a meter is installed, import and export totals are kept as well. Totals are refreshed hourly, so the history stays current without any action from you.

## Alerts

PVBiz's own rules give inverter offline, plant offline and communication failure, plus thresholds on the solar, grid and temperature metrics above. You can switch the alerts on for the whole fleet once the first sync has run, and add your own thresholds on top.

## Before you connect

Create your app on the iSolarCloud developer portal early. Sungrow has to approve the app, which can take a week or more. Then have your iSolarCloud region, App Key, Secret Key and iSolarCloud login to hand. PVBiz is read-only on Sungrow: it monitors, alerts and reports, and does not change inverter settings. Sunsynk is the only brand where PVBiz can change settings.

# KIOSK-Invoice-lookup

This is a static kiosk app for the City Payment Center & MVB
Hosting: [CPC](https://syr-kiosk-cpc.netlify.app/), [MVB](https://syr-kiosk-mvb.netlify.app/), [DEV](https://syr-kiosk-dev.netlify.app/)

---

## What it does
- **Home screen (`index.html`)**: 
  - **Taxes** → goes to the tax lookup form
  - **School Bus Violations** 
  - **Parking Tickets** → links to city ticket search
  - **Health & Sanitation** → links to sanitation search
- **Tax form (`form.html`)**
  - Enter **account number** + select **year**
  - Suggestion dropdown from `/CSV/Data.csv` (via PapaParse)
  - Opens the official tax statement page inside a modal
  - Toggleable on-screen keyboard for kiosk input

---

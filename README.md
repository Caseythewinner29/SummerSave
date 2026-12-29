# SummerSave

**Live site:** [https://summersavebycasey.vercel.app](https://summersavebycasey.vercel.app)

SummerSave is a personal-finance application I developed to track summer earnings, monitor spending, and allocate a defined percentage of income toward savings. Seasonal work can produce meaningful income over a short period, but without consistent records it is difficult to determine how much has been earned, spent, or retained.

The application allows daily income and expenses to be logged as they occur. Based on a user-selected savings percentage, it calculates the amount that should be set aside and tracks progress toward savings goals.

## Features

- **Income tracking:** Record earnings from each day of work.
- **Expense tracking:** Document spending and identify where income is being allocated.
- **Automatic savings calculation:** Apply a selected percentage to income to determine the amount to reserve.
- **Savings goals:** Measure progress toward a defined financial objective.

I built SummerSave to bring structure to seasonal income management. By recording transactions consistently and separating savings at the point of earning, the application makes it easier to preserve a portion of summer income for future priorities.

---

## Running it locally

SummerSave is a self-contained web app. There is no account, no login, and no server: income entries, expense entries, and allocation settings are stored in the browser's localStorage on the device where the app is used, so data stays on that device and does not sync between devices.

## Prerequisites

- Node.js and npm

## Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

The production build is written to `dist/` and can be served by any static host.

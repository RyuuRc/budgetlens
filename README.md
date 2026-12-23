# BudgetLens

A lightweight web dashboard for tracking recurring subscriptions and monthly spending against a custom budget—built with React, Tailwind CSS, and Recharts.

🔗 **Live Demo:** [https://budgetlens-ten.vercel.app](https://budgetlens-ten.vercel.app)

## Screenshots

| Light Mode | Dark Mode |
| :---: | :---: |
| ![BudgetLens Light Mode](./screenshots/light.png) | ![BudgetLens Dark Mode](./screenshots/dark.png) |

<p align="center">
  <img src="./screenshots/mobile.png" alt="BudgetLens Mobile View" width="280" />
</p>

## Why I Built This
Small recurring costs—like streaming, cloud storage, mobile data, and daily coffee—add up fast when they aren't tracked in one place. I built **BudgetLens** to give a quick visual snapshot of monthly spending, highlight the biggest categories, and warn when a budget gets close to its limit.

## Features
- **Expense & Subscription CRUD:** Add, edit, and delete entries with category, billing cycle, and date.
- **Interactive Charts:** Color-coded donut chart with a center total and a spend-vs-budget bar chart powered by Recharts.
- **Live Budget Progress & Alerts:** Animated progress bar plus automatic warning banners at 80% and over 100% of the monthly budget.
- **Auto-Generated Insight:** Quick summary line showing what share of spending goes to recurring subscriptions.
- **Search, Filter & CSV Export:** Real-time filtering by name or category, plus one-click CSV download.
- **Dark Mode & Toast Feedback:** Theme toggle persisted in the browser and instant toast notifications on actions.
- **Reset to Sample Data:** One-click button to restore realistic Rupiah sample entries anytime.

## Tech Stack
- **Frontend:** React, Vite
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Icons:** Lucide React
- **Storage:** Browser `localStorage`

## Key Trade-offs & Decisions
- **Client-side `localStorage` for instant demo access:** Instead of adding a backend and login wall, data persists locally in the browser with pre-loaded sample entries. Anyone opening the live demo can immediately add, edit, or export data without creating an account.
- **CSV export over PDF:** Keeps exported records lightweight and immediately usable in Excel or Google Sheets without extra PDF rendering libraries.

## Run Locally
```bash
git clone [https://github.com/](https://github.com/)RyuuRc/budgetlens.git
cd budgetlens
npm install
npm run dev
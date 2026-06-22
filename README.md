# Slippage Prevention — React Mini-SaaS

A complete, responsive React frontend for **Task Slippage Prevention, For Time-Sensitive Founders**.

## Core product flow

1. Landing page → simulated sign-in → short onboarding
2. Founder command center with portfolio risk summary
3. Add and monitor deadline-sensitive tasks
4. Automatic risk score from:
   - progress gap
   - inactivity
   - time remaining
   - active blockers
   - delivery confidence
   - priority
5. Task detail with root-cause signals
6. 20-second progress check-in
7. Generated recovery plan with trackable actions
8. Activity history, notification panel, filters, and settings

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Technical notes

- React + Vite + React Router
- LocalStorage persistence for the complete demo workflow
- No backend is required to test the product
- Responsive desktop, tablet, and mobile layouts
- Design follows the supplied high-contrast Swiss/monochrome concept with yellow used only for risk and action emphasis
- Authentication, email alerts, and team collaboration are simulated frontend behavior and can be replaced with Supabase/Firebase/API endpoints later

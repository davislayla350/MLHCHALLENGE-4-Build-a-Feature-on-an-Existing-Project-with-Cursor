# HydroTrack — Water Reminder App

A beautiful, lightweight web app that helps you stay hydrated with daily tracking and gentle reminders.

## Features

- **Daily water goal** — Default 2,000 ml, fully customizable
- **Quick logging** — Preset buttons (125, 250, 500, 750 ml) plus custom amounts
- **Visual progress** — Animated water bottle and progress bar
- **Reminders** — Browser notifications at your chosen interval (30 min – 2 hours)
- **Today's log** — See every entry with timestamps
- **Local persistence** — All data saved in your browser (no account needed)

## Getting started

```bash
cd water-reminder
npm install
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

### Enable reminders

1. Click **Enable notifications** in Settings
2. Allow notifications when your browser prompts you
3. Keep the tab open (or pinned) for interval-based reminders

Use **Test reminder** to preview a notification instantly.

## Build for production

```bash
npm run build
npm run preview
```

## Tech stack

- React 19 + Vite
- Browser Notification API
- localStorage for persistence

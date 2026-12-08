# SpendWise – Expense Meter

A professional expense tracker built with **HTML, CSS and vanilla JavaScript**, with a budget gauge, charts and **AI-powered Smart Insights**.

## Features

- **Budget meter** – animated gauge that changes colour as you use your monthly budget
- **Add Expense modal** – amount, description, category, date, payment method and note, with validation
- **Charts** – spending by category (doughnut) and last 7 days (bar) using Chart.js
- **Transactions page** – search, filter by category, delete, export to CSV
- **Smart Insights**
  - Safe-to-spend amount for today
  - No-spend streak
  - Chai equivalent of your spending
  - **AI analysis** of your spending using the Claude API
- **Light theme by default**, with one-click dark mode
- **Responsive** layout and **auto-save** with `localStorage`
- Clean SVG icons and logo, no emojis

## Project Structure

```
spendwise/
├── index.html   # Layout: dashboard, transactions, modals
├── style.css    # Styling, themes, responsive rules
├── script.js    # App logic, charts, storage, AI integration
├── logo.svg     # Logo and favicon
└── README.md
```

## Run

Open `index.html` in a modern browser. No installation or build step. An internet connection is needed to load Chart.js and the Inter font from CDN.

## Enable AI Insights

1. Create an API key in the [Anthropic Console](https://console.anthropic.com/).
2. In the app, click **AI Settings** in the sidebar and paste the key.
3. Click **Generate AI insights** on the dashboard.

How it works: `script.js` sends a compact summary of your spending (budget, totals, category split, last 7 days, 10 recent items) to the Messages API (`POST /v1/messages`) and asks for four structured insights as JSON, which are rendered as cards. Without a key, the app shows a built-in basic analysis, so it never looks empty.

Default model: `claude-sonnet-5-5`. You can change the model and endpoint in AI Settings.

### Security note

The key is stored only in your browser's `localStorage` and sent directly from the browser, which is fine for personal or local use. **Do not publish a site with a real key inside it.** For a public deployment, create a small backend that holds the key and forwards requests, then set its URL as the *Endpoint* in AI Settings.

Minimal Node proxy example:

```js
// server.js  (npm i express)
import express from 'express';
const app = express();
app.use(express.json());
app.use((req, res, next) => { res.set('Access-Control-Allow-Origin', '*'); res.set('Access-Control-Allow-Headers', '*'); next(); });
app.options('/insights', (_, res) => res.sendStatus(204));
app.post('/insights', async (req, res) => {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify(req.body)
  });
  res.status(r.status).json(await r.json());
});
app.listen(3000);
```

## Customise

- **Currency:** edit `rs()` in `script.js`.
- **Categories and icons:** edit the `CATS` object and `ICONS` in `script.js`.
- **Colours:** change the CSS variables at the top of `style.css`.
- **Sample data:** demo entries are added on first launch. Delete them from Transactions.

## Tech Stack

HTML5, CSS3 (variables, Grid, Flexbox), JavaScript (ES6+), Chart.js 4.4.1, Claude Messages API.

## Backup

Data lives in your browser. Use **Export CSV** before clearing browser data.

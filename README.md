# Codex — Personal Dashboard

Your personal life operating system. Habits, Goals, Money, AI Coach — all in one place.

## Deploy to Railway (Free, 5 minutes)

### Step 1 — Push to GitHub
1. Create a new repo on github.com (call it `codex-app`)
2. Upload all these files to it (drag and drop in GitHub UI)

### Step 2 — Deploy on Railway
1. Go to railway.app and sign up (free)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your `codex-app` repo
4. Railway auto-detects Node.js and deploys

### Step 3 — Add your API key
1. In Railway dashboard, click your project
2. Go to "Variables" tab
3. Add: `ANTHROPIC_API_KEY` = your key from console.anthropic.com
4. Railway redeploys automatically

### Step 4 — Get your URL
Railway gives you a URL like `codex-app-production.up.railway.app`
Open it — Codex is live, AI works with no key needed from your side.

## Deploy to Render (Alternative, also free)
1. Go to render.com → New → Web Service
2. Connect your GitHub repo
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add env var: `ANTHROPIC_API_KEY`

## Run locally
```bash
npm install
ANTHROPIC_API_KEY=your-key node server.js
# Open http://localhost:3000
```

## File structure
```
codex-server/
  server.js          ← Express backend (proxies Claude API)
  package.json       ← Dependencies
  public/
    index.html       ← Your full Codex app
```

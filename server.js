const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Serve Codex HTML as the main page
app.use(express.static(path.join(__dirname, 'public')));

// Claude API proxy — key stays on server, never exposed to browser
app.post('/api/claude', async (req, res) => {
  if (!ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'API key not configured on server' });
  }

  try {
    const { messages, system, max_tokens } = req.body;

    const body = {
      model: 'claude-sonnet-4-20250514',
      max_tokens: max_tokens || 1000,
      messages
    };
    if (system) body.system = system;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'API error' });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasKey: !!ANTHROPIC_API_KEY,
    time: new Date().toISOString()
  });
});

// All other routes serve Codex
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('Codex server running on port ' + PORT);
  console.log('API key configured: ' + (!!ANTHROPIC_API_KEY ? 'YES' : 'NO — set ANTHROPIC_API_KEY env var'));
});

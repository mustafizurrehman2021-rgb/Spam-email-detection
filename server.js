// ─────────────────────────────────────────────
//  SpamShield AI  —  Backend Server (server.js)
//  BCA Final Year Project
// ─────────────────────────────────────────────

require('dotenv').config();
const express = require('express');
const fetch   = require('node-fetch');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Health Check ────────────────────────────
app.get('/api/health', (req, res) => {
  const keySet = !!process.env.ANTHROPIC_API_KEY &&
                 process.env.ANTHROPIC_API_KEY !== 'your_api_key_here';
  res.json({ status: 'ok', apiKeyConfigured: keySet });
});

// ── Spam Detection Endpoint ─────────────────
app.post('/api/analyze', async (req, res) => {

  const { sender, subject, body } = req.body;

  if (!subject && !body) {
    return res.status(400).json({ error: 'Please provide at least a subject or body.' });
  }

  if (!process.env.ANTHROPIC_API_KEY ||
      process.env.ANTHROPIC_API_KEY === 'your_api_key_here') {
    return res.status(500).json({
      error: 'API key not configured. Open the .env file and add your ANTHROPIC_API_KEY.'
    });
  }

  const prompt = `You are an expert spam email detection system. Analyze the following email and classify it.

Email Details:
Sender: ${sender || 'Unknown'}
Subject: ${subject || 'No subject'}
Body:
${body || '(No body)'}

Respond ONLY with a valid JSON object (no markdown, no backticks, no extra text) in exactly this format:
{
  "verdict": "spam" or "ham",
  "confidence": <integer 0-100>,
  "flags": [
    {"label": "<short signal name, max 4 words>", "type": "danger|warning|safe|info"}
  ],
  "explanation": "<2-3 sentence explanation mentioning specific signals found>"
}

Include 3-6 flags. Examples: "Urgency language", "Suspicious link", "Prize claim", "Known sender pattern", "Professional tone", "Unsubscribe option", "All-caps subject", "Typos present", "Request for credentials".`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `Anthropic API error: HTTP ${response.status}`);
    }

    const data   = await response.json();
    const text   = data.content.map(i => i.text || '').join('');
    const clean  = text.replace(/```json|```/g, '').trim();
    const result = JSON.parse(clean);

    res.json(result);

  } catch (err) {
    console.error('Analysis error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Start Server ────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════╗');
  console.log('  ║   SpamShield AI  —  Server Running   ║');
  console.log('  ╚══════════════════════════════════════╝');
  console.log('');
  console.log(`  Local:   http://localhost:${PORT}`);
  console.log('');
  console.log('  Press Ctrl+C to stop the server');
  console.log('');
});

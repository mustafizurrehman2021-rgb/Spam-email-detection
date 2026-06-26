// ──────────────────────────────────────────
//  SpamShield AI  —  Frontend (app.js)
//  BCA Final Year Project
// ──────────────────────────────────────────

// ── Sample Emails ────────────────────────
const SAMPLES = [
  {
    sender: 'winner@prizecentral.xyz',
    subject: 'CONGRATULATIONS! You have WON $1,000,000!!!',
    body: `Dear Lucky Winner,

CONGRATULATIONS!!! You have been selected as our GRAND PRIZE WINNER of ONE MILLION DOLLARS ($1,000,000)!

To claim your prize IMMEDIATELY, click the link below and enter your bank account details. This offer expires in 24 HOURS!

CLAIM NOW: http://totally-legit-prize.xyz/claim

Do NOT ignore this message. Act NOW before it's too late!!!

Your Lottery Board`
  },
  {
    sender: 'security@hdfc-alerts.net',
    subject: 'Urgent: Your account has been suspended',
    body: `Dear Customer,

We have detected suspicious activity on your bank account. Your account has been temporarily suspended for security reasons.

To restore access, please verify your credentials immediately:

http://hdfc-secure-login.net/verify

Provide your account number, password and OTP to unlock.

Failure to verify within 12 hours will result in permanent account closure.

HDFC Bank Security Team`
  },
  {
    sender: 'manager@company.com',
    subject: 'Team meeting rescheduled to Thursday',
    body: `Hi everyone,

Just a quick note — our weekly team sync has been moved from Wednesday to Thursday at 3:00 PM IST.

Agenda:
1. Project status updates
2. Q3 review
3. Planning for next sprint

Please update your calendars. The meeting link remains the same.

Thanks,
Rahul`
  },
  {
    sender: 'newsletter@medium.com',
    subject: 'Your weekly reading list is ready',
    body: `Hello,

Here are this week's top stories curated just for you:

1. The Future of Machine Learning in Healthcare
2. 10 Python Tips Every Developer Should Know
3. How to Build Scalable Microservices

Click on any story to read more. You are receiving this because you subscribed to our weekly digest.

To unsubscribe, click here.

The Medium Team`
  }
];

function loadSample(i) {
  document.getElementById('senderInput').value  = SAMPLES[i].sender;
  document.getElementById('subjectInput').value = SAMPLES[i].subject;
  document.getElementById('bodyInput').value    = SAMPLES[i].body;
}

function clearForm() {
  document.getElementById('senderInput').value  = '';
  document.getElementById('subjectInput').value = '';
  document.getElementById('bodyInput').value    = '';
  document.getElementById('resultArea').innerHTML = '';
}

// ── Stats & History ──────────────────────
let stats   = { total: 0, spam: 0, ham: 0 };
let history = [];

function updateStats() {
  document.getElementById('sTot').textContent  = stats.total;
  document.getElementById('sSpam').textContent = stats.spam;
  document.getElementById('sHam').textContent  = stats.ham;
  const rate = stats.total > 0 ? Math.round((stats.spam / stats.total) * 100) : 0;
  document.getElementById('sRate').textContent = rate + '%';
  drawChart();
}

function renderHistory() {
  const el = document.getElementById('histList');
  if (!history.length) {
    el.innerHTML = '<div class="empty-state">📭<br>No emails analyzed yet.<br>Paste an email on the left to begin.</div>';
    return;
  }
  el.innerHTML = history.slice().reverse().map(h => `
    <div class="hist-item">
      <div class="hist-dot ${h.verdict}"></div>
      <div class="hist-subject">${esc(h.subject || '(No subject)')}</div>
      <div class="hist-conf">${h.confidence}% ${h.verdict.toUpperCase()}</div>
    </div>
  `).join('');
}

// ── Donut Chart ──────────────────────────
function drawChart() {
  const canvas = document.getElementById('donutChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, r = 70, inner = 45;

  ctx.clearRect(0, 0, W, H);

  const total = stats.spam + stats.ham;

  if (total === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.arc(cx, cy, inner, Math.PI * 2, 0, true);
    ctx.fillStyle = '#e0e0dc';
    ctx.fill();
    ctx.fillStyle = '#888780';
    ctx.font = '12px Space Mono, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('No data', cx, cy);
    return;
  }

  const spamAngle = (stats.spam / total) * Math.PI * 2;
  const start = -Math.PI / 2;

  // Spam slice
  if (stats.spam > 0) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + spamAngle);
    ctx.arc(cx, cy, inner, start + spamAngle, start, true);
    ctx.closePath();
    ctx.fillStyle = '#e24b4a';
    ctx.fill();
  }

  // Ham slice
  if (stats.ham > 0) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start + spamAngle, start + Math.PI * 2);
    ctx.arc(cx, cy, inner, start + Math.PI * 2, start + spamAngle, true);
    ctx.closePath();
    ctx.fillStyle = '#639922';
    ctx.fill();
  }

  // Center text
  ctx.fillStyle = '#888780';
  ctx.font      = 'bold 18px Space Mono, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(total, cx, cy - 8);
  ctx.font = '10px Syne, sans-serif';
  ctx.fillText('total', cx, cy + 10);
}

// ── Helpers ──────────────────────────────
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function showError(msg) {
  document.getElementById('resultArea').innerHTML =
    `<div class="error-box">${esc(msg)}</div>`;
}

function showResult(r) {
  const isSpam = r.verdict === 'spam';

  const flagsHtml = (r.flags || []).map(f => {
    const cls = f.type === 'danger'  ? 'red'
              : f.type === 'warning' ? 'amber'
              : f.type === 'safe'    ? 'green'
              : 'gray';
    return `<span class="pill ${cls}">${esc(f.label)}</span>`;
  }).join('') || '<span class="pill gray">No strong signals</span>';

  document.getElementById('resultArea').innerHTML = `
    <div class="result-card">
      <div class="verdict-row">
        <div class="verdict-icon ${r.verdict}">${isSpam ? '🚨' : '✅'}</div>
        <div>
          <div class="verdict-label ${r.verdict}">
            ${isSpam ? 'SPAM DETECTED' : 'LEGITIMATE EMAIL'}
          </div>
          <div class="verdict-sub">
            ${isSpam
              ? 'This email appears to be spam or phishing'
              : 'This email appears to be genuine'}
          </div>
        </div>
      </div>

      <div class="conf-header">
        <span class="conf-label">Confidence Score</span>
        <span class="conf-value">${r.confidence}%</span>
      </div>
      <div class="conf-bar">
        <div class="conf-fill ${r.verdict}" style="width:${r.confidence}%"></div>
      </div>

      <div class="divider">
        <div class="conf-label">Detected Signals</div>
        <div class="flags-row">${flagsHtml}</div>
      </div>

      <div class="divider">
        <div class="conf-label">AI Analysis</div>
        <div class="explain">${esc(r.explanation || '')}</div>
      </div>
    </div>
  `;
}

// ── Analyze Email ────────────────────────
async function analyzeEmail() {
  const sender  = document.getElementById('senderInput').value.trim();
  const subject = document.getElementById('subjectInput').value.trim();
  const body    = document.getElementById('bodyInput').value.trim();

  if (!body && !subject) {
    showError('Please enter an email subject or body to analyze.');
    return;
  }

  const btn = document.getElementById('analyzeBtn');
  btn.disabled = true;
  btn.innerHTML = '<div class="spinner"></div> Analyzing...';

  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender, subject, body })
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.error || 'Server error');
    }

    stats.total++;
    if (result.verdict === 'spam') stats.spam++; else stats.ham++;
    updateStats();

    history.push({ subject, verdict: result.verdict, confidence: result.confidence });
    renderHistory();
    showResult(result);

  } catch (err) {
    showError('Analysis failed: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="8" stroke="white" stroke-width="1.5"/>
        <path d="m21 21-4.35-4.35" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      Analyze Email`;
  }
}

// Ctrl+Enter shortcut
document.getElementById('bodyInput').addEventListener('keydown', function(e) {
  if (e.ctrlKey && e.key === 'Enter') analyzeEmail();
});

// ── API Health Check ─────────────────────
async function checkHealth() {
  const bar  = document.getElementById('statusBar');
  const text = document.getElementById('statusText');
  try {
    const res  = await fetch('/api/health');
    const data = await res.json();
    if (data.apiKeyConfigured) {
      bar.className  = 'status-bar status-ok';
      text.textContent = '✓ Server running — API key configured. Ready to detect spam!';
    } else {
      bar.className  = 'status-bar status-error';
      text.textContent = '⚠ API key not set. Open the .env file and add your ANTHROPIC_API_KEY, then restart the server.';
    }
  } catch {
    bar.className  = 'status-bar status-error';
    text.textContent = '✗ Cannot connect to server. Make sure the server is running (npm start).';
  }
}

// Init
checkHealth();
drawChart();

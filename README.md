# SpamShield AI — Spam Email Detector
### BCA Final Year Project

AI-powered spam email detection using Node.js, Express, and the Anthropic Claude API.

---

## Project Structure

```
spamshield/
├── server.js          ← Backend server (Node.js + Express)
├── package.json       ← Project dependencies
├── .env               ← Your API key goes here (never share this!)
├── .gitignore
└── public/
    ├── index.html     ← Frontend UI
    ├── css/
    │   └── style.css  ← Stylesheet
    └── js/
        └── app.js     ← Frontend JavaScript
```

---

## Step-by-Step Setup Guide

### STEP 1 — Install Node.js

1. Go to https://nodejs.org
2. Download the **LTS version** (e.g. v20.x)
3. Install it (keep all default settings)
4. Verify installation — open a terminal and type:
   ```
   node --version
   npm --version
   ```
   Both should print a version number.

---

### STEP 2 — Get Your Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign up or log in
3. Click **"API Keys"** in the left sidebar
4. Click **"Create Key"** → copy the key (starts with `sk-ant-...`)

---

### STEP 3 — Open the Project in VS Code

1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select the `spamshield` folder
4. You should see all project files in the Explorer panel on the left

---

### STEP 4 — Add Your API Key

1. In VS Code, click on the `.env` file to open it
2. Replace `your_api_key_here` with your actual key:
   ```
   ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. Save the file (Ctrl+S)

---

### STEP 5 — Install Dependencies

1. In VS Code, open the Terminal:
   **View → Terminal** (or press Ctrl + `)
2. Make sure you are inside the `spamshield` folder
3. Run this command:
   ```
   npm install
   ```
4. Wait for it to finish. You will see a `node_modules` folder appear.

---

### STEP 6 — Start the Server

In the VS Code terminal, run:
```
npm start
```

You should see:
```
  ╔══════════════════════════════════════╗
  ║   SpamShield AI  —  Server Running   ║
  ╚══════════════════════════════════════╝

  Local:   http://localhost:3000
```

---

### STEP 7 — Open the App

1. Open your browser (Chrome / Edge / Firefox)
2. Go to: **http://localhost:3000**
3. The green status bar should say: "API key configured. Ready to detect spam!"

---

### STEP 8 — Test the App

1. Click any **sample button** (e.g. "Prize scam") to auto-fill a test email
2. Click **Analyze Email**
3. See the verdict, confidence score, detected signals, and AI explanation!

---

## How to Stop the Server

Press **Ctrl + C** in the VS Code terminal.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `npm: command not found` | Install Node.js from nodejs.org |
| Red status bar: "API key not set" | Check your `.env` file has the correct key |
| Red status bar: "Cannot connect to server" | Run `npm start` in the terminal |
| `Error: Cannot find module 'express'` | Run `npm install` again |
| Port 3000 already in use | Change `PORT=3001` in `.env` and restart |

---

## Technologies Used

| Technology | Purpose |
|-----------|---------|
| Node.js | JavaScript runtime (backend) |
| Express.js | Web server framework |
| dotenv | Loads API key from .env file |
| node-fetch | Makes HTTP requests to Anthropic API |
| HTML/CSS/JS | Frontend user interface |
| Anthropic Claude API | AI spam detection engine |

---

*BCA Final Year Project — SpamShield AI*

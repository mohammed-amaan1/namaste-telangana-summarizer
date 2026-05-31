# Namaste Telangana - Telugu News Summarization Assistant (Full Project)

This is a premium, high-fidelity GenAI editorial prototype designed for the newsroom of **Namaste Telangana** (నమస్తే తెలంగాణ). 

The application helps editors quickly ingest long-form Telugu news reports and synthesize them into multiple distribution-ready formats:
1. **Quick TL;DR (Telugu Summary)**: Natural Telugu summary optimized by Length and Tone.
2. **Core Story Highlights**: Staggered bullet points summarizing the article's facts.
3. **WhatsApp Web Share Broadcast**: Fully stylized text bubble with emojis and bold formatting ready to copy and share.
4. **Twitter/X Post Creator**: Dark-mode X mockup showing character counts and optimized hashtags.
5. **Mobile App Push Notification (Smartphone Mockup)**: A CSS-drawn smartphone screen depicting how the push notification banner will render to mobile subscribers.

---

## 🎨 Design Theme & Core Features
- **Aesthetic**: Modern glassmorphic Dark Mode with custom dynamic glowing background orbs.
- **Brand Identity**: Features the official Namaste Telangana Pink brand color (`#FE0175`).
- **Interactive Preset Loading**: Loads real-world Telugu news presets (IT hub expansions, State budgets, Bathukamma festivals) with an animated characters typing simulation.
- **Dynamic Animations**: Includes glowing vertical loading bars, word-by-word fade-in typing animations, and lock-screen slide-down notification wiggles.
- **Dual API/Simulation Pipeline**:
  - **Live Mode**: Directly requests `gemini-2.5-flash` client-side using a browser-configured Gemini API Key (stored safely in local `localStorage`).
  - **Demo Simulation Mode**: Pre-computes high-quality Telugu translations/summaries for presets if no API key is specified, allowing instant evaluation without API configuration.

---

## ⚡ Setup & Local Running

Since the application is built using standard native Web technologies (HTML5, Vanilla CSS, and ES Modules), running it is extremely simple and requires no heavy builds.

### Method 1: Double Click
Simply open the [index.html](file:///C:/Users/amaan/.gemini/antigravity/scratch/namaste-telangana-genai/index.html) file directly in any modern web browser.

### Method 2: Serve Locally
To simulate a real web server environment locally:
1. Open a terminal in the project directory:
   ```powershell
   cd "C:\Users\amaan\.gemini\antigravity\scratch\namaste-telangana-genai"
   ```
2. Run a simple static web server:
   ```bash
   npx serve .
   ```
3. Open `http://localhost:3000` in your web browser.

---

## 🚀 How to Deploy & Submit

To submit your proposal to the Namaste Telangana internship program, you need to provide a **GitHub Link** and a **Deployed Link**. Follow this step-by-step guide:

### Step 1: Create a GitHub Repository
1. Log in to your GitHub account and create a new public repository named `namaste-telangana-summarizer`.
2. Open a terminal in this project folder and initialize Git:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: Namaste Telangana GenAI News Summarizer Suite"
   ```
3. Link to your remote GitHub repo and push:
   ```powershell
   git remote add origin https://github.com/<YOUR_USERNAME>/namaste-telangana-summarizer.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to GitHub Pages (Free & Instant)
Since the project is entirely client-side, GitHub Pages can host it for free in seconds:
1. Go to your repository settings on GitHub.
2. Select **Pages** from the left sidebar.
3. Under **Build and deployment**, select **Deploy from a branch** and set the branch to `main` (folder `/root`).
4. Click **Save**. Within 1–2 minutes, your live URL will be active (e.g., `https://<YOUR_USERNAME>.github.io/namaste-telangana-summarizer/`).

*Alternatively, you can drag-and-drop this folder onto [Netlify](https://www.netlify.com/) or import the repository on [Vercel](https://vercel.com/) for instant serverless hosting.*

### Step 3: Submit the Form
Open the [Namaste Telangana Internship Submission Form](https://telanganatoday.com/) and provide:
- **Selected Prototype**: `Telugu News Summarization Assistant (Full Project)`
- **GitHub Repository Link**: `https://github.com/<YOUR_USERNAME>/namaste-telangana-summarizer`
- **Live Deployed Link**: `https://<YOUR_USERNAME>.github.io/namaste-telangana-summarizer/`
- **Brief Write-up**: Highlight the interactive mobile push notification mockup, word-by-word typing effect, and native Telugu Gemini API prompts.

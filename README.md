# FocusGuard — Product Showcase Web Project

Standalone, zero-dependency static web showcase for **FocusGuard** (`com.mobiconnect.focusguard`), designed with a modern futuristic glassmorphic aesthetic and Dark Aurora / Light Mindful theme switching.

## Project Structure
```text
focusguard-showcase/
├── index.html                   # Semantic multi-section showcase & interactive widgets
├── styles.css                   # Futuristic glassmorphism design system & responsive layouts
├── app.js                       # Interactive phone preview, Weekly/Monthly Insights, 3s breath pause, theme toggle
├── README.md                    # This guide
└── assets/
    ├── focusguard-logo.png      # App icon & favicon
    └── screenshots/
        └── README.txt           # Drop-in filenames for real app screenshots
```

## Replacing Placeholder Images with Real Screenshots
Drop PNG screenshots into `assets/screenshots/` with these exact names—the page automatically detects them and swaps out the placeholder frame with your screenshot:
- `today.png` — Today Dashboard
- `top-apps.png` — Most Used Today Bottom Sheet
- `insights.png` — Insights Weekly / Monthly Graph
- `apps-limits.png` — Apps & Daily Limits
- `focus-window.png` — Focus Sanctuary & Soundscapes
- `settings.png` — Settings & Privacy

## Preview Locally
Run any static server inside `focusguard-showcase/`:

```bash
cd focusguard-showcase
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser. *(Tip: serving over HTTP lets `assets/screenshots/*.png` auto-detection load cleanly across all browsers.)*

## Standalone Deployment
Because there is no build step or package manager lock-in, you can copy or push `focusguard-showcase/` to its own Git repository and host it directly on **GitHub Pages**, **Cloudflare Pages**, **Netlify**, or **Vercel**.

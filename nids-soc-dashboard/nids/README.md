# NIDS SOC Dashboard — Frontend

Network Intrusion Detection System using **Snort** and **Wireshark**.
Professional dark-themed SOC dashboard frontend. Flask-ready.

## Structure
```
nids/
├── templates/        # HTML pages (Jinja-ready)
│   ├── index.html       Dashboard
│   ├── monitoring.html  Live Monitoring
│   ├── packets.html     Packet Analysis
│   ├── alerts.html      Alerts & Logs
│   ├── about.html       About Project
│   └── login.html       Sign in
├── static/
│   ├── css/style.css
│   ├── js/app.js        Shared (clock, toasts, counters, sidebar)
│   └── js/dashboard.js  Charts + live feeds
└── app.py            Minimal Flask runner (optional)
```

## Run standalone (no backend)
Just open `templates/index.html` in a browser — all pages link relatively
and pull Bootstrap / Chart.js / Font Awesome / Google Fonts from CDNs.

## Run with Flask
```bash
pip install flask
python app.py
```
Then visit http://localhost:5000

To use Jinja-style routing instead of static links, replace `href="index.html"`
in the sidebar with `href="{{ url_for('dashboard') }}"` etc., and move
template files into Flask's `templates/` folder unchanged.

## Stack
- Bootstrap 5.3 · Chart.js 4.4 · Font Awesome 6.5
- Inter + JetBrains Mono (Google Fonts)
- Vanilla JS, no build step

## Features
Dashboard · Live alerts feed · Real-time traffic chart · Threat severity gauge ·
Attack vector pie · Suspicious IP table · Snort alert log · Live packet console
(Wireshark-style) · Bandwidth chart · Animated counters · Toast notifications ·
Glassmorphism cards · Neon green / red accents · Mobile responsive ·
Loader · Login page · About page · No watermarks.

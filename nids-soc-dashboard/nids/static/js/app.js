/* ===== NIDS Dashboard - Shared App JS ===== */
(function () {
  "use strict";

  // ---------- Loader ----------
  window.addEventListener("load", () => {
    const l = document.getElementById("loader");
    if (l) setTimeout(() => l.classList.add("hide"), 600);
  });

  // ---------- Sidebar toggle (mobile) ----------
  const sbToggle = document.getElementById("sbToggle");
  const sidebar = document.getElementById("sidebar");
  if (sbToggle && sidebar) {
    sbToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      sidebar.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 860 && sidebar.classList.contains("open") && !sidebar.contains(e.target)) {
        sidebar.classList.remove("open");
      }
    });
  }

  // ---------- Live clock ----------
  const clock = document.getElementById("liveClock");
  if (clock) {
    const tick = () => {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} UTC`;
    };
    tick(); setInterval(tick, 1000);
  }

  // ---------- Animated counters ----------
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const dec = el.dataset.dec ? parseInt(el.dataset.dec, 10) : 0;
    const dur = 1200;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = target * eased;
      el.textContent = dec ? v.toFixed(dec) : Math.floor(v).toLocaleString();
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = dec ? target.toFixed(dec) : target.toLocaleString();
    };
    requestAnimationFrame(step);
  });

  // ---------- Toast system ----------
  const stack = document.getElementById("toastStack");
  window.nidsToast = (title, msg) => {
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `
      <div class="ico"><i class="fa-solid fa-triangle-exclamation"></i></div>
      <div>
        <p class="t">${title}</p>
        <p class="m">${msg}</p>
      </div>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      setTimeout(() => el.remove(), 320);
    }, 4200);
  };

  // ---------- Sample dummy data ----------
  const ATTACKS = ["Port Scan", "SQL Injection", "DDoS", "Brute Force", "XSS", "Malware C2", "DNS Tunneling", "ARP Spoof", "Ping Sweep", "Reverse Shell"];
  const SEVS = ["crit", "high", "med", "low"];
  const SEV_LBL = { crit: "Critical", high: "High", med: "Medium", low: "Low" };
  const PROTO = ["TCP", "UDP", "ICMP", "HTTP", "HTTPS", "DNS", "SSH", "FTP"];
  const randIP = () => `${10 + (Math.random()*240|0)}.${Math.random()*255|0}.${Math.random()*255|0}.${Math.random()*255|0}`;
  const intIP = () => `192.168.${Math.random()*5|0}.${1+(Math.random()*254|0)}`;
  const pick = (a) => a[Math.random()*a.length|0];
  const pad2 = (n) => String(n).padStart(2, "0");
  const now = () => { const d = new Date(); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`; };
  window.NIDS_DATA = { ATTACKS, SEVS, SEV_LBL, PROTO, randIP, intIP, pick, now };

  // ---------- Search keyboard hint ----------
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      const s = document.querySelector(".topbar .search input");
      if (s) s.focus();
    }
  });

  // ---------- Chart.js defaults ----------
  if (window.Chart) {
    Chart.defaults.color = "#8b95a5";
    Chart.defaults.font.family = "'JetBrains Mono', monospace";
    Chart.defaults.font.size = 11;
    Chart.defaults.borderColor = "rgba(255,255,255,0.06)";
  }
})();

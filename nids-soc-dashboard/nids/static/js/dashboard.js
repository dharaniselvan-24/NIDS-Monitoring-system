/* ===== NIDS Dashboard page logic ===== */
(function () {
  if (!window.Chart) return;
  const D = window.NIDS_DATA;

  // ---------- Traffic chart ----------
  const tCtx = document.getElementById("trafficChart");
  if (tCtx) {
    const labels = Array.from({ length: 30 }, (_, i) => `${i}s`);
    const inboundData = Array.from({ length: 30 }, () => 200 + Math.random() * 800);
    const outboundData = Array.from({ length: 30 }, () => 150 + Math.random() * 600);
    const malicious = Array.from({ length: 30 }, () => Math.random() * 120);

    const grad = (ctx, color) => {
      const g = ctx.createLinearGradient(0, 0, 0, 300);
      g.addColorStop(0, color.replace("ALPHA", "0.35"));
      g.addColorStop(1, color.replace("ALPHA", "0"));
      return g;
    };

    const chart = new Chart(tCtx, {
      type: "line",
      data: {
        labels,
        datasets: [
          { label: "Inbound (Kb/s)", data: inboundData, borderColor: "#00ff9c", backgroundColor: (c) => grad(c.chart.ctx, "rgba(0,255,156,ALPHA)"), tension: 0.4, fill: true, borderWidth: 2, pointRadius: 0 },
          { label: "Outbound (Kb/s)", data: outboundData, borderColor: "#4ea8ff", backgroundColor: (c) => grad(c.chart.ctx, "rgba(78,168,255,ALPHA)"), tension: 0.4, fill: true, borderWidth: 2, pointRadius: 0 },
          { label: "Malicious", data: malicious, borderColor: "#ff3b5c", backgroundColor: (c) => grad(c.chart.ctx, "rgba(255,59,92,ALPHA)"), tension: 0.4, fill: true, borderWidth: 2, pointRadius: 0 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: "bottom", labels: { boxWidth: 10, padding: 14 } } },
        scales: {
          x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8 } },
          y: { grid: { color: "rgba(255,255,255,0.04)" }, beginAtZero: true },
        },
        interaction: { mode: "index", intersect: false },
      },
    });

    setInterval(() => {
      chart.data.datasets.forEach((d, i) => {
        d.data.shift();
        const base = [800, 600, 120][i];
        const min = [200, 150, 0][i];
        d.data.push(min + Math.random() * base);
      });
      chart.update("none");
    }, 2200);
  }

  // ---------- Attack type doughnut ----------
  const aCtx = document.getElementById("attackChart");
  if (aCtx) {
    new Chart(aCtx, {
      type: "doughnut",
      data: {
        labels: ["DDoS", "Port Scan", "Brute Force", "SQLi", "Malware", "Other"],
        datasets: [{
          data: [34, 22, 18, 12, 9, 5],
          backgroundColor: ["#ff3b5c", "#ffb547", "#4ea8ff", "#b18bff", "#00ff9c", "#5b6473"],
          borderColor: "#0b0f14", borderWidth: 3,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: "68%",
        plugins: { legend: { position: "right", labels: { boxWidth: 10, padding: 12 } } },
      },
    });
  }

  // ---------- Protocol bars ----------
  const pCtx = document.getElementById("protoChart");
  if (pCtx) {
    new Chart(pCtx, {
      type: "bar",
      data: {
        labels: ["TCP", "UDP", "HTTP", "HTTPS", "DNS", "SSH", "ICMP", "FTP"],
        datasets: [{
          data: [4820, 2310, 1890, 3420, 1230, 410, 280, 110],
          backgroundColor: "rgba(0,255,156,0.3)",
          borderColor: "#00ff9c", borderWidth: 1, borderRadius: 6, barThickness: 22,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false, indexAxis: "y",
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: "rgba(255,255,255,0.04)" } },
          y: { grid: { display: false } },
        },
      },
    });
  }

  // ---------- Bandwidth (packet analysis page) ----------
  const bCtx = document.getElementById("bwChart");
  if (bCtx) {
    const labels = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2,"0")}:00`);
    new Chart(bCtx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          { label: "Allowed", data: labels.map(() => 200 + Math.random() * 800), backgroundColor: "rgba(0,255,156,0.55)", borderRadius: 4, stack: "s1" },
          { label: "Blocked", data: labels.map(() => Math.random() * 180), backgroundColor: "rgba(255,59,92,0.7)", borderRadius: 4, stack: "s1" },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: "bottom", labels: { boxWidth: 10 } } },
        scales: { x: { grid: { display: false }, stacked: true }, y: { grid: { color: "rgba(255,255,255,0.04)" }, stacked: true } },
      },
    });
  }

  // ---------- Severity timeline (alerts page) ----------
  const sCtx = document.getElementById("sevChart");
  if (sCtx) {
    const labels = Array.from({ length: 12 }, (_, i) => `${i*2}h`);
    new Chart(sCtx, {
      type: "line",
      data: {
        labels,
        datasets: [
          { label: "Critical", data: labels.map(() => Math.random()*20), borderColor: "#ff3b5c", backgroundColor: "rgba(255,59,92,0.1)", tension: 0.4, fill: true, borderWidth: 2, pointRadius: 0 },
          { label: "High", data: labels.map(() => Math.random()*40), borderColor: "#ff8a3d", backgroundColor: "rgba(255,138,61,0.08)", tension: 0.4, fill: true, borderWidth: 2, pointRadius: 0 },
          { label: "Medium", data: labels.map(() => Math.random()*60), borderColor: "#ffb547", backgroundColor: "rgba(255,181,71,0.08)", tension: 0.4, fill: true, borderWidth: 2, pointRadius: 0 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: "bottom", labels: { boxWidth: 10 } } },
        scales: { x: { grid: { display: false } }, y: { grid: { color: "rgba(255,255,255,0.04)" }, beginAtZero: true } },
      },
    });
  }

  // ---------- Live alert feed ----------
  const feed = document.getElementById("alertFeed");
  if (feed) {
    const messages = [
      ["crit", "fa-triangle-exclamation", "SYN Flood detected", "DDoS"],
      ["crit", "fa-shield-virus", "Possible SQL Injection", "SQLi"],
      ["med", "fa-key", "Multiple failed SSH logins", "Brute Force"],
      ["low", "fa-magnifying-glass", "Port scan from external host", "Recon"],
      ["med", "fa-bug", "Malformed DNS query", "DNS Tunnel"],
      ["crit", "fa-skull-crossbones", "Reverse shell payload signature", "Malware"],
      ["low", "fa-file-shield", "Suspicious user-agent string", "Recon"],
    ];
    const addAlert = () => {
      const [sev, ico, title, atk] = D.pick(messages);
      const row = document.createElement("div");
      row.className = "alert-row new";
      row.innerHTML = `
        <div class="ico ${sev}"><i class="fa-solid ${ico}"></i></div>
        <div>
          <div class="title">${title}</div>
          <div class="meta">
            <span><i class="fa-solid fa-location-arrow"></i> ${D.randIP()}</span>
            <span><i class="fa-solid fa-bullseye"></i> ${D.intIP()}</span>
            <span class="atk">${atk}</span>
          </div>
        </div>
        <div class="ts">${D.now()}</div>`;
      feed.prepend(row);
      while (feed.children.length > 12) feed.removeChild(feed.lastChild);
      if (sev === "crit" && window.nidsToast) {
        window.nidsToast(`${title}`, `Source ${D.randIP()} flagged as critical threat.`);
      }
    };
    for (let i = 0; i < 6; i++) addAlert();
    setInterval(addAlert, 5500);
  }

  // ---------- Live packet console ----------
  const con = document.getElementById("pktConsole");
  if (con) {
    const counter = document.getElementById("pktCount");
    let n = 18472;
    const pktLines = [
      "[**] [1:2100498:7] GPL ATTACK_RESPONSE id check returned root [**]",
      "TCP 192.168.1.4:443 -> 51.83.21.4:51234 [ACK] Seq=1 Win=64240 Len=0",
      "[**] [1:2002910:5] ET POLICY Suspicious User-Agent [**]",
      "HTTP GET /admin/login.php from 203.45.12.88",
      "DNS query: malicious-c2.darkweb.tld type=A",
      "[**] [1:2008581:3] ET SCAN NMAP -sS window 1024 [**]",
      "TLS handshake 192.168.1.12 -> 142.250.190.78:443",
      "ICMP echo request 10.0.0.5 -> 8.8.8.8 (sweep)",
    ];
    const protos = ["TCP", "UDP", "HTTP", "DNS", "TLS"];
    const addLine = () => {
      const row = document.createElement("div");
      const rand = Math.random();
      const cls = rand < 0.15 ? "alert" : rand < 0.7 ? "" : "ok";
      const ln = D.pick(pktLines);
      row.className = `row ${cls}`;
      row.innerHTML = `
        <span class="t">${D.now()}</span>
        <span class="pr">${D.pick(protos)}</span>
        <span class="src">${Math.random() < 0.5 ? D.randIP() : D.intIP()}</span>
        <span style="color:#5b6473;">→</span>
        <span class="dst">${D.intIP()}</span>
        <span class="ln">${ln}</span>`;
      con.appendChild(row);
      while (con.children.length > 80) con.removeChild(con.firstChild);
      con.scrollTop = con.scrollHeight;
      n += 1 + (Math.random()*4|0);
      if (counter) counter.textContent = n.toLocaleString();
    };
    for (let i = 0; i < 18; i++) addLine();
    setInterval(addLine, 900);
  }
})();

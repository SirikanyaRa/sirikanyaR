(function () {
  "use strict";

  // Synthetic data only: no employer, customer, or partner information.
  var weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"];
  var delivered = [8200, 8900, 8600, 9400, 9800, 9500, 10300, 10900, 10600, 11500, 11900, 12400];
  var defectRate = [4.8, 4.5, 4.9, 4.1, 3.8, 3.9, 3.2, 2.9, 3.1, 2.5, 2.3, 2.1];
  var onTime = [86, 88, 85, 89, 91, 90, 93, 94, 93, 95, 96, 97];
  var costPer1k = [14.2, 13.9, 14.1, 13.4, 13.0, 13.1, 12.4, 12.0, 12.1, 11.3, 10.9, 10.4];
  var turnaround = [9.0, 8.5, 8.8, 8.0, 7.5, 7.6, 7.0, 6.5, 6.6, 6.0, 5.6, 5.2];

  var vendors = [
    { name: "Vendor A", coverage: 97.4, quality: 98.2, timeliness: 94.0 },
    { name: "Vendor B", coverage: 93.1, quality: 96.4, timeliness: 88.5 },
    { name: "Vendor C", coverage: 96.0, quality: 94.8, timeliness: 91.2 },
    { name: "Vendor D", coverage: 89.7, quality: 97.5, timeliness: 85.3 }
  ];

  var targets = { coverage: 95, quality: 97, timeliness: 90 };

  function last(a) { return a[a.length - 1]; }
  function first(a) { return a[0]; }
  function fmt(n) { return n.toLocaleString("en-US"); }

  function renderKpis() {
    var kpis = [
      {
        label: "Records delivered (W12)",
        value: fmt(last(delivered)),
        delta: "+" + Math.round(((last(delivered) - first(delivered)) / first(delivered)) * 100) + "% vs W1",
        good: true
      },
      {
        label: "Defect rate (W12)",
        value: last(defectRate).toFixed(1) + "%",
        delta: (last(defectRate) - first(defectRate)).toFixed(1) + " pts vs W1",
        good: true
      },
      {
        label: "On-time delivery (W12)",
        value: last(onTime) + "%",
        delta: "+" + (last(onTime) - first(onTime)) + " pts vs W1",
        good: true
      },
      {
        label: "Cost per 1,000 records (W12)",
        value: "$" + last(costPer1k).toFixed(1),
        delta: Math.round(((last(costPer1k) - first(costPer1k)) / first(costPer1k)) * 100) + "% vs W1",
        good: true
      },
      {
        label: "Median turnaround (W12)",
        value: last(turnaround).toFixed(1) + " days",
        delta: (last(turnaround) - first(turnaround)).toFixed(1) + " days vs W1",
        good: true
      }
    ];

    document.getElementById("kpis").innerHTML = kpis.map(function (k) {
      return '<div class="kpi"><div class="label">' + k.label + '</div>' +
        '<div class="value">' + k.value + '</div>' +
        '<div class="delta ' + (k.good ? "good" : "bad") + '">' + k.delta + "</div></div>";
    }).join("");
  }

  function renderBars(targetId, series, step, color, label, unit) {
    var w = 520, h = 240, pad = { l: 44, r: 10, t: 12, b: 28 };
    var max = Math.ceil(Math.max.apply(null, series) / step) * step;
    var bw = (w - pad.l - pad.r) / series.length;
    var svg = ['<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="11">'];

    for (var g = 0; g <= 4; g++) {
      var v = (max / 4) * g;
      var y = h - pad.b - (v / max) * (h - pad.t - pad.b);
      svg.push('<line x1="' + pad.l + '" x2="' + (w - pad.r) + '" y1="' + y + '" y2="' + y + '" stroke="#e2e8f0"/>');
      svg.push('<text x="' + (pad.l - 6) + '" y="' + (y + 4) + '" text-anchor="end" fill="#475569">' + fmt(Math.round(v * 10) / 10) + "</text>");
    }
    series.forEach(function (d, i) {
      var bh = (d / max) * (h - pad.t - pad.b);
      var x = pad.l + i * bw + 4;
      svg.push('<rect x="' + x + '" y="' + (h - pad.b - bh) + '" width="' + (bw - 8) + '" height="' + bh + '" rx="3" fill="' + color + '"><title>' + weeks[i] + ": " + fmt(d) + " " + unit + "</title></rect>");
      svg.push('<text x="' + (x + (bw - 8) / 2) + '" y="' + (h - 10) + '" text-anchor="middle" fill="#475569">' + weeks[i] + "</text>");
    });
    svg.push("</svg>");
    document.getElementById(targetId).innerHTML = svg.join("");
  }

  function renderQuality() {
    var w = 520, h = 240, pad = { l: 40, r: 12, t: 12, b: 28 };
    var svg = ['<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="11">'];

    // Both series share a 0-100 scale so the gap between defects and on-time stays honest.
    function x(i) { return pad.l + (i * (w - pad.l - pad.r)) / (weeks.length - 1); }
    function y(v) { return h - pad.b - (v / 100) * (h - pad.t - pad.b); }

    [0, 25, 50, 75, 100].forEach(function (v) {
      svg.push('<line x1="' + pad.l + '" x2="' + (w - pad.r) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e2e8f0"/>');
      svg.push('<text x="' + (pad.l - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" fill="#475569">' + v + "</text>");
    });

    function line(series, color) {
      var pts = series.map(function (v, i) { return x(i) + "," + y(v); }).join(" ");
      svg.push('<polyline fill="none" stroke="' + color + '" stroke-width="2.5" points="' + pts + '"/>');
      series.forEach(function (v, i) {
        svg.push('<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" fill="' + color + '"><title>' + weeks[i] + ": " + v + "%</title></circle>");
      });
    }
    line(defectRate, "#dc2626");
    line(onTime, "#1d4ed8");

    weeks.forEach(function (wk, i) {
      svg.push('<text x="' + x(i) + '" y="' + (h - 10) + '" text-anchor="middle" fill="#475569">' + wk + "</text>");
    });
    svg.push("</svg>");
    document.getElementById("chart-quality").innerHTML = svg.join("");
  }

  function status(v) {
    var misses = 0;
    if (v.coverage < targets.coverage) misses++;
    if (v.quality < targets.quality) misses++;
    if (v.timeliness < targets.timeliness) misses++;
    if (misses === 0) return { cls: "ok", text: "On target" };
    if (misses === 1) return { cls: "watch", text: "Watch" };
    return { cls: "risk", text: "At risk" };
  }

  function renderVendors() {
    var key = document.getElementById("sort").value;
    var rows = vendors.slice().sort(function (a, b) { return b[key] - a[key]; });
    document.querySelector("#vendors tbody").innerHTML = rows.map(function (v) {
      var s = status(v);
      return "<tr><td>" + v.name + "</td><td>" + v.coverage.toFixed(1) + "%</td><td>" +
        v.quality.toFixed(1) + "%</td><td>" + v.timeliness.toFixed(1) + '%</td><td><span class="pill ' +
        s.cls + '">' + s.text + "</span></td></tr>";
    }).join("");
  }

  renderKpis();
  renderBars("chart-throughput", delivered, 2000, "#1d4ed8", "Records delivered", "records");
  renderBars("chart-cost", costPer1k, 4, "#0f766e", "Cost per 1,000 records", "USD per 1,000 records");
  renderBars("chart-turnaround", turnaround, 4, "#7c3aed", "Median turnaround", "days");
  renderQuality();
  renderVendors();
  document.getElementById("sort").addEventListener("change", renderVendors);
  document.getElementById("year").textContent = new Date().getFullYear();
})();

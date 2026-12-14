// tutorrd — small helpers shared by every class page

// 1) "Show answer" buttons in Check Yourself sections
document.querySelectorAll(".reveal").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var ans = btn.nextElementSibling;
    var showing = ans.classList.toggle("show");
    btn.textContent = showing ? "Hide answer" : "Show answer";
  });
});

// 2) Energy chart practice (Physics page only)
//    Students fill in every box first. "Show solution" unlocks only after
//    every box has an answer and they've pressed "Check my answers".
(function () {
  var form = document.getElementById("energy-calc");
  if (!form) return;

  var g = 10; // same value our class uses (m/s^2)
  var chartEl = document.getElementById("calc-chart");
  var msg = document.getElementById("calc-msg");
  var checkBtn = document.getElementById("calc-check");
  var solBtn = document.getElementById("calc-solution");
  var ROWS = [
    { key: "gpe", label: "GPE (J)" },
    { key: "ke", label: "KE (J)" },
    { key: "me", label: "ME (J)" },
    { key: "v", label: "speed (m/s)" }
  ];
  var solution = null; // [{gpe, ke, me, v, reachable}]

  function fmt(n) {
    var r = Math.round(n * 10) / 10;
    return r.toLocaleString();
  }

  function isNoAnswer(text) {
    return /^(x|no|n\/a|na|can'?t|cannot|-)$/i.test(text.trim());
  }

  function close(student, correct) {
    var n = parseFloat(student.replace(/,/g, ""));
    if (isNaN(n)) return false;
    return Math.abs(n - correct) <= Math.max(0.5, Math.abs(correct) * 0.02);
  }

  function makeChart() {
    var m = parseFloat(form.mass.value);
    var h0 = parseFloat(form.h0.value);
    var v0 = parseFloat(form.v0.value) || 0;
    var points = form.points.value.split(",")
      .map(function (x) { return parseFloat(x); })
      .filter(function (n) { return !isNaN(n); });

    solBtn.disabled = true;
    if (!(m > 0) || isNaN(h0)) {
      chartEl.innerHTML = "";
      solution = null;
      msg.textContent = "Enter a mass and a starting height first.";
      return;
    }

    var me = m * g * h0 + 0.5 * m * v0 * v0;
    var cols = [{ label: "Start (" + h0 + " m)", h: h0 }].concat(
      points.map(function (h) { return { label: h + " m", h: h }; })
    );
    solution = cols.map(function (c) {
      var gpe = m * g * c.h;
      var ke = me - gpe;
      var ok = ke >= -1e-9;
      return { gpe: gpe, ke: Math.max(ke, 0), me: me, v: Math.sqrt(2 * Math.max(ke, 0) / m), reachable: ok };
    });

    var html = "<table class='chart practice'><tr><th></th>" +
      cols.map(function (c) { return "<th>" + c.label + "</th>"; }).join("") + "</tr>";
    ROWS.forEach(function (row) {
      html += "<tr><td class='rowhead'>" + row.label + "</td>";
      cols.forEach(function (c, i) {
        html += "<td><input type='text' inputmode='decimal' data-row='" + row.key + "' data-col='" + i + "' aria-label='" + row.label + " at " + c.label + "'><div class='sol'></div></td>";
      });
      html += "</tr>";
    });
    html += "</table>";
    chartEl.innerHTML = html;
    msg.innerHTML = "Fill in every box, then press <b>Check my answers</b>. If it can't reach a height, type <b>x</b> in that column's KE and speed boxes.";

    chartEl.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", function () {
        inp.classList.remove("right", "wrong");
        solBtn.disabled = true; // changing an answer means checking again
      });
    });
  }

  function check() {
    if (!solution) return;
    var inputs = chartEl.querySelectorAll("input");
    var empty = 0, right = 0;
    inputs.forEach(function (inp) {
      var text = inp.value.trim();
      inp.classList.remove("right", "wrong");
      if (!text) { empty++; return; }
      var s = solution[+inp.dataset.col];
      var key = inp.dataset.row;
      var ok;
      if (!s.reachable && (key === "ke" || key === "v")) ok = isNoAnswer(text);
      else ok = close(text, s[key]);
      inp.classList.add(ok ? "right" : "wrong");
      if (ok) right++;
    });

    if (empty) {
      solBtn.disabled = true;
      msg.innerHTML = "You still have <b>" + empty + "</b> empty box" + (empty === 1 ? "" : "es") + ". Give every box a try first. The solution unlocks once they're all filled in.";
      return;
    }
    solBtn.disabled = false;
    msg.innerHTML = right === inputs.length
      ? "🎉 All <b>" + right + "</b> correct! Nice work."
      : "<b>" + right + " of " + inputs.length + "</b> correct. Red boxes are off. Try fixing them, or press <b>Show solution</b>.";
  }

  function showSolution() {
    if (solBtn.disabled || !solution) return;
    chartEl.querySelectorAll("input").forEach(function (inp) {
      var s = solution[+inp.dataset.col];
      var key = inp.dataset.row;
      var ans = (!s.reachable && (key === "ke" || key === "v")) ? "can't reach" : fmt(s[key]);
      inp.nextElementSibling.textContent = "✓ " + ans;
    });
    msg.innerHTML = "Solution shown under each box. Tip: ME stays the same in every column, and KE = ME − GPE.";
  }

  document.getElementById("calc-make").addEventListener("click", makeChart);
  checkBtn.addEventListener("click", check);
  solBtn.addEventListener("click", showSolution);
  makeChart();
})();

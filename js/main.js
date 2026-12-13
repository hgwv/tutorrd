// tutorrd — small helpers shared by every class page

// 1) "Show answer" buttons in Check Yourself sections
document.querySelectorAll(".reveal").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var ans = btn.nextElementSibling;
    var showing = ans.classList.toggle("show");
    btn.textContent = showing ? "Hide answer" : "Show answer";
  });
});

// 2) Energy chart calculator (Physics page only)
(function () {
  var form = document.getElementById("energy-calc");
  if (!form) return;

  var g = 10; // same value our class uses (m/s^2)

  function fmt(n) {
    if (!isFinite(n)) return "—";
    var r = Math.round(n * 10) / 10;
    return r.toLocaleString();
  }

  function run() {
    var m = parseFloat(form.mass.value);
    var h0 = parseFloat(form.h0.value);
    var v0 = parseFloat(form.v0.value) || 0;
    var points = form.points.value
      .split(",")
      .map(function (s) { return parseFloat(s); })
      .filter(function (n) { return !isNaN(n); });

    var out = document.getElementById("calc-out");
    if (!(m > 0) || isNaN(h0)) {
      out.innerHTML = "<p class='calc-note'>Enter a mass and a starting height.</p>";
      return;
    }

    var me = m * g * h0 + 0.5 * m * v0 * v0;
    var cols = [{ label: "Start (" + h0 + " m)", h: h0 }].concat(
      points.map(function (h) { return { label: h + " m", h: h }; })
    );

    var head = "<tr><th></th>" + cols.map(function (c) { return "<th>" + c.label + "</th>"; }).join("") + "</tr>";
    var gpeRow = "<tr><td class='rowhead'>GPE (J)</td>";
    var keRow = "<tr><td class='rowhead'>KE (J)</td>";
    var meRow = "<tr><td class='rowhead'>ME (J)</td>";
    var vRow = "<tr><td class='rowhead'>speed (m/s)</td>";
    var blocked = [];

    cols.forEach(function (c) {
      var gpe = m * g * c.h;
      var ke = me - gpe;
      if (ke < -1e-9) {
        blocked.push(c.h);
        gpeRow += "<td class='bad'>" + fmt(gpe) + "</td>";
        keRow += "<td class='bad'>can't reach</td>";
        meRow += "<td>" + fmt(me) + "</td>";
        vRow += "<td class='bad'>—</td>";
      } else {
        gpeRow += "<td>" + fmt(gpe) + "</td>";
        keRow += "<td>" + fmt(ke) + "</td>";
        meRow += "<td>" + fmt(me) + "</td>";
        vRow += "<td>" + fmt(Math.sqrt((2 * Math.max(ke, 0)) / m)) + "</td>";
      }
    });

    var maxH = me / (m * g);
    var html =
      "<table class='chart'>" + head + gpeRow + "</tr>" + keRow + "</tr>" + meRow + "</tr>" + vRow + "</tr></table>" +
      "<p class='calc-note'>ME stays at <b>" + fmt(me) + " J</b> the whole time (no friction). " +
      "Highest point it could ever reach: <b>" + fmt(maxH) + " m</b>.";
    if (blocked.length) {
      html += " It does <b>not</b> have enough energy to reach " + blocked.join(" m, ") + " m.";
    }
    html += "</p>";
    out.innerHTML = html;
  }

  form.addEventListener("input", run);
  run();
})();

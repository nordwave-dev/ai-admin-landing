(function () {
  "use strict";
  var LAUNCH = 29900, MONTHLY = 3900, RECOVER = 0.7, DAYS = 30;
  function $(id) { return document.getElementById(id); }
  var fmt = function (n) { return Math.round(n).toLocaleString("ru-RU"); };
  var rub = function (n) { return fmt(n) + "\u00a0₽"; };
  var inp = { day: $("c-day"), off: $("c-off"), check: $("c-check"), conv: $("c-conv") };
  if (!inp.day) return;
  function calc(day, offPct, check, convPct) {
    var missed = day * DAYS * offPct / 100;
    var lost = missed * convPct / 100 * check;
    var back = lost * RECOVER;
    var net = back - MONTHLY;
    return { missed: missed, lost: lost, back: back, net: net, days: net > 0 ? LAUNCH / net * DAYS : null };
  }
  function render() {
    var d = +inp.day.value, o = +inp.off.value, c = +inp.check.value, v = +inp.conv.value;
    $("o-day").textContent = fmt(d);
    $("o-off").textContent = o + "%";
    $("o-check").textContent = rub(c);
    $("o-conv").textContent = v + "%";
    var r = calc(d, o, c, v);
    $("r-missed").textContent = "≈ " + fmt(r.missed);
    $("r-lost").textContent = rub(r.lost);
    $("r-back").textContent = rub(r.back);
    $("r-net").textContent = (r.net >= 0 ? "+" : "−") + rub(Math.abs(r.net)) + "/мес";
    var pay = $("r-pay"), note = $("r-pay-note");
    if (r.days === null) { pay.textContent = "не окупится"; note.textContent = "при таких цифрах потери меньше стоимости сопровождения — бот вам пока не нужен"; }
    else if (r.days < 1) { pay.textContent = "меньше суток"; note.textContent = "выручка, возвращённая ботом, покрывает запуск"; }
    else if (r.days <= 45) { pay.textContent = "≈ " + Math.round(r.days) + " дн."; note.textContent = "по выручке, с учётом платы за сопровождение"; }
    else { var m = r.days / DAYS; pay.textContent = "≈ " + (Math.round(m * 10) / 10).toLocaleString("ru-RU") + " мес."; note.textContent = "по выручке, с учётом платы за сопровождение"; }
  }
  Object.keys(inp).forEach(function (k) { inp[k].addEventListener("input", render); });
  render();
  window.__ADMINBOT_CALC = calc; // для автотеста
})();

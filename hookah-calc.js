(function () {
  "use strict";
  var PRICE = 2490, DAYS = 30;
  function $(id) { return document.getElementById(id); }
  var fmt = function (n) { return Math.round(n).toLocaleString("ru-RU"); };
  var rub = function (n) { return fmt(n) + "\u00a0₽"; };
  var inp = { day: $("h-day"), gram: $("h-gram"), price: $("h-price"), pct: $("h-pct") };
  if (!inp.day) return;
  function calc(day, gram, price100, pct) {
    var used = day * gram * DAYS;            // г табака в месяц по кассе
    var lostG = used * pct / 100;            // г «ушло» без учёта
    var lost = lostG / 100 * price100;       // ₽ себестоимости в месяц
    var bowls = gram > 0 ? lostG / gram : 0; // эквивалент непробитых чаш
    return { used: used, lostG: lostG, lost: lost, bowls: bowls, net: lost - PRICE, ratio: lost / PRICE };
  }
  function render() {
    var d = +inp.day.value, g = +inp.gram.value, p = +inp.price.value, q = +inp.pct.value;
    $("ho-day").textContent = fmt(d);
    $("ho-gram").textContent = g + " г";
    $("ho-price").textContent = rub(p);
    $("ho-pct").textContent = q + "%";
    var r = calc(d, g, p, q);
    $("hr-used").textContent = (Math.round(r.used / 100) / 10).toLocaleString("ru-RU") + "\u00a0кг";
    $("hr-lostg").textContent = "≈ " + fmt(r.lostG) + " г";
    $("hr-bowls").textContent = "≈ " + fmt(r.bowls) + " чаш в месяц без учёта";
    $("hr-lost").textContent = rub(r.lost) + "/мес";
    var v = $("hr-verdict"), n = $("hr-verdict-note");
    if (r.net <= 0) { v.textContent = "не окупится"; n.textContent = "при таких цифрах потери по табаку меньше подписки — сервис вам пока не нужен"; }
    else { v.textContent = "+" + rub(r.net) + "/мес"; n.textContent = "потери минус подписка 2 490 ₽ (если учёт закроет недостачу полностью)"; }
  }
  Object.keys(inp).forEach(function (k) { inp[k].addEventListener("input", render); });
  render();
  window.__HOOKAH_CALC = calc; // для автотеста
})();

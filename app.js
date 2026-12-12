(function () {
  "use strict";
  var cfg = window.ADMINBOT_CONFIG || {};
  var BOT = cfg.BOT_URL || "https://t.me/BOT_USERNAME";
  var CONTACT = cfg.CONTACT_URL || BOT;
  document.querySelectorAll("[data-bot-link]").forEach(function (a) { a.href = BOT; });
  document.querySelectorAll("[data-contact-link]").forEach(function (a) { a.href = CONTACT; });
  if (cfg.BRAND) document.querySelectorAll("[data-brand]").forEach(function (el) { el.textContent = cfg.BRAND; });
  var y = document.getElementById("year"); if (y) y.textContent = String(new Date().getFullYear());

  // Сценарии взяты из реальных ответов демо-бота (h1-mvp, rule-based режим)
  var SCRIPTS = {
    beauty: [
      ["u", "Сколько стоит окрашивание на длинные волосы?"],
      ["b", "Окрашивание в один тон — 3 500–5 500 ₽\n• Длинные волосы: 5 500 ₽\nДлительность: ~120 мин\nЦена с материалом.\n\nЗаписать вас?"],
      ["k", ["📅 Записаться", "💰 Весь прайс"]],
      ["u", "Да, к Анне в субботу"],
      ["b", "Ближайшие окна у Анны:\nсб 11:00 · сб 13:30 · сб 16:00\nКак к вам обращаться?"],
      ["u", "Мария, +7 900 123-45-67"],
      ["b", "✅ Готово! Вы записаны: окрашивание, сб 13:30. Администратор подтвердит запись."],
      ["n", "📨 Администратору в Telegram:\nОкрашивание · длинные · Анна · сб 13:30 · 5 500 ₽ · Мария"]
    ],
    auto: [
      ["u", "Сколько стоит переобуться? R17"],
      ["b", "Шиномонтаж (комплект 4 колеса):\n• R13–R15: 2 400 ₽\n• R16–R17: 2 800 ₽\n• R18–R19: 3 400 ₽\n\nЗаписать вас?"],
      ["k", ["📅 Записаться"]],
      ["u", "Запишите. Kia Rio 2017"],
      ["b", "Ближайшие свободные окна:\nпн 10:00 · пн 12:00 · вт 09:00"],
      ["u", "А гарантия на работу есть?"],
      ["b", "Да, гарантия на работы 6 месяцев.\nПродолжим запись 👇"],
      ["n", "📨 Администратору: Шиномонтаж R16–R17 · Kia Rio 2017 · пн 10:00 · 2 800 ₽"]
    ],
    dental: [
      ["u", "Сколько стоит вылечить кариес? И это больно?"],
      ["b", "Лечение кариеса с пломбой — 4 500–7 500 ₽. Точная стоимость — после осмотра и снимка.\nЛечение проходит под местной анестезией — большинство пациентов ничего не чувствуют."],
      ["k", ["📅 Записаться", "❓ Частые вопросы"]],
      ["u", "Хочу записаться к терапевту"],
      ["b", "К кому записать?\nИрина Сергеевна · терапевт\nЛюбой свободный"],
      ["u", "Дадите справку на вычет?"],
      ["b", "Да, выдаём справку для налогового вычета и копию лицензии по запросу."],
      ["n", "📨 Администратору: Кариес · Ирина Сергеевна · ср 09:30 · 4 500–7 500 ₽"]
    ]
  };

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function play(box, script, token) {
    box.innerHTML = "";
    var i = 0;
    function step() {
      if (box.dataset.token !== token || i >= script.length) return;
      var item = script[i++], kind = item[0];
      if (kind === "k") {
        var kb = el("div", "kb");
        item[1].forEach(function (t) { kb.appendChild(el("span", null, t)); });
        box.appendChild(kb); setTimeout(step, 500); return;
      }
      if (kind === "b") {
        var t = el("div", "typing"); t.innerHTML = "<i></i><i></i><i></i>"; box.appendChild(t);
        setTimeout(function () { if (box.dataset.token !== token) return; t.remove(); box.appendChild(el("div", "msg msg--b", item[1])); setTimeout(step, 900); }, 700);
        return;
      }
      box.appendChild(el("div", "msg " + (kind === "u" ? "msg--u" : "msg--n"), item[1]));
      setTimeout(step, kind === "u" ? 600 : 1200);
    }
    step();
  }

  function start(box, niche) {
    if (!box) return;
    var token = String(Math.random());
    box.dataset.token = token;
    play(box, SCRIPTS[niche], token);
  }

  var demo = document.getElementById("demo-chat");
  var hero = document.getElementById("hero-chat");
  start(hero, "beauty");
  start(demo, "beauty");
  document.querySelectorAll(".tab").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".tab").forEach(function (x) { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
      b.classList.add("is-active"); b.setAttribute("aria-selected", "true");
      start(demo, b.dataset.niche);
    });
  });
  window.__ADMINBOT_SCRIPTS = SCRIPTS; // для автотеста
})();

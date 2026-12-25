/**
 * bggpt-miglena-3d.js
 * Изолиран клиентски модул за BgGPT балончето в 3D пространството на Миглена Иванова.
 *
 * ГАРАНЦИЯ ЗА ИЗОЛАЦИЯ:
 * - Не променя и не презаписва нито един файл от другите проекти на Deyan80.
 * - По подразбиране ползва съществуващия активен маршрут https://bggpt-api.vercel.app/api/more,
 *   така че работи веднага след качване в deyan80.github.io без промени в bggpt-api.
 * - Ако желаете отделен маршрут само за 3D пространството, качете незадължителния файл
 *   vercel-optional/miglena3d.js като api/miglena3d.js в хранилището bggpt-api и сменете
 *   USE_DEDICATED_ENDPOINT на true по-долу.
 */
(function () {
  const USE_DEDICATED_ENDPOINT = false;
  const API_URL = USE_DEDICATED_ENDPOINT
    ? "https://bggpt-api.vercel.app/api/miglena3d"
    : "https://bggpt-api.vercel.app/api/more";

  const QUICK_PROMPTS = [
    "Разкажи ми за Миглена и Кипър",
    "Какво е специалното в 5-те 3D зони?",
    "Какъв е нейният стил и ритъм?",
    "Напиши кратко поетично пожелание"
  ];

  const LOCAL_KB = [
    {
      keys: ["кипър", "море", "живее", "къде", "сутрин", "утро"],
      reply:
        "Миглена Иванова живее близо до морето в Кипър — там, където утрото започва с гледка към безкрайната вода, а денят се движи по свой собствен, спокоен ритъм. Дългите разходки покрай брега са нейният начин да презареди."
    },
    {
      keys: ["пилатес", "реформер", "спорт", "форма", "равновесие", "трениров"],
      reply:
        "За Миглена най-важно е вътрешното и физическото равновесие. Голяма част от времето ѝ е посветена на пилатес и реформер тренировки, съчетани с разходки край морето."
    },
    {
      keys: ["стил", "мод", "бутик", "дрех", "модел", "писта"],
      reply:
        "Преди години Миглена е работила като професионален модел — опит, дал ѝ усета за линия, движение и увереност пред обектива. Днес помага на бутици да представят колекциите си предимно за приятелки и близки хора — вече като удоволствие за душата."
    },
    {
      keys: ["зон", "3d", "пространств", "галери", "разход", "карта", "движ"],
      reply:
        "Това 3D пространство обединява 5 свързани зони с 15 реални снимки на Миглена: Златният атриум, Морският хоризонт, Огледалната галерия, Звездната орбита 2027 и Градината на светлината. Можеш да се движиш с WASD / стрелки, да въртиш с мишката или да натиснеш бутон за зона долу."
    },
    {
      keys: ["пожелани", "стих", "поетич", "цитат", "девиз"],
      reply:
        "„Не бързам за никъде — просто съм тук, с морето и с хубавите неща.“ Нека дните ти носят същата тиха светлина, морски хоризонт и изящество във всеки миг."
    },
    {
      keys: ["календар", "орбит", "проект", "инстаграм", "фейсбук", "контакт", "профил"],
      reply:
        "Можеш да откриеш Миглена в Instagram (@miglena534) и Facebook, както и в интерактивните ѝ проекти като „Календар 2027 + 12 игри“ и „Орбита“ — виж бутона „Връзки“ в долната лента."
    },
    {
      keys: ["кой ден", "коя дата", "днес", "час"],
      reply:
        "Днес е " +
        new Intl.DateTimeFormat("bg-BG", {
          timeZone: "Europe/Sofia",
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date()) +
        " (българско време)."
    }
  ];

  function localFallback(text) {
    const q = text.toLowerCase();
    for (const item of LOCAL_KB) {
      if (item.keys.some((k) => q.includes(k))) return item.reply;
    }
    return "Мога да ти разкажа за Миглена Иванова — живота ѝ край морето в Кипър, пилатеса и реформера, модния ѝ стил, 5-те 3D зони и проектите ѝ. Когато страницата е отворена от deyan80.github.io, отговаря директно живият BgGPT модел.";
  }

  function buildContextMessages(zone) {
    const cur = zone ? " Посетителят в момента е в зоната: " + zone + "." : "";
    return [
      {
        role: "user",
        content:
          "Контекст на текущата страница (не го цитирай дословно, а го използвай естествено): " +
          "Намираме се на интерактивния 3D сайт „Миглена Иванова · 3D свят“ (https://deyan80.github.io/miglena-3d-world/), " +
          "създаден от Деян Динев за Миглена Иванова. Миглена живее близо до морето в Кипър, обича дълги разходки край брега, " +
          "пилатес и реформер тренировки; бивш професионален модел, днес представя бутикови колекции за приятелки и близки. " +
          "Мото: „Не бързам за никъде — просто съм тук, с морето и с хубавите неща.“ Instagram: @miglena534. Други нейни интерактивни проекти: „Календар 2027 + 12 игри“ и „Орбита“. " +
          "В този 3D свят има 15 подбрани портретни кадъра на Миглена и 5 свързани зони: 01 Златният атриум, 02 Морският хоризонт, 03 Огледалната галерия, 04 Звездната орбита 2027 и 05 Градината на светлината." +
          cur + " Отговаряй кратко, топло и на български като асистент именно на 3D страницата на Миглена Иванова."
      },
      {
        role: "assistant",
        content: "Разбрано! Аз съм BgGPT асистентът в „Миглена Иванова · 3D свят“ и ще разказвам на посетителите за Миглена Иванова и петте 3D зони на страницата."
      }
    ];
  }

  function initBgGptBubble(opts) {
    const onSceneHint = opts && typeof opts.onSceneHint === "function" ? opts.onSceneHint : null;
    const getZoneName = opts && typeof opts.getZoneName === "function" ? opts.getZoneName : () => "Златният атриум";
    const onChime = opts && typeof opts.onChime === "function" ? opts.onChime : () => {};

    const orbBtn = document.getElementById("bggpt-orb");
    const drawer = document.getElementById("bggpt-drawer");
    const closeBtn = document.getElementById("bggpt-close");
    const logEl = document.getElementById("bggpt-log");
    const chipsEl = document.getElementById("bggpt-chips");
    const formEl = document.getElementById("bggpt-form");
    const inputEl = document.getElementById("bggpt-input");
    const sendBtn = document.getElementById("bggpt-send");

    if (!orbBtn || !drawer || !logEl || !formEl || !inputEl) return;

    const history = [];
    let busy = false;

    function toggleDrawer(force) {
      const next = typeof force === "boolean" ? force : !drawer.classList.contains("open");
      drawer.classList.toggle("open", next);
      orbBtn.setAttribute("aria-expanded", String(next));
      if (next) {
        onChime(587.33);
        setTimeout(() => inputEl.focus(), 180);
      }
    }

    function appendMessage(role, text, badge) {
      const div = document.createElement("div");
      div.className = "bg-msg " + role;
      const p = document.createElement("p");
      p.textContent = text;
      div.appendChild(p);
      if (badge) {
        const sm = document.createElement("small");
        sm.textContent = badge;
        div.appendChild(sm);
      }
      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
      return div;
    }

    function renderChips(items) {
      chipsEl.innerHTML = "";
      (items || []).slice(0, 4).forEach((label) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bg-chip";
        btn.textContent = label;
        btn.addEventListener("click", () => ask(label));
        chipsEl.appendChild(btn);
      });
    }

    async function ask(rawText) {
      const text = String(rawText || "").trim();
      if (!text || busy) return;
      busy = true;
      sendBtn.disabled = true;
      inputEl.value = "";
      appendMessage("user", text);
      onChime(659.25);

      const typingEl = document.createElement("div");
      typingEl.className = "bg-msg ai typing";
      typingEl.innerHTML = "<span></span><span></span><span></span>";
      logEl.appendChild(typingEl);
      logEl.scrollTop = logEl.scrollHeight;

      const zoneCtx = getZoneName();
      history.push({ role: "user", content: text.slice(0, 600) });

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 28000);

      try {
        const payload = {
          project: "miglena-3d-world",
          zone: zoneCtx,
          messages: buildContextMessages(zoneCtx).concat(history.slice(-7))
        };
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.reply) {
          throw new Error("HTTP " + res.status);
        }
        typingEl.remove();
        appendMessage("ai", data.reply, "BgGPT · " + zoneCtx);
        history.push({ role: "assistant", content: data.reply });
        onChime(880);

        if (data.scene && onSceneHint) {
          onSceneHint(data.scene);
        }
        if (data.scene && Array.isArray(data.scene.next) && data.scene.next.length) {
          renderChips(data.scene.next);
        }
      } catch (_err) {
        typingEl.remove();
        history.pop();
        const fallbackText = localFallback(text);
        appendMessage("ai", fallbackText, "кратък отговор от страницата · локален режим");
      } finally {
        clearTimeout(timer);
        busy = false;
        sendBtn.disabled = false;
      }
    }

    orbBtn.addEventListener("click", () => toggleDrawer());
    if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      ask(inputEl.value);
    });

    // Не позволяваме WASD/стрелките да движат 3D камерата, докато потребителят пише в чата
    inputEl.addEventListener("keydown", (e) => {
      e.stopPropagation();
    });

    renderChips(QUICK_PROMPTS);
    window.MiglenaBgGPT = { open: () => toggleDrawer(true), close: () => toggleDrawer(false), ask };
  }

  window.initBgGptBubble = initBgGptBubble;
})();

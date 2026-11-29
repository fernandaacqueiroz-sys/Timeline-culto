(function () {
  "use strict";

  const D = window.TIMELINE;
  const ICONS = window.ICONS;
  const KD = window.KOSTHENIC_DIGITS;

  /* ---------------- Configuração de layout ---------------- */
  const PRE_START = 170;       // x do primeiro evento pré-histórico
  const PRE_GROUP_W = 340;     // largura de cada período pré-1871
  const PRE_STEP = 140;        // distância entre eventos do mesmo período
  const PX_PER_YEAR = 42;      // escala proporcional a partir de 1871
  const GAP_NEXT = 94;         // distância mínima entre eventos vizinhos
  const GAP_NEXT_BIG = 112;    // ... quando um deles é grande
  const GAP_SAME_SIDE = 192;   // distância mínima entre eventos do mesmo lado
  const TAIL = 560;            // comprimento do degradê final

  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  const scroller = $("#scroller"), track = $("#track");
  const linesEl = $("#lines"), eventsEl = $("#events"), rulerEl = $("#ruler");
  const panel = $("#panel");

  /* ---------------- Cores ---------------- */
  const eras = D.eras.map((e, i) => ({ ...e, end: D.eras[i + 1] ? D.eras[i + 1].start : Infinity }));
  const eraOf = (t) => (t == null || t < eras[0].start) ? null : eras.filter((e) => t >= e.start).pop();
  const txtColor = (c) => `color-mix(in srgb, ${c} var(--mix-amt), var(--mix))`;
  document.documentElement.style.setProperty("--cult", D.cultColor);

  /* ---------------- Posicionamento ---------------- */
  const X1871 = PRE_START + D.prePeriods.length * PRE_GROUP_W;
  const events = D.events.map((e, i) => ({ ...e, i }));

  events.forEach((e) => {
    if (e.pre != null) {
      const idx = events.filter((o) => o.pre === e.pre && o.i < e.i).length;
      e.prop = PRE_START + e.pre * PRE_GROUP_W + idx * PRE_STEP;
    } else {
      e.prop = X1871 + (e.t - 1871) * PX_PER_YEAR;
    }
  });

  let shift = 0;
  events.forEach((e, i) => {
    let x = e.prop + shift;
    const a = events[i - 1], b = events[i - 2];
    if (a) x = Math.max(x, a.x + ((a.size === "big" || e.size === "big") ? GAP_NEXT_BIG : GAP_NEXT));
    if (b) x = Math.max(x, b.x + GAP_SAME_SIDE);
    e.x = x;
    if (e.pre == null) shift = x - e.prop;
    else shift = Math.max(0, x - e.prop);
    e.side = i % 2 === 0 ? "top" : "bottom";
  });

  /* Ano → x (interpolação entre os eventos datados) */
  const anchors = events.filter((e) => e.t != null).map((e) => [e.t, e.x]);
  function yearX(y) {
    if (y <= anchors[0][0]) return anchors[0][1] - (anchors[0][0] - y) * PX_PER_YEAR;
    for (let k = 1; k < anchors.length; k++) {
      const [t0, x0] = anchors[k - 1], [t1, x1] = anchors[k];
      if (y <= t1) return x0 + (x1 - x0) * (y - t0) / (t1 - t0);
    }
    const [tl, xl] = anchors[anchors.length - 1];
    return xl + (y - tl) * PX_PER_YEAR;
  }

  const lastX = events[events.length - 1].x;
  const trackW = lastX + TAIL;
  track.style.width = trackW + "px";

  /* ---------------- Linha ---------------- */
  const addSeg = (x0, x1, cls, color, outline) => {
    const s = el("div", "seg " + (cls || ""));
    s.style.left = x0 + "px";
    s.style.width = Math.max(0, x1 - x0) + "px";
    if (color) s.style.setProperty("--c", color);
    if (outline) s.style.setProperty("--outline", outline);
    linesEl.appendChild(s);
  };
  const x1890 = yearX(eras[0].start);
  addSeg(0, x1890, "pre");
  eras.forEach((era, k) => {
    const x0 = yearX(era.start);
    const x1 = k < eras.length - 1 ? yearX(eras[k + 1].start) : lastX;
    addSeg(x0, x1, "", era.color, era.outline);
    const name = el("div", "era-name", `${era.name}<small>${era.start}${k < eras.length - 1 ? "–" + eras[k + 1].start : "–hoje"}</small>`);
    name.style.left = (x0 + 14) + "px";
    name.style.setProperty("--txt", txtColor(era.color));
    linesEl.appendChild(name);
  });
  addSeg(lastX, trackW, "tail", eras[eras.length - 1].color);

  const preName = el("div", "era-name", `Religião de Kosta<small>da pré-história a 1890</small>`);
  preName.style.left = (PRE_START - 40) + "px";
  preName.style.setProperty("--txt", "var(--ink-soft)");
  linesEl.appendChild(preName);

  /* Quebras de escala (⫽) entre os períodos comprimidos */
  const breakSvg = `<svg viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 19 11 5M11 19 16 5"/></svg>`;
  for (let g = 1; g <= D.prePeriods.length; g++) {
    const prevGroup = events.filter((e) => e.pre === g - 1);
    const nextFirst = g < D.prePeriods.length ? events.find((e) => e.pre === g) : events.find((e) => e.t != null);
    if (!prevGroup.length || !nextFirst) continue;
    const bx = (prevGroup[prevGroup.length - 1].x + nextFirst.x) / 2;
    const b = el("div", "break", breakSvg);
    b.style.left = bx + "px";
    linesEl.appendChild(b);
  }

  /* Marcas de década + régua */
  for (let y = 1880; y <= 2020; y += 10) {
    const x = yearX(y);
    const tk = el("div", "decade-tick"); tk.style.left = x + "px"; linesEl.appendChild(tk);
    const lb = el("div", "tick-label", String(y)); lb.style.left = x + "px"; rulerEl.appendChild(lb);
  }
  D.prePeriods.forEach((name, g) => {
    const grp = events.filter((e) => e.pre === g);
    if (!grp.length) return;
    const lb = el("div", "period-label", name);
    lb.style.left = ((grp[0].x + grp[grp.length - 1].x) / 2) + "px";
    rulerEl.appendChild(lb);
  });
  const cap = el("div", "infl-caption", "família mais influente na década →");
  cap.style.left = (yearX(1895) - 18) + "px";
  cap.style.top = "26px";
  rulerEl.appendChild(cap);

  /* Legenda da influência familiar (início da linha) */
  const legend = el("div", "legend",
    `<strong>Família mais influente</strong>
     <p>Os círculos com letras no topo indicam qual família mais exercia poder no culto em cada década.</p>
     <ul>${Object.entries(D.families).map(([k, f]) =>
       `<li><span class="chip" style="--fam:${f.color}">${k}</span>${f.name}</li>`).join("")}</ul>`);
  track.appendChild(legend);
  Object.entries(D.influence).forEach(([dec, fams]) => {
    const d = +dec;
    const wrap = el("div", "infl");
    wrap.style.left = yearX(d + 5) + "px";
    fams.forEach((f) => {
      const c = el("span", "chip", f);
      c.style.setProperty("--fam", D.families[f].color);
      c.title = `Anos ${d}: família mais influente — ${D.families[f].name}`;
      wrap.appendChild(c);
    });
    wrap.style.top = "22px";
    rulerEl.appendChild(wrap);
  });

  /* ---------------- Kosthenic (anos em trinário) ---------------- */
  const toTernary = (n) => n.toString(3);
  const kosthenic = (year) =>
    `<span class="kos" title="${year} em Kosthenic (trinário: ${toTernary(year)})">` +
    toTernary(year).split("").map((d) =>
      `<svg viewBox="0 0 17 17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${KD[d]}</svg>`
    ).join("") + `</span>`;
  const hasYear = (e) => e.t != null && e.date !== "Dias atuais";

  /* ---------------- Eventos ---------------- */
  events.forEach((e) => {
    const era = eraOf(e.t);
    const c = era ? era.color : "var(--ink-faint)";
    const ev = el("div", `ev ${e.side} ${e.size}`);
    ev.style.left = e.x + "px";
    ev.style.setProperty("--c", c);
    if (era) ev.style.setProperty("--outline", era.outline);
    ev.style.setProperty("--txt", era ? txtColor(era.color) : "var(--ink-soft)");
    e.color = c; e.txt = ev.style.getPropertyValue("--txt"); e.era = era;

    ev.appendChild(el("div", "connector"));

    const anim = (e.anim || []).map((a) => "anim-" + a).join(" ");
    const marker = el("button", `marker ${e.size} ${anim}`);
    marker.setAttribute("aria-label", e.title);
    if (e.size === "big") {
      marker.innerHTML = `<span class="icon">${ICONS[e.icon] || ""}</span>`;
      if ((e.anim || []).includes("mist")) marker.appendChild(el("span", "mist", "<i></i><i></i><i></i><i></i><i></i>"));
    }
    ev.appendChild(marker);

    const badges = (e.badges || []).map((b) => `<span class="badge" title="${badgeName(b)}">${ICONS[b] || ""}</span>`).join("");
    const meta = `<span class="meta"><span>${e.date}</span>${badges}</span>`;
    const title = `<span class="title">${e.title}</span>`;
    const chev = `<span class="chev">${e.side === "top" ? "▲" : "▼"}</span>`;
    const label = el("button", "label", e.side === "top" ? chev + title + meta : meta + title + chev);
    label.setAttribute("aria-expanded", "false");
    ev.appendChild(label);

    const open = (evt) => { evt.stopPropagation(); toggle(e); };
    marker.addEventListener("click", open);
    label.addEventListener("click", open);

    e.node = ev; e.label = label;
    eventsEl.appendChild(ev);
  });

  function badgeName(b) {
    return ({ wolf: "Um lobisomem foi criado", cross: "Morte importante", baby: "Nascimento importante",
      tank: "Guerra", rings: "Casamento", cult: "O culto passa a existir de fato", glyph: "Kosthenic" })[b] || "";
  }

  /* ---------------- Quadro explicativo ---------------- */
  let current = null;
  function toggle(e) {
    if (current === e) return closePanel();
    if (current) { current.node.classList.remove("open"); current.label.setAttribute("aria-expanded", "false"); }
    current = e;
    e.node.classList.add("open");
    e.label.setAttribute("aria-expanded", "true");

    const where = e.era ? `${e.era.name} · ${e.period}` : `Religião de Kosta · ${e.period}`;
    panel.className = "panel " + e.side;
    panel.style.setProperty("--c", e.color);
    panel.style.setProperty("--txt", e.txt);
    panel.innerHTML = `
      <button class="close" aria-label="Fechar">×</button>
      <h3>${e.title}</h3>
      <div class="p-date"><span>${e.date}</span>
        ${hasYear(e) ? `<span class="p-kos">${kosthenic(Math.floor(e.t))}</span>` : ""}
        ${(e.badges || []).map((b) => `<span class="badge" title="${badgeName(b)}">${ICONS[b]}</span>`).join("")}
      </div>
      <dl class="p-meta">
        <dt>Era</dt><dd>${where}</dd>
        <dt>Categoria</dt><dd>${e.cat}</dd>
        <dt>Envolvidos</dt><dd>${e.people}</dd>
      </dl>
      <p>${e.summary}</p>
      ${e.wiki ? `<a class="p-wiki" href="${e.wiki}" target="_blank" rel="noopener">Abrir na wiki →</a>` : ""}`;
    panel.hidden = false;

    const w = panel.offsetWidth;
    const left = Math.min(Math.max(8, e.x - w / 2), trackW - w - 8);
    panel.style.left = left + "px";
    panel.scrollTop = 0;
    panel.querySelector(".close").addEventListener("click", (ev) => { ev.stopPropagation(); closePanel(); });

    // garante que o quadro fique visível
    const vl = scroller.scrollLeft, vw = scroller.clientWidth;
    if (left < vl + 8 || left + w > vl + vw - 8) {
      scroller.scrollTo({ left: Math.max(0, e.x - vw / 2), behavior: "smooth" });
    }
  }
  function closePanel() {
    if (!current) return;
    current.node.classList.remove("open");
    current.label.setAttribute("aria-expanded", "false");
    current = null;
    panel.hidden = true;
  }
  panel.addEventListener("click", (e) => e.stopPropagation());
  track.addEventListener("click", closePanel);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
    if (e.key === "ArrowRight") { scrollByStep(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { scrollByStep(-1); e.preventDefault(); }
  });

  /* ---------------- Rolagem ---------------- */
  function scrollByStep(dir) {
    scroller.scrollBy({ left: dir * scroller.clientWidth * 0.7, behavior: "smooth" });
  }
  $("#prev").addEventListener("click", () => scrollByStep(-1));
  $("#next").addEventListener("click", () => scrollByStep(1));

  // Roda do mouse vertical → rolagem horizontal (libera a página nas pontas)
  scroller.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    if (panel.contains(e.target) && panel.scrollHeight > panel.clientHeight) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    const atStart = scroller.scrollLeft <= 0 && e.deltaY < 0;
    const atEnd = scroller.scrollLeft >= max - 1 && e.deltaY > 0;
    if (atStart || atEnd) return;
    e.preventDefault();
    const mult = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? scroller.clientWidth : 1;
    scroller.scrollLeft += e.deltaY * mult;
  }, { passive: false });

  // Arrastar com o mouse
  let drag = null;
  scroller.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("button, .panel, a")) return;
    drag = { x: e.clientX, left: scroller.scrollLeft, moved: false };
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 3) drag.moved = true;
    scroller.scrollLeft = drag.left - dx;
  });
  window.addEventListener("pointerup", () => {
    if (drag && drag.moved) {
      const stop = (ev) => { ev.stopPropagation(); track.removeEventListener("click", stop, true); };
      track.addEventListener("click", stop, true);
      setTimeout(() => track.removeEventListener("click", stop, true), 0);
    }
    drag = null;
  });

  /* ---------------- Minimapa ---------------- */
  const mm = $("#minimap"), mmSegs = $("#mm-segments"), mmWin = $("#mm-window");
  const segs = [{ name: "Religião", x0: 0, x1: x1890, pre: true }]
    .concat(eras.map((era, k) => ({
      name: era.name, color: era.color, outline: era.outline,
      x0: yearX(era.start), x1: k < eras.length - 1 ? yearX(eras[k + 1].start) : trackW
    })));
  segs.forEach((s) => {
    const d = el("div", "mm-seg" + (s.pre ? " pre" : ""), `<span>${s.name}</span>`);
    d.style.width = ((s.x1 - s.x0) / trackW * 100) + "%";
    if (s.color) { d.style.setProperty("--c", s.color); d.style.setProperty("--outline", s.outline); d.style.setProperty("--txt", txtColor(s.color)); }
    else d.style.setProperty("--txt", "var(--ink-soft)");
    d.title = s.name;
    mmSegs.appendChild(d);
  });

  function updateMinimap() {
    const w = mm.clientWidth;
    mmWin.style.left = (scroller.scrollLeft / trackW * w) + "px";
    mmWin.style.width = Math.max(14, scroller.clientWidth / trackW * w) + "px";
    const max = scroller.scrollWidth - scroller.clientWidth;
    $("#prev").disabled = scroller.scrollLeft <= 1;
    $("#next").disabled = scroller.scrollLeft >= max - 1;
  }
  scroller.addEventListener("scroll", updateMinimap, { passive: true });
  window.addEventListener("resize", updateMinimap);

  let mmDrag = null;
  mm.addEventListener("pointerdown", (e) => {
    const r = mm.getBoundingClientRect();
    const ratio = trackW / r.width;
    if (e.target === mmWin) {
      mmDrag = { x: e.clientX, left: scroller.scrollLeft, ratio };
      mmWin.setPointerCapture(e.pointerId);
    } else {
      const target = (e.clientX - r.left) * ratio - scroller.clientWidth / 2;
      scroller.scrollTo({ left: target, behavior: "smooth" });
    }
  });
  mmWin.addEventListener("pointermove", (e) => {
    if (!mmDrag) return;
    scroller.scrollLeft = mmDrag.left + (e.clientX - mmDrag.x) * mmDrag.ratio;
  });
  mmWin.addEventListener("pointerup", () => { mmDrag = null; });
  mm.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") scrollByStep(1);
    if (e.key === "ArrowLeft") scrollByStep(-1);
  });

  /* ---------------- Início ---------------- */
  const startYear = new URLSearchParams(location.search).get("ano");
  // Sem ?ano=, a página abre na fundação do culto (1890); a pré-história fica à esquerda.
  scroller.scrollLeft = startYear
    ? yearX(+startYear) - scroller.clientWidth / 3
    : x1890 - Math.min(160, scroller.clientWidth * 0.18);
  updateMinimap();
})();

/* Posters, map and profile window, all drawn from cheffes-data.js.
   The Portuguese pages are in pt/ and take their texts from cheffes-pt.js. */
{
  const PT = document.documentElement.lang === "pt-PT", ROOT = PT ? "../" : "";
  const T = PT
    ? { meet: "Conheça a", dish: "Prato de assinatura", photo: "Foto", quote: "Pedir Orçamento", next: "A seguir", by: "por", from: ", a nossa Cheffe, ", map: "Mapa do mundo das nossas Cheffes" }
    : { meet: "Meet", dish: "Signature dish", photo: "Photo", quote: "Get a Quote", next: "Next", by: "by", from: ", our Cheffe from ", map: "World map of our Cheffes" };
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const poster = (c, lazy) => `<img src="${ROOT}images/${PT ? "cheffes-pt" : "cheffes"}/${c.id}.jpg" width="900" height="1200" alt="${esc(c.name)}${T.from}${esc(c.country)}"${lazy ? ' loading="lazy"' : ""}>`;

  /* ---------- Posters ---------- */
  document.querySelectorAll("[data-posters]").forEach((list) => {
    list.innerHTML = CHEFFES.map((c) => `<li><a class="poster" href="${document.getElementById("profile") ? "" : "our-cheffes.html"}#${c.id}">${poster(c, true)}</a></li>`).join("");
  });
  document.querySelectorAll("[data-slide]").forEach((b) => b.addEventListener("click", () => {
    const rail = document.getElementById("rail");
    rail.scrollBy({ left: b.dataset.slide * rail.clientWidth * .7, behavior: "smooth" });
  }));

  /* ---------- Home page dishes, passing by twice so that the loop never stops ---------- */
  const plates = document.querySelector(".plates");
  if (plates) {
    const list = (copy) => `<ul${copy ? ' aria-hidden="true"' : ""}>${PLATES.map(([photo, dish, id]) => { const c = CHEFFES.find((x) => x.id === id); return `<li><a href="#${id}"${copy ? ' tabindex="-1"' : ""}><img src="${ROOT}images/plates/${photo}.jpg" alt=""><b>${esc(dish)}</b><span>${T.by} ${esc(c.name)}, ${esc(c.country)}</span></a></li>`; }).join("")}</ul>`;
    plates.innerHTML = list(false) + list(true);
    /* They pass by slowly. Touching, pointing at them or using the arrows pauses them for a moment. */
    const still = matchMedia("(prefers-reduced-motion: reduce)"), round = () => plates.firstElementChild.offsetWidth;
    let at = 0, wait = 0, over = false, last = 0;
    const pause = (ms) => { wait = Math.max(wait, performance.now() + ms); };
    const step = (now) => {
      const dt = Math.min(now - last, 60);
      last = now;
      if (still.matches || over || now < wait || plates.contains(document.activeElement)) at = plates.scrollLeft;
      else {
        at += dt * .034;
        if (at >= round()) at -= round();
        plates.scrollLeft = at;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    plates.addEventListener("pointerenter", (e) => { over = e.pointerType === "mouse"; });
    plates.addEventListener("pointerleave", () => { over = false; });
    ["touchstart", "touchmove", "touchend", "wheel"].forEach((t) => plates.addEventListener(t, () => pause(3500), { passive: true }));
    document.querySelectorAll("[data-plates]").forEach((b) => b.addEventListener("click", () => {
      const way = Number(b.dataset.plates), item = plates.querySelector("li").offsetWidth + 34;
      pause(4000);
      if (way < 0 && plates.scrollLeft < item * 2) plates.scrollLeft += round();
      if (way > 0 && plates.scrollLeft >= round()) plates.scrollLeft -= round();
      plates.scrollBy({ left: way * item * Math.max(1, Math.floor(plates.clientWidth / item / 2)), behavior: still.matches ? "auto" : "smooth" });
    }));
  }

  /* ---------- Map: portraits around the world, as on the We Cheffes poster ---------- */
  const map = document.getElementById("map");
  if (map) {
    const W = 1308, H = 960, M = { x: 184, y: 290, s: .94 };
    const spot = (c) => [M.x + (c.lng + 180) / 360 * 1000 * M.s, M.y + (80 - c.lat) * 3.1 * M.s];
    const line = (c) => {
      const [x, y] = c.face, [px, py] = spot(c), d = Math.hypot(px - x, py - y);
      const top = y < 200; /* start under the name, or at the edge of the portrait */
      const sx = top ? x : x + (px - x) / d * 74, sy = top ? y + 124 : y + (py - y) / d * 74;
      const bend = (px > x ? 1 : -1) * .16;
      return `<path class="line" data-id="${c.id}" d="M${sx} ${sy}Q${(sx + px) / 2 + (py - sy) * bend} ${(sy + py) / 2 - (px - sx) * bend} ${px} ${py}"/>`;
    };
    map.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${T.map}">
        <g class="land" transform="translate(${M.x} ${M.y}) scale(${M.s})">${Object.values(WORLD_MAP).map((d) => `<path d="${d}"/>`).join("")}</g>
        ${CHEFFES.map(line).join("")}
        ${CHEFFES.map((c) => { const [x, y] = spot(c); return `<a href="#${c.id}" tabindex="-1" aria-label="${esc(c.name)}, ${esc(c.country)}"><circle class="dot" cx="${x}" cy="${y}" r="6"/></a>`; }).join("")}</svg>` +
      CHEFFES.map((c) => `<a class="face" data-id="${c.id}" href="#${c.id}" style="left:${c.face[0] / W * 100}%;top:${c.face[1] / H * 100}%">
        <img src="${ROOT}images/faces/${c.id}.jpg" width="260" height="260" alt=""><b>${esc(c.name)}</b><span>${esc(c.country)}</span></a>`).join("");
    const small = matchMedia("(max-width: 760px)");
    const fit = () => map.firstElementChild.setAttribute("viewBox", small.matches ? "184 290 940 397" : `0 0 ${W} ${H}`);
    small.addEventListener("change", fit);
    fit();
    const light = (on) => (e) => {
      const a = e.target.closest(".face");
      if (a) map.querySelector(`.line[data-id="${a.dataset.id}"]`).classList.toggle("on", on);
    };
    [["mouseover", true], ["focusin", true], ["mouseout", false], ["focusout", false]].forEach(([t, on]) => map.addEventListener(t, light(on)));
  }

  /* ---------- Profile window: our-cheffes.html#pegah opens Pegah ---------- */
  const dialog = document.getElementById("profile");
  if (dialog) {
    const body = dialog.querySelector(".profile-body");
    const show = () => {
      const c = CHEFFES.find((x) => x.id === location.hash.slice(1));
      if (!c) { if (dialog.open) dialog.close(); return; }
      const next = CHEFFES[(CHEFFES.indexOf(c) + 1) % CHEFFES.length];
      body.innerHTML = `<div class="profile-poster">${poster(c)}</div>
        <div class="profile-text"><h2 id="profile-name">${T.meet} ${esc(c.name)}</h2>${c.bio.map((p) => `<p>${esc(p)}</p>`).join("")}
          <div class="signature"><img src="${ROOT}images/dishes/${c.id}.jpg" alt=""><div><p class="track">${T.dish}</p><h3>${esc(c.dish)}</h3><p>${esc(c.dishText)}</p>${c.credit ? `<p class="credit">${T.photo}: <a href="${esc(c.credit[1])}">${esc(c.credit[0])}</a></p>` : ""}</div></div>
          <p class="actions"><a class="btn" href="get-a-quote.html">${T.quote}</a><a class="more" href="#${next.id}">${T.next}: ${esc(next.name)}</a></p></div>`;
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
    };
    dialog.addEventListener("close", () => { if (location.hash) history.replaceState(null, "", location.pathname + location.search); });
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    dialog.querySelector(".close").addEventListener("click", () => dialog.close());
    /* Same cheffe picked twice: the address does not change, so open her again */
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href*='#']");
      if (a && a.getAttribute("href").endsWith(location.hash || "?") && !dialog.open) { e.preventDefault(); show(); }
    });
    window.addEventListener("hashchange", show);
    show();
  }

}

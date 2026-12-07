/* Torque & Tomorrow — shared page script. No libraries. */
{
  const CHANNEL = "https://www.youtube.com/@TorqueAndTomorrow";
  const all = Array.isArray(window.TT_VIDEOS) ? window.TT_VIDEOS : [];
  const INTRO = "itGAlA3FTHI";

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const watchUrl = v => v.type === "short"
    ? "https://www.youtube.com/shorts/" + encodeURIComponent(v.id)
    : "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);

  /* One video card. The player loads only when clicked, so pages stay fast. */
  function card(v) {
    const c = el("article", "card" + (v.type === "short" ? " short" : ""));
    const b = el("button", "play");
    b.type = "button";
    b.dataset.id = v.id;
    b.setAttribute("aria-label", "Play: " + v.title);
    const img = new Image();
    img.loading = "lazy";
    img.alt = "";
    img.onerror = () => b.classList.add("noimg");
    img.onload = () => { if (img.naturalWidth <= 120) b.classList.add("noimg"); };
    img.src = "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg";
    b.append(img, el("span", "ico"));
    const m = el("div", "meta");
    if (v.type === "short") m.append(el("span", "tag", "Short"));
    m.append(el("h3", null, v.title));
    const a = el("a", null, "Watch on YouTube ↗");
    a.href = watchUrl(v);
    a.target = "_blank";
    a.rel = "noopener";
    m.append(a);
    c.append(b, m);
    return c;
  }

  function moreShortsCard() {
    const a = el("a", "card more-card");
    a.href = CHANNEL + "/shorts";
    a.target = "_blank";
    a.rel = "noopener";
    const i = new Image();
    i.src = "assets/img/logo-mark.png";
    i.alt = "";
    a.append(i, el("strong", null, "More Shorts on YouTube"), el("span", null, "New ones every couple of days"));
    return a;
  }

  /* Fill every [data-list] container. */
  for (const box of document.querySelectorAll("[data-list]")) {
    const kind = box.dataset.list;                 // "short" | "video" | "all"
    const limit = +box.dataset.limit || Infinity;
    let list = all.filter(v => kind === "all" || v.type === kind);
    if (box.hasAttribute("data-skip-intro")) list = list.filter(v => v.id !== INTRO);
    if (box.dataset.ids) {
      const ids = box.dataset.ids.split(",");
      list = ids.map(id => all.find(v => v.id === id) || { id, title: "Watch on YouTube", type: "video" });
    }
    list.slice(0, limit).forEach(v => box.append(card(v)));
    if (box.hasAttribute("data-more-shorts")) box.append(moreShortsCard());
  }

  /* Click-to-play: swap the thumbnail for the YouTube player. */
  document.addEventListener("click", e => {
    const b = e.target.closest(".play[data-id]");
    if (!b || b.querySelector("iframe")) return;
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(b.dataset.id) + "?autoplay=1&rel=0&modestbranding=1";
    f.title = b.getAttribute("aria-label") || "YouTube video";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    b.replaceChildren(f);
    b.removeAttribute("aria-label");
  });

  /* Mobile menu */
  const top = document.querySelector(".top");
  const mb = document.querySelector(".menu-btn");
  if (top && mb) mb.addEventListener("click", () => {
    const open = top.classList.toggle("open");
    mb.setAttribute("aria-expanded", open);
  });

  /* Shorts rail arrows + keyboard */
  for (const nav of document.querySelectorAll("[data-rail]")) {
    const rail = document.getElementById(nav.dataset.rail);
    if (!rail) continue;
    const step = dir => rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: "smooth" });
    nav.querySelector("[data-prev]").addEventListener("click", () => step(-1));
    nav.querySelector("[data-next]").addEventListener("click", () => step(1));
    rail.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* Videos page filter: All / Videos / Shorts, remembered in the link (#videos, #shorts) */
  const fbar = document.querySelector(".filters");
  const fgrid = document.getElementById("all-videos");
  if (fbar && fgrid) {
    const count = document.getElementById("count");
    const apply = f => {
      for (const b of fbar.querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.f === f);
      let n = 0;
      for (const c of fgrid.children) {
        const t = c.classList.contains("short") ? "shorts" : "videos";
        const show = f === "all" || f === t;
        c.hidden = !show;
        if (show) n++;
      }
      if (count) count.textContent = n + (n === 1 ? " item" : " items");
    };
    const fromHash = () => (["videos", "shorts"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "all");
    fbar.addEventListener("click", e => {
      const b = e.target.closest("button[data-f]");
      if (!b) return;
      apply(b.dataset.f);
      try { history.replaceState(null, "", b.dataset.f === "all" ? location.pathname : "#" + b.dataset.f); } catch (_) {}
    });
    window.addEventListener("hashchange", () => apply(fromHash()));
    apply(fromHash());
  }

  /* Footer year */
  for (const y of document.querySelectorAll("[data-year]")) y.textContent = new Date().getFullYear();
}

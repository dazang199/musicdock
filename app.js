/* 音乐坞 · 随身版 v1.0
   纯前端在线曲库：内容来自公开音乐镜像的歌单接口，播放走 audio 直链。 */
(() => {
  "use strict";

  const MIRRORS = [
    "https://api.qijieya.cn/meting/",
    "https://api.injahow.cn/meting/"
  ];

  const PLAYLISTS = [
    { key: "hot",     name: "热歌榜",   mark: "热", server: "netease", id: "3778678",    desc: "当下最热" },
    { key: "new",     name: "新歌榜",   mark: "新", server: "netease", id: "3779629",    desc: "刚上架的新歌" },
    { key: "soar",    name: "飙升榜",   mark: "升", server: "netease", id: "19723756",   desc: "上升最快" },
    { key: "origin",  name: "原创榜",   mark: "原", server: "netease", id: "2884035",    desc: "独立原创" },
    { key: "pure",    name: "纯音乐",   mark: "纯", server: "netease", id: "71384707",   desc: "无人声" },
    { key: "acg",     name: "ACG",     mark: "漫", server: "netease", id: "71385702",   desc: "动画游戏" },
    { key: "old",     name: "经典老歌", mark: "旧", server: "netease", id: "4949443",    desc: "回忆杀" },
    { key: "canto",   name: "粤语",     mark: "粤", server: "netease", id: "3050076",    desc: "粤语精选" },
    { key: "tencent", name: "腾讯热歌", mark: "企", server: "tencent", id: "7011264340", desc: "另一个音源" }
  ];

  const LS = {
    skin: "mdv2_skin",
    br: "mdv2_br",
    fav: "mdv2_fav",
    recent: "mdv2_recent",
    pl: k => "mdv2_pl_" + k
  };
  const TTL = 6 * 3600 * 1000;

  const $ = s => document.querySelector(s);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };

  /* ---------------- 状态 ---------------- */
  const S = {
    br: store.get(LS.br, 320),
    skin: store.get(LS.skin, "ink"),
    fav: store.get(LS.fav, []),
    recent: store.get(LS.recent, []),
    queue: [],
    qIndex: -1,
    mode: "list",           // list | one | shuffle
    index: [],
    indexReady: false,
    curList: null,
    lyrics: [],
    lyricAt: -1
  };

  /* ---------------- 接口 ---------------- */
  function api(base, type, server, id, extra) {
    let u = `${base}?server=${encodeURIComponent(server)}&type=${type}&id=${encodeURIComponent(id)}`;
    if (extra) u += "&" + extra;
    return u;
  }

  async function fetchJson(path) {
    let lastErr;
    for (const base of MIRRORS) {
      try {
        const res = await fetch(base + path, { mode: "cors", cache: "default" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const txt = await res.text();
        const data = JSON.parse(txt);
        if (Array.isArray(data) && data.length === 0) throw new Error("empty");
        return data;
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error("all mirrors failed");
  }

  function toTrack(item) {
    if (!item || !item.url) return null;
    let u;
    try { u = new URL(item.url, "https://x/"); } catch { return null; }
    const id = u.searchParams.get("id");
    const server = u.searchParams.get("server") || "netease";
    if (!id) return null;
    let picId = "";
    try { picId = new URL(item.pic || "").searchParams.get("id") || ""; } catch {}
    return {
      id, server,
      name: item.name || "未知曲目",
      artist: item.artist || "未知歌手",
      picId
    };
  }

  function coverOf(t, size) {
    if (!t || !t.picId) return "";
    return api(MIRRORS[0], "pic", t.server, t.picId) + (size ? "" : "");
  }

  async function loadPlaylist(pl, force) {
    const ck = LS.pl(pl.key);
    if (!force) {
      const c = store.get(ck, null);
      if (c && c.t && Date.now() - c.t < TTL && Array.isArray(c.items) && c.items.length) return c.items;
    }
    const data = await fetchJson(`?server=${pl.server}&type=playlist&id=${pl.id}`);
    const items = (Array.isArray(data) ? data : []).map(toTrack).filter(Boolean);
    if (items.length) store.set(ck, { t: Date.now(), items });
    return items;
  }

  /* ---------------- 索引（用于搜索） ---------------- */
  async function ensureIndex(force) {
    if (S.indexReady && !force) return;
    const chunks = await Promise.all(PLAYLISTS.map(async pl => {
      try {
        const items = await loadPlaylist(pl, force);
        return items.map(t => ({ ...t, pl: pl.key }));
      } catch { return []; }
    }));
    const all = [];
    const seen = new Set();
    for (const c of chunks) {
      for (const t of c) {
        const k = t.server + ":" + t.id;
        if (seen.has(k)) continue;
        seen.add(k);
        all.push(t);
      }
    }
    S.index = all;
    S.indexReady = all.length > 0;
    renderSearch();
    renderCacheMeta();
    const hs = $("#heroSub");
    if (hs) hs.textContent = all.length ? `当前曲库 ${all.length} 首，随机播放不重样` : "从整个曲库随机挑一批，先听为快";
  }

  /* ---------------- 皮肤 / 音频 ---------------- */
  const THEME = { ink: "#0b0d12", navy: "#070e1c", jade: "#06120e", paper: "#f5efe4", sakura: "#fdf2f4" };
  function applySkin(skin) {
    S.skin = skin;
    document.documentElement.dataset.skin = skin;
    const meta = $("#themeColor");
    if (meta) meta.setAttribute("content", THEME[skin] || "#0b0d12");
    store.set(LS.skin, skin);
    document.querySelectorAll(".skin-dot").forEach(b => b.classList.toggle("is-on", b.dataset.skin === skin));
  }

  const audio = $("#audio");
  let wantPlay = false;
  let retried = false;

  function audioUrl(t) {
    return api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br);
  }

  function setPlayingUI(playing) {
    const icon = playing ? "#i-pause" : "#i-play";
    for (const id of ["#toggleBtn", "#barToggle"]) {
      const b = $(id);
      if (b) b.innerHTML = `<svg><use href="${icon}"/></svg>`;
    }
  }

  async function playAt(list, i, keepSheet) {
    if (!list || !list.length) return;
    S.queue = list.slice();
    S.qIndex = i;
    const t = S.queue[i];
    retried = false;
    wantPlay = true;
    audio.src = audioUrl(t);
    audio.load();
    updateNow(t);
    renderQueue();
    if (!keepSheet) openSheet();
    try {
      await audio.play();
      setPlayingUI(true);
    } catch (e) {
      setPlayingUI(false);
    }
  }

  audio.addEventListener("error", () => {
    const t = S.queue[S.qIndex];
    if (!t) return;
    if (!retried) {
      retried = true;
      // 换镜像再试一次
      api(MIRRORS[1], "url", t.server, t.id, "br=" + S.br);
      audio.src = api(MIRRORS[1], "url", t.server, t.id, "br=" + S.br);
      audio.play().catch(() => {});
      return;
    }
    toast("这首暂时取不到音源，已跳过");
    setTimeout(() => next(true), 600);
  });
  audio.addEventListener("play", () => setPlayingUI(true));
  audio.addEventListener("pause", () => setPlayingUI(false));
  audio.addEventListener("timeupdate", () => {
    const d = audio.duration || 0;
    const p = d ? audio.currentTime / d : 0;
    const pct = (p * 100).toFixed(2) + "%";
    $("#barPct").style.width = pct;
    const seek = $("#seek");
    if (seek) seek.style.setProperty("--p", pct);
    if (document.activeElement !== seek) seek.value = Math.round(p * 1000);
    $("#tNow").textContent = fmt(audio.currentTime);
    if (d) $("#tTotal").textContent = fmt(d);
    syncLyrics(audio.currentTime - 0.15);
  });
  audio.addEventListener("ended", () => {
    if (S.mode === "one") { audio.currentTime = 0; audio.play().catch(() => {}); return; }
    next(true);
  });

  function next(auto) {
    if (!S.queue.length) return;
    let i;
    if (S.mode === "shuffle") {
      i = Math.floor(Math.random() * S.queue.length);
      if (S.queue.length > 1 && i === S.qIndex) i = (i + 1) % S.queue.length;
    } else {
      i = S.qIndex + 1;
      if (i >= S.queue.length) {
        if (auto) i = 0; else return;
      }
    }
    playAt(S.queue, i, true);
  }
  function prev() {
    if (!S.queue.length) return;
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    let i = S.qIndex - 1;
    if (i < 0) i = S.queue.length - 1;
    playAt(S.queue, i, true);
  }

  /* ---------------- 播放页 ---------------- */
  function updateNow(t) {
    if (!t) return;
    $("#bar").hidden = false;
    $("#barTitle").textContent = t.name;
    $("#barArtist").textContent = t.artist;
    const c = coverOf(t);
    $("#barCover").src = c;
    $("#shTitle").textContent = t.name;
    $("#shArtist").textContent = t.artist;
    $("#bigCover").src = c;
    $("#sheetBg").style.backgroundImage = c ? `url("${c}")` : "none";
    $("#favBtn").classList.toggle("on", isFav(t));
    $("#favBtn").innerHTML = `<svg><use href="${isFav(t) ? "#i-heart-fill" : "#i-heart"}"/></svg>`;
    pushRecent(t);
    loadLyrics(t);
    markPlayingRows();
  }

  function openSheet() { $("#play").hidden = false; }
  function closeSheet() { $("#play").hidden = true; }

  /* ---------------- 歌词 ---------------- */
  async function loadLyrics(t) {
    S.lyrics = [];
    S.lyricAt = -1;
    const inner = $("#lyricInner");
    inner.innerHTML = `<p class="lyric-empty">歌词加载中…</p>`;
    inner.style.transform = "none";
    let txt = "";
    for (const base of MIRRORS) {
      try {
        const res = await fetch(api(base, "lrc", t.server, t.id), { mode: "cors" });
        if (!res.ok) continue;
        txt = await res.text();
        if (txt && txt.trim()) break;
      } catch {}
    }
    if (S.queue[S.qIndex] !== t) return;
    const lines = parseLrc(txt);
    if (!lines.length) {
      inner.innerHTML = `<p class="lyric-empty">这首歌没有歌词</p>`;
      return;
    }
    S.lyrics = lines;
    inner.innerHTML = "";
    const frag = document.createDocumentFragment();
    lines.forEach((l, i) => {
      const b = el("button", "lyric-line", l.text);
      b.type = "button";
      b.dataset.i = i;
      b.addEventListener("click", () => { audio.currentTime = l.t; });
      frag.appendChild(b);
    });
    inner.appendChild(frag);
  }

  function parseLrc(txt) {
    if (!txt) return [];
    const out = [];
    const re = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
    for (const raw of txt.split(/\r?\n/)) {
      const tags = [...raw.matchAll(re)];
      if (!tags.length) continue;
      const text = raw.replace(re, "").trim();
      if (!text) continue;
      for (const m of tags) {
        const mm = +m[1], ss = +m[2];
        let ms = m[3] ? +m[3] : 0;
        if (m[3] && m[3].length === 2) ms *= 10;
        if (m[3] && m[3].length === 1) ms *= 100;
        out.push({ t: mm * 60 + ss + ms / 1000, text });
      }
    }
    out.sort((a, b) => a.t - b.t);
    // 去掉连续重复行
    return out.filter((l, i) => i === 0 || l.text !== out[i - 1].text);
  }

  function syncLyrics(time) {
    if (!S.lyrics.length) return;
    let idx = -1;
    for (let i = 0; i < S.lyrics.length; i++) {
      if (S.lyrics[i].t <= time) idx = i; else break;
    }
    if (idx === S.lyricAt) return;
    S.lyricAt = idx;
    const box = $("#lyricInner");
    const lines = box.children;
    for (let i = 0; i < lines.length; i++) lines[i].classList.toggle("current", i === idx);
    if (idx >= 0) {
      const node = lines[idx];
      const target = node.offsetTop + node.offsetHeight / 2 - box.parentElement.clientHeight / 2;
      box.style.transform = `translateY(${-Math.max(0, target)}px)`;
    }
  }

  /* ---------------- 收藏 / 最近 ---------------- */
  function isFav(t) { return S.fav.some(x => x.server === t.server && x.id === t.id); }
  function toggleFav(t) {
    if (!t) return;
    if (isFav(t)) {
      S.fav = S.fav.filter(x => !(x.server === t.server && x.id === t.id));
      toast("已取消收藏");
    } else {
      S.fav.unshift(t);
      if (S.fav.length > 300) S.fav.length = 300;
      toast("已收藏");
    }
    store.set(LS.fav, S.fav);
    $("#favBtn").classList.toggle("on", isFav(t));
    $("#favBtn").innerHTML = `<svg><use href="${isFav(t) ? "#i-heart-fill" : "#i-heart"}"/></svg>`;
    renderFav();
    renderFavCount();
    markPlayingRows();
  }
  function pushRecent(t) {
    S.recent = [t, ...S.recent.filter(x => !(x.server === t.server && x.id === t.id))].slice(0, 20);
    store.set(LS.recent, S.recent);
    renderRecent();
  }

  /* ---------------- 渲染 ---------------- */
  function renderPlaylists() {
    const box = $("#plGrid");
    box.innerHTML = "";
    for (const pl of PLAYLISTS) {
      const b = el("button", "pl-card");
      b.type = "button";
      b.innerHTML = `<span class="pl-badge">${pl.mark}</span>
        <span class="pl-txt"><span class="pl-name">${pl.name}</span><span class="pl-meta">${pl.desc}</span></span>`;
      b.addEventListener("click", () => openList(pl));
      box.appendChild(b);
    }
  }

  function trackRow(t, i, list, opts = {}) {
    const row = el("div", "track-row");
    const idx = el("span", "tr-idx", opts.showIndex === false ? "" : String(i + 1).padStart(2, "0"));
    const main = el("button", "tr-main");
    main.type = "button";
    main.innerHTML = `<span class="tr-name">${esc(t.name)}</span><span class="tr-artist">${esc(t.artist)}</span>`;
    main.addEventListener("click", () => playAt(list, i));
    const fav = el("button", "tr-fav" + (isFav(t) ? " on" : ""));
    fav.type = "button";
    fav.setAttribute("aria-label", "收藏");
    fav.innerHTML = `<svg><use href="${isFav(t) ? "#i-heart-fill" : "#i-heart"}"/></svg>`;
    fav.addEventListener("click", e => { e.stopPropagation(); toggleFav(t); });
    row.append(idx, main, fav);
    row.dataset.key = t.server + ":" + t.id;
    return row;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  async function openList(pl) {
    showView("list");
    $("#listTitle").textContent = pl.name;
    $("#listMeta").textContent = "加载中…";
    const box = $("#listTracks");
    box.innerHTML = `<p class="empty">正在拉取曲目…</p>`;
    let items = [];
    try {
      items = await loadPlaylist(pl);
    } catch {
      $("#listMeta").textContent = "加载失败";
      box.innerHTML = `<p class="empty">曲目没拉到，可能是音源镜像暂时不通。<br>下拉或回上一页重进可以再试。</p>`;
      return;
    }
    S.curList = items;
    $("#listMeta").textContent = `共 ${items.length} 首 · ${pl.desc}`;
    box.innerHTML = "";
    const frag = document.createDocumentFragment();
    items.forEach((t, i) => frag.appendChild(trackRow(t, i, items)));
    box.appendChild(frag);
    markPlayingRows();
    $("#listPlayAll").onclick = () => { if (items.length) playAt(items, 0); };
  }

  function renderRecent() {
    const wrap = $("#recentShelf");
    const list = $("#recentList");
    wrap.hidden = S.recent.length === 0;
    list.innerHTML = "";
    for (const t of S.recent.slice(0, 3)) {
      list.appendChild(miniRow(t));
    }
  }
  function renderFav() {
    const wrap = $("#favShelf");
    const list = $("#favList");
    wrap.hidden = S.fav.length === 0;
    list.innerHTML = "";
    for (const t of S.fav.slice(0, 3)) list.appendChild(miniRow(t));
    const box = $("#favTracks");
    box.innerHTML = "";
    if (!S.fav.length) {
      $("#favEmpty").hidden = false;
      $("#favMeta").textContent = "点歌单里的心形按钮收藏";
    } else {
      $("#favEmpty").hidden = true;
      $("#favMeta").textContent = `共 ${S.fav.length} 首 · 存在这台手机的浏览器里`;
      const frag = document.createDocumentFragment();
      S.fav.forEach((t, i) => frag.appendChild(trackRow(t, i, S.fav)));
      box.appendChild(frag);
    }
    markPlayingRows();
  }
  function renderFavCount() {
    $("#favCount").textContent = String(S.fav.length);
  }
  function miniRow(t) {
    const b = el("button", "mini-row");
    b.type = "button";
    b.innerHTML = `<img src="${coverOf(t)}" alt="" loading="lazy">
      <span class="mini-txt"><strong>${esc(t.name)}</strong><span>${esc(t.artist)}</span></span>`;
    b.addEventListener("click", () => playAt(S.recent.some(x => x.id === t.id) ? S.recent : [t], S.recent.indexOf(t) >= 0 ? S.recent.indexOf(t) : 0, true));
    return b;
  }

  function markPlayingRows() {
    const cur = S.queue[S.qIndex];
    const key = cur ? cur.server + ":" + cur.id : "";
    document.querySelectorAll(".track-row").forEach(r => {
      r.classList.toggle("is-playing", r.dataset.key === key);
    });
  }

  function renderQueue() {
    const box = $("#queueList");
    $("#queueMeta").textContent = `${S.queue.length} 首`;
    box.innerHTML = "";
    const frag = document.createDocumentFragment();
    S.queue.forEach((t, i) => frag.appendChild(trackRow(t, i, S.queue)));
    box.appendChild(frag);
    markPlayingRows();
  }

  let searchTimer = 0;
  function renderSearch() {
    const q = ($("#searchInput").value || "").trim().toLowerCase();
    const box = $("#searchResults");
    const empty = $("#searchEmpty");
    const clear = $("#searchClear");
    clear.hidden = !q;
    if (!q) {
      box.innerHTML = "";
      empty.hidden = !S.indexReady;
      empty.textContent = S.indexReady ? `曲库已就绪：${S.index.length} 首，输入歌名或歌手开始搜。` : "正在准备曲库…";
      return;
    }
    const hits = S.index.filter(t => t.name.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)).slice(0, 80);
    box.innerHTML = "";
    empty.hidden = hits.length > 0;
    if (!hits.length) {
      empty.textContent = S.indexReady ? `曲库里没找到「${q}」。试试歌手名，或去榜单里逛逛。` : "曲库还在加载，稍等几秒再搜。";
      return;
    }
    const frag = document.createDocumentFragment();
    hits.forEach((t, i) => frag.appendChild(trackRow(t, i, hits)));
    box.appendChild(frag);
    markPlayingRows();
  }

  const CHIPS = ["周深", "陈奕迅", "林俊杰", "华语", "纯音乐", "live", "粤语", "钢琴", "夜", "夏天"];
  function renderChips() {
    const box = $("#searchChips");
    box.innerHTML = "";
    for (const c of CHIPS) {
      const b = el("button", "chip", c);
      b.type = "button";
      b.addEventListener("click", () => { $("#searchInput").value = c; renderSearch(); });
      box.appendChild(b);
    }
  }

  function renderCacheMeta() {
    const n = S.index.length;
    $("#cacheMeta").textContent = n ? `${n} 首已索引` : "未索引";
  }

  /* ---------------- 视图切换 ---------------- */
  function showView(name) {
    for (const v of document.querySelectorAll("#views .view")) {
      v.hidden = v.id !== "view-" + name;
    }
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("is-on", t.dataset.tab === name));
    if (name === "search" && !S.indexReady) ensureIndex();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  let toastTimer = 0;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 1900);
  }

  function fmt(s) {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return m + ":" + String(r).padStart(2, "0");
  }

  /* ---------------- 事件 ---------------- */
  function bind() {
    document.querySelectorAll(".tab").forEach(t => {
      t.addEventListener("click", () => {
        const tab = t.dataset.tab;
        if (tab === "fav") renderFav();
        showView(tab);
      });
    });
    $("#backBtn").addEventListener("click", () => showView("home"));
    $("#heroPlay").addEventListener("click", async () => {
      if (!S.indexReady) {
        toast("曲库正在准备，稍等一下");
        try { await ensureIndex(); } catch {}
      }
      if (!S.index.length) { toast("曲库还没拉到，检查一下网络"); return; }
      const pool = S.index.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      playAt(pool.slice(0, 40), 0);
    });
    $("#barOpen").addEventListener("click", openSheet);
    $("#barToggle").addEventListener("click", () => { audio.paused ? audio.play().catch(() => toast("点一下再试")) : audio.pause(); });
    $("#barNext").addEventListener("click", () => next(false));
    $("#barPrev").addEventListener("click", prev);
    $("#sheetDown").addEventListener("click", closeSheet);
    $("#toggleBtn").addEventListener("click", () => { audio.paused ? audio.play().catch(() => {}) : audio.pause(); });
    $("#nextBtn").addEventListener("click", () => next(false));
    $("#prevBtn").addEventListener("click", prev);
    $("#favBtn").addEventListener("click", () => toggleFav(S.queue[S.qIndex]));
    $("#listBtn").addEventListener("click", () => { renderQueue(); $("#queue").hidden = false; });
    $("#queueDown").addEventListener("click", () => { $("#queue").hidden = true; });
    $("#modeBtn").addEventListener("click", () => {
      S.mode = S.mode === "list" ? "one" : S.mode === "one" ? "shuffle" : "list";
      const icon = S.mode === "shuffle" ? "#i-shuffle" : "#i-repeat";
      $("#modeBtn").innerHTML = `<svg><use href="${icon}"/></svg>`;
      $("#modeBtn").style.color = S.mode === "list" ? "" : "var(--accent)";
      toast(S.mode === "list" ? "列表循环" : S.mode === "one" ? "单曲循环" : "随机播放");
    });
    $("#seek").addEventListener("input", e => {
      const d = audio.duration || 0;
      if (d) audio.currentTime = (e.target.value / 1000) * d;
    });
    $("#searchInput").addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(renderSearch, 120);
    });
    $("#searchClear").addEventListener("click", () => { $("#searchInput").value = ""; renderSearch(); });
    document.querySelectorAll("[data-act='clearRecent']").forEach(b => b.addEventListener("click", () => {
      S.recent = []; store.set(LS.recent, []); renderRecent();
    }));
    document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.tab === "fav") renderFav();
      showView(b.dataset.tab);
    }));
    $("#skinBtn").addEventListener("click", () => {
      const order = ["ink", "navy", "jade", "paper", "sakura"];
      applySkin(order[(order.indexOf(S.skin) + 1) % order.length]);
    });
    document.querySelectorAll(".skin-dot").forEach(b => b.addEventListener("click", () => applySkin(b.dataset.skin)));
    document.querySelectorAll("#qualityRow .opt").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("#qualityRow .opt").forEach(x => x.classList.toggle("is-on", x === b));
      S.br = +b.dataset.br;
      store.set(LS.br, S.br);
      const cur = S.queue[S.qIndex];
      if (cur && !audio.paused) {
        const at = audio.currentTime;
        audio.src = audioUrl(cur);
        audio.currentTime = at;
        audio.play().catch(() => {});
        toast("已切换音质，正在重新加载");
      } else {
        toast("音质已设为 " + b.textContent.trim());
      }
    }));
    $("#refreshBtn").addEventListener("click", async () => {
      toast("正在刷新曲库");
      for (const pl of PLAYLISTS) store.del(LS.pl(pl.key));
      await ensureIndex(true);
      toast("曲库已刷新：" + S.index.length + " 首");
    });
    $("#clearBtn").addEventListener("click", () => {
      for (const pl of PLAYLISTS) store.del(LS.pl(pl.key));
      store.del(LS.fav); store.del(LS.recent);
      S.fav = []; S.recent = []; S.index = []; S.indexReady = false;
      renderFav(); renderRecent(); renderFavCount(); renderCacheMeta(); renderSearch();
      toast("本地数据已清空");
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { $("#queue").hidden = true; closeSheet(); }
    });
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    applySkin(S.skin);
    renderPlaylists();
    renderChips();
    renderRecent();
    renderFav();
    renderFavCount();
    renderQueue();
    bind();
    // 音质初始态
    document.querySelectorAll("#qualityRow .opt").forEach(x => x.classList.toggle("is-on", +x.dataset.br === S.br));
    // 恢复上次播放（不自动播放）
    const last = S.recent[0];
    if (last) {
      $("#bar").hidden = false;
      $("#barTitle").textContent = last.name;
      $("#barArtist").textContent = last.artist;
      $("#barCover").src = coverOf(last);
      S.queue = [last];
      S.qIndex = 0;
      $("#shTitle").textContent = last.name;
      $("#shArtist").textContent = last.artist;
      $("#bigCover").src = coverOf(last);
      $("#sheetBg").style.backgroundImage = `url("${coverOf(last)}")`;
    }
    ensureIndex().catch(() => {});
    // PWA
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

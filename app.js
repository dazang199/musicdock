/* 音乐坞 · 随身版 2.0
   纯前端在线曲库：歌单与音频来自公开镜像，播放走 audio 直链。 */
(() => {
  "use strict";

  const MIRRORS = [
    "https://api.qijieya.cn/meting/",
    "https://api.injahow.cn/meting/"
  ];

  const ALL = [
    { key: "hot",     name: "热歌榜",     mark: "热", server: "netease", id: "3778678",    desc: "当下最热",   kind: "rank" },
    { key: "new",     name: "新歌榜",     mark: "新", server: "netease", id: "3779629",    desc: "刚上架",     kind: "rank" },
    { key: "soar",    name: "飙升榜",     mark: "升", server: "netease", id: "19723756",   desc: "上升最快",   kind: "rank" },
    { key: "origin",  name: "原创榜",     mark: "原", server: "netease", id: "2884035",    desc: "独立原创",   kind: "pl" },
    { key: "pure",    name: "纯音乐",     mark: "纯", server: "netease", id: "71384707",   desc: "无人声",     kind: "pl" },
    { key: "acg",     name: "ACG",       mark: "漫", server: "netease", id: "71385702",   desc: "动画游戏",   kind: "pl" },
    { key: "old",     name: "经典老歌",   mark: "旧", server: "netease", id: "4949443",    desc: "回忆杀",     kind: "pl" },
    { key: "canto",   name: "粤语",       mark: "粤", server: "netease", id: "3050076",    desc: "粤语精选",   kind: "pl" },
    { key: "tencent", name: "腾讯热歌",   mark: "企", server: "tencent", id: "7011264340", desc: "另一音源",   kind: "pl" },
    { key: "xs1",     name: "郭德纲相声·高清合集", mark: "相", server: "netease", id: "10138407003", desc: "33 段 · 高清", kind: "xs" },
    { key: "xs2",     name: "睡觉必备·郭德纲于谦", mark: "眠", server: "netease", id: "9698780885",  desc: "135 段 · 助眠", kind: "xs" },
    { key: "xs3",     name: "郭德纲于谦相声", mark: "纲", server: "netease", id: "2501432595",  desc: "152 段 · 合集", kind: "xs" }
  ];
  const byKey = k => ALL.find(x => x.key === k);

  const LS = {
    skin: "mdv3_skin", br: "mdv3_br", fav: "mdv3_fav", recent: "mdv3_recent",
    mode: "mdv3_mode", sleep: "mdv3_sleep", pl: k => "mdv3_pl_" + k
  };
  const TTL = 6 * 3600 * 1000;

  // 1.0 → 2.0 一次性迁移（旧前缀 mdv2_* 的皮肤、收藏、最近、循环模式）
  try {
    if (localStorage.getItem("mdv3_migrated") !== "1") {
      [["mdv2_skin", "mdv3_skin"], ["mdv2_fav", "mdv3_fav"], ["mdv2_recent", "mdv3_recent"],
       ["mdv2_mode", "mdv3_mode"], ["mdv2_br", "mdv3_br"]].forEach(([o, n]) => {
        const v = localStorage.getItem(o);
        if (v != null && localStorage.getItem(n) == null) localStorage.setItem(n, v);
      });
      localStorage.setItem("mdv3_migrated", "1");
    }
  } catch {}

  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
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
  const fmt = s => {
    if (!isFinite(s) || s < 0) s = 0;
    s = Math.round(s);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };

  const S = {
    br: store.get(LS.br, 320),
    skin: store.get(LS.skin, "ink"),
    fav: store.get(LS.fav, []),
    recent: store.get(LS.recent, []),
    mode: store.get(LS.mode, "list"),
    queue: [],
    qIndex: -1,
    track: null,
    index: null,
    indexPromise: null,
    curList: null,
    lyrics: [],
    lyricAt: -1,
    sleepMin: 0,
    sleepEnd: 0,
    sleepTimer: null,
    seekDragging: false
  };

  /* ---------------- 接口层 ---------------- */
  const api = (base, type, server, id, extra) =>
    `${base}?server=${encodeURIComponent(server)}&type=${type}&id=${encodeURIComponent(id)}` + (extra ? "&" + extra : "");

  async function fetchJson(path) {
    let lastErr;
    for (const base of MIRRORS) {
      try {
        const res = await fetch(base + path, { mode: "cors" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = JSON.parse(await res.text());
        if (Array.isArray(data) && !data.length) throw new Error("empty");
        return data;
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error("mirror failed");
  }

  function toTrack(item) {
    if (!item || !item.url) return null;
    let u;
    try { u = new URL(item.url, "https://x/"); } catch { return null; }
    const id = u.searchParams.get("id");
    const server = u.searchParams.get("server") || "netease";
    if (!id) return null;
    return {
      id, server,
      name: (item.name || "未知曲目").trim(),
      artist: (item.artist || "未知").trim(),
      pic: item.pic || ""
    };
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

  function ensureIndex() {
    if (S.index) return Promise.resolve(S.index);
    if (S.indexPromise) return S.indexPromise;
    S.indexPromise = (async () => {
      const chunks = await Promise.all(ALL.map(async pl => {
        try { return await loadPlaylist(pl); } catch { return []; }
      }));
      const seen = new Set();
      const out = [];
      chunks.forEach(list => list.forEach(t => {
        const k = t.server + ":" + t.id;
        if (seen.has(k)) return;
        seen.add(k);
        out.push(t);
      }));
      S.index = out;
      const tip = $("#libTip");
      if (tip) tip.textContent = "曲库 " + out.length + " 首";
      const xsCount = $("#xsCount");
      if (xsCount && out.length) xsCount.textContent = out.length + " 首可选";
      return out;
    })();
    return S.indexPromise;
  }

  /* ---------------- 皮肤 ---------------- */
  const SKINS = ["ink", "navy", "jade", "paper", "sakura", "auto"];
  const SKIN_NAME = { ink: "墨铜", navy: "深空", jade: "青瓷", paper: "暖纸", sakura: "樱雾" };

  function effectiveSkin() {
    if (S.skin !== "auto") return S.skin;
    return matchMedia("(prefers-color-scheme: light)").matches ? "paper" : "ink";
  }
  function applySkin() {
    const eff = effectiveSkin();
    document.documentElement.dataset.skin = eff;
    const tc = eff === "paper" ? "#f5efe4" : (eff === "navy" ? "#0d1420" : eff === "jade" ? "#0b1512" : eff === "sakura" ? "#1a1218" : "#0f1013");
    const meta = $("#themeColor");
    if (meta) meta.content = tc;
    $$("#skinRow .skin-dot").forEach(b => b.classList.toggle("is-on", b.dataset.skin === S.skin));
    const tip = $("#skinTip");
    if (tip) tip.textContent = "当前：" + (S.skin === "auto" ? "跟随系统（" + SKIN_NAME[eff] + "）" : SKIN_NAME[S.skin]);
  }
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
    if (S.skin === "auto") applySkin();
  });

  /* ---------------- 渲染：首页 ---------------- */
  function coverImg(track, cls) {
    const d = el("div", cls || "pl-cover");
    if (track && track.pic) {
      const img = el("img");
      img.loading = "lazy";
      img.src = track.pic;
      img.alt = "";
      d.appendChild(img);
    }
    return d;
  }

  async function renderHome() {
    const grid = $("#plGrid");
    grid.innerHTML = "";
    const preload = byKey("hot");
    let hotList = [];
    try { hotList = await loadPlaylist(preload); } catch {}

    // 今日推荐背景
    const heroBg = $("#heroBg");
    if (hotList.length && hotList[0].pic) heroBg.style.backgroundImage = `url("${hotList[0].pic}")`;
    const now = new Date();
    $("#heroDate").textContent = String(now.getMonth() + 1).padStart(2, "0") + " / " + String(now.getDate()).padStart(2, "0");
    $("#heroSub").textContent = "按你的曲库随机 30 首，越听越对味";
    $("#libTip").textContent = "曲库整理中…";

    // 推荐歌单（前 6）
    const picks = ALL.filter(x => x.kind !== "xs").slice(0, 6);
    for (const pl of picks) {
      const list = (pl.key === "hot" ? hotList : await safeLoad(pl));
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverImg(list[0], "pl-cover");
      const mask = el("span", "pl-mask");
      cover.appendChild(mask);
      if (!list.length) cover.appendChild(el("span", "pl-mark", pl.mark));
      const cnt = el("span", "pl-count");
      cnt.innerHTML = `<svg><use href="#i-ear"/></svg>`;
      cnt.appendChild(document.createTextNode(list.length + " 首"));
      cover.appendChild(cnt);
      card.appendChild(cover);
      card.appendChild(el("p", "pl-name", pl.name));
      card.appendChild(el("p", "pl-desc", pl.desc));
      card.addEventListener("click", () => openList(pl));
      grid.appendChild(card);
    }

    // 排行榜横滑
    const rankRow = $("#rankRow");
    rankRow.innerHTML = "";
    for (const pl of ALL.filter(x => x.kind === "rank")) {
      const list = (pl.key === "hot" ? hotList : await safeLoad(pl));
      const card = el("button", "rank-card");
      card.type = "button";
      const cover = coverImg(list[0], "rank-cover");
      if (!list.length) cover.appendChild(el("span", "pl-mark", pl.mark));
      card.appendChild(cover);
      card.appendChild(el("p", "rank-name", pl.name));
      card.appendChild(el("p", "rank-tip", list.slice(0, 2).map(t => t.name).join(" / ") || pl.desc));
      card.addEventListener("click", () => openList(pl));
      rankRow.appendChild(card);
    }

    // 相声横滑
    const xsRow = $("#xsRow");
    xsRow.innerHTML = "";
    for (const pl of ALL.filter(x => x.kind === "xs")) {
      const list = await safeLoad(pl);
      const card = el("button", "xs-card");
      card.type = "button";
      const cover = coverImg(list[0], "xs-cover");
      if (!list.length) cover.appendChild(el("span", "pl-mark", pl.mark));
      card.appendChild(cover);
      card.appendChild(el("p", "xs-name", pl.name.replace("·", " · ")));
      card.appendChild(el("p", "xs-tip", list.length + " 段"));
      card.addEventListener("click", () => openList(pl));
      xsRow.appendChild(card);
    }
  }

  async function safeLoad(pl) {
    try { return await loadPlaylist(pl); } catch { return []; }
  }

  /* ---------------- 歌单详情 ---------------- */
  async function openList(pl) {
    showView("list");
    S.curList = pl;
    $("#listName").textContent = pl.name;
    $("#listMeta").textContent = "加载中…";
    $("#listCover").innerHTML = "";
    $("#listTracks").innerHTML = '<p class="empty">正在拉取曲目…</p>';
    const list = await safeLoad(pl);
    if (!list.length) {
      $("#listMeta").textContent = "没有拉到曲目";
      $("#listTracks").innerHTML = '<p class="empty">这个歌单暂时拉不到，回上一页再试一次。</p>';
      return;
    }
    $("#listMeta").textContent = "共 " + list.length + " 首 · " + pl.desc;
    const cover = coverImg(list[0], "");
    cover.style.cssText = "width:100%;height:100%";
    $("#listCover").appendChild(cover);
    renderTracks($("#listTracks"), list, pl);
    $("#listPlayAll").onclick = () => playQueue(list, 0, pl.name);
    $("#listShuffle").onclick = () => {
      const idx = Math.floor(Math.random() * list.length);
      playQueue(list, idx, pl.name);
    };
  }

  function renderTracks(box, list, pl, opts) {
    box.innerHTML = "";
    list.forEach((t, i) => {
      const row = el("div", "track-row");
      row.dataset.i = i;
      const idx = el("span", "tr-index", String(i + 1).padStart(2, "0"));
      row.appendChild(idx);
      const main = el("button", "tr-main");
      main.type = "button";
      main.appendChild(el("span", "tr-name", t.name));
      main.appendChild(el("span", "tr-sub", t.artist));
      main.addEventListener("click", () => playQueue(list, i, pl ? pl.name : "当前列表"));
      row.appendChild(main);
      const fav = el("button", "tr-fav" + (isFav(t) ? " on" : ""));
      fav.type = "button";
      fav.innerHTML = `<svg><use href="#${isFav(t) ? "i-heart-fill" : "i-heart"}"/></svg>`;
      fav.addEventListener("click", e => {
        e.stopPropagation();
        toggleFav(t);
        fav.classList.toggle("on", isFav(t));
        fav.innerHTML = `<svg><use href="#${isFav(t) ? "i-heart-fill" : "i-heart"}"/></svg>`;
      });
      row.appendChild(fav);
      box.appendChild(row);
    });
    if (!list.length) box.innerHTML = '<p class="empty">这里还空着</p>';
  }

  /* ---------------- 相声页 ---------------- */
  let xsBusy = false;
  async function renderXsp() {
    if (xsBusy) return;
    xsBusy = true;
    const grid = $("#xsGrid");
    grid.innerHTML = "";
    const xs = ALL.filter(x => x.kind === "xs");
    let first = null;
    for (const pl of xs) {
      const list = await safeLoad(pl);
      if (!first && list.length) first = { pl, list };
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverImg(list[0], "pl-cover");
      if (!list.length) cover.appendChild(el("span", "pl-mark", pl.mark));
      const cnt = el("span", "pl-count");
      cnt.innerHTML = `<svg><use href="#i-ear"/></svg>`;
      cnt.appendChild(document.createTextNode(list.length + " 段"));
      cover.appendChild(cnt);
      card.appendChild(cover);
      card.appendChild(el("p", "pl-name", pl.name));
      card.appendChild(el("p", "pl-desc", pl.desc));
      card.addEventListener("click", () => openList(pl));
      grid.appendChild(card);
    }
    if (first) {
      $("#xsCount").textContent = first.list.length + " 段 · " + first.pl.name.replace("·", " · ");
      renderTracks($("#xsTracks"), first.list, first.pl);
      $("#xsSub").textContent = first.pl.name + " · 共 " + first.list.length + " 段";
    } else {
      $("#xsTracks").innerHTML = '<p class="empty">相声段子暂时拉不到，稍后再试。</p>';
    }
    xsBusy = false;
    updateSleepUI();
  }

  /* ---------------- 我的 ---------------- */
  function renderMine() {
    $("#favCount").textContent = S.fav.length + " 首";
    renderTracks($("#recentList"), S.recent.slice(0, 30), { name: "最近播放" });
    renderTracks($("#favList"), S.fav, { name: "我喜欢" });
    if (!S.recent.length) $("#recentList").innerHTML = '<p class="empty">还没有播放记录</p>';
    if (!S.fav.length) $("#favList").innerHTML = '<p class="empty">点曲目右侧的心，就能收进来</p>';
  }

  const isFav = t => !!t && S.fav.some(x => x.server === t.server && x.id === t.id);
  function toggleFav(t) {
    if (!t) return;
    if (isFav(t)) {
      S.fav = S.fav.filter(x => !(x.server === t.server && x.id === t.id));
      toast("已取消收藏");
    } else {
      S.fav.unshift({ id: t.id, server: t.server, name: t.name, artist: t.artist, pic: t.pic });
      toast("已加入我喜欢的音乐");
    }
    store.set(LS.fav, S.fav);
    syncFavBtn();
    if (!$("#view-mine").hidden) renderMine();
  }
  function pushRecent(t) {
    if (!t) return;
    S.recent = S.recent.filter(x => !(x.server === t.server && x.id === t.id));
    S.recent.unshift({ id: t.id, server: t.server, name: t.name, artist: t.artist, pic: t.pic });
    S.recent = S.recent.slice(0, 80);
    store.set(LS.recent, S.recent);
  }

  /* ---------------- 播放 ---------------- */
  const audio = $("#audio");

  function playQueue(list, i, from) {
    S.queue = list.slice();
    S.curList = from || null;
    S.qIndex = i;
    playCurrent();
    renderQueue();
  }

  async function playCurrent() {
    const t = S.queue[S.qIndex];
    if (!t) return;
    S.track = t;
    S.lyricAt = -1;
    S.lyrics = [];
    updateNowPlaying();
    showMini();
    pushRecent(t);

    let url = api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br);
    audio.src = url;
    try { await audio.play(); } catch (e) {
      // 换镜像再试一次
      audio.src = api(MIRRORS[1], "url", t.server, t.id, "br=" + S.br);
      try { await audio.play(); } catch { toast("这首暂时播不了，已跳到下一首"); setTimeout(next, 600); return; }
    }
    loadLyric(t);
    renderQueue();
    syncPlayUI();
  }

  function next(auto) {
    if (!S.queue.length) return;
    if (S.mode === "shuffle" && S.queue.length > 1) {
      let n = S.qIndex;
      while (n === S.qIndex) n = Math.floor(Math.random() * S.queue.length);
      S.qIndex = n;
    } else {
      S.qIndex = (S.qIndex + 1) % S.queue.length;
    }
    playCurrent();
  }
  function prev() {
    if (!S.queue.length) return;
    if (audio.currentTime > 4) { audio.currentTime = 0; return; }
    S.qIndex = (S.qIndex - 1 + S.queue.length) % S.queue.length;
    playCurrent();
  }
  function togglePlay() {
    if (!S.track) return;
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  }

  audio.addEventListener("ended", () => {
    if (S.mode === "one") { audio.currentTime = 0; audio.play().catch(() => {}); return; }
    next(true);
  });
  audio.addEventListener("error", () => {
    if (!audio.src) return;
    const t = S.track;
    if (!t) return;
    const alt = audio.src.includes("qijieya") ? MIRRORS[1] : MIRRORS[0];
    const target = api(alt, "url", t.server, t.id, "br=" + S.br);
    if (audio.dataset.retried === target) { toast("这首播不了，跳过"); next(true); return; }
    audio.dataset.retried = target;
    const pos = audio.currentTime;
    audio.src = target;
    audio.currentTime = pos || 0;
    audio.play().catch(() => {});
  });
  audio.addEventListener("play", syncPlayUI);
  audio.addEventListener("pause", syncPlayUI);
  audio.addEventListener("timeupdate", () => {
    syncPlayUI();
    syncLyric();
  });
  audio.addEventListener("loadedmetadata", () => {
    $("#tDur").textContent = fmt(audio.duration);
    syncPlayUI();
  });

  function syncPlayUI() {
    const playing = !audio.paused && !!audio.src;
    $$("#pvPlay, #miniPlay").forEach(b => {
      b.innerHTML = `<svg><use href="#${playing ? "i-pause" : "i-play"}"/></svg>`;
    });
    const disc = $("#pvDisc");
    if (disc) disc.classList.toggle("is-playing", playing);
  }

  function updateNowPlaying() {
    const t = S.track;
    if (!t) return;
    $("#pvTitle").textContent = t.name;
    $("#pvArtist").textContent = t.artist;
    $("#miniTitle").textContent = t.name;
    $("#miniArtist").textContent = t.artist;
    const cover = $("#pvCover");
    cover.src = t.pic || "";
    cover.alt = t.name;
    $("#pvBg").style.backgroundImage = t.pic ? `url("${t.pic}")` : "";
    $("#lfBg").style.backgroundImage = t.pic ? `url("${t.pic}")` : "";
    const mc = $("#miniCover");
    mc.innerHTML = t.pic ? `<img src="${t.pic}" alt="">` : "";
    $("#lfSub").textContent = t.name + " — " + t.artist;
    syncFavBtn();
    syncPlayUI();
    $("#tCur").textContent = "0:00";
    $("#tDur").textContent = "0:00";
  }

  function syncFavBtn() {
    const on = isFav(S.track);
    const b = $("#pvFav");
    if (b) {
      b.classList.toggle("is-on", on);
      b.querySelector("span").textContent = on ? "已收藏" : "收藏";
      b.querySelector("svg use").setAttribute("href", on ? "#i-heart-fill" : "#i-heart");
    }
  }

  function showMini() {
    const bar = $("#miniBar");
    bar.hidden = false;
    document.body.classList.remove("bar-hidden");
  }

  /* ---------------- 歌词 ---------------- */
  function parseLrc(text) {
    const out = [];
    const re = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
    (text || "").split("\n").forEach(line => {
      const stamps = [];
      let m;
      while ((m = re.exec(line))) {
        const mm = +m[1], ss = +m[2], ms = m[3] ? +m[3].padEnd(3, "0") : 0;
        stamps.push(mm * 60 + ss + ms / 1000);
      }
      const content = line.replace(re, "").trim();
      if (!content || !stamps.length) return;
      stamps.forEach(t => out.push({ t, text: content }));
    });
    out.sort((a, b) => a.t - b.t);
    return out;
  }

  async function loadLyric(t) {
    S.lyrics = [];
    renderLyricFull();
    $("#pvLyricNow").textContent = "纯音乐，请欣赏";
    $("#pvLyricNext").textContent = "";
    try {
      let txt = "";
      for (const base of MIRRORS) {
        try {
          const res = await fetch(api(base, "lrc", t.server, t.id), { mode: "cors" });
          if (!res.ok) throw new Error("http");
          txt = await res.text();
          if (txt && txt.trim()) break;
        } catch {}
      }
      S.lyrics = parseLrc(txt);
    } catch {
      S.lyrics = [];
    }
    renderLyricFull();
    syncLyric(true);
  }

  function syncLyric(force) {
    const list = S.lyrics;
    if (!list.length) {
      if (force) { $("#pvLyricNow").textContent = "纯音乐，请欣赏"; $("#pvLyricNext").textContent = ""; }
      return;
    }
    const t = audio.currentTime;
    let idx = -1;
    for (let i = 0; i < list.length; i++) {
      if (list[i].t <= t + 0.15) idx = i; else break;
    }
    if (idx === S.lyricAt && !force) return;
    S.lyricAt = idx;
    $("#pvLyricNow").textContent = idx >= 0 ? list[idx].text : "···";
    $("#pvLyricNext").textContent = idx + 1 < list.length ? list[idx + 1].text : "";
    const lines = $$("#lfInner .lf-line");
    lines.forEach((n, i) => n.classList.toggle("active", i === idx));
    if (idx >= 0 && lines[idx]) {
      if (!$("#lyricFull").hidden) {
        lines[idx].scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }
  }

  function renderLyricFull() {
    const box = $("#lfInner");
    box.innerHTML = "";
    if (!S.lyrics.length) {
      box.innerHTML = '<p class="empty">这首歌暂时没有歌词</p>';
      return;
    }
    S.lyrics.forEach((l, i) => {
      const n = el("button", "lf-line", l.text);
      n.type = "button";
      n.addEventListener("click", () => {
        audio.currentTime = l.t;
        if (audio.paused) audio.play().catch(() => {});
        S.lyricAt = -1;
        syncLyric(true);
      });
      box.appendChild(n);
    });
  }

  /* ---------------- 队列 ---------------- */
  function renderQueue() {
    const box = $("#queueList");
    box.innerHTML = "";
    $("#queueMeta").textContent = S.queue.length + " 首" + (S.curList ? " · " + S.curList : "");
    S.queue.forEach((t, i) => {
      const row = el("div", "track-row" + (i === S.qIndex ? " is-playing" : ""));
      row.appendChild(el("span", "tr-index" + (i === S.qIndex ? " is-on" : ""), String(i + 1).padStart(2, "0")));
      const main = el("button", "tr-main");
      main.type = "button";
      main.appendChild(el("span", "tr-name", t.name));
      main.appendChild(el("span", "tr-sub", t.artist));
      main.addEventListener("click", () => { S.qIndex = i; playCurrent(); });
      row.appendChild(main);
      const del = el("button", "tr-fav");
      del.type = "button";
      del.innerHTML = '<svg><use href="#i-close"/></svg>';
      del.addEventListener("click", () => {
        S.queue.splice(i, 1);
        if (i < S.qIndex) S.qIndex--;
        if (i === S.qIndex) S.qIndex = Math.min(S.qIndex, S.queue.length - 1);
        renderQueue();
        if (!S.queue.length) { audio.pause(); $("#miniBar").hidden = true; document.body.classList.add("bar-hidden"); }
      });
      row.appendChild(del);
      box.appendChild(row);
    });
    if (!S.queue.length) box.innerHTML = '<p class="empty">队列是空的</p>';
  }

  /* ---------------- 睡眠定时 ---------------- */
  function setSleep(min) {
    S.sleepMin = min;
    clearInterval(S.sleepTimer);
    S.sleepTimer = null;
    if (!min) {
      S.sleepEnd = 0;
      store.set(LS.sleep, 0);
      toast("定时关闭已关掉");
    } else {
      S.sleepEnd = Date.now() + min * 60000;
      store.set(LS.sleep, min);
      toast(min + " 分钟后自动停");
      S.sleepTimer = setInterval(() => {
        if (!S.sleepEnd) return;
        updateSleepUI();
        if (Date.now() >= S.sleepEnd) {
          audio.pause();
          S.sleepEnd = 0;
          S.sleepMin = 0;
          store.set(LS.sleep, 0);
          clearInterval(S.sleepTimer);
          S.sleepTimer = null;
          toast("定时到，已暂停");
          updateSleepUI();
        }
      }, 1000);
    }
    updateSleepUI();
  }

  function sleepLeftText() {
    if (!S.sleepEnd) return "";
    const s = Math.max(0, Math.round((S.sleepEnd - Date.now()) / 1000));
    return fmt(s) + " 后停";
  }

  function updateSleepUI() {
    const left = sleepLeftText();
    const st = $("#sleepState");
    if (st) st.textContent = left || "未开启";
    const pt = $("#pvSleepTxt");
    if (pt) pt.textContent = left ? left.replace(" 后停", "") : "定时";
    const pvSleep = $("#pvSleep");
    if (pvSleep) pvSleep.classList.toggle("is-on", !!left);
    const tip = $("#sleepTip");
    if (tip) tip.textContent = left ? left : "睡前定时关闭，到点自动停";
    const hint = $("#sleepHint");
    if (hint) hint.textContent = left ? ("还剩 " + left.replace(" 后停", "") + " 自动暂停") : "到点自动暂停，再点一下继续。";
    $$("#sleepStack .opt-line").forEach(b => b.classList.toggle("is-on", +b.dataset.min === S.sleepMin));
    $$("#sleepRow .opt").forEach(b => b.classList.toggle("is-on", +b.dataset.min === S.sleepMin));
  }

  /* ---------------- 视图 ---------------- */
  const VIEWS = ["home", "list", "xsp", "mine", "search", "set"];
  function showView(name) {
    VIEWS.forEach(v => {
      const n = $("#view-" + v);
      if (n) n.hidden = v !== name;
    });
    $$("#tabbar .tab").forEach(t => t.classList.toggle("is-on", t.dataset.view === name));
    window.scrollTo({ top: 0 });
    if (name === "mine") renderMine();
    if (name === "xsp" && !$("#xsTracks").children.length) renderXsp();
    if (name === "set") updateSleepUI();
  }

  /* ---------------- 搜索 ---------------- */
  async function doSearch(q) {
    const tip = $("#searchTip");
    const box = $("#searchList");
    if (!q.trim()) {
      box.innerHTML = "";
      tip.textContent = "输入关键词，在已收录曲库里找";
      return;
    }
    tip.textContent = "正在曲库里找…";
    box.innerHTML = "";
    const idx = await ensureIndex();
    const k = q.trim().toLowerCase();
    const hits = idx.filter(t =>
      t.name.toLowerCase().includes(k) || t.artist.toLowerCase().includes(k)
    ).slice(0, 120);
    tip.textContent = hits.length ? "找到 " + hits.length + " 首" : "没找到，换个词试试";
    if (hits.length) renderTracks(box, hits, { name: "搜索：" + q });
  }

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    requestAnimationFrame(() => t.classList.add("on"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.classList.remove("on");
      setTimeout(() => { t.hidden = true; }, 220);
    }, 1900);
  }

  /* ---------------- 事件 ---------------- */
  function bind() {
    $$("#tabbar .tab").forEach(tab => {
      tab.addEventListener("click", () => {
        showView(tab.dataset.view);
      });
    });

    $("#brandBtn").addEventListener("click", () => showView("home"));
    $("#searchBtn").addEventListener("click", () => {
      showView("search");
      $("#searchInput").focus();
    });
    $("#searchBack").addEventListener("click", () => showView("home"));
    $("#searchClear").addEventListener("click", () => {
      $("#searchInput").value = "";
      doSearch("");
      $("#searchInput").focus();
    });
    let searchTimer = null;
    $("#searchInput").addEventListener("input", e => {
      clearTimeout(searchTimer);
      const v = e.target.value;
      searchTimer = setTimeout(() => doSearch(v), 260);
    });

    $("#skinBtn").addEventListener("click", () => {
      const cur = SKINS.indexOf(S.skin);
      S.skin = SKINS[(cur + 1) % SKINS.length];
      store.set(LS.skin, S.skin);
      applySkin();
      toast("皮肤：" + (S.skin === "auto" ? "跟随系统" : SKIN_NAME[S.skin]));
    });

    $("#heroPlay").addEventListener("click", async () => {
      toast("正在准备曲库…");
      const idx = await ensureIndex();
      if (!idx.length) { toast("曲库没拉到，稍后再试"); return; }
      const shuffled = idx.slice().sort(() => Math.random() - 0.5).slice(0, 30);
      playQueue(shuffled, 0, "每日推荐");
      openPlayer();
    });

    $("#listBack").addEventListener("click", () => showView("home"));

    $("#miniOpen").addEventListener("click", openPlayer);
    $("#miniPlay").addEventListener("click", togglePlay);
    $("#miniNext").addEventListener("click", () => next(true));
    $("#miniQueue").addEventListener("click", () => { $("#queue").hidden = false; renderQueue(); });

    $("#pvDown").addEventListener("click", closePlayer);
    $("#pvPlay").addEventListener("click", togglePlay);
    $("#pvPrev").addEventListener("click", prev);
    $("#pvNext").addEventListener("click", () => next(true));
    $("#pvQueue").addEventListener("click", () => { $("#queue").hidden = false; renderQueue(); });
    $("#queueDown").addEventListener("click", () => { $("#queue").hidden = true; });
    $("#queueClear").addEventListener("click", () => {
      S.queue = []; S.qIndex = -1; audio.pause();
      $("#miniBar").hidden = true;
      document.body.classList.add("bar-hidden");
      renderQueue();
    });
    $("#pvFav").addEventListener("click", () => toggleFav(S.track));
    $("#pvShare").addEventListener("click", async () => {
      const t = S.track;
      if (!t) return;
      const url = location.origin + location.pathname;
      try {
        if (navigator.share) await navigator.share({ title: t.name + " - " + t.artist, text: t.name + " · " + t.artist, url });
        else { await navigator.clipboard.writeText(url); toast("链接已复制"); }
      } catch {};
    });
    $("#pvSleep").addEventListener("click", () => { $("#sleepSheet").hidden = false; updateSleepUI(); });
    $("#sleepDown").addEventListener("click", () => { $("#sleepSheet").hidden = true; });
    $("#pvList").addEventListener("click", () => { $("#queue").hidden = false; renderQueue(); });
    $("#pvQuality").addEventListener("click", () => {
      const order = [128, 192, 320, 740, 999];
      S.br = order[(order.indexOf(S.br) + 1) % order.length];
      store.set(LS.br, S.br);
      $("#pvBrTxt").textContent = brLabel(S.br);
      toast("音质：" + ($("#pvBrTxt").textContent));
      if (S.track) { const t = S.track; const pos = audio.currentTime; audio.src = api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br); audio.currentTime = pos; audio.play().catch(() => {}); }
      syncQuality();
    });

    $("#openLyric").addEventListener("click", () => {
      $("#lyricFull").hidden = false;
      S.lyricAt = -1;
      setTimeout(() => syncLyric(true), 260);
      setTimeout(() => syncLyric(true), 700);
    });
    $("#lfDown").addEventListener("click", () => { $("#lyricFull").hidden = true; });

    const seek = $("#seek");
    seek.addEventListener("input", () => {
      if (!audio.duration) return;
      S.seekDragging = true;
      $("#tCur").textContent = fmt(audio.duration * (+seek.value / 1000));
    });
    seek.addEventListener("change", () => {
      if (audio.duration) audio.currentTime = audio.duration * (+seek.value / 1000);
      S.seekDragging = false;
    });

    $$("#qualityRow .opt").forEach(b => b.addEventListener("click", () => {
      S.br = +b.dataset.br;
      store.set(LS.br, S.br);
      syncQuality();
      toast("音质已设为 " + b.textContent.replace(/\s+/g, " ").trim());
      if (S.track) {
        const t = S.track, pos = audio.currentTime;
        audio.src = api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br);
        audio.currentTime = pos;
        audio.play().catch(() => {});
      }
    }));

    $$("#skinRow .skin-dot").forEach(b => b.addEventListener("click", () => {
      S.skin = b.dataset.skin;
      store.set(LS.skin, S.skin);
      applySkin();
    }));

    $$("#sleepRow .opt, #sleepStack .opt-line").forEach(b => b.addEventListener("click", () => {
      setSleep(+b.dataset.min);
      $("#sleepSheet").hidden = true;
    }));
    $("#xsSleep").addEventListener("click", () => { $("#sleepSheet").hidden = false; updateSleepUI(); });

    $("#modeBtn").addEventListener("click", cycleMode);
    $("#modeBtn2").addEventListener("click", cycleMode);

    $("#clearCache").addEventListener("click", () => {
      ALL.forEach(pl => store.del(LS.pl(pl.key)));
      S.index = null; S.indexPromise = null;
      toast("歌单缓存已清空，回首页会自动重拉");
    });
    $("#clearRecent").addEventListener("click", () => {
      S.recent = []; store.set(LS.recent, []); renderMine(); toast("已清空最近播放");
    });
    $("#favPlay").addEventListener("click", () => {
      if (!S.fav.length) { toast("还没有收藏的歌"); return; }
      playQueue(S.fav, 0, "我喜欢");
      openPlayer();
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        ["player", "queue", "lyricFull", "sleepSheet"].forEach(id => { const n = document.getElementById(id); if (n && !n.hidden) n.hidden = true; });
      }
      if (e.code === "Space" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); togglePlay(); }
    });
  }

  function brLabel(br) {
    return br === 999 ? "高解析" : br === 740 ? "无损" : br + "K";
  }

  function syncQuality() {
    $$("#qualityRow .opt").forEach(b => b.classList.toggle("is-on", +b.dataset.br === S.br));
    const t = $("#pvBrTxt");
    if (t) t.textContent = brLabel(S.br);
  }

  const MODE_NAME = { list: "列表循环", one: "单曲循环", shuffle: "随机播放" };
  function cycleMode() {
    const order = ["list", "one", "shuffle"];
    S.mode = order[(order.indexOf(S.mode) + 1) % order.length];
    store.set(LS.mode, S.mode);
    $("#modeBtn").textContent = MODE_NAME[S.mode];
    const b = $("#modeBtn2");
    b.querySelector("svg use").setAttribute("href", S.mode === "shuffle" ? "#i-shuffle" : S.mode === "one" ? "#i-one" : "#i-repeat");
    toast(MODE_NAME[S.mode]);
  }

  function openPlayer() {
    $("#player").hidden = false;
    S.lyricAt = -1;
    syncLyric(true);
    updateSeekNow();
  }
  function closePlayer() { $("#player").hidden = true; }
  function updateSeekNow() {
    if (!audio.duration) return;
    $("#seek").value = String(Math.round(audio.currentTime / audio.duration * 1000));
    $("#tCur").textContent = fmt(audio.currentTime);
    $("#tDur").textContent = fmt(audio.duration);
    $("#miniProg").style.width = (audio.currentTime / audio.duration * 100) + "%";
  }

  // 用 rAF 更顺滑地刷进度
  let raf = null;
  function loop() {
    if (audio.duration && !S.seekDragging) updateSeekNow();
    raf = requestAnimationFrame(loop);
  }

  /* ---------------- 启动 ---------------- */
  let started = false;
  async function init() {
    if (started) return;
    started = true;
    applySkin();
    syncQuality();
    S.mode = MODE_NAME[S.mode] ? S.mode : "list";
    $("#modeBtn").textContent = MODE_NAME[S.mode];
    const b = $("#modeBtn2");
    if (b) b.querySelector("svg use").setAttribute("href", S.mode === "shuffle" ? "#i-shuffle" : S.mode === "one" ? "#i-one" : "#i-repeat");
    const savedSleep = store.get(LS.sleep, 0);
    if (savedSleep) { S.sleepMin = 0; store.set(LS.sleep, 0); }
    updateSleepUI();
    bind();
    showView("home");
    renderHome();
    ensureIndex().catch(() => {});
    renderMine();
    loop();

    // 搜索热词
    const chips = $("#chips");
    const words = ["周深", "陈奕迅", "纯音乐", "粤语", "钢琴", "郭德纲", "李荣浩", "民谣", "轻音乐", "杰伦"];
    words.forEach(w => {
      const c = el("button", "chip", w);
      c.type = "button";
      c.addEventListener("click", () => { $("#searchInput").value = w; doSearch(w); });
      chips.appendChild(c);
    });

    if ("serviceWorker" in navigator) {
      try { navigator.serviceWorker.register("sw.js"); } catch {}
    }
  }

  document.addEventListener("DOMContentLoaded", init);
  if (document.readyState !== "loading") init();
})();

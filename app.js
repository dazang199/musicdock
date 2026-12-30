/* 音乐坞 · 随身版 2.0
   纯前端在线曲库：歌单与音频来自公开镜像，播放走 audio 直链。 */
(() => {
  "use strict";

  const MIRRORS = [
    "https://api.qijieya.cn/meting/",
    "https://api.injahow.cn/meting/"
  ];

  const VERSION = "3.3";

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
    { key: "hxy",     name: "华语经典",   mark: "华", server: "netease", id: "13872365787", desc: "千禧金曲",  kind: "cat" },
    { key: "folk",    name: "民谣",       mark: "谣", server: "netease", id: "2353832589",  desc: "经典民谣",  kind: "cat" },
    { key: "light",   name: "轻音乐",     mark: "轻", server: "netease", id: "12936716092", desc: "减压助眠",  kind: "cat" },

    { key: "jp",      name: "日语流行",   mark: "日", server: "netease", id: "6931169303",  desc: "J-POP 经典", kind: "cat" },
    { key: "kr",      name: "韩语流行",   mark: "韩", server: "netease", id: "5147139279",  desc: "韩流热歌",  kind: "cat", idx: 0 },
    { key: "eucl",    name: "欧美经典",   mark: "英", server: "netease", id: "310970433",   desc: "世界金曲",  kind: "cat" },
    { key: "retro",   name: "怀旧金曲",   mark: "怀", server: "netease", id: "13635552019", desc: "80/90 回忆", kind: "cat" },
    { key: "piano",   name: "钢琴曲",     mark: "琴", server: "netease", id: "2947435561",  desc: "安静读书",  kind: "cat" },
    { key: "guitar",  name: "吉他",       mark: "弦", server: "netease", id: "149818364",   desc: "轻柔指弹",  kind: "cat", idx: 0 },
    { key: "game",    name: "游戏音乐",   mark: "游", server: "netease", id: "615395571",   desc: "超燃 BGM",  kind: "cat", idx: 0 },
    { key: "yoga",    name: "冥想瑜伽",   mark: "静", server: "netease", id: "48406157",    desc: "静心空灵",  kind: "cat", idx: 0 },
    { key: "fetal",   name: "胎教",       mark: "胎", server: "netease", id: "7203558325",  desc: "孕妈舒缓",  kind: "cat", idx: 0 },
    { key: "kids",    name: "儿歌",       mark: "童", server: "netease", id: "5015312150",  desc: "亲子必备",  kind: "cat", idx: 0 },
    { key: "eur",     name: "欧美流行",   mark: "欧", server: "netease", id: "7752897241",  desc: "全网热播",  kind: "cat", idx: 0 },
    { key: "guofeng", name: "古风",       mark: "古", server: "netease", id: "9299613712",  desc: "国风纯音",  kind: "cat", idx: 0 },
    { key: "jazz",    name: "爵士",       mark: "爵", server: "netease", id: "13517161839", desc: "咖啡馆",    kind: "cat", idx: 0 },
    { key: "rap",     name: "说唱",       mark: "饶", server: "netease", id: "464389462",   desc: "中文说唱",  kind: "cat", idx: 0 },
    { key: "rock",    name: "摇滚",       mark: "摇", server: "netease", id: "597893731",   desc: "经典摇滚",  kind: "cat", idx: 0 },
    { key: "elec",    name: "电子",       mark: "电", server: "netease", id: "13983290153", desc: "电音硬曲",  kind: "cat", idx: 0 },
    { key: "ost",     name: "影视原声",   mark: "影", server: "netease", id: "2336640381",  desc: "电影 BGM",  kind: "cat", idx: 0 },

    { key: "xs1",     name: "郭德纲相声·高清合集", mark: "相", server: "netease", id: "10138407003", desc: "33 段 · 高清", kind: "xs" },
    { key: "xs2",     name: "睡觉必备·郭德纲于谦", mark: "眠", server: "netease", id: "9698780885",  desc: "135 段 · 助眠", kind: "xs", idx: 0 },
    { key: "xs3",     name: "郭德纲于谦相声", mark: "纲", server: "netease", id: "2501432595",  desc: "152 段 · 合集", kind: "xs", idx: 0 },
    { key: "xs4",     name: "相声小品评书大杂烩", mark: "烩", server: "netease", id: "573211262", desc: "533 段 · 杂选", kind: "xs", idx: 0 },

    { key: "ps1",     name: "三国演义·评书",  mark: "国", server: "netease", id: "114533768",  desc: "78 回 · 张悦楷", kind: "ps", idx: 0 },
    { key: "ps2",     name: "评书·红楼梦",    mark: "红", server: "netease", id: "20102250",   desc: "102 回 · 名著", kind: "ps", idx: 0 },
    { key: "ps3",     name: "刘宝瑞单口",     mark: "瑞", server: "netease", id: "742758013",  desc: "45 段 · 老录音", kind: "ps", idx: 0 },
    { key: "ps4",     name: "白眉大侠·评书",  mark: "眉", server: "netease", id: "397419852",  desc: "128 回 · 武侠", kind: "ps", idx: 0 },
    { key: "ps5",     name: "资治通鉴·评书版", mark: "鉴", server: "netease", id: "8433775639", desc: "120 讲 · 历史", kind: "ps", idx: 0 },

    { key: "bk1",     name: "有声数字图书馆",  mark: "书", server: "netease", id: "84453246",   desc: "102 集 · 诗文", kind: "book", idx: 0 },
    { key: "bk2",     name: "红楼梦听书",      mark: "梦", server: "netease", id: "3102107807", desc: "119 集 · 原著", kind: "book", idx: 0 },
    { key: "bk3",     name: "老梁讲历史",      mark: "史", server: "netease", id: "5311761399", desc: "139 集 · 历史", kind: "book", idx: 0 },
    { key: "bk4",     name: "盗墓笔记·藏海花", mark: "墓", server: "netease", id: "2235376725", desc: "256 集 · 悬疑", kind: "book", idx: 0 },
    { key: "bk5",     name: "金庸古龙有声小说", mark: "侠", server: "netease", id: "2235423289", desc: "1000 集 · 武侠", kind: "book", idx: 0 },
    { key: "bk6",     name: "儿童睡前故事",    mark: "童", server: "netease", id: "7526284628", desc: "317 集 · 亲子", kind: "book", idx: 0 },
    { key: "bk7",     name: "中国史·听书",     mark: "中", server: "netease", id: "157531587",  desc: "121 讲 · 通史", kind: "book", idx: 0 }
  ];

  const byKey = k => ALL.find(x => x.key === k);

  const LS = {
    skin: "mdv3_skin", br: "mdv3_br", fav: "mdv3_fav", recent: "mdv3_recent",
    mode: "mdv3_mode", sleep: "mdv3_sleep", pl: k => "mdv3_pl_" + k,
    his: "mdv3_his", plfav: "mdv3_plfav",
    last: "mdv3_last", speed: "mdv3_speed", lfz: "mdv3_lfz"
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
    speed: store.get(LS.speed, 1),
    lfz: store.get(LS.lfz, 1),
    last: store.get(LS.last, null),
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
    seekDragging: false,
    his: store.get(LS.his, []),
    plfav: store.get(LS.plfav, []),
    artists: null,
    actTrack: null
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
      const chunks = await Promise.all(ALL.filter(p => p.idx !== 0).map(async pl => {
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
      S.artists = null;
      const tip = $("#libTip");
      if (tip) tip.textContent = "曲库 " + out.length + " 首";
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
  function coverImg(track, cls, mark) {
    const d = el("div", cls || "pl-cover");
    if (track && track.pic) {
      const img = el("img");
      img.loading = "lazy";
      img.src = track.pic;
      img.alt = "";
      d.appendChild(img);
    } else if (mark) {
      d.appendChild(el("span", "pl-mark", mark));
    }
    return d;
  }

  function skeletonCards(box, n, cls) {
    box.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const d = el("div", "sk-card " + (cls || ""));
      d.innerHTML = '<span class="sk-cover"></span><span class="sk-l1"></span><span class="sk-l2"></span>';
      box.appendChild(d);
    }
  }

  async function renderHome() {
    $("#libTip").textContent = "曲库整理中…";
    renderCats();
    renderDaily();
    renderRecentRow();
    skeletonCards($("#plGrid"), 6, "pl-card");
    skeletonCards($("#rankRow"), 3, "rank-card");
    skeletonCards($("#artistRow"), 5, "artist-card");
    skeletonCards($("#xsRow"), 3, "xs-card");

    await renderBanner();
    await renderPlGrid();
    await renderRankRow();
    await renderXsRow();
    renderArtists($("#artistRow"), 14);
    ensureIndex().then(() => {
      renderDaily();
      renderArtists($("#artistRow"), 14);
      if (!$("#view-artist").hidden) renderArtists($("#artistGrid"), 60, true);
    }).catch(() => {});
  }

  /* 顶部轮播 */
  let bannerTimer = null;
  async function renderBanner() {
    const row = $("#bannerRow");
    row.innerHTML = "";
    const picks = ["hot", "hxy", "light", "folk"].map(byKey).filter(Boolean);
    const lists = await Promise.all(picks.map(p => safeLoad(p)));
    picks.forEach((pl, i) => {
      const list = lists[i] || [];
      const card = el("button", "banner-card");
      card.type = "button";
      const bg = el("span", "bn-bg");
      if (list[0] && list[0].pic) bg.style.backgroundImage = `url("${list[0].pic}")`;
      card.appendChild(bg);
      const inn = el("span", "bn-in");
      inn.appendChild(el("span", "bn-tag", pl === byKey("hot") ? "热歌榜" : "精选歌单"));
      inn.appendChild(el("strong", "bn-name", pl.name));
      inn.appendChild(el("span", "bn-sub", list.length + " 首 · " + pl.desc));
      const go = el("span", "bn-go");
      go.innerHTML = '<svg><use href="#i-play"/></svg>播放';
      inn.appendChild(go);
      card.appendChild(inn);
      card.addEventListener("click", () => openList(pl));
      row.appendChild(card);
    });
    if (!row.children.length) return;
    row.scrollLeft = 0;
    clearInterval(bannerTimer);
    bannerTimer = setInterval(() => {
      if ($("#view-home").hidden) return;
      const w = row.clientWidth * 0.92;
      const max = row.scrollWidth - row.clientWidth;
      if (row.scrollLeft >= max - 8) row.scrollTo({ left: 0, behavior: "smooth" });
      else row.scrollBy({ left: w, behavior: "smooth" });
    }, 4500);
  }

  function renderCats() {
    const row = $("#catRow");
    row.innerHTML = "";
    const cats = ALL.filter(x => x.kind === "cat");
    cats.slice(0, 9).forEach(pl => {
      const c = el("button", "cat-chip", pl.name);
      c.type = "button";
      c.addEventListener("click", () => openList(pl));
      row.appendChild(c);
    });
    const more = el("button", "cat-chip cat-more", "全部分类 " + cats.length);
    more.type = "button";
    more.addEventListener("click", openCatSheet);
    row.appendChild(more);
  }

  function openCatSheet() {
    const grid = $("#catGrid");
    if (grid && !grid.children.length) {
      ALL.filter(x => x.kind === "cat").forEach(pl => {
        const c = el("button", "cat-card");
        c.type = "button";
        c.appendChild(el("span", "cc-mark", pl.mark));
        c.appendChild(el("strong", "cc-name", pl.name));
        c.appendChild(el("em", "cc-sub", pl.desc));
        c.addEventListener("click", () => {
          $("#catSheet").hidden = true;
          openList(pl);
        });
        grid.appendChild(c);
      });
    }
    $("#catSheet").hidden = false;
  }

  function renderDaily() {
    const now = new Date();
    const d = $("#heroDay"), m = $("#heroMon");
    if (d) d.textContent = String(now.getDate()).padStart(2, "0");
    if (m) m.textContent = (now.getMonth() + 1) + " 月";
    const sub = $("#heroSub");
    if (sub) sub.textContent = "按日期换 · 30 首";
    const roam = $("#roamSub");
    if (roam) roam.textContent = (S.index ? S.index.length : 0) + " 首随便滑";
  }

  /* 按天固定的伪随机：同一天进来看到的是同一批 */
  function daySeed() {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }
  function seededPick(list, n, seed) {
    const arr = list.slice();
    let s = (seed >>> 0) || 1;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr.slice(0, n);
  }

  async function renderPlGrid() {
    const grid = $("#plGrid");
    grid.innerHTML = "";
    const picks = ["hot", "hxy", "light", "folk", "eur", "guofeng"].map(byKey).filter(Boolean);
    for (const pl of picks) {
      const list = await safeLoad(pl);
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverImg(list[0], "pl-cover", pl.mark);
      const mask = el("span", "pl-mask");
      cover.appendChild(mask);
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
  }

  async function renderRankRow() {
    const rankRow = $("#rankRow");
    rankRow.innerHTML = "";
    for (const pl of ALL.filter(x => x.kind === "rank")) {
      const list = await safeLoad(pl);
      const card = el("button", "rank-card");
      card.type = "button";
      const cover = coverImg(list[0], "rank-cover", pl.mark);
      card.appendChild(cover);
      card.appendChild(el("p", "rank-name", pl.name));
      card.appendChild(el("p", "rank-tip", list.slice(0, 2).map(t => t.name).join(" / ") || pl.desc));
      card.addEventListener("click", () => openList(pl));
      rankRow.appendChild(card);
    }
  }

  async function renderXsRow() {
    const xsRow = $("#xsRow");
    xsRow.innerHTML = "";
    const picks = ["xs1", "ps1", "bk1", "bk3", "bk4"].map(byKey).filter(Boolean);
    for (const pl of picks) {
      const list = await safeLoad(pl);
      const card = el("button", "xs-card");
      card.type = "button";
      const cover = coverImg(list[0], "xs-cover", pl.mark);
      card.appendChild(cover);
      card.appendChild(el("p", "xs-name", pl.name.replace("·", " · ")));
      const unit = pl.kind === "book" ? " 集" : pl.kind === "ps" ? " 回" : " 段";
      card.appendChild(el("p", "xs-tip", list.length + unit));
      card.addEventListener("click", () => openList(pl));
      xsRow.appendChild(card);
    }
  }

  /* ---------------- 歌手 ---------------- */
  function buildArtists() {
    if (S.artists && S.artists.length) return S.artists;
    const idx = S.index || [];
    const map = new Map();
    idx.forEach(t => {
      const name = (t.artist || "").split(/[\/&,、]/)[0].trim();
      if (!name || name.length > 24) return;
      const cur = map.get(name) || { name, n: 0, pic: "" };
      cur.n++;
      if (!cur.pic && t.pic) cur.pic = t.pic;
      map.set(name, cur);
    });
    S.artists = Array.from(map.values()).sort((a, b) => b.n - a.n);
    return S.artists;
  }

  function artistTracks(name) {
    return (S.index || []).filter(t => (t.artist || "").includes(name));
  }

  function renderArtists(box, limit, grid) {
    const list = buildArtists().slice(0, limit);
    box.innerHTML = "";
    if (!list.length) { box.innerHTML = '<p class="empty">曲库还在整理，稍等</p>'; return; }
    if (grid) box.classList.add("is-grid");
    list.forEach(a => {
      const card = el("button", grid ? "artist-cell" : "artist-card");
      card.type = "button";
      const av = el("span", "ar-av");
      if (a.pic) { const img = el("img"); img.loading = "lazy"; img.src = a.pic; img.alt = ""; av.appendChild(img); }
      else av.textContent = a.name.slice(0, 1);
      card.appendChild(av);
      card.appendChild(el("span", "ar-name", a.name));
      card.appendChild(el("span", "ar-n", a.n + " 首"));
      card.addEventListener("click", () => openArtist(a.name));
      box.appendChild(card);
    });
  }

  function openArtist(name) {
    const list = artistTracks(name);
    const pl = { key: "artist:" + name, name, desc: list.length + " 首歌", kind: "artist", server: "netease", id: "" };
    openListData(pl, list);
  }

  /* ---------------- 歌单详情 ---------------- */
  async function openList(pl) {
    if (pl.kind === "artist") { openArtist(pl.name); return; }
    showView("list");
    S.curList = pl;
    $("#listName").textContent = pl.name;
    $("#listMeta").textContent = "加载中…";
    $("#listCover").innerHTML = "";
    $("#listTracks").innerHTML = '<p class="empty">正在拉取曲目…</p>';
    syncPlFavBtn(pl);
    const list = await safeLoad(pl);
    if (!list.length) {
      $("#listMeta").textContent = "没有拉到曲目";
      $("#listTracks").innerHTML = '<p class="empty">这个歌单暂时拉不到，回上一页再试一次。</p>';
      return;
    }
    const cover = coverImg(list[0], "", pl.mark);
    cover.style.cssText = "width:100%;height:100%";
    $("#listCover").appendChild(cover);
    renderTracks($("#listTracks"), list, pl);
    $("#listMeta").textContent = "共 " + list.length + " 首 · " + pl.desc;
    $("#listPlayAll").onclick = () => playQueue(list, 0, pl.name);
    $("#listShuffle").onclick = () => playQueue(list, Math.floor(Math.random() * list.length), pl.name);
  }

  function openListData(pl, list) {
    showView("list");
    S.curList = pl;
    $("#listName").textContent = pl.name;
    $("#listMeta").textContent = "共 " + list.length + " 首";
    $("#listCover").innerHTML = "";
    const cover = coverImg(list[0], "", pl.mark);
    cover.style.cssText = "width:100%;height:100%";
    $("#listCover").appendChild(cover);
    renderTracks($("#listTracks"), list, pl);
    $("#listPlayAll").onclick = () => playQueue(list, 0, pl.name);
    $("#listShuffle").onclick = () => playQueue(list, Math.floor(Math.random() * list.length), pl.name);
    syncPlFavBtn(pl);
  }


  async function safeLoad(pl) {
    try { return await loadPlaylist(pl); } catch { return []; }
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
      main.addEventListener("click", () => {
        if (Date.now() - (S.actOpenAt || 0) < 700) return;
        playQueue(list, i, pl ? pl.name : "当前列表");
        openPlayer();
      });
      attachLongPress(main, t);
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

  /* ---------------- 有声：相声 / 评书 / 听书 ---------------- */
  let xsBusy = false;
  let xspSeg = "xs";
  const SEG_NAME = {
    xs:   { unit: "段", head: "全部段子", sub: "郭德纲 · 于谦 · 单口与对口" },
    ps:   { unit: "回", head: "全部回目", sub: "单田芳一脉 · 刘兰芳 · 刘宝瑞" },
    book: { unit: "集", head: "全部集数", sub: "名著 · 历史 · 悬疑 · 武侠 · 亲子" }
  };

  function switchXspSeg(seg) {
    xspSeg = seg;
    $$("#xspSeg .seg").forEach(b => b.classList.toggle("is-on", b.dataset.seg === seg));
    $("#xsTracks").innerHTML = "";
    renderXsp();
  }

  async function renderXsp() {
    if (xsBusy) return;
    xsBusy = true;
    const seg = xspSeg;
    const meta = SEG_NAME[seg] || SEG_NAME.xs;
    const grid = $("#xsGrid");
    grid.innerHTML = "";
    $("#xsAllHead").textContent = meta.head;
    const list = ALL.filter(x => x.kind === seg);
    let first = null;
    for (const pl of list) {
      const tracks = await safeLoad(pl);
      if (!first && tracks.length) first = { pl, tracks };
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverImg(tracks[0], "pl-cover", pl.mark);
      const cnt = el("span", "pl-count");
      cnt.innerHTML = `<svg><use href="#i-ear"/></svg>`;
      cnt.appendChild(document.createTextNode(tracks.length + " " + meta.unit));
      cover.appendChild(cnt);
      card.appendChild(cover);
      card.appendChild(el("p", "pl-name", pl.name));
      card.appendChild(el("p", "pl-desc", pl.desc));
      card.addEventListener("click", () => openList(pl));
      grid.appendChild(card);
    }
    if (first) {
      $("#xsCount").textContent = first.tracks.length + " " + meta.unit + " · " + first.pl.name.replace("·", " · ");
      renderTracks($("#xsTracks"), first.tracks, first.pl);
      $("#xsSub").textContent = meta.sub;
    } else {
      $("#xsTracks").innerHTML = '<p class="empty">这一栏暂时拉不到内容，稍后再试。</p>';
      $("#xsCount").textContent = "—";
    }
    xsBusy = false;
    updateSleepUI();
  }

  /* ---------------- 我的 ---------------- */
  let favEditing = false;

  function renderFavList() {
    const box = $("#favList");
    if (!box) return;
    box.innerHTML = "";
    const btn = $("#favEdit");
    if (btn) btn.textContent = favEditing ? "完成" : "编辑";
    if (!S.fav.length) {
      box.innerHTML = '<p class="empty">点曲目右侧的心，就能收进来</p>';
      return;
    }
    S.fav.forEach((t, i) => {
      const row = el("div", "track-row" + (favEditing ? " is-edit" : ""));
      row.appendChild(el("span", "tr-index", String(i + 1).padStart(2, "0")));
      const main = el("button", "tr-main");
      main.type = "button";
      main.appendChild(el("span", "tr-name", t.name));
      main.appendChild(el("span", "tr-sub", t.artist));
      main.addEventListener("click", () => {
        if (favEditing) return;
        playQueue(S.fav, i, "我喜欢");
        openPlayer();
      });
      row.appendChild(main);
      if (favEditing) {
        const mk = (txt, cls, fn) => {
          const b = el("button", "ed-btn " + (cls || ""), txt);
          b.type = "button";
          b.addEventListener("click", e => { e.stopPropagation(); fn(); });
          return b;
        };
        row.appendChild(mk("↑", "", () => moveFav(i, -1)));
        row.appendChild(mk("↓", "", () => moveFav(i, 1)));
        row.appendChild(mk("✕", "ed-del", () => removeFavAt(i)));
      } else {
        const fav = el("button", "tr-fav on");
        fav.type = "button";
        fav.innerHTML = '<svg><use href="#i-heart-fill"/></svg>';
        fav.addEventListener("click", e => {
          e.stopPropagation();
          toggleFav(t);
          renderFavList();
        });
        row.appendChild(fav);
      }
      box.appendChild(row);
    });
  }

  function moveFav(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= S.fav.length) { toast(dir < 0 ? "已经是第一首" : "已经是最后一首"); return; }
    const arr = S.fav.slice();
    const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    S.fav = arr;
    store.set(LS.fav, S.fav);
    renderFavList();
  }

  function removeFavAt(i) {
    if (i < 0 || i >= S.fav.length) return;
    S.fav.splice(i, 1);
    store.set(LS.fav, S.fav);
    $("#favCount").textContent = S.fav.length + " 首";
    renderFavList();
    toast("已移出我喜欢");
  }

  function renderMine() {
    $("#favCount").textContent = S.fav.length + " 首";
    renderTracks($("#recentList"), S.recent.slice(0, 30), { name: "最近播放" });
    renderFavList();
    if (!S.recent.length) $("#recentList").innerHTML = '<p class="empty">还没有播放记录</p>';
    const tip = $("#plFavTip");
    if (tip) tip.textContent = S.plfav.length + " 个已收藏";
    renderPls();
  }

  const isPlFav = pl => !!pl && S.plfav.some(x => x.key === pl.key);
  function togglePlFav(pl) {
    if (!pl) return;
    if (isPlFav(pl)) {
      S.plfav = S.plfav.filter(x => x.key !== pl.key);
      toast("已取消收藏歌单");
    } else {
      S.plfav.unshift({ key: pl.key, name: pl.name, id: pl.id, server: pl.server, desc: pl.desc, kind: pl.kind, cover: ($("#listCover img") || {}).src || "" });
      toast("歌单已收藏");
    }
    store.set(LS.plfav, S.plfav);
    syncPlFavBtn(S.curList);
    renderPls();
  }

  function syncPlFavBtn(pl) {
    const b = $("#listFav");
    if (!b) return;
    const on = isPlFav(pl);
    b.classList.toggle("is-on", on);
    b.querySelector("svg use").setAttribute("href", on ? "#i-heart-fill" : "#i-heart");
    b.lastChild.textContent = on ? "已收藏" : "收藏";
  }

  function attachPlLongPress(node, pl) {
    let timer = null, moved = false, sx = 0, sy = 0;
    const start = e => {
      if (e.touches && e.touches.length > 1) return;
      moved = false;
      const p = e.touches ? e.touches[0] : e;
      sx = p.clientX; sy = p.clientY;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!moved) { try { if (navigator.vibrate) navigator.vibrate(12); } catch {} togglePlFav(pl); }
      }, 460);
    };
    const move = e => {
      const p = e.touches ? e.touches[0] : e;
      if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) { moved = true; clearTimeout(timer); }
    };
    const end = () => clearTimeout(timer);
    node.addEventListener("touchstart", start, { passive: true });
    node.addEventListener("touchmove", move, { passive: true });
    node.addEventListener("touchend", end);
    node.addEventListener("touchcancel", end);
    node.addEventListener("contextmenu", e => { e.preventDefault(); togglePlFav(pl); });
  }

  function openExternalPlaylist() {
    const box = $("#plLink");
    const raw = (box && box.value || "").trim();
    if (!raw) { toast("先粘一个歌单链接或 ID"); return; }
    const m = raw.match(/(?:playlist[\/?].*?id=|\/playlist\/)(\d{5,})/) || raw.match(/^(\d{5,})$/);
    const id = m && m[1];
    if (!id) { toast("没认出歌单 ID，检查一下链接"); return; }
    box.value = "";
    openList({
      key: "ext_" + id, name: "外部歌单 #" + id.slice(-6), id,
      server: "netease", kind: "pl", desc: "从链接打开 · 可收藏"
    });
    toast("正在打开歌单…");
  }

  function renderPls() {
    const grid = $("#plsGrid");
    if (!grid) return;
    const n = S.plfav.length;
    const tip = $("#plFavTip");
    if (tip) tip.textContent = n + " 个已收藏";
    const sub = $("#plsSub");
    if (sub) sub.textContent = n ? n + " 个歌单 · 点开即听，长按可移出" : "收藏过的歌单都在这里";
    grid.innerHTML = "";
    if (!n) {
      grid.innerHTML = '<p class="empty">进任意歌单页，点「收藏」就会收进这里</p>';
      return;
    }
    S.plfav.forEach(pl => {
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = el("div", "pl-cover");
      if (pl.cover) {
        const img = el("img"); img.loading = "lazy"; img.src = pl.cover; img.alt = "";
        cover.appendChild(img);
      } else cover.appendChild(el("span", "pl-mark", (pl.name || "歌").slice(0, 1)));
      const cnt = el("span", "pl-count");
      cnt.appendChild(document.createTextNode(pl.kind === "artist" ? "歌手" : "歌单"));
      cover.appendChild(cnt);
      card.appendChild(cover);
      card.appendChild(el("p", "pl-name", pl.name));
      card.appendChild(el("p", "pl-desc", pl.desc || "已收藏"));
      card.addEventListener("click", () => {
        if (pl.kind === "artist") openArtist(pl.name);
        else openList({ key: pl.key, name: pl.name, id: pl.id, server: pl.server, desc: pl.desc, kind: pl.kind || "pl" });
      });
      attachPlLongPress(card, pl);
      grid.appendChild(card);
    });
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
    renderRecentRow();
  }

  function renderRecentRow() {
    const box = $("#recentRow"), head = $("#recentHead");
    if (!box || !head) return;
    const list = (S.recent || []).slice(0, 12);
    box.innerHTML = "";
    head.hidden = box.hidden = !list.length;
    list.forEach(t => {
      const c = el("button", "rc-card");
      c.type = "button";
      const cov = el("span", "rc-cover");
      if (t.pic) cov.innerHTML = `<img src="${t.pic}" alt="" loading="lazy">`;
      c.appendChild(cov);
      c.appendChild(el("strong", "rc-name", t.name));
      c.appendChild(el("em", "rc-sub", t.artist));
      c.addEventListener("click", () => { playQueue([t], 0); openPlayer(); });
      box.appendChild(c);
    });
  }

  /* ---------------- 播放 ---------------- */
  const audio = $("#audio");

  let lastSaveAt = 0;
  function saveLast(force) {
    const t = S.track;
    if (!t) return;
    const now = Date.now();
    if (!force && now - lastSaveAt < 5000) return;
    lastSaveAt = now;
    const pos = Math.floor(audio.currentTime || 0);
    S.last = { id: t.id, server: t.server, name: t.name, artist: t.artist, pic: t.pic, pos, t: now };
    store.set(LS.last, S.last);
    syncResumeBtn();
  }

  function syncResumeBtn() {
    const b = $("#resumeBtn");
    if (!b) return;
    if (S.last && S.last.name) {
      b.textContent = "继续：" + S.last.name + (S.last.pos > 3 ? " " + fmt(S.last.pos) : "");
      b.classList.add("is-on");
    } else {
      b.textContent = "继续上次";
      b.classList.remove("is-on");
    }
  }

  function resumeLast() {
    const l = S.last;
    if (!l || !l.id) { toast("还没有播放记录，先点一首听听"); return; }
    const t = { id: l.id, server: l.server, name: l.name, artist: l.artist, pic: l.pic };
    S.queue = [t];
    S.qIndex = 0;
    playCurrent();
    const at = l.pos || 0;
    const jump = () => {
      audio.removeEventListener("loadedmetadata", jump);
      if (at > 3 && (!audio.duration || at < audio.duration - 3)) {
        try { audio.currentTime = at; } catch {}
      }
    };
    audio.addEventListener("loadedmetadata", jump);
    openPlayer();
    toast(at > 3 ? "接着上次 " + fmt(at) + " 继续" : "从这首重新开始");
  }

  const SPEEDS = [1, 1.25, 1.5, 0.8];
  function speedText(v) { return (v === 1 ? "1.0" : String(v)) + "×"; }
  function applySpeed() {
    audio.playbackRate = S.speed;
    const b = $("#speedBtn");
    if (b) b.textContent = speedText(S.speed);
  }
  function cycleSpeed() {
    const i = SPEEDS.indexOf(S.speed);
    S.speed = SPEEDS[(i + 1) % SPEEDS.length];
    store.set(LS.speed, S.speed);
    applySpeed();
    toast("播放速度 " + speedText(S.speed));
  }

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
    saveLast(true);

    let url = api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br);
    audio.playbackRate = S.speed;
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
    if (S.sleepMin === -1) {
      S.sleepMin = 0;
      store.set(LS.sleep, 0);
      updateSleepUI();
      audio.pause();
      toast("本曲已播完，定时关闭");
      return;
    }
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
    saveLast(false);
  });
  audio.addEventListener("loadedmetadata", () => {
    $("#tDur").textContent = fmt(audio.duration);
    try { audio.playbackRate = S.speed; } catch {}
    syncPlayUI();
  });
  audio.addEventListener("playing", () => {
    if (audio.playbackRate !== S.speed) { try { audio.playbackRate = S.speed; } catch {} }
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
    const p2 = $("#pvLyricP2"), p1 = $("#pvLyricP1"), now = $("#pvLyricNow"),
          nx = $("#pvLyricNext"), n2 = $("#pvLyricN2");
    if (!list.length) {
      if (force) {
        if (p2) p2.textContent = ""; if (p1) p1.textContent = "";
        now.textContent = "纯音乐，请欣赏";
        nx.textContent = ""; if (n2) n2.textContent = "";
      }
      return;
    }
    const t = audio.currentTime;
    let idx = -1;
    for (let i = 0; i < list.length; i++) {
      if (list[i].t <= t + 0.15) idx = i; else break;
    }
    if (idx === S.lyricAt && !force) return;
    S.lyricAt = idx;
    const at = i => (i >= 0 && i < list.length ? list[i].text : "");
    now.textContent = idx >= 0 ? at(idx) : "···";
    nx.textContent = at(idx + 1);
    if (p1) p1.textContent = at(idx - 1);
    if (p2) p2.textContent = at(idx - 2);
    if (n2) n2.textContent = at(idx + 2);
    const lines = $$("#lfInner .lf-line");
    lines.forEach((n, i) => n.classList.toggle("active", i === idx));
    if (idx >= 0 && lines[idx] && !$("#lyricFull").hidden) {
      const box = $("#lfScroll");
      const line = lines[idx];
      if (box && line) {
        // 当前行固定在容器的 42% 高度处，副歌也一样居中，不跳不抖
        const top = line.offsetTop - box.clientHeight * 0.42 + line.offsetHeight * 0.5;
        box.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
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
      const prev = i ? S.lyrics[i - 1] : null;
      const n = el("button", "lf-line" + (prev && l.t - prev.t > 5 ? " gap" : ""), l.text);
      n.type = "button";
      n.dataset.t = String(l.t);
      n.addEventListener("click", () => {
        audio.currentTime = l.t;
        if (audio.paused) audio.play().catch(() => {});
        S.lyricAt = -1;
        syncLyric(true);
      });
      box.appendChild(n);
    });
  }

  /* ---------------- 全屏歌词字号 ---------------- */
  const LFZ_STEPS = [0.85, 1, 1.2, 1.4];
  function applyLfz() {
    document.documentElement.style.setProperty("--lfz", S.lfz);
  }
  function stepLfz(dir) {
    let i = LFZ_STEPS.indexOf(S.lfz);
    if (i < 0) i = 1;
    i = Math.max(0, Math.min(LFZ_STEPS.length - 1, i + dir));
    S.lfz = LFZ_STEPS[i];
    store.set(LS.lfz, S.lfz);
    applyLfz();
    if (dir > 0 && i === LFZ_STEPS.length - 1) toast("已经最大了");
    if (dir < 0 && i === 0) toast("已经最小了");
  }

  /* ---------------- 长按菜单 ---------------- */
  function attachLongPress(node, track) {
    let timer = null, moved = false, sx = 0, sy = 0;
    const start = e => {
      if (e.touches && e.touches.length > 1) return;
      moved = false;
      const p = e.touches ? e.touches[0] : e;
      sx = p.clientX; sy = p.clientY;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!moved) { try { if (navigator.vibrate) navigator.vibrate(12); } catch {} openAct(track); }
      }, 460);
    };
    const move = e => {
      const p = e.touches ? e.touches[0] : e;
      if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) { moved = true; clearTimeout(timer); }
    };
    const end = () => clearTimeout(timer);
    node.addEventListener("touchstart", start, { passive: true });
    node.addEventListener("touchmove", move, { passive: true });
    node.addEventListener("touchend", end);
    node.addEventListener("touchcancel", end);
    node.addEventListener("contextmenu", e => { e.preventDefault(); openAct(track); });
  }

  function openAct(t) {
    if (!t) return;
    S.actTrack = t;
    S.actOpenAt = Date.now();
    $("#actTitle").textContent = t.name;
    $("#actSub").textContent = t.artist;
    $("#actFav").textContent = isFav(t) ? "取消收藏" : "收藏这首歌";
    $("#actSheet").hidden = false;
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
    clearInterval(S.sleepTimer);
    S.sleepTimer = null;
    if (min === "song") {
      S.sleepMin = -1;
      S.sleepEnd = 0;
      store.set(LS.sleep, "song");
      toast("这一曲播完就自动停");
      updateSleepUI();
      return;
    }
    S.sleepMin = +min || 0;
    if (!S.sleepMin) {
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
    const isSong = S.sleepMin === -1;
    const pick = isSong ? "song" : String(S.sleepMin || 0);
    const st = $("#sleepState");
    if (st) st.textContent = isSong ? "本曲结束停" : (left || "未开启");
    const pt = $("#pvSleepTxt");
    if (pt) pt.textContent = isSong ? "本曲后停" : (left ? left.replace(" 后停", "") : "定时");
    const pvSleep = $("#pvSleep");
    if (pvSleep) pvSleep.classList.toggle("is-on", isSong || !!left);
    const xsSong = $("#xsSong");
    if (xsSong) {
      xsSong.classList.toggle("is-on", isSong);
      const tail = xsSong.lastChild;
      if (tail && tail.nodeType === 3) tail.textContent = isSong ? "本曲停·已开" : "播完本曲";
    }
    const tip = $("#sleepTip");
    if (tip) tip.textContent = isSong ? "听完这一曲自动停" : (left ? left : "睡前定时关闭，到点自动停");
    const hint = $("#sleepHint");
    if (hint) hint.textContent = isSong
      ? "当前这一曲播完就自动暂停"
      : (left ? ("还剩 " + left.replace(" 后停", "") + " 自动暂停") : "到点自动暂停，再点一下继续。");
    $$("#sleepStack .opt-line").forEach(b => b.classList.toggle("is-on", String(b.dataset.min) === pick));
    $$("#sleepRow .opt").forEach(b => b.classList.toggle("is-on", String(b.dataset.min) === pick));
  }

  /* ---------------- 视图 ---------------- */
  const VIEWS = ["home", "list", "xsp", "mine", "search", "set", "artist", "pls"];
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
    if (name === "artist") {
      $("#artistSub").textContent = S.index ? "曲库 " + S.index.length + " 首里排出来的" : "榜单加载中…";
      renderArtists($("#artistGrid"), 60, true);
    }
    if (name === "pls") renderPls();
  }

  /* ---------------- 搜索 ---------------- */
  function pushHis(q) {
    const k = (q || "").trim();
    if (!k || k.length > 24) return;
    S.his = [k, ...S.his.filter(x => x !== k)].slice(0, 12);
    store.set(LS.his, S.his);
    renderHis();
  }

  function renderHis() {
    const box = $("#hisChips");
    box.innerHTML = "";
    $("#hisHead").hidden = !S.his.length;
    S.his.forEach(w => {
      const c = el("button", "chip", w);
      c.type = "button";
      c.addEventListener("click", () => { $("#searchInput").value = w; doSearch(w); });
      box.appendChild(c);
    });
  }

  let hisTimer = null;
  async function doSearch(q) {
    const tip = $("#searchTip");
    const box = $("#searchList");
    const arBox = $("#searchArtists");
    const k = (q || "").trim();
    if (!k) {
      box.innerHTML = "";
      arBox.innerHTML = "";
      tip.textContent = "输入关键词，在已收录曲库里找";
      return;
    }
    tip.textContent = "正在曲库里找…";
    box.innerHTML = "";
    arBox.innerHTML = "";
    const idx = await ensureIndex();
    const low = k.toLowerCase();
    const hits = idx.filter(t =>
      t.name.toLowerCase().includes(low) || t.artist.toLowerCase().includes(low)
    ).slice(0, 120);

    // 匹配歌手
    const arHits = buildArtists().filter(a => a.name.toLowerCase().includes(low)).slice(0, 8);
    if (arHits.length) {
      arBox.classList.add("is-grid");
      arHits.forEach(a => {
        const card = el("button", "artist-cell");
        card.type = "button";
        const av = el("span", "ar-av");
        if (a.pic) { const img = el("img"); img.loading = "lazy"; img.src = a.pic; img.alt = ""; av.appendChild(img); }
        else av.textContent = a.name.slice(0, 1);
        card.appendChild(av);
        card.appendChild(el("span", "ar-name", a.name));
        card.appendChild(el("span", "ar-n", a.n + " 首"));
        card.addEventListener("click", () => openArtist(a.name));
        arBox.appendChild(card);
      });
    } else {
      arBox.classList.remove("is-grid");
    }

    tip.textContent = hits.length ? "找到 " + hits.length + " 首" : "没找到，换个词试试";
    if (hits.length) renderTracks(box, hits, { name: "搜索：" + k });

    clearTimeout(hisTimer);
    hisTimer = setTimeout(() => pushHis(k), 900);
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
    $("#clearHis").addEventListener("click", () => {
      S.his = []; store.set(LS.his, []); renderHis(); toast("搜索历史已清空");
    });

    /* 播放页手势：下滑收起，上滑进歌词 */
    (function bindPullDown() {
      const sheet = $("#player");
      let sy = 0, dy = 0, up = 0, on = false;
      sheet.addEventListener("touchstart", e => {
        if (e.touches.length !== 1) return;
        sy = e.touches[0].clientY; dy = 0; up = 0; on = true;
        sheet.style.transition = "none";
      }, { passive: true });
      sheet.addEventListener("touchmove", e => {
        if (!on) return;
        const d = e.touches[0].clientY - sy;
        if (d > 0) {
          dy = d;
          sheet.style.transform = "translateY(" + Math.min(dy, 320) + "px)";
        } else {
          up = -d;
          sheet.style.transform = "translateY(" + Math.max(-64, -up * 0.28) + "px)";
        }
      }, { passive: true });
      sheet.addEventListener("touchend", () => {
        if (!on) return;
        on = false;
        sheet.style.transition = "transform .22s ease";
        if (up > 70) {
          // 上滑直接切到全屏歌词
          sheet.style.transform = "";
          setTimeout(() => { sheet.style.transition = ""; }, 200);
          openLyricFull();
          return;
        }
        if (dy > 110) {
          sheet.style.transform = "translateY(100%)";
          setTimeout(() => { sheet.hidden = true; sheet.style.transform = ""; sheet.style.transition = ""; }, 200);
        } else {
          sheet.style.transform = "";
          setTimeout(() => { sheet.style.transition = ""; }, 240);
        }
      }, { passive: true });
    }());

    /* 更新与缓存 */
    function hardReload() {
      (async () => {
        try {
          if (window.caches) {
            const keys = await caches.keys();
            await Promise.all(keys.map(k => caches.delete(k)));
          }
          if (navigator.serviceWorker) {
            const regs = await navigator.serviceWorker.getRegistrations();
            await Promise.all(regs.map(r => r.unregister()));
          }
        } catch {}
        location.reload();
      })();
    }
    $("#hardReload").addEventListener("click", () => { toast("正在清缓存…"); hardReload(); });
    $("#checkUpdate").addEventListener("click", async () => {
      if (!("serviceWorker" in navigator)) { toast("这个浏览器不支持离线更新"); return; }
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (!reg) { toast("还没注册离线外壳"); return; }
        await reg.update();
        if (reg.waiting) { $("#updateBar").hidden = false; toast("发现新版本，点顶部提示刷新"); }
        else toast("已经是最新版 " + VERSION);
      } catch { toast("检查更新失败，可点强制刷新"); }
    });
    $("#updateBar").addEventListener("click", async () => {
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && reg.waiting) { reg.waiting.postMessage({ type: "SKIP_WAITING" }); }
      } catch {}
      setTimeout(() => location.reload(), 400);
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

    $("#heroCard").addEventListener("click", async () => {
      toast("正在准备曲库…");
      const idx = await ensureIndex();
      if (!idx.length) { toast("曲库没拉到，稍后再试"); return; }
      const picked = seededPick(idx, 30, daySeed());
      playQueue(picked, 0, "每日推荐");
      openPlayer();
    });

    $("#roamBtn").addEventListener("click", async () => {
      toast("正在准备曲库…");
      const idx = await ensureIndex();
      if (!idx.length) { toast("曲库没拉到，稍后再试"); return; }
      const picked = seededPick(idx, 60, Date.now() % 100000000);
      playQueue(picked, 0, "随机漫游");
      openPlayer();
      toast("随机漫游：" + picked.length + " 首");
    });

    $("#plFavEntry").addEventListener("click", () => showView("pls"));
    $("#plsBack").addEventListener("click", () => showView("mine"));
    $("#favOpen").addEventListener("click", () => {
      if (!S.fav.length) { toast("还没有收藏的歌，点心形就能收"); return; }
      openListData({ key: "fav", name: "我喜欢的音乐", desc: S.fav.length + " 首 · 可排序", kind: "fav" }, S.fav.slice(), true);
    });
    $("#favEdit").addEventListener("click", () => {
      favEditing = !favEditing;
      renderFavList();
      toast(favEditing ? "编辑：↑↓ 调顺序，✕ 移出" : "已保存顺序");
    });
    $("#xsMore").addEventListener("click", () => showView("xsp"));
    $("#toXsp").addEventListener("click", () => showView("xsp"));
    $$("#xspSeg .seg").forEach(b => b.addEventListener("click", () => switchXspSeg(b.dataset.seg)));
    $("#plLinkGo").addEventListener("click", openExternalPlaylist);
    $("#plLink").addEventListener("keydown", e => { if (e.key === "Enter") openExternalPlaylist(); });
    $("#xsSong").addEventListener("click", () => {
      if (S.sleepMin === -1) { setSleep(0); }
      else { setSleep("song"); }
    });

    $("#moreArtist").addEventListener("click", () => showView("artist"));
    $("#artistBack").addEventListener("click", () => showView("home"));
    $("#listFav").addEventListener("click", () => togglePlFav(S.curList));
    $("#actDown").addEventListener("click", () => { $("#actSheet").hidden = true; });
    $("#actSheet").addEventListener("click", e => {
      if (e.target.id === "actSheet") $("#actSheet").hidden = true;
    });
    $("#actFav").addEventListener("click", () => { toggleFav(S.actTrack); $("#actSheet").hidden = true; });
    $("#actQueue").addEventListener("click", () => {
      const t = S.actTrack;
      if (!t) return;
      if (!S.queue.length) { playQueue([t], 0, "单曲"); }
      else {
        const at = Math.max(S.qIndex, 0) + 1;
        S.queue.splice(at, 0, t);
        renderQueue();
        toast("已加到下一首");
      }
      $("#actSheet").hidden = true;
    });
    $("#actArtist").addEventListener("click", () => {
      const t = S.actTrack;
      $("#actSheet").hidden = true;
      if (t) openArtist((t.artist || "").split(/[\/&,、]/)[0].trim());
    });
    $("#actPlay").addEventListener("click", () => {
      const t = S.actTrack;
      $("#actSheet").hidden = true;
      if (!t) return;
      playQueue([t], 0, "单曲");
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
    $("#catDown").addEventListener("click", () => { $("#catSheet").hidden = true; });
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

    $("#openLyric").addEventListener("click", openLyricFull);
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
      setSleep(b.dataset.min === "song" ? "song" : +b.dataset.min);
      $("#sleepSheet").hidden = true;
    }));
    $("#xsSleep").addEventListener("click", () => { $("#sleepSheet").hidden = false; updateSleepUI(); });

    $("#modeBtn").addEventListener("click", cycleMode);
    $("#modeBtn2").addEventListener("click", cycleMode);
    $("#speedBtn").addEventListener("click", cycleSpeed);
    $("#resumeBtn").addEventListener("click", resumeLast);
    $("#lfMinus").addEventListener("click", () => stepLfz(-1));
    $("#lfPlus").addEventListener("click", () => stepLfz(1));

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
  function openLyricFull() {
    $("#lyricFull").hidden = false;
    S.lyricAt = -1;
    syncLyric(true);
    setTimeout(() => syncLyric(true), 260);
    setTimeout(() => syncLyric(true), 700);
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
    applySpeed();
    applyLfz();
    syncResumeBtn();
    const savedSleep = store.get(LS.sleep, 0);
    if (savedSleep === "song") { S.sleepMin = -1; }
    else { S.sleepMin = 0; store.set(LS.sleep, 0); }
    updateSleepUI();
    bind();
    showView("home");
    renderHome();
    ensureIndex().catch(() => {});
    renderMine();
    loop();

    // 搜索热词
    const chips = $("#chips");
    const words = ["周杰伦", "陈奕迅", "周深", "李荣浩", "纯音乐", "粤语", "钢琴", "郭德纲", "民谣", "轻音乐", "爵士", "古风"];
    words.forEach(w => {
      const c = el("button", "chip", w);
      c.type = "button";
      c.addEventListener("click", () => { $("#searchInput").value = w; doSearch(w); });
      chips.appendChild(c);
    });
    renderHis();
    const vt = $("#verTxt");
    if (vt) vt.textContent = VERSION;

    if ("serviceWorker" in navigator) {
      let hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (hadController) {
          const bar = $("#updateBar");
          if (bar) bar.hidden = false;
        }
        hadController = true;
      });
      navigator.serviceWorker.register("sw.js").then(reg => {
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              const bar = $("#updateBar");
              if (bar) bar.hidden = false;
            }
          });
        });
        reg.update().catch(() => {});
      }).catch(() => {});
    }
  }

  document.addEventListener("DOMContentLoaded", init);
  if (document.readyState !== "loading") init();
})();


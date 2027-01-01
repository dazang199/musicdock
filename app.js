/* 音乐坞 · 随身版 2.0
   纯前端在线曲库：歌单与音频来自公开镜像，播放走 audio 直链。 */
(() => {
  "use strict";

  const MIRRORS = [
    "https://api.qijieya.cn/meting/",
    "https://api.injahow.cn/meting/"
  ];

  const VERSION = "4.22";

  const ALL = [
    /* ---- 榜单：进轻索引，首屏必拉 ---- */
    { key: "hot",     name: "热歌榜",       mark: "热", server: "netease", id: "3778678",    desc: "当下最热",     kind: "rank", tier: "light" },
    { key: "new",     name: "新歌榜",       mark: "新", server: "netease", id: "3779629",    desc: "刚上架",       kind: "rank", tier: "light" },
    { key: "soar",    name: "飙升榜",       mark: "升", server: "netease", id: "19723756",   desc: "上升最快",     kind: "rank", tier: "light" },
    { key: "origin",  name: "原创榜",       mark: "原", server: "netease", id: "2884035",    desc: "独立原创",     kind: "rank", tier: "light" },
    { key: "tencent", name: "腾讯热歌榜",   mark: "企", server: "tencent", id: "7011264340", desc: "另一音源",     kind: "rank", tier: "shard" },
    { key: "y2026",   name: "2026 热歌榜",  mark: "二", server: "netease", id: "5230089726", desc: "今年在循环",   kind: "rank", tier: "shard" },
    { key: "folkrank",name: "民谣排行榜",   mark: "谣", server: "netease", id: "2770902965", desc: "吉他与人声",   kind: "rank", tier: "shard" },

    /* ---- 精选歌单：轻索引 ---- */
    { key: "hxy",     name: "华语经典",     mark: "华", server: "netease", id: "13872365787", desc: "千禧金曲",    kind: "cat", cat: "流行",  tier: "light" },
    { key: "folk",    name: "经典民谣",     mark: "谣", server: "netease", id: "2353832589",  desc: "民谣金曲",    kind: "cat", cat: "民谣",  tier: "light" },
    { key: "light",   name: "轻音乐减压",   mark: "轻", server: "netease", id: "12936716092", desc: "减压助眠",    kind: "cat", cat: "轻音乐",tier: "light" },
    { key: "eucl",    name: "欧美经典",     mark: "英", server: "netease", id: "310970433",   desc: "世界金曲",    kind: "cat", cat: "欧美",  tier: "light" },
    { key: "piano",   name: "钢琴曲",       mark: "琴", server: "netease", id: "2947435561",  desc: "安静读书",    kind: "cat", cat: "钢琴",  tier: "light" },
    { key: "jp",      name: "日语流行",     mark: "日", server: "netease", id: "6931169303",  desc: "J-POP 经典",  kind: "cat", cat: "日语",  tier: "light" },

    /* ---- 扩容歌单：分片索引，进页面或搜索时才拉 ---- */
    { key: "pop26",   name: "2026 热门流行", mark: "流", server: "netease", id: "5083610193",  desc: "518 首热播",  kind: "cat", cat: "流行",  tier: "shard" },
    { key: "pop300",  name: "全网超好听 300", mark: "听", server: "netease", id: "14063326126", desc: "261 首",      kind: "cat", cat: "流行",  tier: "shard" },
    { key: "pop90",   name: "90 后华语怀旧", mark: "九", server: "netease", id: "14060894052", desc: "98 首回忆",   kind: "cat", cat: "怀旧",  tier: "shard" },
    { key: "hires",   name: "华语流行 Hi-Res", mark: "高", server: "netease", id: "8596628206", desc: "300 首高码率", kind: "cat", cat: "流行",  tier: "shard" },
    { key: "pop100",  name: "华语流行 100 首", mark: "百", server: "netease", id: "12740998746", desc: "98 首精选",  kind: "cat", cat: "流行",  tier: "shard" },
    { key: "old",     name: "经典老歌",     mark: "旧", server: "netease", id: "4949443",     desc: "回忆杀",      kind: "cat", cat: "怀旧",  tier: "shard" },
    { key: "retro",   name: "怀旧金曲",     mark: "怀", server: "netease", id: "13635552019", desc: "80/90 回忆",  kind: "cat", cat: "怀旧",  tier: "shard" },
    { key: "old1000", name: "8090 经典 1000 首", mark: "千", server: "netease", id: "5347332390", desc: "836 首大库", kind: "cat", cat: "怀旧",  tier: "shard" },
    { key: "old115",  name: "久听不厌老歌", mark: "厌", server: "netease", id: "988690134",   desc: "115 首",      kind: "cat", cat: "怀旧",  tier: "shard" },
    { key: "old99",   name: "华语经典 100 首", mark: "典", server: "netease", id: "17461074468", desc: "99 首",     kind: "cat", cat: "怀旧",  tier: "shard" },
    { key: "canto",   name: "粤语精选",     mark: "粤", server: "netease", id: "3050076",     desc: "粤语金曲",    kind: "cat", cat: "粤语",  tier: "shard" },
    { key: "canto200",name: "粤语金曲 200", mark: "港", server: "netease", id: "13977963227", desc: "124 首",      kind: "cat", cat: "粤语",  tier: "shard" },
    { key: "cantoDj", name: "全粤语 DJ",    mark: "舞", server: "netease", id: "6885656335",  desc: "158 首硬曲",  kind: "cat", cat: "粤语",  tier: "shard" },
    { key: "dy26",    name: "2026 抖音热歌", mark: "抖", server: "netease", id: "2629584905",  desc: "411 首",      kind: "cat", cat: "抖音",  tier: "shard" },
    { key: "dymix",   name: "抖音热歌大合集", mark: "集", server: "netease", id: "3221778898", desc: "213 首",      kind: "cat", cat: "抖音",  tier: "shard" },
    { key: "rock",    name: "经典摇滚",     mark: "摇", server: "netease", id: "597893731",   desc: "经典摇滚",    kind: "cat", cat: "摇滚",  tier: "shard" },
    { key: "rockY",   name: "摇滚青年",     mark: "青", server: "netease", id: "12557423433", desc: "110 首",      kind: "cat", cat: "摇滚",  tier: "shard" },
    { key: "rockW",   name: "欧美殿堂摇滚", mark: "殿", server: "netease", id: "46243538",    desc: "119 首",      kind: "cat", cat: "摇滚",  tier: "shard" },
    { key: "folkTox", name: "民谣是毒也是药", mark: "药", server: "netease", id: "113628993", desc: "125 首",     kind: "cat", cat: "民谣",  tier: "shard" },
    { key: "elec",    name: "电音硬曲",     mark: "电", server: "netease", id: "13983290153", desc: "电音硬曲",    kind: "cat", cat: "电子",  tier: "shard" },
    { key: "elec200", name: "全球电音 200", mark: "全", server: "netease", id: "7087822214",  desc: "194 首",      kind: "cat", cat: "电子",  tier: "shard" },
    { key: "beatport",name: "Beatport 榜",  mark: "榜", server: "netease", id: "3812895",     desc: "98 首",       kind: "cat", cat: "电子",  tier: "shard" },
    { key: "rap",     name: "中文说唱",     mark: "饶", server: "netease", id: "464389462",   desc: "中文说唱",    kind: "cat", cat: "说唱",  tier: "shard" },
    { key: "hiphop",  name: "hiphop 中文说唱", mark: "嘻", server: "netease", id: "8792966645", desc: "112 首",    kind: "cat", cat: "说唱",  tier: "shard" },
    { key: "guofeng", name: "古风国风",     mark: "古", server: "netease", id: "9299613712",  desc: "国风纯音",    kind: "cat", cat: "古风",  tier: "shard" },
    { key: "gf191",   name: "破万评论国风", mark: "评", server: "netease", id: "2357742963",  desc: "191 首",      kind: "cat", cat: "古风",  tier: "shard" },
    { key: "gf84",    name: "古风江湖病",   mark: "江", server: "netease", id: "18363369314", desc: "84 首",       kind: "cat", cat: "古风",  tier: "shard" },
    { key: "pure",    name: "纯音乐",       mark: "纯", server: "netease", id: "71384707",    desc: "无人声",      kind: "cat", cat: "纯音乐",tier: "shard" },
    { key: "pure561", name: "纯音乐图书馆", mark: "馆", server: "netease", id: "316192152",   desc: "561 首",      kind: "cat", cat: "纯音乐",tier: "shard" },
    { key: "pure195", name: "世界很好听的纯音乐", mark: "世", server: "netease", id: "360062344", desc: "195 首", kind: "cat", cat: "纯音乐",tier: "shard" },
    { key: "light129",name: "轻音乐解压",   mark: "压", server: "netease", id: "2392709157",  desc: "129 首",      kind: "cat", cat: "轻音乐",tier: "shard" },
    { key: "jazz",    name: "爵士咖啡馆",   mark: "爵", server: "netease", id: "13517161839", desc: "咖啡馆",      kind: "cat", cat: "爵士",  tier: "shard" },
    { key: "jazz100", name: "爵士小情歌",   mark: "情", server: "netease", id: "2829895462",  desc: "100 首",      kind: "cat", cat: "爵士",  tier: "shard" },
    { key: "jazz648", name: "复古烟嗓爵士蓝调", mark: "烟", server: "netease", id: "402328846", desc: "648 首",   kind: "cat", cat: "爵士",  tier: "shard" },
    { key: "piano95", name: "世界级古典钢琴", mark: "典", server: "netease", id: "167900089", desc: "95 首",      kind: "cat", cat: "钢琴",  tier: "shard" },
    { key: "jp771",   name: "评论破万日文歌", mark: "万", server: "netease", id: "2196947449", desc: "771 首",     kind: "cat", cat: "日语",  tier: "shard" },
    { key: "jp274",   name: "日语歌单",     mark: "语", server: "netease", id: "164238075",   desc: "274 首",      kind: "cat", cat: "日语",  tier: "shard" },
    { key: "kr",      name: "韩语流行",     mark: "韩", server: "netease", id: "5147139279",  desc: "韩流热歌",    kind: "cat", cat: "韩语",  tier: "shard" },
    { key: "kr90",    name: "韩流回忆杀",   mark: "忆", server: "netease", id: "13671338894", desc: "90 首",       kind: "cat", cat: "韩语",  tier: "shard" },
    { key: "kr112",   name: "宿命感韩语歌", mark: "宿", server: "netease", id: "9718596186",  desc: "112 首",      kind: "cat", cat: "韩语",  tier: "shard" },
    { key: "eur",     name: "欧美流行",     mark: "欧", server: "netease", id: "7752897241",  desc: "全网热播",    kind: "cat", cat: "欧美",  tier: "shard" },
    { key: "acg",     name: "ACG 动画游戏", mark: "漫", server: "netease", id: "71385702",    desc: "动画游戏",    kind: "cat", cat: "ACG",   tier: "shard" },
    { key: "game",    name: "游戏音乐",     mark: "游", server: "netease", id: "615395571",   desc: "超燃 BGM",    kind: "cat", cat: "游戏",  tier: "shard" },
    { key: "ost",     name: "影视原声",     mark: "影", server: "netease", id: "2336640381",  desc: "电影 BGM",    kind: "cat", cat: "影视",  tier: "shard" },
    { key: "guitar",  name: "吉他指弹",     mark: "弦", server: "netease", id: "149818364",   desc: "轻柔指弹",    kind: "cat", cat: "吉他",  tier: "shard" },
    { key: "yoga",    name: "冥想瑜伽",     mark: "静", server: "netease", id: "48406157",    desc: "静心空灵",    kind: "cat", cat: "瑜伽",  tier: "shard" },
    { key: "fetal",   name: "胎教音乐",     mark: "胎", server: "netease", id: "7203558325",  desc: "孕妈舒缓",    kind: "cat", cat: "胎教",  tier: "shard" },
    { key: "kids",    name: "儿歌童谣",     mark: "童", server: "netease", id: "5015312150",  desc: "亲子必备",    kind: "cat", cat: "儿歌",  tier: "shard" },

    /* ---- 有声：相声 ---- */
    { key: "xs1",     name: "郭德纲相声·高清合集", mark: "相", server: "netease", id: "10138407003", desc: "高清现场 · 郭德纲", kind: "xs", tier: "light" },
    { key: "xs2",     name: "睡觉必备·郭德纲于谦", mark: "眠", server: "netease", id: "9698780885",  desc: "助眠长段 · 郭德纲于谦", kind: "xs", tier: "shard" },
    { key: "xs3",     name: "郭德纲于谦相声", mark: "纲", server: "netease", id: "2501432595",  desc: "经典对口合集", kind: "xs", tier: "shard" },
    { key: "xs4",     name: "相声小品大杂烩", mark: "烩", server: "netease", id: "573211262",   desc: "相声小品名家杂选", kind: "xs", tier: "shard" },

    /* ---- 有声：评书 ---- */
    { key: "ps1",     name: "三国演义·张悦楷（粤语）",  mark: "国", server: "netease", id: "114533768",  desc: "粤语讲古 · 张悦楷", kind: "ps", tier: "shard" },
    { key: "ps2",     name: "红楼梦·连丽如评书",    mark: "红", server: "netease", id: "20102250",   desc: "连丽如评书《红楼梦》", kind: "ps", tier: "shard" },
    { key: "ps3",     name: "刘宝瑞单口",     mark: "瑞", server: "netease", id: "742758013",  desc: "刘宝瑞经典单口", kind: "ps", tier: "shard" },
    { key: "ps4",     name: "刘宝瑞单口·解学士假行家",  mark: "眉", server: "netease", id: "397419852",  desc: "刘宝瑞 · 解学士与假行家", kind: "ps", tier: "shard" },
    { key: "ps5",     name: "资治通鉴·评书版", mark: "鉴", server: "netease", id: "8433775639", desc: "孙刚《新说资治通鉴》", kind: "ps", tier: "shard" },

    /* ---- 有声：听书 ---- */
    { key: "bk1",     name: "古诗文诵读·有声图书馆",  mark: "书", server: "netease", id: "84453246",   desc: "古诗词文诵读", kind: "book", tier: "shard" },
    { key: "bk2",     name: "红楼梦听书",      mark: "梦", server: "netease", id: "3102107807", desc: "连丽如《红楼梦》原著", kind: "book", tier: "shard" },
    { key: "bk3",     name: "老梁讲历史",      mark: "史", server: "netease", id: "5311761399", desc: "梁宏达讲历史", kind: "book", tier: "shard" },
    { key: "bk4",     name: "盗墓笔记·藏海花", mark: "墓", server: "netease", id: "2235376725", desc: "南派三叔《藏海花》", kind: "book", tier: "shard" },
    { key: "bk5",     name: "卫斯理与原振侠·科幻有声", mark: "侠", server: "netease", id: "2235423289", desc: "倪匡科幻 · 卫斯理与原振侠", kind: "book", tier: "shard" },
    { key: "bk6",     name: "儿童睡前故事",    mark: "童", server: "netease", id: "7526284628", desc: "亲子睡前故事", kind: "book", tier: "shard" },
    { key: "bk7",     name: "资治通鉴·孙刚通史",     mark: "中", server: "netease", id: "157531587",  desc: "孙刚《资治通鉴》通史", kind: "book", tier: "shard" },
    /* ---- 4.15 华语经典与歌手扩充（曲目已核对） ---- */
    { key: "c415s0", name: "华语经典老歌·金曲500首", mark: "华", server: "netease", id: "144510597", desc: "约 522 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s1", name: "708090年代经典老歌", mark: "旧", server: "netease", id: "6724358661", desc: "约 1000 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s2", name: "8090后经典老歌", mark: "国", server: "netease", id: "3121597940", desc: "约 659 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s3", name: "程琳·甜歌经典", mark: "琳", server: "netease", id: "7432470", desc: "约 513 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s4", name: "朱崇懋·老歌经典", mark: "懋", server: "netease", id: "7438647", desc: "约 377 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s5", name: "500首粤语经典老歌", mark: "粤", server: "netease", id: "12760321741", desc: "约 997 首", kind: "cat", cat: "粤语", tier: "shard" },
    { key: "c415s6", name: "张学友经典歌曲150首", mark: "张", server: "netease", id: "474809738", desc: "约 149 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s7", name: "刘德华歌曲全集", mark: "刘", server: "netease", id: "6816050963", desc: "约 514 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s8", name: "周杰伦最全歌曲集", mark: "周", server: "netease", id: "11860849", desc: "约 383 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s9", name: "陈奕迅正曲全收录", mark: "陈", server: "netease", id: "2198084305", desc: "约 601 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s10", name: "王菲歌曲全集", mark: "王", server: "netease", id: "507918573", desc: "约 258 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s11", name: "邓丽君经典歌曲", mark: "邓", server: "netease", id: "8191396210", desc: "约 356 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s12", name: "周华健经典金曲100首", mark: "周", server: "netease", id: "7393755808", desc: "约 102 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s13", name: "张信哲经典老歌", mark: "张", server: "netease", id: "2065137180", desc: "约 162 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s14", name: "林俊杰全部歌曲", mark: "林", server: "netease", id: "6627049290", desc: "约 380 首", kind: "cat", cat: "怀旧", tier: "shard" },
    { key: "c415s15", name: "李宗盛写的歌·原唱", mark: "李", server: "netease", id: "2730292381", desc: "约 138 首", kind: "cat", cat: "怀旧", tier: "shard" },

    /* ---- 4.15 相声 / 郭德纲单口扩充 ---- */
    { key: "c415x0", name: "相声大师经典大全·侯宝林等", mark: "师", server: "netease", id: "6847146735", desc: "侯宝林等名家相声", kind: "xs", tier: "shard" },
    { key: "c415x1", name: "德云社相声小集", mark: "社", server: "netease", id: "2512179117", desc: "德云社相声精选", kind: "xs", tier: "shard" },
    { key: "c415x2", name: "德云社郭德纲相声全收录", mark: "集", server: "netease", id: "2662853395", desc: "郭德纲相声全收录", kind: "xs", tier: "shard" },
    { key: "c415x3", name: "郭德纲相声专场", mark: "专", server: "netease", id: "950162032", desc: "郭德纲专场", kind: "xs", tier: "shard" },
    { key: "c415x4", name: "郭德纲单口·解学士", mark: "口", server: "netease", id: "2836793502", desc: "郭德纲单口《解学士》", kind: "xs", tier: "shard" },
    { key: "c415x5", name: "郭德纲于谦助眠相声", mark: "眠", server: "netease", id: "14258020657", desc: "郭德纲于谦助眠", kind: "xs", tier: "shard" },
    { key: "c415x6", name: "郭德纲于谦经典对口", mark: "于", server: "netease", id: "787009964", desc: "郭德纲于谦经典对口", kind: "xs", tier: "shard" },
    { key: "c415x7", name: "郭德纲单口相声精选", mark: "选", server: "netease", id: "8890655930", desc: "郭德纲单口精选", kind: "xs", tier: "shard" },

    /* ---- 4.15 评书扩充 ---- */
    { key: "c415p0", name: "三国演义·张悦楷完整版（粤语）", mark: "粤", server: "netease", id: "109724238", desc: "粤语完整版 · 张悦楷", kind: "ps", tier: "shard" },
    { key: "c415p1", name: "王玥波·三盗九龙杯", mark: "玥", server: "netease", id: "20799860", desc: "王玥波《三盗九龙杯》", kind: "ps", tier: "shard" },

    /* ---- 4.15 讲史听书扩充 ---- */
    { key: "c415b0", name: "纪连海·正说清朝二十四臣", mark: "清", server: "netease", id: "2038833869", desc: "纪连海正说清朝二十四臣", kind: "book", tier: "shard" },
    { key: "c415b1", name: "易中天品三国", mark: "三", server: "netease", id: "2430420749", desc: "易中天品三国", kind: "book", tier: "shard" },
    { key: "c415b2", name: "老梁说神话奇闻", mark: "梁", server: "netease", id: "2243637106", desc: "老梁说神话奇闻", kind: "book", tier: "shard" },

    /* ---- 4.17 逐首核验扩充：单口/评书/图书/课堂/播客 ---- */
    { key: "c417x0", name: "济公传·林兆明（粤语）", mark: "济", server: "netease", id: "6649459645", desc: "粤语讲古 · 林兆明", kind: "xs", tier: "shard" },
    { key: "c417x1", name: "刘宝瑞单口·黄半仙连升三级", mark: "短", server: "netease", id: "7227139356", desc: "刘宝瑞单口经典", kind: "xs", tier: "shard" },
    { key: "c417x2", name: "经典相声·满腹经纶", mark: "经", server: "netease", id: "111501027", desc: "苗阜王声等名家相声", kind: "xs", tier: "shard" },
    { key: "c417p0", name: "王玥波·聊斋短篇与隋唐", mark: "玥", server: "netease", id: "78494737", desc: "王玥波聊斋与隋唐", kind: "ps", tier: "shard" },
    { key: "c417b0", name: "茅山后裔·有声小说", mark: "茅", server: "netease", id: "3086519431", desc: "周铁叶欣《茅山后裔》", kind: "book", tier: "shard" },
    { key: "c417b1", name: "百家讲坛全集", mark: "百", server: "netease", id: "10067911784", desc: "百家讲坛名家合集", kind: "book", tier: "shard" },
    { key: "c417b2", name: "中国历史神话故事", mark: "神", server: "netease", id: "6720380254", desc: "中国上古神话故事", kind: "book", tier: "shard" },
    { key: "c417c0", name: "开讲啦·名人演讲", mark: "励", server: "netease", id: "5398826982", desc: "撒贝宁主持 · 名人演讲", kind: "course", tier: "shard" },
    { key: "c417c1", name: "罗翔谈人生与哲学", mark: "哲", server: "netease", id: "7572742321", desc: "罗翔谈人生与法治", kind: "course", tier: "shard" },
    { key: "c417c2", name: "马云创业经营解读", mark: "创", server: "netease", id: "407609271", desc: "马云创业经营解读", kind: "course", tier: "shard" },
    { key: "c417d0", name: "情感FM·电台故事", mark: "情", server: "netease", id: "2405999443", desc: "深夜情感电台", kind: "pod", tier: "shard" },
    { key: "c417d1", name: "老梁故事汇", mark: "脱", server: "netease", id: "5047434874", desc: "梁宏达 · 奇闻百态", kind: "pod", tier: "shard" },

    /* ---- 4.18 二轮逐首核验：经典相声/国学/历史 ---- */
    { key: "c418x0", name: "相声大师经典合集", mark: "老", server: "netease", id: "5442855486", desc: "小偷公司·虎口遐想等经典", kind: "xs", tier: "shard" },
    { key: "c418x1", name: "春晚相声小品合集", mark: "晚", server: "netease", id: "6885529988", desc: "春晚经典小品", kind: "xs", tier: "shard" },
    { key: "c418c0", name: "道德经诵读版", mark: "道", server: "netease", id: "10078841012", desc: "《道德经》诵读", kind: "course", tier: "shard" },
    { key: "c418b0", name: "中国历史人物故事", mark: "人", server: "netease", id: "7762041220", desc: "历代帝王名士故事", kind: "book", tier: "shard" },
  ];

  /* 歌单广场分类的固定顺序 */
  const CAT_ORDER = ["流行", "怀旧", "粤语", "抖音", "摇滚", "民谣", "电子", "说唱", "古风",
    "纯音乐", "轻音乐", "爵士", "钢琴", "日语", "韩语", "欧美", "ACG", "游戏", "影视",
    "吉他", "瑜伽", "胎教", "儿歌"];

  const byKey = k => ALL.find(x => x.key === k);

  const LS = {
    skin: "mdv3_skin", br: "mdv3_br", fav: "mdv3_fav", recent: "mdv3_recent",
    mode: "mdv3_mode", sleep: "mdv3_sleep", pl: k => "mdv3_pl_" + k,
    his: "mdv3_his", plfav: "mdv3_plfav",
    last: "mdv3_last", speed: "mdv3_speed", lfz: "mdv3_lfz", lrc: "mdv3_lrc",
    mine: "mdv4_mine", dl: "mdv4_dl", dlbr: "mdv4_dlbr", stat: "mdv3_stat",
    prog: "mdv3_prog_v16", intro: "mdv3_intro_v17"
  };
  /* 歌单缓存 30 天；分片索引走 IndexedDB，容量比 localStorage 大得多 */
  const TTL = 30 * 24 * 3600 * 1000;

  /* ---------------- IndexedDB 歌单缓存 ---------------- */
  const IDB_NAME = "mdv4lib";
  let idbPromise = null;
  function openIdb() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise(res => {
      try {
        if (!window.indexedDB) { res(null); return; }
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains("pl")) db.createObjectStore("pl");
        };
        req.onsuccess = () => res(req.result);
        req.onerror = () => res(null);
      } catch { res(null); }
    });
    return idbPromise;
  }
  async function idbGet(k) {
    const db = await openIdb();
    if (!db) return null;
    return new Promise(res => {
      try {
        const tx = db.transaction("pl", "readonly");
        const r = tx.objectStore("pl").get(k);
        r.onsuccess = () => res(r.result || null);
        r.onerror = () => res(null);
      } catch { res(null); }
    });
  }
  async function idbSet(k, v) {
    const db = await openIdb();
    if (!db) return;
    try {
      const tx = db.transaction("pl", "readwrite");
      tx.objectStore("pl").put(v, k);
    } catch {}
  }
  async function idbDel(k) {
    const db = await openIdb();
    if (!db) return;
    try {
      const tx = db.transaction("pl", "readwrite");
      tx.objectStore("pl").delete(k);
    } catch {}
  }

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

  /* 4.14：默认换成简洁浅色「酷白」；老用户的深色默认选择一次性升级，
     手动选过暖纸/跟随系统的保持不变；设置里随时可切回旧皮肤。 */
  let initialSkin = store.get(LS.skin, "kuwo");
  if (!store.get("mdv3_skin_v14", false)) {
    if (["ink", "navy", "jade", "sakura"].indexOf(initialSkin) >= 0) initialSkin = "kuwo";
    try { store.set(LS.skin, initialSkin); } catch (e) {}
    try { store.set("mdv3_skin_v14", true); } catch (e) {}
  }

  const S = {
    br: store.get(LS.br, 320),
    skin: initialSkin,
    fav: store.get(LS.fav, []),
    recent: store.get(LS.recent, []),
    stat: store.get(LS.stat, { songs: {}, artists: {}, sec: 0, plays: 0, days: {} }),
    mode: store.get(LS.mode, "list"),
    speed: store.get(LS.speed, 1),
    lfz: store.get(LS.lfz, 1),
    lrcAuto: store.get(LS.lrc, true) !== false,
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
    actTrack: null,
    mine: store.get(LS.mine, []),
    dl: store.get(LS.dl, []),
    dlbr: store.get(LS.dlbr, 320),
    intro: store.get(LS.intro, 0),
    full: null,
    fullPromise: null,
    warmStarted: false,
    squareCat: "全部",
    squareSort: "hot",
    dlQueue: [],
    dlBusy: false,
    dlPause: false,
    prog: store.get(LS.prog, {}),
    ctxKey: "",
    listReverse: false,
    hlTid: ""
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

  /* 单歌单：内存 → IndexedDB → localStorage 旧缓存 → 网络 */
  const memCache = new Map();
  const pendingLoad = new Map();
  async function loadPlaylist(pl, force) {
    if (!force && memCache.has(pl.key)) return memCache.get(pl.key);
    if (!force && pendingLoad.has(pl.key)) return pendingLoad.get(pl.key);
    const job = (async () => {
    if (!force) {
      const c = await idbGet(pl.key);
      if (c && c.t && Date.now() - c.t < TTL && Array.isArray(c.items) && c.items.length) {
        memCache.set(pl.key, c.items);
        return c.items;
      }
      const old = store.get(LS.pl(pl.key), null);
      if (old && old.t && Date.now() - old.t < TTL && Array.isArray(old.items) && old.items.length) {
        memCache.set(pl.key, old.items);
        idbSet(pl.key, old);
        return old.items;
      }
    }
    const data = await fetchJson(`?server=${pl.server}&type=playlist&id=${pl.id}`);
    const items = (Array.isArray(data) ? data : []).map(toTrack).filter(Boolean);
    if (items.length) {
      memCache.set(pl.key, items);
      idbSet(pl.key, { t: Date.now(), items });
      try { store.del(LS.pl(pl.key)); } catch {}
    }
    return items;
    })();
    if (!force) pendingLoad.set(pl.key, job);
    try { return await job; } finally { if (!force) pendingLoad.delete(pl.key); }
  }

  /* 第一层：轻索引（榜单 + 精选 12 个），首屏只等这层 */
  function ensureIndex() {
    if (S.index) return Promise.resolve(S.index);
    if (S.indexPromise) return S.indexPromise;
    S.indexPromise = (async () => {
      const light = ALL.filter(p => p.tier !== "shard");
      const chunks = await Promise.all(light.map(async pl => {
        try { return await loadPlaylist(pl); } catch { return []; }
      }));
      const out = [];
      dedupeInto(out, chunks);
      S.index = out;
      S.artists = null;
      const tip = $("#libTip");
      if (tip) tip.textContent = "曲库 " + out.length + " 首批";
      return out;
    })();
    return S.indexPromise;
  }

  function dedupeInto(out, chunks, seen) {
    const s = seen || new Set(out.map(t => t.server + ":" + t.id));
    chunks.forEach(list => (list || []).forEach(t => {
      const k = t.server + ":" + t.id;
      if (s.has(k)) return;
      s.add(k);
      out.push(t);
    }));
    return s;
  }

  /* 第二层 + 第三层：分片索引，按分类并行拉，命中即写 IndexedDB */
  let shardQueue = null;
  function shardPlan() {
    if (shardQueue) return shardQueue;
    shardQueue = ALL.filter(p => p.tier === "shard" && !["xs","ps","book","course","pod"].includes(p.kind));
    return shardQueue;
  }

  async function loadShards(list, onStep, limit, conc) {
    const queue = list.slice();
    const out = [];
    let done = 0;
    const worker = async () => {
      while (queue.length) {
        if (limit && done >= limit) return;
        const pl = queue.shift();
        let tracks = [];
        try { tracks = await loadPlaylist(pl); } catch {}
        done++;
        out.push(tracks);
        if (onStep) onStep(done, pl);
        // 片间歇一口气，别把首页和正在播的歌挤掉
        await new Promise(r => setTimeout(r, 220));
      }
    };
    const n = Math.max(1, Math.min(4, conc || 4));
    await Promise.all(Array.from({ length: n }, () => worker()));
    return out;
  }

  /* 全库索引：先给轻索引，再补分片；调用方拿到的就是去重后的全库 */
  function ensureFull(onProgress) {
    if (S.full) {
      if (onProgress) onProgress(S.full.length, S.full.length, null);
      return Promise.resolve(S.full);
    }
    if (S.fullPromise) return S.fullPromise;
    S.fullPromise = (async () => {
      const base = await ensureIndex();
      const out = base.slice();
      const seen = new Set(out.map(t => t.server + ":" + t.id));
      const total = shardPlan().length;
      const tipEl = $("#libTip");
      const chunks = await loadShards(shardPlan(), (done, pl) => {
        if (onProgress) onProgress(done, total, pl);
        if (tipEl && done < total) tipEl.textContent = "曲库整理中 " + done + "/" + total;
      }, 0, 3);
      dedupeInto(out, chunks, seen);
      S.full = out;
      S.artists = null;
      S.index = out;
      const tip = $("#libTip");
      if (tip) tip.textContent = "曲库 " + out.length + " 首";
      renderDaily();
      renderRevenuePl();
      return out;
    })();
    return S.fullPromise;
  }

  /* 全库补齐后，把首页上跟曲库规模有关的文案刷新一遍 */
  function renderRevenuePl() {
    const slot = currentSlot();
    const sub = $("#heroSub");
    if (sub) sub.textContent = slot.label + " · " + slot.tag + " · 30 首";
    const roam = $("#roamSub");
    if (roam) roam.textContent = (S.index && S.index.length > 1000) ? (S.index.length + " 首随便滑") : "全库随便滑";
  }

  /* 首屏画完以后，静默把分片补齐 */
  function warmUp() {
    if (S.warmStarted) return;
    S.warmStarted = true;
    const go = () => ensureFull(() => {}).catch(() => {});
    setTimeout(() => {
      if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 4000 });
      else go();
    }, 1500);
  }

  /* ---------------- 皮肤 ---------------- */
  const SKINS = ["kuwo", "ink", "navy", "jade", "paper", "sakura", "auto"];
  const SKIN_NAME = { kuwo: "酷白", ink: "墨铜", navy: "深空", jade: "青瓷", paper: "暖纸", sakura: "樱雾" };

  function effectiveSkin() {
    if (S.skin !== "auto") return S.skin;
    return matchMedia("(prefers-color-scheme: light)").matches ? "kuwo" : "ink";
  }
  function applySkin() {
    const eff = effectiveSkin();
    document.documentElement.dataset.skin = eff;
    const tc = eff === "kuwo" ? "#f6f7f9" : eff === "paper" ? "#f5efe4" : (eff === "navy" ? "#0d1420" : eff === "jade" ? "#0b1512" : eff === "sakura" ? "#1a1218" : "#0f1013");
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
  function coverImg(track, cls, mark, eager) {
    const d = el("div", cls || "pl-cover");
    if (track && track.pic) {
      const img = el("img");
      img.loading = eager ? "eager" : "lazy";
      img.decoding = "async";
      img.src = track.pic;
      img.alt = "";
      d.appendChild(img);
    } else if (mark) {
      d.classList.add("is-ph");
      let h = 0;
      const ms = String(mark);
      for (let i = 0; i < ms.length; i++) h = (h * 31 + ms.charCodeAt(i)) >>> 0;
      d.dataset.tone = String(h % 6);
      d.appendChild(el("span", "pl-mark", mark));
    }
    return d;
  }

  /* 4.19 首页核心歌单/榜单：构建期固化的网易云官方歌单封面。
     浏览器直连歌单详情有跨域限制，故写死稳定图床路径；加载失败自动降级。 */
  const PL_COVERS = {
  "hot": "https://p1.music.126.net/0SUEG8yDACfx0Bw2MYFv4Q==/109951170048519512.jpg",
  "new": "https://p1.music.126.net/5guhqPBTcIrrhLBotgaT6w==/109951170048511751.jpg",
  "soar": "https://p1.music.126.net/rIi7Qzy2i2Y_1QD7cd0MYA==/109951170048506929.jpg",
  "origin": "https://p1.music.126.net/BaP9nrocNTL3gGThysv4eQ==/109951170091896587.jpg",
  "hxy": "https://p1.music.126.net/PrwoE137IF70yKfuDim9Xg==/109951171346478975.jpg",
  "folk": "https://p1.music.126.net/wldFtES1Cjnbqr5bjlqQbg==/18876415625841069.jpg",
  "light": "https://p1.music.126.net/lZBZqtcVv-QHw8m1KkEhaw==/109951170212138248.jpg",
  "eucl": "https://p1.music.126.net/2MsstS-M9w5-li0aRy3sUQ==/1380986606815861.jpg",
  "piano": "https://p1.music.126.net/vjNwfLpQujlshg6fkL4Y3w==/109951168233648405.jpg",
  "jp": "https://p1.music.126.net/Cfwj1OmWdV4puqjysTpyFA==/109951172787454843.jpg",
  "y2026": "https://p1.music.126.net/wdC-ZoKct9wKpAxitO_-lQ==/109951170985726033.jpg",
  "folkrank": "https://p1.music.126.net/wldFtES1Cjnbqr5bjlqQbg==/18876415625841069.jpg",
  "pop26": "https://p1.music.126.net/fGZyeLjgViWMHjLl_tJYSQ==/109951172032705771.jpg",
  "pop300": "https://p1.music.126.net/pC9rszwdC_GtRMeyfv6mAg==/109951171972088936.jpg",
  "pop90": "https://p1.music.126.net/njsd_N8Vvh0iPthgkBBoKA==/109951171972044419.jpg",
  "hires": "https://p1.music.126.net/0qvXaN0Yf3xDKafF2gdDqA==/109951168993484961.jpg?imageView=1&thumbnail=800y800&enlarge=1%7CimageView=1&watermark&type=1&image=b2JqL3dvbkRsc0tVd3JMQ2xHakNtOEt4LzI3NjEwNDk3MDYyL2VlOTMvOTIxYS82NjE4LzdhMDc5ZDg0NTYyMDAwZmVkZWJmMjVjYjE4NjhkOWEzLnBuZw==&dx=0&dy=0%7CimageView=1",
  "pop100": "https://p1.music.126.net/76pHqizGuqU2CSxEpaZfHw==/109951172939401947.jpg",
  "old": "https://p1.music.126.net/LOtlzAc7fcVd6I5-EzAtvQ==/5818615534201427.jpg",
  "retro": "https://p1.music.126.net/H_OutyTtxDXeOveV-vY_dg==/109951174139973729.jpg",
  "old1000": "https://p1.music.126.net/Lc7ep-KgYWudcToAPzVEJw==/109951163106172461.jpg",
  "old115": "https://p1.music.126.net/VFd5cboNTbnYsWZ5DBn9bg==/18953381440004340.jpg",
  "old99": "https://p1.music.126.net/6-wDB2Dxhgqm6rYS2QwqBw==/109951172317803247.jpg",
  "canto": "https://p1.music.126.net/iM0t49dqz0PZLTIveuBXgg==/3275445140638514.jpg",
  "canto200": "https://p1.music.126.net/HgbMaUlb8hLIJahXsBRUTQ==/109951171972093821.jpg",
  "cantoDj": "https://p1.music.126.net/_7fLW_ByHCGxm-b2PH8GCg==/109951165515480515.jpg",
  "dy26": "https://p1.music.126.net/o1vAg5jc2LoADRdwAOYadQ==/109951164479625895.jpg",
  "dymix": "https://p1.music.126.net/2DUFik63KXYuK8g3frNa3w==/109951164667264109.jpg",
  "rock": "https://p1.music.126.net/QmysDQdhm6ndYTw4x0Vqng==/19196373509352002.jpg",
  "rockY": "https://p1.music.126.net/kJz5xi475y9LxfpPXndX6g==/109951169929593913.jpg",
  "rockW": "https://p1.music.126.net/oip7bBaabgy6nnnDD6wp4w==/109951170067883835.jpg",
  "folkTox": "https://p1.music.126.net/dcEGW81J16j4uy_Z-G4q_g==/3397490931543372.jpg",
  "elec": "https://p1.music.126.net/5e77Psqf4mLvo_lhVwpqIQ==/109951171463697991.jpg",
  "elec200": "https://p1.music.126.net/KiU0v6IlXUIOP4B5gUaeAA==/109951166659738025.jpg",
  "beatport": "https://p1.music.126.net/oT-RHuPBJiD7WMoU7WG5Rw==/109951166093489621.jpg",
  "rap": "https://p1.music.126.net/j4LZqcG7czxY_X-kDqw9CQ==/18578447976091423.jpg",
  "hiphop": "https://p1.music.126.net/89QI03xlE-YpjFDVbLLjBw==/109951168975418818.jpg",
  "guofeng": "https://p1.music.126.net/yczzbojp9-pV0A3y4h-fhg==/109951169337101646.jpg",
  "gf191": "https://p1.music.126.net/6ZJgP1-wBBsPbvSJBkgZWw==/109951163454615582.jpg",
  "gf84": "https://p1.music.126.net/s2jECxqudkHY6nEOyXKhag==/109951173909733259.jpg",
  "pure": "https://p1.music.126.net/urByD_AmfBDBrs7fA9-O8A==/109951167976973225.jpg",
  "pure561": "https://p1.music.126.net/jB3KG-a0Nq39sT2Xp4IZpQ==/109951163138588916.jpg",
  "pure195": "https://p1.music.126.net/92NWlGo76ha-if-WMK3vCg==/1410673428769729.jpg",
  "light129": "https://p1.music.126.net/LxcHn9BhcrCKFXIrXWfiEQ==/109951167992335035.jpg",
  "jazz": "https://p1.music.126.net/KurkkGLr_BveCCjAGigmow==/109951163876110784.jpg",
  "jazz100": "https://p1.music.126.net/ot-iOjWK0duM310sfhUonw==/109951168605397169.jpg?imageView=1&thumbnail=800y800&enlarge=1%7CimageView=1&watermark&type=1&image=b2JqL3c1bkRrTUtRd3JMRGpEekNtOE9tLzM2NjM0NjUxNTY2L2NmOGIvMjAyNDUxMzE0NDUyOC94MjM3MTcxODI2MTEyODA1OS5wbmc=&dx=0&dy=0%7Cwatermark&type=1&image=b2JqL3dvbkRsc0tVd3JMQ2xHakNtOEt4LzI3NjEwNDk3MDYyL2VlOTMvOTIxYS82NjE4LzdhMDc5ZDg0NTYyMDAwZmVkZWJmMjVjYjE4NjhkOWEzLnBuZw==&dx=0&dy=0%7CimageView=1",
  "jazz648": "https://p1.music.126.net/KF_yqp5J8uyD864_Rogcmw==/109951163666633751.jpg",
  "piano95": "https://p1.music.126.net/n_JCXazkHxLYs90xNxlZBQ==/1405175861825178.jpg",
  "jp771": "https://p1.music.126.net/wzoTxcviowVd1E252TicCw==/18977570695980021.jpg",
  "jp274": "https://p1.music.126.net/_U-kPwLPGiVu9Diz66PWPg==/3250156372990817.jpg",
  "kr": "https://p1.music.126.net/KCbHtXVInRpbNnwRz5eZBA==/109951167991107042.jpg",
  "kr90": "https://p1.music.126.net/zMmu-AzwizafcUaL6D41Ew==/109951170947970157.jpg",
  "kr112": "https://p1.music.126.net/LhCNFYylJQCEzhyJsIUBCg==/109951169480247475.jpg",
  "eur": "https://p1.music.126.net/4ViE2EH7r8mMjsd1ZB_zEA==/109951172413856795.jpg",
  "acg": "https://p1.music.126.net/na1kEeCS1iZEkzOrs9r_9g==/109951167976973667.jpg",
  "game": "https://p1.music.126.net/22O5yfybZSOkwel-wTKixg==/109951165269481213.jpg",
  "ost": "https://p1.music.126.net/lJq24kFdqI8pa0vgaze-Zw==/109951168067620423.jpg",
  "guitar": "https://p1.music.126.net/8L8Cn0ekmIiMmy2Fgzytlg==/7986852466679551.jpg",
  "yoga": "https://p1.music.126.net/Ef98E4gm3L9IHi3GYmaaLA==/109951163044344176.jpg",
  "fetal": "https://p1.music.126.net/zyqOY-DAqXSbWfMIPclRww==/109951167225964757.jpg",
  "kids": "https://p1.music.126.net/iRYGuWbKdsA5kD3fLnXSdg==/109951164640698111.jpg",
  "c415s0": "https://p1.music.126.net/jivuR2-idzP2AO_QLhyeWw==/109951164795877496.jpg",
  "c415s1": "https://p1.music.126.net/d8JkigM2azR2qopZrCE-1w==/109951162807660320.jpg",
  "c415s2": "https://p1.music.126.net/tqRaf9rBqyVserQMbjh2TA==/109951164179224190.jpg",
  "c415s3": "https://p1.music.126.net/GV8USjR3HE5ftg7tmX_0hA==/5937362790028519.jpg",
  "c415s4": "https://p1.music.126.net/Sl64fE3bTa5GVj4wo9KB2g==/5917571580728501.jpg",
  "c415s5": "https://p1.music.126.net/s8Vl6g1f4lOYRKmAzl5Jrw==/109951163585406101.jpg",
  "c415s6": "https://p1.music.126.net/d5ryd0uwq29KWk3bRZ1wsA==/45079976751142.jpg",
  "c415s7": "https://p1.music.126.net/SqEjzkbOeTocASevCOQ5Sw==/109951165909154050.jpg",
  "c415s8": "https://p1.music.126.net/idiGYmFD8okqCOols2yzpA==/1378787593550038.jpg",
  "c415s9": "https://p1.music.126.net/96L4ojVi9N3tdHk3r3GXjQ==/109951163066640079.jpg",
  "c415s10": "https://p1.music.126.net/HeGrAKPiZhKkONiFDxZvmw==/109951164384346866.jpg",
  "c415s11": "https://p1.music.126.net/BJksZeIBiqHtIY6Tgvi1Cw==/109951169245235679.jpg",
  "c415s12": "https://p1.music.126.net/Xm2K_7NEiNmY1GNMP8vxZg==/109951169308556135.jpg",
  "c415s13": "https://p1.music.126.net/qKOAF2w1v1H9pzjCLowTog==/63771674423236.jpg",
  "c415s14": "https://p1.music.126.net/X0EDfXzxMQJiQ-71JFGdZw==/3238061746556733.jpg",
  "c415s15": "https://p1.music.126.net/AtMpiqgluHefLF6nD_Pcug==/4417837720418086.jpg",
  "xs1": "https://p1.music.126.net/fOfrPaI2esJVsjpNO8x_Pw==/109951169137086564.jpg",
  "xs2": "https://p1.music.126.net/ajag5byBpK73uAV6eyMcWg==/109951168718337722.jpg",
  "xs3": "https://p1.music.126.net/0ksgXxFvmzM_uDVmcNbA-w==/109951166912174887.jpg",
  "xs4": "https://p1.music.126.net/8iREhwYWdIwvu27STiOjCw==/18732379604194577.jpg",
  "ps1": "https://p1.music.126.net/ynhlpfslq2zHhNfjBXgpmA==/5989039836829725.jpg",
  "ps2": "https://p1.music.126.net/tLYtpT5l7L6PD7a0x2kG0g==/6022025185929320.jpg",
  "ps3": "https://p1.music.126.net/xFgyKB6webYaflfJlUtsRA==/5854899418061501.jpg",
  "ps4": "https://p1.music.126.net/SSsxFw0BvsC9N6gnTYz-DA==/130841883718538.jpg",
  "ps5": "https://p1.music.126.net/_pEe99eE63igzTtOL6MFEw==/6007731534771368.jpg",
  "bk1": "https://p1.music.126.net/eTVTFwLj8Bh2tbb2Ycapmg==/1710840092840626.jpg",
  "bk2": "https://p1.music.126.net/tLYtpT5l7L6PD7a0x2kG0g==/6022025185929320.jpg",
  "bk3": "https://p1.music.126.net/tjezqvcXPCcxb37PeNT8Mg==/5965950092650427.jpg",
  "bk4": "https://p1.music.126.net/fbXosum5jfND8EAhrjLU3w==/6025323720805533.jpg",
  "bk5": "https://p1.music.126.net/ZdyLXc2opyeD9W8BOwP7Ug==/5935163767061003.jpg",
  "bk6": "https://p1.music.126.net/6HwAFEUY_KzGmWb8xx-eOg==/109951168518177540.jpg",
  "bk7": "https://p1.music.126.net/Uc2tMnXwf2MUempacyeCtA==/18719185464435797.jpg",
  "c415x0": "https://p1.music.126.net/83bYwMEqysR0edFSVenjhQ==/5798824325103477.jpg",
  "c415x1": "https://p1.music.126.net/nh_Rin_XXOIRaASb8ap_Cw==/109951163719700781.jpg",
  "c415x2": "https://p1.music.126.net/tVuaRuQXn9Bj0fMjf8dm-w==/109951169656500997.jpg",
  "c415x3": "https://p1.music.126.net/W0YgvXevckCtoANeNSSE1g==/109951165877815214.jpg",
  "c415x4": "https://p1.music.126.net/d-7sKw-qnR60aZiCZCmmeQ==/5879088673873141.jpg",
  "c415x5": "https://p1.music.126.net/I2UUv95_gQBXl4HiP1pqTw==/109951168865005832.jpg",
  "c415x6": "https://p1.music.126.net/D0ILtGBbp0kqRCB-Mt8aqQ==/109951163468856537.jpg",
  "c415x7": "https://p1.music.126.net/JOAvQa1kpQNpOxTwXhlbag==/109951171971850914.jpg",
  "c415p0": "https://p1.music.126.net/ynhlpfslq2zHhNfjBXgpmA==/5989039836829725.jpg",
  "c415p1": "https://p1.music.126.net/H_qnHCF4E7D8qu-rU6QDSQ==/6003333488017371.jpg",
  "c415b0": "https://p1.music.126.net/r3c1kPmrifws9OPNkIb44A==/5915372557703034.jpg",
  "c415b1": "https://p1.music.126.net/ee6C7dOHNTyFF0HGpsw4VQ==/5935163767013551.jpg",
  "c415b2": "https://p1.music.126.net/-NqKeHQiLU9BbPeIgymWvw==/5972547162416234.jpg",
  "c417x0": "https://p1.music.126.net/OXmGmFI7keckpS0IhZ0VeA==/3254554419407433.jpg",
  "c417x1": "https://p1.music.126.net/d-7sKw-qnR60aZiCZCmmeQ==/5879088673873141.jpg",
  "c417x2": "https://p1.music.126.net/5YMRXxhUaBMeMLbHroCrfQ==/7975857350614503.jpg",
  "c417p0": "https://p1.music.126.net/raitTbaWk2sKC2d8py6RxQ==/2534374304653955.jpg",
  "c417b0": "https://p1.music.126.net/rJ3bOEQUlX2K2-oeZviyjg==/109951163203243815.jpg",
  "c417b1": "https://p1.music.126.net/W42pCwLfuee5ISSLw1RS6w==/109951169601578609.jpg",
  "c417b2": "https://p1.music.126.net/UbXMCBsCJb8CVaHboBPBwA==/109951165907196516.jpg",
  "c417c0": "https://p1.music.126.net/YveRaYRKblNjEcbPzfLlMA==/5500856673837131.jpg",
  "c417c1": "https://p1.music.126.net/Y__shlJTJNS3CNxrX53rRw==/109951167067350968.jpg",
  "c417c2": "https://p1.music.126.net/-3ovinLB2PE-9Qw941ETXA==/109951163081447662.jpg",
  "c417d0": "https://p1.music.126.net/jZ3ooonKeSNEEWkj_6ZuQg==/109951163536188211.jpg",
  "c417d1": "https://p1.music.126.net/tjezqvcXPCcxb37PeNT8Mg==/5965950092650427.jpg",
  "c418x0": "https://p1.music.126.net/wqaSpL-8MwXy1Zq6EpZuzA==/1672357185863433.jpg",
  "c418x1": "https://p1.music.126.net/rU54-VMtZjztkspuk69oTA==/5782331650656536.jpg",
  "c418c0": "https://p1.music.126.net/3U0_2cIPw1nIDrRDjU8GVw==/109951169429355080.jpg",
  "c418b0": "https://p1.music.126.net/yiV9RCim_uLtPifaCSE05Q==/2285884674159909.jpg"
};
  function markCoverPh(d, mark) {
    d.innerHTML = "";
    d.classList.add("is-ph");
    let h = 0;
    const ms = String(mark || "♪");
    for (let i = 0; i < ms.length; i++) h = (h * 31 + ms.charCodeAt(i)) >>> 0;
    d.dataset.tone = String(h % 6);
    d.appendChild(el("span", "pl-mark", ms.slice(0, 1)));
  }
  /* 歌单封面优先级：官方歌单封面 → 首曲专辑图 → 自制渐变字卡 */
  function coverFor(pl, list, cls, mark, eager) {
    const url = (pl && (PL_COVERS[pl.key] || pl.cover)) || "";
    if (!url) return coverImg(list && list[0], cls, mark, eager);
    const d = el("div", cls || "pl-cover");
    const img = el("img");
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    img.alt = "";
    img.src = url;
    img.addEventListener("error", () => {
      if (img.dataset.stage === "track") { markCoverPh(d, mark); return; }
      const tp = list && list[0] && list[0].pic;
      if (tp) { img.dataset.stage = "track"; img.src = tp; }
      else markCoverPh(d, mark);
    });
    d.appendChild(img);
    return d;
  }

  function skeletonCards(box, n, cls) {
    box.innerHTML = "";
    for (let i = 0; i < n; i++) box.appendChild(skNode(cls));
  }
  function skNode(cls, slot) {
    const d = el("div", "sk-card " + (cls || ""));
    if (slot !== undefined) d.dataset.slot = slot;
    d.innerHTML = '<span class="sk-cover"></span><span class="sk-l1"></span><span class="sk-l2"></span>';
    return d;
  }
  /* 骨架按槽位占位：每张卡固定一个位置，谁先加载完都不会插队 */
  function placeCard(box, card, slot) {
    const sk = slot === undefined ? box.querySelector(".sk-card")
      : box.querySelector('.sk-card[data-slot="' + slot + '"]');
    if (sk) sk.replaceWith(card); else box.appendChild(card);
  }

  function renderHome() {
    startDailyTimer();
    $("#libTip").textContent = "曲库整理中…";
    renderCats();
    renderDaily();
    renderRecentRow();
    $("#artistRow").innerHTML = "";
    // 每个区块各自加载各自填充，谁快谁先出，互不等待
    renderSceneRow();
    renderDailyNew();
    renderBanner();
    renderPlGrid();
    renderRankRow();
    renderXsRow();
    ensureIndex().then(() => {
      renderDaily();
      renderArtists($("#artistRow"), 14);
      if (!$("#view-artist").hidden) renderArtists($("#artistGrid"), 60, true);
    }).catch(() => {});
    setTimeout(warmUp, 3000); // 首屏画完后再悄悄预热全库
  }

  /* ---------------- 场景电台 ---------------- */
  const SCENES = [
    { key: "commute", name: "通勤路上", sub: "华语 · 流行 · 粤语", cats: ["华语", "流行", "粤语"], icon: "#i-fire" },
    { key: "focus", name: "专注办公", sub: "纯音乐 · 钢琴 · 爵士", cats: ["纯音乐", "钢琴", "爵士"], icon: "#i-pen" },
    { key: "sleep", name: "睡前放松", sub: "轻音乐 · 纯音乐 · 民谣", cats: ["轻音乐", "纯音乐", "民谣"], icon: "#i-clock" },
    { key: "workout", name: "运动燃脂", sub: "电子 · 抖音 · 说唱", cats: ["电子", "抖音", "说唱"], icon: "#i-play" },
    { key: "drive", name: "开车兜风", sub: "流行 · 怀旧 · 欧美", cats: ["流行", "怀旧", "欧美"], icon: "#i-ear" }
  ];

  function renderSceneRow() {
    const row = $("#sceneRow");
    if (!row) return;
    row.innerHTML = "";
    SCENES.forEach(sc => {
      const card = el("button", "scene-card");
      card.type = "button";
      const ic = el("span", "scn-ico");
      ic.innerHTML = '<svg><use href="' + sc.icon + '"/></svg>';
      card.appendChild(ic);
      const tx = el("span", "scn-txt");
      tx.appendChild(el("strong", null, sc.name));
      tx.appendChild(el("em", null, sc.sub));
      card.appendChild(tx);
      card.addEventListener("click", async () => {
        toast(sc.name + " 准备中…");
        const list = await buildScene(sc);
        if (!list.length) { toast("这个场景暂时拿不到曲目"); return; }
        openListData({ key: "scene:" + sc.key, name: sc.name, desc: sc.sub + " · 场景电台", kind: "scene", mark: "场景" }, list);
      });
      row.appendChild(card);
    });
  }

  async function buildScene(sc) {
    const pools = ALL.filter(p => p.kind === "cat" && sc.cats.indexOf(p.cat) >= 0);
    const seen = new Set();
    const out = [];
    const lists = await Promise.all(pools.map(pl => safeLoad(pl).catch(() => [])));
    lists.forEach(l => (l || []).forEach(t => {
      const k = (t.server || "") + ":" + t.id;
      if (seen.has(k)) return;
      seen.add(k);
      out.push(t);
    }));
    return seededPick(out, 120, 20261231 + sc.key.length * 7);
  }

  /* 每日新歌条：取新歌榜按天切片，和每日推荐同一套日历种子 */
  let dailyNewList = [];
  async function renderDailyNew() {
    const row = $("#dnRow"), date = $("#dnDate");
    if (!row) return;
    const d = new Date();
    if (date) date.textContent = (d.getMonth() + 1) + "月" + d.getDate() + "日更新";
    let list = [];
    const nw = byKey("new") || byKey("hot");
    if (nw) { try { list = await safeLoad(nw); } catch {} }
    if (!list.length) { row.innerHTML = '<p class="empty">新歌正在路上</p>'; return; }
    dailyNewList = seededPick(list, 18, daySeed()).slice(0, 12);
    row.innerHTML = "";
    dailyNewList.forEach(t => {
      const item = el("button", "dn-item");
      item.type = "button";
      const cov = el("span", "dn-cover");
      cov.innerHTML = t.pic ? `<img src="${t.pic}" alt="" loading="eager" decoding="async">` : "";
      item.appendChild(cov);
      item.appendChild(el("span", "dn-name", t.name));
      item.addEventListener("click", () => {
        playQueue(dailyNewList, dailyNewList.indexOf(t), "每日新歌");
        openPlayer();
      });
      attachLongPress(item, t);
      row.appendChild(item);
    });
  }

  function playDailyNew() {
    if (!dailyNewList.length) { toast("新歌还在加载"); return; }
    playQueue(dailyNewList, 0, "每日新歌");
    openPlayer();
  }

  /* 顶部轮播 */
  let bannerTimer = null;
  async function renderBanner() {
    const row = $("#bannerRow");
    row.innerHTML = "";
    const picks = ["hot", "hxy", "light", "folk"].map(byKey).filter(Boolean);
    const jobs = picks.map(async pl => {
      const list = (await safeLoad(pl)) || [];
      const card = el("button", "banner-card");
      card.type = "button";
      const bg = el("span", "bn-bg");
      const burl = PL_COVERS[pl.key] || pl.cover || (list[0] && list[0].pic);
      if (burl) bg.style.backgroundImage = `url("${burl}")`;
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
    await Promise.all(jobs);
    if (!row.children.length) return;
    row.scrollLeft = 0;
    clearInterval(bannerTimer);
    // 宽屏是并排网格，不需要自动轮播；只有手机上才自动滑
    const wide = window.matchMedia("(min-width: 720px)").matches;
    if (!wide) bannerTimer = setInterval(() => {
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

  const DAY_SLOTS = [
    { h: 5,  label: "清晨", tag: "轻一点，别吵醒耳朵", cats: ["轻音乐", "钢琴", "纯音乐"] },
    { h: 9,  label: "上午", tag: "专注不犯困",       cats: ["纯音乐", "钢琴", "爵士"] },
    { h: 12, label: "午间", tag: "吃饭歇一会儿",     cats: ["流行", "粤语", "怀旧"] },
    { h: 14, label: "下午", tag: "提提神",           cats: ["抖音", "电子", "流行"] },
    { h: 18, label: "傍晚", tag: "下班路上",         cats: ["华语", "怀旧", "民谣"] },
    { h: 21, label: "夜里", tag: "安静下来",         cats: ["民谣", "纯音乐", "轻音乐"] }
  ];
  function currentSlot() {
    const h = new Date().getHours();
    let pick = DAY_SLOTS[DAY_SLOTS.length - 1];
    DAY_SLOTS.forEach(x => { if (h >= x.h) pick = x; });
    if (h < DAY_SLOTS[0].h) pick = DAY_SLOTS[DAY_SLOTS.length - 1];
    return pick;
  }
  /* 时段专属池：取对应曲风歌单的曲目并集，不够再拿全库补 */
  async function slotPool(slot) {
    const pools = ALL.filter(p => (p.kind === "cat") && slot.cats.indexOf(p.cat) >= 0).slice(0, 8);
    let out = [], seen = new Set();
    if (pools.length) {
      const lists = await Promise.all(pools.map(pl => safeLoad(pl).catch(() => [])));
      lists.forEach(l => (l || []).forEach(t => {
        const k = (t.server || "") + ":" + (t.id || t.name);
        if (!seen.has(k)) { seen.add(k); out.push(t); }
      }));
    }
    return out;
  }
  async function playSlotDaily() {
    const slot = currentSlot();
    toast(slot.label + "歌单准备中…");
    let base = await slotPool(slot);
    if (base.length < 30) {
      const idx = await ensureIndex();
      base = base.concat(idx || []);
    }
    if (!base.length) { toast("曲库没拉到，稍后再试"); return; }
    const picked = seededPick(base, 30, daySeed() + slot.label.length * 13);
    playQueue(picked, 0, "每日推荐 · " + slot.label);
    openPlayer();
    toast(slot.label + "推荐：" + picked.length + " 首");
  }

  let dailyTimer = null;
  function startDailyTimer() {
    if (dailyTimer) return;
    let lastHour = new Date().getHours();
    dailyTimer = setInterval(() => {
      const h = new Date().getHours();
      if (h !== lastHour) { lastHour = h; renderDaily(); }
    }, 60000);
  }

  function renderDaily() {
    const now = new Date();
    const d = $("#heroDay"), m = $("#heroMon");
    if (d) d.textContent = String(now.getDate()).padStart(2, "0");
    if (m) m.textContent = (now.getMonth() + 1) + " 月";
    const slot = currentSlot();
    const sub = $("#heroSub");
    if (sub) sub.textContent = slot.label + " · " + slot.tag + " · 30 首";
    const roam = $("#roamSub");
    if (roam) roam.textContent = (S.index && S.index.length > 1000) ? (S.index.length + " 首随便滑") : "全库随便滑";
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
    const picks = ["hxy", "light", "folk", "eucl", "piano", "jp"].map(byKey).filter(Boolean);
    picks.forEach((_, i) => grid.appendChild(skNode("pl-card", i)));
    await Promise.all(picks.map(async pl => {
      const list = (await safeLoad(pl)) || [];
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverFor(pl, list, "pl-cover", pl.mark, true);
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
      placeCard(grid, card, picks.indexOf(pl));
    }));
  }

  async function renderRankRow() {
    const rankRow = $("#rankRow");
    rankRow.innerHTML = "";
    const picks = ALL.filter(x => x.kind === "rank" && x.tier !== "shard");
    picks.forEach((_, i) => rankRow.appendChild(skNode("rank-card", i)));
    const seenCover = new Set();
    await Promise.all(picks.map(async pl => {
      const list = (await safeLoad(pl)) || [];
      const card = el("button", "rank-card");
      card.type = "button";
      /* 同一首主打歌会出现在多个榜单，重复封面改成主题色字卡，避免一排长得一样 */
      const ckey = (list[0] && (list[0].name + "|" + list[0].artist)) || pl.name;
      let cover;
      if (PL_COVERS[pl.key] || pl.cover) {
        cover = coverFor(pl, list, "rank-cover", pl.mark, true);
      } else if (seenCover.has(ckey)) {
        cover = el("div", "rank-cover rank-alt");
        cover.textContent = (pl.name || "榜").slice(0, 2);
        cover.setAttribute("aria-hidden", "true");
      } else {
        seenCover.add(ckey);
        cover = coverImg(list[0], "rank-cover", pl.mark, true);
      }
      card.appendChild(cover);
      card.appendChild(el("p", "rank-name", pl.name));
      card.appendChild(el("p", "rank-tip", list.slice(0, 2).map(t => t.name).join(" / ") || pl.desc));
      card.addEventListener("click", () => openList(pl));
      placeCard(rankRow, card, picks.indexOf(pl));
    }));
  }

  /* ---------------- 榜单页 ---------------- */
  let rankBusy = false;
  async function renderRankPage() {
    if (rankBusy) return;
    const box = $("#rankList");
    const ranks = ALL.filter(x => x.kind === "rank");
    box.innerHTML = ranks.map(() => '<div class="rank-item"><span class="ri-cover sk-cover"></span><div class="ri-main"><strong>榜单加载中</strong><em>正在拉取</em></div></div>').join("");
    rankBusy = true;
    $("#rankSub").textContent = ranks.length + " 个榜单 · 点开即听";
    const chunks = await loadShards(ranks.slice(), null);
    box.innerHTML = "";
    ranks.forEach((pl, i) => {
      const list = chunks[i] || [];
      const item = el("div", "rank-item");
      const cover = el("span", "ri-cover");
      const riUrl = PL_COVERS[pl.key] || pl.cover || (list[0] && list[0].pic);
      if (riUrl) cover.innerHTML = `<img src="${riUrl}" alt="" loading="lazy">`;
      item.appendChild(cover);
      const main = el("div", "ri-main");
      main.appendChild(el("strong", null, pl.name));
      main.appendChild(el("em", null, list.length + " 首 · " + pl.desc));
      const tk = el("div", "ri-tracks");
      (list.slice(0, 3)).forEach((t, j) => {
        const s = el("span");
        s.innerHTML = `<b>${j + 1}</b>`;
        s.appendChild(document.createTextNode(t.name + " — " + t.artist));
        tk.appendChild(s);
      });
      if (!list.length) tk.innerHTML = '<span>暂时拉不到，稍后重试</span>';
      main.appendChild(tk);
      item.appendChild(main);
      const play = el("button", "ri-play");
      play.type = "button";
      play.innerHTML = '<svg><use href="#i-play"/></svg>';
      play.addEventListener("click", e => {
        e.stopPropagation();
        if (!list.length) { toast("这个榜还没拉到歌"); return; }
        playQueue(list, 0, pl.name);
        openPlayer();
      });
      item.appendChild(play);
      item.addEventListener("click", () => openList(pl));
      box.appendChild(item);
    });
    rankBusy = false;
  }

  /* ---------------- 歌单广场 ---------------- */
  function squareCats() {
    const used = new Set(ALL.filter(p => p.kind === "cat" && p.cat).map(p => p.cat));
    const order = CAT_ORDER.filter(c => used.has(c));
    used.forEach(c => { if (!order.includes(c)) order.push(c); });
    return ["全部"].concat(order);
  }

  function renderSquareCats() {
    const box = $("#squareCats");
    box.innerHTML = "";
    squareCats().forEach(c => {
      const b = el("button", "chip" + (S.squareCat === c ? " is-on" : ""), c);
      b.type = "button";
      b.addEventListener("click", () => { S.squareCat = c; renderSquareCats(); renderSquare(); });
      box.appendChild(b);
    });
  }

  function squareList() {
    let list = ALL.filter(p => p.kind === "cat");
    if (S.squareCat !== "全部") list = list.filter(p => p.cat === S.squareCat);
    if (S.squareSort === "new") list = list.slice().reverse();
    return list;
  }

  let squareToken = 0;
  async function renderSquare() {
    const grid = $("#squareGrid");
    const list = squareList();
    $("#squareCount").textContent = list.length + " 个歌单";
    $("#squareSub").textContent = S.squareCat === "全部"
      ? "全部 " + list.length + " 个歌单 · 按分类挑"
      : S.squareCat + " · " + list.length + " 个歌单";
    grid.innerHTML = "";
    const refs = [];
    list.forEach(pl => {
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverFor(pl, null, "pl-cover", pl.mark, true);
      card.appendChild(cover);
      card.appendChild(el("p", "pl-name", pl.name));
      card.appendChild(el("p", "pl-desc", (pl.cat || "") + " · " + pl.desc));
      card.addEventListener("click", () => openList(pl));
      grid.appendChild(card);
      refs.push({ pl, cover, card });
    });
    if (!list.length) { grid.innerHTML = '<p class="empty">这个分类还没有歌单</p>'; return; }
    // 卡片先出来，封面与曲目数在后台逐个补（切分类时旧任务自动作废）
    const token = ++squareToken;
    await loadShards(list.slice(), (done, pl) => {
      if (token !== squareToken) return;
      const ref = refs.find(r => r.pl === pl);
      if (!ref) return;
      const tracks = memCache.get(pl.key) || [];
      const hasOfficial = !!(PL_COVERS[pl.key] || pl.cover);
      if (!hasOfficial && tracks[0] && tracks[0].pic) {
        ref.cover.innerHTML = `<img src="${tracks[0].pic}" alt="" loading="lazy">`;
      }
      ref.cover.querySelector(".pl-count")?.remove();
      const cnt = el("span", "pl-count");
      cnt.innerHTML = '<svg><use href="#i-ear"/></svg>';
      cnt.appendChild(document.createTextNode(tracks.length + " 首"));
      ref.cover.appendChild(cnt);
    });
  }

  async function renderXsRow() {
    const xsRow = $("#xsRow");
    xsRow.innerHTML = "";
    const homeKeys = ["c415x2", "c417x0", "c415p1", "c417p0", "bk4", "c417b1", "c417c0", "c417c1", "c417d0"];
    const picks = homeKeys.map(byKey).filter(Boolean);
    picks.forEach((_, i) => xsRow.appendChild(skNode("xs-card", i)));
    await Promise.all(picks.map(async pl => {
      const list = (await safeLoad(pl)) || [];
      const card = el("button", "xs-card");
      card.type = "button";
      const cover = coverFor(pl, list, "xs-cover", pl.mark, true);
      card.appendChild(cover);
      card.appendChild(el("p", "xs-name", pl.name.replace("·", " · ")));
      const unit = pl.kind === "book" ? " 集" : pl.kind === "ps" ? " 回"
        : pl.kind === "course" ? " 讲" : pl.kind === "pod" ? " 期" : " 段";
      const kl = AUDIO_KIND_LABEL[pl.kind];
      card.appendChild(el("p", "xs-tip", (kl ? kl + " · " : "") + list.length + unit));
      card.addEventListener("click", () => openList(pl));
      placeCard(xsRow, card, picks.indexOf(pl));
    }));
  }

  /* ---------------- 歌手 ---------------- */
  let arCat = "all";
  /* 常见歌手性别/地区手工标注；未标注者只出现在“全部”，不凭名字臆测 */
  const ARTIST_TAGS = {
    "周杰伦":["m","tw"],"王力宏":["m","tw"],"陶喆":["m","tw"],"齐秦":["m","tw"],"童安格":["m","tw"],
    "李宗盛":["m","tw"],"罗大佑":["m","tw"],"张信哲":["m","tw"],"萧敬腾":["m","tw"],"林宥嘉":["m","tw"],
    "王杰":["m","tw"],"周华健":["m","tw"],"伍佰":["m","tw"],"庾澄庆":["m","tw"],"张宇":["m","tw"],
    "陈奕迅":["m","hk"],"张学友":["m","hk"],"刘德华":["m","hk"],"郭富城":["m","hk"],"黎明":["m","hk"],
    "张国荣":["m","hk"],"谭咏麟":["m","hk"],"李克勤":["m","hk"],"谢霆锋":["m","hk"],"古巨基":["m","hk"],
    "Beyond":["g","hk"],"BEYOND":["g","hk"],"草蜢":["g","hk"],"小虎队":["g","tw"],"五月天":["g","tw"],
    "薛之谦":["m","cn"],"李荣浩":["m","cn"],"许嵩":["m","cn"],"汪苏泷":["m","cn"],"张杰":["m","cn"],
    "华晨宇":["m","cn"],"肖战":["m","cn"],"王一博":["m","cn"],"毛不易":["m","cn"],"朴树":["m","cn"],
    "许巍":["m","cn"],"郑钧":["m","cn"],"崔健":["m","cn"],"汪峰":["m","cn"],"刀郎":["m","cn"],
    "陈楚生":["m","cn"],"周深":["m","cn"],"蔡徐坤":["m","cn"],"鹿晗":["m","cn"],"李健":["m","cn"],
    "王菲":["f","cn"],"那英":["f","cn"],"韩红":["f","cn"],"田震":["f","cn"],"张靓颖":["f","cn"],
    "李宇春":["f","cn"],"周笔畅":["f","cn"],"张碧晨":["f","cn"],"单依纯":["f","cn"],"郁可唯":["f","cn"],
    "张含韵":["f","cn"],"刘惜君":["f","cn"],"邓紫棋":["f","hk"],"杨千嬅":["f","hk"],"容祖儿":["f","hk"],
    "陈慧琳":["f","hk"],"梅艳芳":["f","hk"],"莫文蔚":["f","hk"],"陈慧娴":["f","hk"],
    "蔡依林":["f","tw"],"张惠妹":["f","tw"],"刘若英":["f","tw"],"孙燕姿":["f","sg"],"梁静茹":["f","my"],
    "张韶涵":["f","tw"],"王心凌":["f","tw"],"杨丞琳":["f","tw"],"徐佳莹":["f","tw"],"邓丽君":["f","tw"],
    "S.H.E":["g","tw"],"TFBOYS":["g","cn"],"羽泉":["g","cn"],"水木年华":["g","cn"],"凤凰传奇":["g","cn"],
    "筷子兄弟":["g","cn"],"逃跑计划":["g","cn"],"南征北战":["g","cn"],"时代少年团":["g","cn"],
    "信乐团":["g","tw"],"飞儿乐团":["g","tw"],"F.I.R.飞儿乐团":["g","tw"],"零点乐队":["g","cn"],
    "BTS":["g","kr"],"BLACKPINK":["g","kr"],"BIGBANG":["g","kr"],"EXO":["g","kr"],
    "Taylor Swift":["f","us"],"Adele":["f","uk"],"Ed Sheeran":["m","uk"],"Bruno Mars":["m","us"],
    "Justin Bieber":["m","ca"],"Eminem":["m","us"],"Coldplay":["g","uk"],"Maroon 5":["g","us"]
  };
  const ARTIST_PICS = {
  "周杰伦": "https://p2.music.126.net/_ECPuM0s0qtWhkpQOSTZUg==/109951169164936940.jpg",
  "王力宏": "https://p2.music.126.net/T5eZ-cn4-_JAdsnB_WtHzQ==/109951170336953174.jpg",
  "陶喆": "https://p1.music.126.net/ZxYbcFQcEElDjER_5Pq6Tg==/109951170606719006.jpg",
  "齐秦": "https://p1.music.126.net/5VEZjCGZ-3KMrHpmfwG71w==/109951165592430252.jpg",
  "童安格": "https://p1.music.126.net/g3J02ypGGRUOrAT6Culc3w==/109951174214379543.jpg",
  "李宗盛": "https://p1.music.126.net/stNNqycH0MNowWja5UC2GA==/109951168184972373.jpg",
  "罗大佑": "https://p2.music.126.net/OibACY-HpPPSQ1siL0Np6w==/109951172024542022.jpg",
  "张信哲": "https://p1.music.126.net/atLP_IgNupTebpfySkG04w==/109951168500585376.jpg",
  "萧敬腾": "https://p2.music.126.net/afF-LNbA1Gl7PF9FZ0jsLg==/109951174388993110.jpg",
  "林宥嘉": "https://p2.music.126.net/X4nYvd_9RM82ENo3W0AnDQ==/109951172019936396.jpg",
  "王杰": "https://p2.music.126.net/tlBP6POjJ8LB1mjKug0NPw==/109951169045458223.jpg",
  "周华健": "https://p2.music.126.net/2HmmBPFzyRltr0nO4Mo8lA==/109951167948437076.jpg",
  "伍佰": "https://p2.music.126.net/Sw-5TXZtRNFTaMl-i4BCvQ==/109951164932837096.jpg",
  "庾澄庆": "https://p1.music.126.net/sNxFKx5JU52QFCtR2DPi_A==/109951173416353181.jpg",
  "张宇": "https://p2.music.126.net/qK4IerUmzNSXWju8kuGHJQ==/109951167050638220.jpg",
  "陈奕迅": "https://p2.music.126.net/jj0EasWfUZpf1LW2SFeN-A==/109951173289562420.jpg",
  "张学友": "https://p2.music.126.net/LJ10D1f0AmqT_lODhhlAZg==/109951166958312104.jpg",
  "刘德华": "https://p2.music.126.net/Js-e3Hdv9ZfwX10xmItIsA==/109951168274610469.jpg",
  "郭富城": "https://p1.music.126.net/mKz53G0nK0mWwUmcmFfIDg==/109951169927675496.jpg",
  "黎明": "https://p2.music.126.net/swjCZvmZUox_sa39DHIQuQ==/109951166129231763.jpg",
  "张国荣": "https://p2.music.126.net/a_A9LZdfBecdZQHkqOBOWw==/109951173924269715.jpg",
  "谭咏麟": "https://p1.music.126.net/tdQuw4E-oDbPYf_Oi0XKqw==/109951168274710345.jpg",
  "李克勤": "https://p2.music.126.net/c1ps-P6zG3GeOSZtPPgIyA==/109951168299162577.jpg",
  "谢霆锋": "https://p1.music.126.net/c8G-p-KJz72unSx02DeMqw==/109951168978216050.jpg",
  "古巨基": "https://p2.music.126.net/7y9cC0vH9pzmO1nXJSsv0g==/109951169266105303.jpg",
  "Beyond": "https://p1.music.126.net/9aCJYVD0JZ0NckqAn3a_3w==/109951165566993818.jpg",
  "BEYOND": "https://p2.music.126.net/9aCJYVD0JZ0NckqAn3a_3w==/109951165566993818.jpg",
  "草蜢": "https://p1.music.126.net/wD9un9vOP4nYAHsn5a6RCw==/109951165611085828.jpg",
  "小虎队": "https://p2.music.126.net/35qBaPMkEK2Gn_ObCgzhBg==/109951170501516013.jpg",
  "五月天": "https://p2.music.126.net/t7BUAen_jTN758ZFAUJyzQ==/109951170330578790.jpg",
  "薛之谦": "https://p2.music.126.net/PLrMsE0bTG2p1lL6QfKC9g==/109951172414278510.jpg",
  "李荣浩": "https://p2.music.126.net/YSeeLcOZcHKaL42XcpLyPg==/109951170316912578.jpg",
  "许嵩": "https://p2.music.126.net/x3h8w3Rs1YwYI6AsggyXNg==/109951174389022497.jpg",
  "汪苏泷": "https://p2.music.126.net/rr0okZOQwSxTlVeLj8bKcQ==/109951172494698800.jpg",
  "张杰": "https://p2.music.126.net/EsUQSAsNbYHbJ7IFqu4rUg==/109951169294512582.jpg",
  "华晨宇": "https://p1.music.126.net/AiwzfwDYNT-qYl4ZLsTvVQ==/109951170365548207.jpg",
  "肖战": "https://p2.music.126.net/ITUWyuuAYQo4-EWEXF2FoA==/109951170333958722.jpg",
  "王一博": "https://p1.music.126.net/h9YXkGRIOLrRsjJ4Vi1HrQ==/109951169232931969.jpg",
  "毛不易": "https://p2.music.126.net/svHK8nEPa8J42tJ1by7jrw==/109951169875194361.jpg",
  "朴树": "https://p2.music.126.net/a1VfPbpn90eJgq2XUJcxpQ==/109951168527018818.jpg",
  "许巍": "https://p2.music.126.net/TLKNOMDzoRH0IHdOAiVjBQ==/109951168940330130.jpg",
  "郑钧": "https://p2.music.126.net/pTAV-ZFGV62F8XsK-Mofeg==/109951169219986850.jpg",
  "崔健": "https://p1.music.126.net/Ij1ZBNpZUam3yiuPfIHW5A==/109951169370019741.jpg",
  "汪峰": "https://p2.music.126.net/V8vgb9lDcTKyEheO0qGA-g==/109951169959794940.jpg",
  "刀郎": "https://p2.music.126.net/7nHC4rW6mOdaXZETVbBKNg==/109951170141736248.jpg",
  "陈楚生": "https://p2.music.126.net/HXs1MIcM7n9V7qFDTuW71A==/109951170540755845.jpg",
  "周深": "https://p2.music.126.net/O7iklZenQK0SdemoEeyovQ==/109951168649034709.jpg",
  "蔡徐坤": "https://p2.music.126.net/qZeeUfTkKg8UrdfKoNKx9Q==/109951172633386235.jpg",
  "鹿晗": "https://p2.music.126.net/EYQi7xa0O0sH3XehYodIyQ==/109951174390260053.jpg",
  "李健": "https://p2.music.126.net/7gDaeG4WUjcXa9innhngYw==/109951169019457352.jpg",
  "王菲": "https://p2.music.126.net/WIyAKwbyda4rBouVXz5-YQ==/109951174412411005.jpg",
  "那英": "https://p2.music.126.net/0CloH0zYZ8rOF_dyEc8kJg==/109951169164936011.jpg",
  "韩红": "https://p2.music.126.net/fNYsdBOigZ-26t81xnakpw==/109951169591581268.jpg",
  "田震": "https://p1.music.126.net/bj8J7Lxz5KNctiX599R7Cw==/109951169572101212.jpg",
  "张靓颖": "https://p2.music.126.net/lOLOsHdB82yA5eOsDwUg7g==/109951174144102570.jpg",
  "李宇春": "https://p2.music.126.net/miJT4eNY_cRI1FsoHahY_w==/109951168899022625.jpg",
  "周笔畅": "https://p2.music.126.net/Ijbrkg8vTA1E-089VRQrMg==/109951169894529462.jpg",
  "张碧晨": "https://p2.music.126.net/mdSzgzqPz2sqJX018v54SA==/109951172551732070.jpg",
  "单依纯": "https://p1.music.126.net/F2WLjlvqSG7u4zPDnagEug==/109951171511702332.jpg",
  "郁可唯": "https://p2.music.126.net/W9rOWYwExNHVKdtgR35F2g==/109951165476545548.jpg",
  "张含韵": "https://p2.music.126.net/1ptwwEvj47gE1WKLikLAiQ==/109951165543149882.jpg",
  "刘惜君": "https://p2.music.126.net/oZI6i0IgqLnFxbU7z4k69g==/109951174390480768.jpg",
  "邓紫棋": "https://p1.music.126.net/WmuZx3nIQ40EFX2Szh4-3Q==/109951171271552803.jpg",
  "杨千嬅": "https://p1.music.126.net/eRS_L2jgWwm_IXp9VHj2EA==/109951169370003677.jpg",
  "容祖儿": "https://p1.music.126.net/36HG9EBu-LKlKl3BvqdeSg==/109951170514231799.jpg",
  "陈慧琳": "https://p2.music.126.net/VE0R4eguFI65qGIcBtVG2A==/109951163416116207.jpg",
  "梅艳芳": "https://p1.music.126.net/SegVh1mKqiq07rL__2jMEw==/109951174214381490.jpg",
  "莫文蔚": "https://p2.music.126.net/VaH44D02l906-JBuNG_rIQ==/109951174392576773.jpg",
  "陈慧娴": "https://p2.music.126.net/aYGYYV3c8dmFqTzfaJcmAA==/109951168296456275.jpg",
  "蔡依林": "https://p2.music.126.net/09GUy0j4V7EwyhXVIdqhDg==/109951171072766317.jpg",
  "张惠妹": "https://p2.music.126.net/TPI6gSbFjaX2gzygPsUmIw==/109951174388981822.jpg",
  "刘若英": "https://p1.music.126.net/KzODHtdHBnvBmVG_QV6bbw==/109951167974412220.jpg",
  "孙燕姿": "https://p2.music.126.net/4egsgJXURoPcBNjj00YQHQ==/109951170045684137.jpg",
  "梁静茹": "https://p1.music.126.net/RsBGuqdnEgMSSZuohnwg7w==/109951164078000677.jpg",
  "张韶涵": "https://p2.music.126.net/949KLcOoLnn71XzIb-X9HA==/109951167434900505.jpg",
  "王心凌": "https://p2.music.126.net/FzuoUuLY1rJ0o5lXnz9F-Q==/109951170074322641.jpg",
  "杨丞琳": "https://p1.music.126.net/pVlrH5jyIVOBwyg57YQ0Ug==/109951172173251045.jpg",
  "徐佳莹": "https://p1.music.126.net/k1hVgu9T4Cg6n2EezrYuZw==/109951174380146032.jpg",
  "邓丽君": "https://p1.music.126.net/WV8H6qK0A_aLt5czRyzagg==/109951168500592107.jpg",
  "S.H.E": "https://p2.music.126.net/KgBn5cdao86CS9_Poy-S9w==/109951174350180246.jpg",
  "TFBOYS": "https://p2.music.126.net/Jkuea6ZteZ2FAsPJidDkFg==/109951164153930795.jpg",
  "羽泉": "https://p1.music.126.net/w3CHszE62b1p6znlIql32A==/109951165870571674.jpg",
  "水木年华": "https://p2.music.126.net/J3NNTwglWDSesPd8qTJL2A==/109951169660286917.jpg",
  "凤凰传奇": "https://p1.music.126.net/hyvAC4oNKl2FgOfTvb1n4Q==/109951165693593816.jpg",
  "筷子兄弟": "https://p1.music.126.net/-QjfMJLXi00hd0Bt7zqvmQ==/202310139527255.jpg",
  "逃跑计划": "https://p2.music.126.net/tX3d0EaSoJ7KZDhct7OU0Q==/109951169989621813.jpg",
  "时代少年团": "https://p1.music.126.net/cHzMOGfNQZcN7-zRuOF-AQ==/109951174375609749.jpg",
  "信乐团": "https://p2.music.126.net/-xk6EYelROJdgf7qeJJdAA==/756463999935604.jpg",
  "零点乐队": "https://p1.music.126.net/CBBviK0JkCNoZhO-mcx0Bw==/6620159510950495.jpg",
  "BLACKPINK": "https://p2.music.126.net/apNci4yJmOjXx8S2WysblA==/109951172945544041.jpg",
  "BIGBANG": "https://p2.music.126.net/QVQpxgo8l_DngBE00XI1Eg==/109951173904585046.jpg",
  "EXO": "https://p2.music.126.net/3O_25Mu9Cb8Ad1g6xnHmFA==/109951174389058503.jpg",
  "Taylor Swift": "https://p1.music.126.net/QcYPQQAIF-UM1iwSngJdsg==/109951173999862069.jpg",
  "Adele": "https://p2.music.126.net/oqJkk-t7S72ivIq_S2KAlw==/109951172373870907.jpg",
  "Ed Sheeran": "https://p1.music.126.net/95HV6DpHf8-WL94kUVw_dQ==/109951171960890572.jpg",
  "Bruno Mars": "https://p1.music.126.net/rrVvw4JN3wG068Rc1_TiEg==/109951172564285432.jpg",
  "Justin Bieber": "https://p1.music.126.net/xFbZw1KLzMm1Lg1XM32Xjg==/109951171976088115.jpg",
  "Eminem": "https://p2.music.126.net/DjWNd_S_YrUngocq71p5Qw==/109951172373876815.jpg",
  "Coldplay": "https://p2.music.126.net/4qAM-CXepQXhlk_9YRb5eg==/109951170699827084.jpg",
  "Maroon 5": "https://p2.music.126.net/0ENZXBSWep2BSOcZjt61rQ==/109951169421838180.jpg"
};
  function artistTags(name) {
    if (ARTIST_TAGS[name]) return ARTIST_TAGS[name];
    if (/[\u3040-\u30ff\uac00-\ud7af]/.test(name)) return ["foreign"];
    if (/^[A-Za-z0-9 .'&\-]+$/.test(name) && /[A-Za-z]/.test(name)) return ["foreign"];
    return [];
  }
  function fillArtistAv(av, a) {
    av.innerHTML = "";
    const url = ARTIST_PICS[a.name] || a.pic || "";
    if (!url) { av.textContent = (a.name || "?").slice(0, 1); return; }
    const img = el("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = "";
    img.src = url;
    img.addEventListener("error", () => {
      if (img.dataset.fb !== "1" && a.pic && a.pic !== url) {
        img.dataset.fb = "1"; img.src = a.pic;
      } else {
        av.innerHTML = "";
        av.textContent = (a.name || "?").slice(0, 1);
      }
    });
    av.appendChild(img);
  }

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

  const ARTIST_CAT_MATCH = {
    male: ["m"], female: ["f"], group: ["g"], cn: ["cn"],
    hktw: ["hk", "tw"],
    foreign: ["foreign", "sg", "my", "us", "uk", "ca", "kr", "jp"]
  };
  function renderArtists(box, limit, grid) {
    let list = buildArtists();
    if (grid && arCat !== "all") {
      const want = ARTIST_CAT_MATCH[arCat] || [arCat];
      list = list.filter(a => artistTags(a.name).some(t => want.includes(t)));
    }
    list = list.slice(0, limit);
    box.innerHTML = "";
    if (!list.length) { box.innerHTML = '<p class="empty">曲库还在整理，稍等</p>'; return; }
    if (grid) box.classList.add("is-grid");
    list.forEach(a => {
      const card = el("button", grid ? "artist-cell" : "artist-card");
      card.type = "button";
      const av = el("span", "ar-av");
      fillArtistAv(av, a);
      card.appendChild(av);
      card.appendChild(el("span", "ar-name", a.name));
      card.appendChild(el("span", "ar-n", a.n + " 首"));
      card.addEventListener("click", () => openArtist(a.name));
      box.appendChild(card);
    });
  }

  function openArtist(name) {
    const list = artistTracks(name);
    const a = buildArtists().find(x => x.name === name) || { pic: "" };
    const pl = { key: "artist:" + name, name, desc: "歌手 · " + list.length + " 首", kind: "artist", server: "netease", id: "", pic: ARTIST_PICS[name] || a.pic, round: true };
    openListData(pl, list);
  }

  /* ---------------- 歌单详情 ---------------- */
  function paintListCover(pl, list) {
    const box = $("#listCover");
    if (!box) return;
    box.innerHTML = "";
    box.classList.toggle("is-round", !!pl.round);
    if (pl.pic) {
      const img = el("img");
      img.src = pl.pic;
      img.alt = "";
      img.style.cssText = "width:100%;height:100%;object-fit:cover";
      box.appendChild(img);
    } else {
      const cover = coverFor(pl, list, "", pl.mark);
      cover.style.cssText = "width:100%;height:100%";
      box.appendChild(cover);
    }
  }

  function resetListTools() {
    S.listFilt = "";
    S.listSortKey = "def";
    S.listReverse = false;
    const fi = $("#listFilter");
    if (fi) fi.value = "";
    const rb0 = $("#listReverse");
    if (rb0) { rb0.classList.remove("is-on"); rb0.textContent = "倒序"; }
  }

  function paintList() {
    const pl = S.curList || { name: "歌单" };
    const all = S.listAll || [];
    const q = (S.listFilt || "").trim().toLowerCase();
    const qNum = /^\d{1,4}$/.test(q) ? parseInt(q, 10) : 0;
    const dir = S.listSortKey || "def";
    const noById = new Map(all.map((t, i) => [String(t.id), i + 1]));
    let view = all.slice();
    if (q) {
      if (qNum) {
        view = view.filter(t => noById.get(String(t.id)) === qNum
          || (t.name || "").replace(/\s/g, "").includes(q));
      } else {
        view = view.filter(t => (t.name || "").toLowerCase().includes(q) || (t.artist || "").toLowerCase().includes(q));
      }
    }
    if (dir === "name") view.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "zh"));
    if (dir === "artist") view.sort((a, b) => String(a.artist || "").localeCompare(String(b.artist || ""), "zh"));
    if (S.listReverse) view.reverse();
    S.listView = view;
    const meta = $("#listMeta");
    const bits = ["共 " + all.length + " 首"];
    if (q) bits.push(qNum ? ("第 " + qNum + " 集/命中 " + view.length) : ("命中 " + view.length));
    if (dir === "name") bits.push("按歌名");
    if (dir === "artist") bits.push("按歌手");
    if (S.listReverse) bits.push("倒序");
    if (meta) meta.textContent = bits.join(" · ");
    renderTracks($("#listTracks"), view, pl, null,
      (t, i) => noById.get(String(t.id)) || (i + 1));
    renderListResume(pl, all);
  }

  function jumpEpisode(n) {
    const all = S.listAll || [];
    if (!all.length || !n) return;
    const noById = new Map(all.map((t, i) => [String(t.id), i + 1]));
    const t = all.find(x => noById.get(String(x.id)) === n);
    if (!t) { toast("没有第 " + n + " 集"); return; }
    const idx = all.indexOf(t);
    playQueue(all, idx, S.curList ? S.curList.name : "当前列表", ctxKeyOf(S.curList));
    openPlayer();
  }

  async function openList(pl) {
    if (pl.kind === "artist") { openArtist(pl.name); return; }
    showView("list");
    S.curList = pl;
    resetListTools();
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
    paintListCover(pl, list);
    S.listCache = list;
    S.listAll = list.slice();
    S.listView = list.slice();
    paintList();
    $("#listPlayAll").onclick = () => playQueue(S.listView && S.listView.length ? S.listView : list, 0, pl.name, ctxKeyOf(pl));
    $("#listShuffle").onclick = () => {
      const src = S.listView && S.listView.length ? S.listView : list;
      playQueue(src, Math.floor(Math.random() * src.length), pl.name, ctxKeyOf(pl));
    };
  }

  function openListData(pl, list) {
    showView("list");
    S.curList = pl;
    resetListTools();
    $("#listName").textContent = pl.name;
    $("#listMeta").textContent = "共 " + list.length + " 首";
    $("#listCover").innerHTML = "";
    paintListCover(pl, list);
    S.listCache = list;
    S.listAll = list.slice();
    S.listView = list.slice();
    paintList();
    $("#listPlayAll").onclick = () => playQueue(S.listView && S.listView.length ? S.listView : list, 0, pl.name, ctxKeyOf(pl));
    $("#listShuffle").onclick = () => {
      const src = S.listView && S.listView.length ? S.listView : list;
      playQueue(src, Math.floor(Math.random() * src.length), pl.name, ctxKeyOf(pl));
    };
    syncPlFavBtn(pl);
  }

  async function safeLoad(pl) {
    try { return await loadPlaylist(pl); } catch { return []; }
  }

  function renderTracks(box, list, pl, opts, seqFn) {
    box.innerHTML = "";
    list.forEach((t, i) => {
      const row = el("div", "track-row");
      row.dataset.i = i;
      if (t.id != null) row.dataset.tid = String(t.id);
      const isCur = !!(S.track && t.id != null && String(S.track.id) === String(t.id));
      if (isCur) row.classList.add("is-playing");
      const seqNo = seqFn ? seqFn(t, i) : (i + 1);
      const idx = el("span", "tr-index" + (isCur ? " is-on" : ""), String(seqNo).padStart(2, "0"));
      row.appendChild(idx);
      const main = el("button", "tr-main");
      main.type = "button";
      main.appendChild(el("span", "tr-name", t.name));
      main.appendChild(el("span", "tr-sub", t.artist));
      main.addEventListener("click", () => {
        if (Date.now() - (S.actOpenAt || 0) < 700) return;
        playQueue(list, i, pl ? pl.name : "当前列表", ctxKeyOf(pl));
        openPlayer();
      });
      attachLongPress(main, t);
      row.appendChild(main);
      if (opts && typeof opts.editRemove === "function") {
        const del = el("button", "tr-fav");
        del.type = "button";
        del.innerHTML = '<svg><use href="#i-close"/></svg>';
        del.addEventListener("click", e => { e.stopPropagation(); opts.editRemove(i); });
        row.appendChild(del);
        box.appendChild(row);
        return;
      }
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
      const dlb = el("button", "tr-fav tr-dl" + (isDownloaded(t) ? " on" : ""));
      dlb.type = "button";
      dlb.setAttribute("aria-label", "下载");
      dlb.innerHTML = '<svg><use href="#i-dl"/></svg>';
      dlb.addEventListener("click", e => {
        e.stopPropagation();
        downloadOne(t);
        setTimeout(() => dlb.classList.toggle("on", isDownloaded(t)), 1200);
      });
      row.appendChild(dlb);
      box.appendChild(row);
    });
    if (!list.length) box.innerHTML = '<p class="empty">这里还空着</p>';
  }

  /* ---------------- 有声：相声 / 评书 / 听书 ---------------- */
  let xspToken = 0;
  let xspSeg = "xs";
  /* 4.22 有声分类内热度（网易云歌单播放量，构建期固化）与粤语版本沉底 */
  const AUDIO_HOT = {
  "xs1": 17210,
  "xs2": 315326,
  "xs3": 6869756,
  "xs4": 13799,
  "ps1": 11200,
  "ps2": 181854,
  "ps3": 15286,
  "ps4": 5966,
  "ps5": 73456,
  "bk1": 2787,
  "bk2": 366906,
  "bk3": 64607,
  "bk4": 1044681,
  "bk5": 16546,
  "bk6": 30020,
  "bk7": 576927,
  "c415x0": 101067,
  "c415x1": 7296789,
  "c415x2": 1878355,
  "c415x3": 2287353,
  "c415x4": 574,
  "c415x5": 23602,
  "c415x6": 15175844,
  "c415x7": 36887,
  "c415p0": 3106,
  "c415p1": 56102,
  "c415b0": 75338,
  "c415b1": 15660,
  "c415b2": 10183,
  "c417x0": 25606,
  "c417x1": 21557,
  "c417x2": 370379,
  "c417p0": 74,
  "c417b0": 33199,
  "c417b1": 50986,
  "c417b2": 8692,
  "c417c0": 39701,
  "c417c1": 4585,
  "c417c2": 79576,
  "c417d0": 3703429,
  "c417d1": 191119,
  "c418x0": 47181,
  "c418x1": 14749,
  "c418c0": 468685,
  "c418b0": 12959
};
  const AUDIO_YUE = new Set(["ps1", "c415p0", "c417x0"]);
  const AUDIO_KINDS = ["xs", "ps", "book", "course", "pod"];
  const AUDIO_KIND_LABEL = { xs: "相声", ps: "评书", book: "图书", course: "课堂", pod: "播客" };
  const PL_KIND_LABEL = Object.assign(
    { rank: "榜单", cat: "歌单", artist: "歌手" }, AUDIO_KIND_LABEL);
  function plKindLabel(p) { return (p && (p.cat || PL_KIND_LABEL[p.kind])) || "歌单"; }
  const SEG_NAME = {
    xs:     { unit: "段", head: "全部段子", sub: "郭德纲于谦 · 德云社 · 侯宝林等名家" },
    ps:     { unit: "回", head: "全部回目", sub: "连丽如 · 王玥波 · 刘宝瑞 · 孙刚" },
    book:   { unit: "集", head: "全部图书", sub: "盗墓悬疑 · 名著历史 · 百家讲坛" },
    course: { unit: "讲", head: "全部课程", sub: "国学经典 · 人生哲学 · 创业演讲" },
    pod:    { unit: "期", head: "全部节目", sub: "深夜电台 · 故事杂谈" }
  };
  function kindByCtx() {
    const k = S.ctxKey;
    if (!k) return "";
    const p = ALL.find(x => x.key === k || ("id:" + x.id) === k);
    return p ? p.kind : "";
  }

  function switchXspSeg(seg) {
    xspSeg = seg;
    $$("#xspSeg .seg").forEach(b => b.classList.toggle("is-on", b.dataset.seg === seg));
    $("#xsTracks").innerHTML = "";
    renderXsp();
  }

  async function renderXsp() {
    const seg = xspSeg;
    const token = ++xspToken;
    const meta = SEG_NAME[seg] || SEG_NAME.xs;
    const grid = $("#xsGrid");
    const list = ALL.filter(x => x.kind === seg).sort((a, b) => {
      const ya = AUDIO_YUE.has(a.key) ? 1 : 0, yb = AUDIO_YUE.has(b.key) ? 1 : 0;
      if (ya !== yb) return ya - yb;
      return (AUDIO_HOT[b.key] || 0) - (AUDIO_HOT[a.key] || 0);
    });

    grid.innerHTML = "";
    $("#xsAllHead").textContent = meta.head;
    $("#xsSub").textContent = meta.sub;
    $("#xsCount").textContent = "…";
    $("#xsTracks").innerHTML = '<p class="empty">正在拉取回目…</p>';

    // 卡片先全部出来，封面与集数在后台逐个补
    const refs = list.map(pl => {
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverFor(pl, null, "pl-cover", pl.mark, true);
      card.appendChild(cover);
      card.appendChild(el("p", "pl-name", pl.name));
      card.appendChild(el("p", "pl-desc", pl.desc));
      const pk = ctxKeyOf(pl);
      const pp = pk && S.prog ? S.prog[pk] : null;
      if (pp && pp.pos > 5 && !(pp.dur > 30 && pp.pos > pp.dur - 8)) {
        card.appendChild(el("span", "pl-prog", "继续 · " + (pp.name || "上一回")));
      }
      card.addEventListener("click", () => openList(pl));
      grid.appendChild(card);
      return { pl, cover };
    });

    let firstPl = null;
    await loadShards(list.slice(), (done, pl) => {
      if (token !== xspToken) return;
      const ref = refs.find(r => r.pl === pl);
      const tracks = memCache.get(pl.key) || [];
      const fixedCover = !!(PL_COVERS[pl.key] || pl.cover);
      if (ref && !fixedCover && tracks[0] && tracks[0].pic) {
        ref.cover.innerHTML = `<img src="${tracks[0].pic}" alt="" loading="lazy">`;
      }
      if (ref) {
        const cnt = el("span", "pl-count");
        cnt.innerHTML = '<svg><use href="#i-ear"/></svg>';
        cnt.appendChild(document.createTextNode(tracks.length + " " + meta.unit));
        ref.cover.appendChild(cnt);
      }
      if (!firstPl && tracks.length) firstPl = { pl, tracks };
      if (firstPl && done <= 3) {
        $("#xsCount").textContent = firstPl.tracks.length + " " + meta.unit + " · " + firstPl.pl.name.replace("·", " · ");
      }
    }, 3);

    if (token !== xspToken) return;
    if (firstPl) {
      $("#xsCount").textContent = firstPl.tracks.length + " " + meta.unit + " · " + firstPl.pl.name.replace("·", " · ");
      renderTracks($("#xsTracks"), firstPl.tracks, firstPl.pl);
    } else {
      $("#xsTracks").innerHTML = '<p class="empty">这一栏暂时拉不到内容，稍后再试。</p>';
      $("#xsCount").textContent = "—";
    }
    updateSleepUI();
  }


  /* ---------------- 我创建的歌单 ---------------- */
  function saveMine() { store.set(LS.mine, S.mine); }

  function mineById(id) { return S.mine.find(p => p.id === id) || null; }

  function renderMinePl() {
    const grid = $("#myPlGrid");
    if (!grid) return;
    const n = S.mine.length;
    $("#myPlSub").textContent = n ? n + " 个歌单 · 点开就能播，长按可删" : "自己攒的歌，随时能改";
    const tip = $("#myPlTip");
    if (tip) tip.textContent = n + " 个";
    grid.innerHTML = "";
    if (!n) {
      grid.innerHTML = '<p class="empty">还没有自建歌单，点上面「新建歌单」建一个</p>';
      return;
    }
    S.mine.forEach(pl => {
      const card = el("button", "pl-card");
      card.type = "button";
      const cover = coverImg(pl.tracks[0], "pl-cover", pl.name.slice(0, 1));
      const cnt = el("span", "pl-count");
      cnt.innerHTML = '<svg><use href="#i-ear"/></svg>';
      cnt.appendChild(document.createTextNode(pl.tracks.length + " 首"));
      cover.appendChild(cnt);
      card.appendChild(cover);
      card.appendChild(el("p", "pl-name", pl.name));
      card.appendChild(el("p", "pl-desc", (pl.tracks.length ? "自己攒的" : "空歌单")));
      card.addEventListener("click", () => openMyPl(pl.id));
      attachMyPlLongPress(card, pl);
      grid.appendChild(card);
    });
  }

  function attachMyPlLongPress(node, pl) {
    let timer = null, moved = false, sx = 0, sy = 0;
    const start = e => {
      if (e.touches && e.touches.length > 1) return;
      moved = false;
      const p = e.touches ? e.touches[0] : e;
      sx = p.clientX; sy = p.clientY;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (moved) return;
        try { if (navigator.vibrate) navigator.vibrate(12); } catch {}
        if (confirm("删除歌单「" + pl.name + "」？里面的歌不会删掉收藏。")) {
          S.mine = S.mine.filter(x => x.id !== pl.id);
          saveMine();
          renderMinePl();
          toast("歌单已删除");
        }
      }, 520);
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
    node.addEventListener("contextmenu", e => { e.preventDefault(); });
  }

  function openMyPl(id) {
    const pl = mineById(id);
    if (!pl) return;
    const meta = { key: "mine:" + id, name: pl.name, desc: pl.tracks.length + " 首 · 自建歌单", kind: "mine" };
    showView("list");
    S.curList = meta;
    $("#listName").textContent = pl.name;
    $("#listMeta").textContent = "共 " + pl.tracks.length + " 首 · 自建歌单";
    $("#listCover").innerHTML = "";
    const cover = coverImg(pl.tracks[0], "", pl.name.slice(0, 1));
    cover.style.cssText = "width:100%;height:100%";
    $("#listCover").appendChild(cover);
    S.listCache = pl.tracks;
    renderTracks($("#listTracks"), pl.tracks, meta, { editRemove: i => {
      pl.tracks.splice(i, 1);
      saveMine();
      renderMinePl();
      openMyPl(id);
      toast("已从歌单移出");
    } });
    $("#listPlayAll").onclick = () => { if (pl.tracks.length) playQueue(pl.tracks, 0, pl.name, ctxKeyOf(pl)); else toast("这个歌单还是空的"); };
    $("#listShuffle").onclick = () => { if (pl.tracks.length) playQueue(pl.tracks, Math.floor(Math.random() * pl.tracks.length), pl.name, ctxKeyOf(pl)); };
    syncPlFavBtn(null);
  }

  function createMyPl(name) {
    const n = (name || "").trim();
    if (!n) { toast("先起个名字"); return null; }
    if (S.mine.some(p => p.name === n)) { toast("已经有同名歌单"); return null; }
    const pl = { id: "m" + Date.now().toString(36), name: n, t: Date.now(), tracks: [] };
    S.mine.unshift(pl);
    saveMine();
    renderMinePl();
    return pl;
  }

  function openPickPl(track) {
    if (!track) return;
    S.actTrack = track;
    const box = $("#pickPlList");
    box.innerHTML = "";
    $("#pickPlSub").textContent = track.name;
    if (!S.mine.length) {
      box.innerHTML = '<p class="empty">还没有自建歌单，先建一个</p>';
    } else {
      S.mine.forEach(pl => {
        const has = pl.tracks.some(x => x.server === track.server && x.id === track.id);
        const b = el("button", "opt-line" + (has ? " is-on" : ""));
        b.type = "button";
        b.appendChild(el("strong", null, pl.name));
        b.appendChild(el("span", null, has ? "已在里面 · " + pl.tracks.length + " 首" : pl.tracks.length + " 首"));
        b.addEventListener("click", () => {
          if (has) { toast("这首歌已经在里面了"); return; }
          pl.tracks.unshift({ id: track.id, server: track.server, name: track.name, artist: track.artist, pic: track.pic });
          saveMine();
          renderMinePl();
          $("#pickPlSheet").hidden = true;
          toast("已加到「" + pl.name + "」");
        });
        box.appendChild(b);
      });
    }
    $("#pickPlSheet").hidden = false;
  }

  /* ---------------- 下载 ---------------- */
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function safeName(s) { return String(s || "").replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim(); }

  function dlUrl(t, br) { return api(MIRRORS[0], "url", t.server, t.id, "br=" + (br || S.dlbr)); }

  function isDownloaded(t) { return !!t && S.dl.some(x => x.server === t.server && x.id === t.id); }

  function saveDl() { store.set(LS.dl, S.dl); }

  function renderDlEntry() {
    const tip = $("#dlTip");
    if (tip) tip.textContent = S.dl.length + " 首已存";
  }

  function renderDlPage() {
    const box = $("#dlList");
    if (!box) return;
    const mb = S.dl.reduce((a, x) => a + (x.size || 0), 0) / 1048576;
    $("#dlCount").textContent = String(S.dl.length);
    $("#dlSize").textContent = mb ? mb.toFixed(1) : "0";
    $("#dlSub").textContent = S.dl.length
      ? "已存 " + S.dl.length + " 首 · 浏览器下载的文件在「下载」目录里"
      : "还没有下载过，播放页点「下载」就能存下来";
    box.innerHTML = "";
    if (!S.dl.length) { box.innerHTML = '<p class="empty">还没有下载记录</p>'; return; }
    S.dl.forEach((t, i) => {
      const row = el("div", "track-row");
      row.appendChild(el("span", "tr-index", String(i + 1).padStart(2, "0")));
      const main = el("button", "tr-main");
      main.type = "button";
      main.appendChild(el("span", "tr-name", t.name));
      main.appendChild(el("span", "tr-sub", t.artist + (t.size ? " · " + (t.size / 1048576).toFixed(1) + "MB" : "")));
      main.addEventListener("click", () => { playQueue([t], 0, "已下载"); openPlayer(); });
      row.appendChild(main);
      const del = el("button", "tr-fav");
      del.type = "button";
      del.innerHTML = '<svg><use href="#i-close"/></svg>';
      del.addEventListener("click", () => {
        S.dl.splice(i, 1);
        saveDl();
        renderDlPage();
        renderDlEntry();
        toast("已从下载记录移出");
      });
      row.appendChild(del);
      box.appendChild(row);
    });
  }

  function pushDlRecord(t, size) {
    if (isDownloaded(t)) return;
    S.dl.unshift({ id: t.id, server: t.server, name: t.name, artist: t.artist, pic: t.pic, size: size || 0, at: Date.now() });
    S.dl = S.dl.slice(0, 500);
    saveDl();
    renderDlEntry();
    if (!$("#view-dl").hidden) renderDlPage();
  }

  function triggerSave(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 4000);
  }

  async function fetchAudio(t) {
    const tryUrls = [dlUrl(t, S.dlbr), dlUrl(t, 320), api(MIRRORS[1], "url", t.server, t.id, "br=" + S.dlbr)];
    let lastErr;
    for (const u of tryUrls) {
      try {
        const res = await fetch(u, { mode: "cors" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        if (!res.body) throw new Error("no stream");
        const reader = res.body.getReader();
        const chunks = [];
        let got = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          got += value.length;
        }
        return new Blob(chunks, { type: "audio/mpeg" });
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error("下载失败");
  }

  async function downloadOne(t, quiet) {
    if (!t) return false;
    if (isDownloaded(t)) { if (!quiet) toast("这首已经下过了"); return true; }
    if (isIOS) {
      const a = document.createElement("a");
      a.href = dlUrl(t, S.dlbr);
      a.target = "_blank";
      a.rel = "noopener";
      a.click();
      toast("iPhone 会在新窗口播放，长按可存到文件");
      return true;
    }
    if (!quiet) toast("开始下载：" + t.name);
    try {
      const blob = await fetchAudio(t);
      triggerSave(blob, safeName(t.artist + " - " + t.name) + ".mp3");
      pushDlRecord(t, blob.size);
      if (!quiet) toast("已下载 " + (blob.size / 1048576).toFixed(1) + "MB");
      return true;
    } catch (e) {
      if (!quiet) toast("下载失败：" + (e && e.message ? e.message : "网络问题"));
      return false;
    }
  }

  /* 整单下载队列：并发 2，可暂停 / 取消 */
  function renderDlQueue() {
    const box = $("#dlQueueList");
    if (!box) return;
    const total = S.dlQueue.length;
    const done = S.dlQueue.filter(x => x.state === "ok").length;
    const fail = S.dlQueue.filter(x => x.state === "fail").length;
    $("#dlQueueSub").textContent = total ? done + " / " + total + (fail ? " · 失败 " + fail : "") : "还没有排队的下载";
    $("#dlProgBar").style.width = total ? Math.round(done / total * 100) + "%" : "0%";
    const cur = S.dlQueue.find(x => x.state === "run") || S.dlQueue.find(x => x.state === "wait") || null;
    $("#dlCurName").textContent = cur ? cur.t.name : (total ? "全部处理完了" : "等待开始");
    $("#dlCurState").textContent = cur
      ? (cur.state === "run" ? "正在下载…" : "排队中")
      : (total ? "完成 " + done + " 首，失败 " + fail + " 首" : "—");
    box.innerHTML = "";
    S.dlQueue.slice(-40).forEach(q => {
      const row = el("div", "dl-queue-row");
      const txt = el("div", "dqr-txt");
      txt.appendChild(el("strong", null, q.t.name));
      txt.appendChild(el("em", null, q.t.artist));
      row.appendChild(txt);
      const st = el("span", "dqr-state" + (q.state === "ok" ? " is-ok" : q.state === "fail" ? " is-fail" : ""),
        q.state === "ok" ? "已存" : q.state === "fail" ? "失败" : q.state === "run" ? "下载中" : "排队");
      row.appendChild(st);
      box.appendChild(row);
    });
    if (!total) box.innerHTML = '<p class="empty">队列是空的</p>';
    const pauseBtn = $("#dlPause");
    if (pauseBtn) pauseBtn.textContent = S.dlPause ? "继续" : "暂停";
  }

  async function runDlQueue() {
    if (S.dlBusy) return;
    S.dlBusy = true;
    S.dlPause = false;
    const workers = [0, 1].map(async () => {
      while (!S.dlPause) {
        const q = S.dlQueue.find(x => x.state === "wait");
        if (!q) return;
        q.state = "run";
        renderDlQueue();
        const ok = await downloadOne(q.t, true);
        q.state = ok ? "ok" : "fail";
        renderDlQueue();
      }
    });
    await Promise.all(workers);
    S.dlBusy = false;
    const ok = S.dlQueue.filter(x => x.state === "ok").length;
    const fail = S.dlQueue.filter(x => x.state === "fail").length;
    if (S.dlQueue.length) toast("下载完成：" + ok + " 首成功" + (fail ? "，" + fail + " 首失败" : ""));
    renderDlEntry();
  }

  function startDlQueue(tracks, name) {
    if (!tracks || !tracks.length) { toast("这个列表里没有歌"); return; }
    S.dlQueue = tracks.filter(t => !isDownloaded(t)).map(t => ({ t, state: "wait" }));
    if (!S.dlQueue.length) { toast("这些歌都已经下过了"); return; }
    $("#dlSheet").hidden = false;
    renderDlQueue();
    toast("开始下载 " + S.dlQueue.length + " 首" + (name ? "（" + name + "）" : ""));
    runDlQueue();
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
    const mt = $("#myPlTip");
    if (mt) mt.textContent = S.mine.length + " 个";
    renderDlEntry();
    const stTip = $("#statTip");
    if (stTip) {
      const st = S.stat || {};
      stTip.textContent = (st.plays ? (st.plays + " 次 · " + fmtLong(st.sec)) : "还没开始记");
    }
    renderPls();
    renderMinePl();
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

  /* ---------------- 听歌统计（只存在本机） ---------------- */
  let statSaveAt = 0;
  function saveStat(force) {
    const now = Date.now();
    if (!force && now - statSaveAt < 20000) return;
    statSaveAt = now;
    store.set(LS.stat, S.stat);
  }

  function dayKey(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function statPlay(t) {
    if (!t) return;
    const st = S.stat;
    const key = (t.server || "") + ":" + t.id;
    const rec = st.songs[key] || { name: t.name, artist: t.artist, pic: t.pic || "", n: 0 };
    rec.n = (rec.n || 0) + 1;
    rec.name = t.name;
    rec.artist = t.artist;
    if (t.pic) rec.pic = t.pic;
    st.songs[key] = rec;
    const ar = String(t.artist || "").split(/[\/&,、]/)[0].trim() || "未知歌手";
    st.artists = st.artists || {};
    st.artists[ar] = (st.artists[ar] || 0) + 1;
    st.plays = (st.plays || 0) + 1;
    const keys = Object.keys(st.songs);
    if (keys.length > 400) {
      keys.sort((a, b) => (st.songs[a].n || 0) - (st.songs[b].n || 0));
      keys.slice(0, 120).forEach(k => { delete st.songs[k]; });
    }
    saveStat(false);
  }

  function statAddSec(n) {
    const st = S.stat;
    st.sec = (st.sec || 0) + n;
    st.days = st.days || {};
    const k = dayKey(new Date());
    st.days[k] = (st.days[k] || 0) + n;
    const all = Object.keys(st.days);
    if (all.length > 120) {
      all.sort();
      all.slice(0, all.length - 120).forEach(x => { delete st.days[x]; });
    }
    saveStat(false);
  }

  function fmtLong(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    if (sec < 60) return sec + " 秒";
    const m = Math.floor(sec / 60);
    if (m < 60) return m + " 分";
    const h = Math.floor(m / 60);
    return h + " 小时 " + (m % 60) + " 分";
  }

  function renderStat() {
    const st = S.stat || {};
    const plays = st.plays || 0, sec = st.sec || 0;
    const today = (st.days || {})[dayKey(new Date())] || 0;
    const ep = $("#stPlays"), et = $("#stTime"), ed = $("#stToday");
    if (ep) ep.textContent = plays + " 次";
    if (et) et.textContent = fmtLong(sec);
    if (ed) ed.textContent = fmtLong(today);

    const songs = Object.keys(st.songs || {}).map(key => {
      const v = st.songs[key] || {};
      const parts = key.split(":");
      return { key, server: parts[0], id: parts.slice(1).join(":"), name: v.name, artist: v.artist, pic: v.pic, n: v.n || 0 };
    }).sort((a, b) => b.n - a.n).slice(0, 12);

    const box = $("#stSongs");
    if (box) {
      if (songs.length) renderTracks(box, songs, { name: "最常听" });
      else box.innerHTML = '<p class="empty">还没有记录，随便放几首就有了</p>';
    }

    const ars = Object.keys(st.artists || {}).map(n => ({ name: n, n: st.artists[n] || 0 }))
      .sort((a, b) => b.n - a.n).slice(0, 12);
    const ab = $("#stArtists");
    if (ab) {
      ab.innerHTML = "";
      if (!ars.length) ab.innerHTML = '<span class="empty">还没有记录</span>';
      ars.forEach(a => {
        const chip = el("button", "chip");
        chip.type = "button";
        chip.textContent = a.name + " · " + a.n;
        chip.addEventListener("click", () => openArtist(a.name));
        ab.appendChild(chip);
      });
    }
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

  /* 4.16：按专辑/歌单分别记忆回目进度，评书相声听到哪下次一键续上 */
  function ctxKeyOf(pl) {
    if (!pl || typeof pl !== "object") return "";
    if (pl.key) return String(pl.key);
    if (pl.id) return "id:" + pl.id;
    return "";
  }
  let progSaveAt = 0;
  function saveProg(force) {
    const key = S.ctxKey;
    const t = S.track;
    if (!key || !t || S.qIndex < 0) return;
    if (audio.dataset.tid && audio.dataset.tid !== String(t.id)) return;
    if (!isFinite(audio.currentTime) || audio.currentTime < 2) return;
    const now = Date.now();
    if (!force && now - progSaveAt < 4000) return;
    progSaveAt = now;
    const pos = Math.floor(audio.currentTime);
    const dur = isFinite(audio.duration) && audio.duration > 0 ? Math.floor(audio.duration) : 0;
    S.prog[key] = { id: t.id, name: t.name, artist: t.artist || "", i: S.qIndex, pos, dur, at: now };
    store.set(LS.prog, S.prog);
  }
  function renderListResume(pl, list) {
    const btn = $("#listResume");
    if (!btn) return;
    const key = ctxKeyOf(pl);
    const p = key && S.prog ? S.prog[key] : null;
    let idx = -1;
    if (p && p.id && list && list.length) {
      idx = list.findIndex(t => String(t.id) === String(p.id));
    }
    const finished = p && p.dur > 30 && p.pos > p.dur - 8;
    if (!p || idx < 0 || !(p.pos > 5) || finished) {
      btn.hidden = true;
      btn.onclick = null;
      return;
    }
    btn.hidden = false;
    btn.textContent = "继续收听 · " + (p.name || "上一回") + "　" + fmt(p.pos);
    btn.onclick = () => {
      playQueue(list, idx, pl.name, key);
      const seek = () => {
        try {
          if (audio.duration && isFinite(audio.duration) && p.pos < audio.duration - 3) {
            audio.currentTime = p.pos;
          }
        } catch {}
      };
      audio.addEventListener("loadedmetadata", seek, { once: true });
      setTimeout(seek, 1500);
      openPlayer();
    };
  }
  function syncRowHighlight() {
    const tid = S.track ? String(S.track.id) : "";
    if (S.hlTid === tid) return;
    S.hlTid = tid;
    document.querySelectorAll(".track-row[data-tid]").forEach(r => {
      const on = r.dataset.tid === tid;
      r.classList.toggle("is-playing", on);
      const ix = r.querySelector(".tr-index");
      if (ix) ix.classList.toggle("is-on", on);
    });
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

  const INTRO_OPTS = [0, 15, 30, 45, 60];
  function introText(v) { return v ? "跳过前 " + v + " 秒" : "关闭"; }
  function applyIntro() { const b = $("#introBtn"); if (b) b.textContent = introText(S.intro); }
  function cycleIntro() {
    const i = INTRO_OPTS.indexOf(S.intro);
    S.intro = INTRO_OPTS[(i + 1) % INTRO_OPTS.length];
    store.set(LS.intro, S.intro);
    applyIntro();
    toast(S.intro ? "有声节目将跳过片头 " + S.intro + " 秒" : "已关闭跳过片头");
  }

  function applyLrcAuto() {
    const b = $("#lrcScrollBtn");
    if (b) b.textContent = S.lrcAuto ? "跟随滚动" : "固定不动";
  }
  function toggleLrcAuto() {
    S.lrcAuto = !S.lrcAuto;
    store.set(LS.lrc, S.lrcAuto);
    applyLrcAuto();
    toast(S.lrcAuto ? "全屏歌词会跟着唱" : "全屏歌词停在当前位置");
    if (S.lrcAuto) { syncLyric(true); }
  }

  function playQueue(list, i, from, ctxKey) {
    S.queue = list.slice();
    S.curList = from || null;
    S.ctxKey = ctxKey != null ? ctxKey : ctxKeyOf(from);
    S.qIndex = i;
    playCurrent();
    renderQueue();
  }

  async function playCurrent() {
    const t = S.queue[S.qIndex];
    if (!t) return;
    clearStallGuard();
    S.track = t;
    S.lyricAt = -1;
    S.lyrics = [];
    updateNowPlaying();
    showMini();
    pushRecent(t);
    statPlay(t);
    saveLast(true);

    let url = api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br);
    audio.playbackRate = S.speed;
    audio.dataset.tid = String(t.id);
    audio.src = url;
    /* 注意：不 await play()。线路不通时这个 promise 会一直悬着，
       等到它会连带把后面的兜底和歌词一起卡死。 */
    audio.play().catch(async () => {
      if (!S.track || S.track.id !== t.id) return;
      if (await blobFallback(t, 0)) return;
      audio.src = api(MIRRORS[1], "url", t.server, t.id, "br=" + S.br);
      audio.play().catch(async () => {
        if (!S.track || S.track.id !== t.id) return;
        if (await blobFallback(t, 0)) return;
        toast("这首暂时播不了，已跳到下一首");
        setTimeout(() => next(true), 700);
      });
    });
    loadLyric(t);
    renderQueue();
    syncPlayUI();
    armStallGuard(t);
  }

  /* ---------------- 线路兜底 ----------------
     少数线路把媒体流交给 CDN 后迟迟不吐数据，audio 会永远停在 0 秒。
     这里盯 4.5 秒：还没开始走带就直接把文件抓下来本地放，用户端只会"稍慢一拍"。 */
  let stallTimer = null;
  let stallBusy = false;
  let blobUrl = null;
  function clearStallGuard() {
    if (stallTimer) { clearTimeout(stallTimer); stallTimer = null; }
  }
  async function blobFallback(t, pos) {
    if (stallBusy) return false;
    stallBusy = true;
    try {
      const src = api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br);
      const r = await fetch(src, { mode: "cors", cache: "no-store" });
      if (!r.ok && r.status !== 206) throw new Error("http " + r.status);
      const buf = await r.arrayBuffer();
      if (!buf || buf.byteLength < 40960) throw new Error("too small");
      if (blobUrl) { try { URL.revokeObjectURL(blobUrl); } catch {} }
      blobUrl = URL.createObjectURL(new Blob([buf], { type: "audio/mpeg" }));
      audio.src = blobUrl;
      if (pos) { try { audio.currentTime = pos; } catch {} }
      try { audio.playbackRate = S.speed; } catch {}
      await audio.play();
      return true;
    } catch (e) {
      return false;
    } finally {
      stallBusy = false;
    }
  }
  function armStallGuard(t) {
    clearStallGuard();
    stallTimer = setTimeout(async () => {
      stallTimer = null;
      if (!S.track || S.track.id !== t.id) return;
      if (audio.currentTime > 0.4 || audio.readyState >= 2) return;
      const ok = await blobFallback(t, 0);
      if (!ok) { toast("这首线路不通，已跳过"); setTimeout(() => next(true), 700); }
    }, 4500);
  }

  function next(auto) {
    saveProg(true);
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
    saveProg(true);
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
  audio.addEventListener("pause", () => { syncPlayUI(); saveProg(true); });
  audio.addEventListener("timeupdate", () => {
    syncPlayUI();
    syncLyric();
    saveLast(false);
    saveProg(false);
  });
  audio.addEventListener("loadedmetadata", () => {
    $("#tDur").textContent = fmt(audio.duration);
    try { audio.playbackRate = S.speed; } catch {}
    syncPlayUI();
    if (S.intro > 0 && AUDIO_KINDS.includes(kindByCtx())
        && isFinite(audio.duration) && audio.duration > S.intro + 20) {
      setTimeout(() => {
        try { if (audio.currentTime < S.intro - 1.5) audio.currentTime = S.intro; } catch {}
      }, 350);
    }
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
    syncRowHighlight();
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
      if (isCreditLine(content)) return;
      stamps.forEach(t => out.push({ t, text: content }));
    });
    out.sort((a, b) => a.t - b.t);
    // 整首都是制作名单（纯音乐常见）时当作没有歌词，界面上会显示「纯音乐，请欣赏」
    if (out.length < 3) return [];
    return out;
  }

  /* 制作名单：作词 : 张三、混音&母带 : 李四 这类行不该出现在歌词里 */
  const CREDIT_WORD = /作词|作曲|编曲|制作人|监制|出品|发行|录音|混音|母带|和声|和音|伴唱|吉他|贝斯|贝司|弦乐|键盘|口琴|小提琴|大提琴|二胡|琵琶|古筝|笛子|箫|统筹|企划|策划|宣传|推广|导演|摄影|设计|插画|原文|原唱|翻唱|演唱|演奏|人声|配唱|后期|项目组|年度报告|出品人|总监|制作|宣发|经纪|版权|策划|母带师|混音师|master|producer|mixed|recorded|engineer|arranger|composer|lyricist|lyrics|studio|vocal|chorus|guitar|bass|drum|piano|strings|op\b|sp\b/i;
  function isCreditLine(s) {
    const m = s.match(/^([^:：]{1,14})\s*[:：]\s*(.+)$/);
    if (!m) return false;
    if (CREDIT_WORD.test(m[1])) return true;
    // 「顾可：符湘林」这种短标签人名行，正文歌词一般不会这样写
    if (m[1].length <= 5 && m[2].length <= 22 && !/[，。？！…、,?!]/.test(s)) return true;
    return false;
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
      S.lyrics = parseLrc(txt).filter(l => !/^(作词|作曲|编曲|制作人|录音|混音|监制|出品|母带|吉他|贝斯|鼓|和声|统筹|发行|策划|OP|SP)\s*[:：]/.test(l.text));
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
    if (S.lrcAuto && idx >= 0 && lines[idx] && !$("#lyricFull").hidden) {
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
      box.innerHTML = '<p class="empty">纯音乐或暂无歌词</p>';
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
  const VIEWS = ["home", "list", "xsp", "mine", "search", "set", "artist", "pls", "rank", "square", "dl", "minepl", "stat"];
  function showView(name) {
    VIEWS.forEach(v => {
      const n = $("#view-" + v);
      if (n) n.hidden = v !== name;
    });
    $$("#tabbar .tab").forEach(t => t.classList.toggle("is-on", t.dataset.view === name));
    window.scrollTo({ top: 0 });
    if (name === "mine") renderMine();
    if (name === "search") applySearchTab();
    if (name === "stat") renderStat();
    if (name === "xsp" && !$("#xsTracks").children.length) renderXsp();
    if (name === "set") updateSleepUI();
    if (name === "artist") {
      $("#artistSub").textContent = S.index ? "曲库 " + S.index.length + " 首里排出来的" : "榜单加载中…";
      renderArtists($("#artistGrid"), 60, true);
    }
    if (name === "pls") renderPls();
    if (name === "rank") renderRankPage();
    if (name === "square") { renderSquareCats(); renderSquare(); }
    if (name === "dl") renderDlPage();
    if (name === "minepl") renderMinePl();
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
  let searchToken = 0;
  function applySearchTab() {
    const t = S.searchTab || "song";
    $$("#searchTabs .seg").forEach(b => b.classList.toggle("is-on", b.dataset.tab === t));
    const songBox = $("#searchList"), arBox = $("#searchArtists"), plBox = $("#searchPls");
    if (songBox) songBox.hidden = t !== "song";
    if (arBox) arBox.hidden = t !== "artist";
    if (plBox) plBox.hidden = t !== "pl";
    if (t === "pl") { if (arBox) arBox.classList.remove("is-grid"); }
  }

  function makePlResult(pl) {
    const card = el("button", "pl-result");
    card.type = "button";
    card.appendChild(coverFor(pl, null, "plr-cover", pl.mark || "歌单"));
    const main = el("span", "plr-main");
    main.appendChild(el("strong", null, pl.name));
    main.appendChild(el("em", null, plKindLabel(pl) + (pl.desc ? " · " + pl.desc : "")));
    card.appendChild(main);
    const go = el("span", "plr-go");
    go.innerHTML = '<svg><use href="#i-back"/></svg>';
    card.appendChild(go);
    card.addEventListener("click", () => openList(pl));
    return card;
  }

  function renderSearchPls(box, hits) {
    if (!box) return;
    box.innerHTML = "";
    hits.forEach(pl => box.appendChild(makePlResult(pl)));
    if (!hits.length) box.innerHTML = '<p class="empty">没有名字匹配的歌单，换个词试试</p>';
  }

  async function doSearch(q) {
    const tip = $("#searchTip");
    const box = $("#searchList");
    const arBox = $("#searchArtists");
    const plBox = $("#searchPls");
    const k = (q || "").trim();
    if (!k) {
      box.innerHTML = "";
      arBox.innerHTML = "";
      if (plBox) plBox.innerHTML = "";
      tip.textContent = "输入关键词，在全库曲目里找";
      return;
    }
    const token = ++searchToken;
    tip.textContent = "正在曲库里找…";
    box.innerHTML = "";
    arBox.innerHTML = "";
    const low = k.toLowerCase();

    const plHits = ALL.filter(p => {
      const hay = ((p.name || "") + " " + (p.desc || "") + " " + (p.cat || "")).toLowerCase();
      return hay.includes(low);
    }).sort((a, b) => {
      const ap = (a.name || "").toLowerCase().startsWith(low) ? 0 : 1;
      const bp = (b.name || "").toLowerCase().startsWith(low) ? 0 : 1;
      if (ap !== bp) return ap - bp;
      return (a.tier === "light" ? 0 : 1) - (b.tier === "light" ? 0 : 1);
    }).slice(0, 20);
    renderSearchPls(plBox, plHits);

    let lastHits = 0;
    const paint = (idx, note) => {
      if (token !== searchToken) return;
      const hits = idx.filter(t =>
        (t.name || "").toLowerCase().includes(low) || (t.artist || "").toLowerCase().includes(low)
      ).slice(0, 150);

      const arHits = buildArtists().filter(a => a.name.toLowerCase().includes(low)).slice(0, 8);
      arBox.innerHTML = "";
      if (arHits.length) {
        arBox.classList.add("is-grid");
        arHits.forEach(a => {
          const card = el("button", "artist-cell");
          card.type = "button";
          const av = el("span", "ar-av");
          fillArtistAv(av, a);
          card.appendChild(av);
          card.appendChild(el("span", "ar-name", a.name));
          card.appendChild(el("span", "ar-n", a.n + " 首"));
          card.addEventListener("click", () => openArtist(a.name));
          arBox.appendChild(card);
        });
      } else arBox.classList.remove("is-grid");

      lastHits = hits.length;
      const extra = plHits.length ? " · 歌单 " + plHits.length + " 个" : "";
      tip.textContent = hits.length ? ("找到 " + hits.length + " 首" + (note || "") + extra) : ("曲目里没找到" + extra + "，换个词试试");
      box.innerHTML = "";
      if (hits.length) renderTracks(box, hits, { name: "搜索：" + k });
      else box.innerHTML = '<p class="empty">曲库里没找到这首歌，多半是版权方没放开。<br>换个歌手名或曲风试试，也可以去「有声」听相声评书。</p>';
      if (hits.length <= 2 && plHits.length) {
        const wrap = el("div", "hint-pl");
        wrap.appendChild(el("p", "hp-tip", hits.length ? "曲目就这些，相关歌单里更多：" : "按这个曲风找歌单："));
        plHits.slice(0, 3).forEach(pl => wrap.appendChild(makePlResult(pl)));
        box.insertBefore(wrap, box.firstChild);
      }
      applySearchTab();
    };

    const quick = S.full || S.index || await ensureIndex();
    paint(quick, S.full ? " · 全库" : " · 首批");

    if (!S.full) {
      ensureFull((done, total) => {
        if (token !== searchToken) return;
        tip.textContent = "已找到 " + lastHits + " 首 · 全库检索中 " + done + "/" + total;
      }).then(full => paint(full, " · 全库")).catch(() => {});
    }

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

    $("#heroCard").addEventListener("click", () => { playSlotDaily(); });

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
    $$("#artistCats .seg").forEach(b => b.addEventListener("click", () => {
      arCat = b.dataset.ac;
      $$("#artistCats .seg").forEach(x => x.classList.toggle("is-on", x === b));
      renderArtists($("#artistGrid"), 500, true);
    }));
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
    $("#actTail").addEventListener("click", () => {
      const t = S.actTrack;
      $("#actSheet").hidden = true;
      if (!t) return;
      if (!S.queue.length) { playQueue([t], 0, "单曲"); toast("队列是空的，直接放这首"); return; }
      S.queue.push(t);
      renderQueue();
      toast("已加到队列末尾");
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
    $("#statEntry").addEventListener("click", () => showView("stat"));
    $("#recentPlayAll").addEventListener("click", () => {
      const list = (S.recent || []).slice();
      if (!list.length) { toast("还没有播放记录"); return; }
      playQueue(list, 0, "最近播放");
      openPlayer();
      toast("最近播放：" + list.length + " 首");
    });
    $("#statBack").addEventListener("click", () => showView("mine"));
    $("#statClear").addEventListener("click", () => {
      S.stat = { songs: {}, artists: {}, sec: 0, plays: 0, days: {} };
      saveStat(true);
      renderStat();
      renderMine();
      toast("听歌统计已清空");
    });
    $("#listFilter").addEventListener("input", e => { S.listFilt = e.target.value; paintList(); });
    $("#listFilter").addEventListener("keydown", e => {
      if (e.key === "Enter" && /^\d{1,4}$/.test(e.target.value.trim())) {
        jumpEpisode(parseInt(e.target.value.trim(), 10));
      }
    });
    $("#listSort").addEventListener("click", () => {
      const order = ["def", "name", "artist"];
      const i = order.indexOf(S.listSortKey || "def");
      S.listSortKey = order[(i + 1) % order.length];
      paintList();
      toast(S.listSortKey === "def" ? "恢复歌单原顺序" : S.listSortKey === "name" ? "按歌名排序" : "按歌手排序");
    });
    const rb = $("#listReverse");
    if (rb) rb.addEventListener("click", () => {
      S.listReverse = !S.listReverse;
      rb.classList.toggle("is-on", S.listReverse);
      rb.textContent = S.listReverse ? "正序" : "倒序";
      paintList();
      toast(S.listReverse ? "已倒序，从最新一回开始" : "已恢复正序");
    });
    $$("#searchTabs .seg").forEach(b => b.addEventListener("click", () => {
      S.searchTab = b.dataset.tab;
      applySearchTab();
    }));

    $("#miniOpen").addEventListener("click", () => {
      if (Date.now() - (S.swipeAt || 0) < 500) return;
      openPlayer();
    });
    $("#miniPlay").addEventListener("click", togglePlay);
    $("#miniNext").addEventListener("click", () => next(true));
    $("#miniQueue").addEventListener("click", () => { $("#queue").hidden = false; renderQueue(); });

    $("#pvDown").addEventListener("click", closePlayer);
    $("#pvSimBtn").addEventListener("click", openSim);
    $("#simDown").addEventListener("click", () => { $("#simSheet").hidden = true; });
    $("#simSheet").addEventListener("click", e => { if (e.target.id === "simSheet") $("#simSheet").hidden = true; });
    $("#simPlayAll").addEventListener("click", () => {
      const list = S.simList || [];
      if (!list.length) { toast("没有可播的相似歌曲"); return; }
      $("#simSheet").hidden = true;
      playQueue(list, 0, "相似歌曲");
      openPlayer();
      toast("相似歌曲：" + list.length + " 首");
    });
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
    $("#introBtn").addEventListener("click", cycleIntro);
    applyIntro();
    $("#lrcScrollBtn").addEventListener("click", toggleLrcAuto);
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

    /* ---- 4.0：榜单页 / 歌单广场 / 自建歌单 / 下载 ---- */
    $("#rankMore").addEventListener("click", () => showView("rank"));
    $("#rankBack").addEventListener("click", () => showView("home"));
    $("#squareMore").addEventListener("click", () => showView("square"));
    $("#squareBack").addEventListener("click", () => showView("home"));
    $$("#squareSort .chip").forEach(b => b.addEventListener("click", () => {
      S.squareSort = b.dataset.sort;
      $$("#squareSort .chip").forEach(x => x.classList.toggle("is-on", x === b));
      renderSquare();
    }));
    $("#dnPlay").addEventListener("click", playDailyNew);

    $("#myPlEntry").addEventListener("click", () => showView("minepl"));
    $("#myPlBack").addEventListener("click", () => showView("mine"));
    $("#newPlBtn").addEventListener("click", () => {
      $("#newPlName").value = "";
      $("#newPlSheet").hidden = false;
      setTimeout(() => { try { $("#newPlName").focus(); } catch {} }, 120);
    });
    $("#newPlDown").addEventListener("click", () => { $("#newPlSheet").hidden = true; });
    $("#newPlSheet").addEventListener("click", e => { if (e.target.id === "newPlSheet") $("#newPlSheet").hidden = true; });
    const doCreatePl = () => {
      const pl = createMyPl($("#newPlName").value);
      if (!pl) return;
      $("#newPlSheet").hidden = true;
      toast("已建歌单「" + pl.name + "」");
      if (!S.actTrack) showView("minepl");
    };
    $("#newPlOk").addEventListener("click", doCreatePl);
    $("#newPlName").addEventListener("keydown", e => { if (e.key === "Enter") doCreatePl(); });

    $("#pickPlDown").addEventListener("click", () => { $("#pickPlSheet").hidden = true; });
    $("#pickPlSheet").addEventListener("click", e => { if (e.target.id === "pickPlSheet") $("#pickPlSheet").hidden = true; });
    $("#pickPlNew").addEventListener("click", () => {
      $("#pickPlSheet").hidden = true;
      $("#newPlName").value = "";
      $("#newPlSheet").hidden = false;
      setTimeout(() => { try { $("#newPlName").focus(); } catch {} }, 120);
    });
    $("#actAddPl").addEventListener("click", () => {
      const t = S.actTrack;
      $("#actSheet").hidden = true;
      openPickPl(t);
    });
    $("#actDl").addEventListener("click", () => {
      const t = S.actTrack;
      $("#actSheet").hidden = true;
      downloadOne(t);
    });

    $("#pvDownload").addEventListener("click", () => downloadOne(S.track));
    $("#listDl").addEventListener("click", () => {
      const tracks = S.listCache || [];
      if (!tracks.length) { toast("列表还没加载好"); return; }
      startDlQueue(tracks, S.curList ? S.curList.name : "");
    });

    $("#dlEntry").addEventListener("click", () => showView("dl"));
    $("#dlBack").addEventListener("click", () => showView("mine"));
    $("#dlClear").addEventListener("click", () => {
      if (!S.dl.length) { toast("还没有下载记录"); return; }
      if (!confirm("清空下载记录？浏览器里已下好的文件不会被删。")) return;
      S.dl = [];
      saveDl();
      renderDlPage();
      renderDlEntry();
      toast("下载记录已清空");
    });
    $("#dlDown").addEventListener("click", () => { $("#dlSheet").hidden = true; });
    $("#dlSheet").addEventListener("click", e => { if (e.target.id === "dlSheet") $("#dlSheet").hidden = true; });
    $("#dlQueueAll").addEventListener("click", () => {
      $("#dlSheet").hidden = true;
      showView("dl");
    });
    $("#dlPause").addEventListener("click", () => {
      S.dlPause = !S.dlPause;
      renderDlQueue();
      toast(S.dlPause ? "队列已暂停" : "继续下载");
      if (!S.dlPause) runDlQueue();
    });
    $("#dlStop").addEventListener("click", () => {
      S.dlPause = true;
      S.dlQueue = S.dlQueue.filter(x => x.state !== "wait");
      renderDlQueue();
      toast("已取消还没开始的下载");
    });
    function syncDlQuality() {
      const t = brLabel(S.dlbr);
      const a = $("#dlQualityBtn"); if (a) a.textContent = t;
      const b = $("#dlQualityQuick"); if (b) b.textContent = "音质 " + t;
    }
    function cycleDlQuality() {
      const order = [128, 192, 320];
      S.dlbr = order[(order.indexOf(S.dlbr) + 1) % order.length];
      store.set(LS.dlbr, S.dlbr);
      syncDlQuality();
      toast("下载音质：" + brLabel(S.dlbr));
    }
    $("#dlQualityBtn").addEventListener("click", cycleDlQuality);
    $("#dlQualityQuick").addEventListener("click", cycleDlQuality);
    syncDlQuality();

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

  function similarTracks(t) {
    const idx = S.full || S.index || [];
    const ar0 = String(t.artist || "").split(/[\/&,、]/)[0].trim();
    const seen = new Set([(t.server || "") + ":" + t.id]);
    const out = [];
    if (ar0) {
      idx.forEach(x => {
        if (out.length >= 20) return;
        const k = (x.server || "") + ":" + x.id;
        if (seen.has(k)) return;
        if (String(x.artist || "").includes(ar0) && x.name !== t.name) { seen.add(k); out.push(x); }
      });
    }
    (S.queue || []).forEach(x => {
      if (out.length >= 30) return;
      const k = (x.server || "") + ":" + x.id;
      if (seen.has(k)) return;
      seen.add(k); out.push(x);
    });
    return out.slice(0, 30);
  }

  function openSim() {
    const t = S.track;
    if (!t) { toast("还没有在放的歌"); return; }
    const ar0 = String(t.artist || "").split(/[\/&,、]/)[0].trim();
    const list = similarTracks(t);
    S.simList = list;
    const sub = $("#simSub");
    if (sub) sub.textContent = list.length ? ("按 " + (ar0 || t.name) + " 找的 · " + list.length + " 首") : "暂时没找到相近的";
    renderTracks($("#simList"), list, { name: "相似歌曲" });
    $("#simSheet").hidden = false;
  }

  /* 迷你条：左右滑动切歌、上滑展开播放页 */
  (function bindMiniGestures() {
    const elm = $("#miniBar");
    if (!elm) return;
    let sx = 0, sy = 0, st = 0;
    const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) {} };
    elm.addEventListener("touchstart", e => {
      const p = e.touches[0]; sx = p.clientX; sy = p.clientY; st = Date.now();
    }, { passive: true });
    elm.addEventListener("touchend", e => {
      const p = e.changedTouches[0];
      const dx = p.clientX - sx, dy = p.clientY - sy, dt = Date.now() - st;
      if (dt > 900) return;
      const ax = Math.abs(dx), ay = Math.abs(dy);
      if (ax >= 55 && ax > ay * 1.15) {
        S.swipeAt = Date.now(); buzz(8);
        if (dx < 0) next(true); else prev();
      } else if (dy <= -64 && ay > ax * 1.15) {
        S.swipeAt = Date.now(); buzz(8);
        openPlayer();
      }
    }, { passive: true });
  })();

  /* 唱片：仅处理水平切歌；垂直拖拽交给播放页统一手势（下滑收起/上滑歌词） */
  (function bindDiscSwipe() {
    const elm = $("#pvDisc");
    if (!elm) return;
    let sx = 0, sy = 0, st = 0;
    const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) {} };
    elm.addEventListener("touchstart", e => {
      const p = e.touches[0]; sx = p.clientX; sy = p.clientY; st = Date.now();
    }, { passive: true });
    elm.addEventListener("touchend", e => {
      const p = e.changedTouches[0];
      const dx = p.clientX - sx, dy = p.clientY - sy;
      if (Date.now() - st > 900) return;
      if (Math.abs(dx) < 55 || Math.abs(dy) > 48) return;
      S.swipeAt = Date.now(); buzz(8);
      if (dx < 0) next(true); else prev();
    }, { passive: true });
  })();

  /* 左边缘右滑：返回当前子页面 */
  (function bindEdgeBack() {
    const EDGE = 26, MIN = 72;
    let sx = 0, sy = 0, st = 0, armed = false;
    const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) {} };
    const overlayOpen = () => {
      if ($("#player") && !$("#player").hidden) return true;
      if ($("#queue") && !$("#queue").hidden) return true;
      if ($("#lyricFull") && !$("#lyricFull").hidden) return true;
      return !!document.querySelector('[id$="Sheet"]:not([hidden])');
    };
    document.addEventListener("touchstart", e => {
      const p = e.touches[0];
      armed = p.clientX <= EDGE && !overlayOpen();
      if (armed) { sx = p.clientX; sy = p.clientY; st = Date.now(); }
    }, { passive: true });
    document.addEventListener("touchend", e => {
      if (!armed) return;
      armed = false;
      const p = e.changedTouches[0];
      const dx = p.clientX - sx, dy = p.clientY - sy;
      if (Date.now() - st > 700) return;
      if (dx < MIN || Math.abs(dy) > 55 || dx <= Math.abs(dy)) return;
      const view = Array.from(document.querySelectorAll('[id^="view-"]')).find(v => !v.hidden);
      const btn = view && view.querySelector(".back-btn");
      if (btn) { buzz(8); btn.click(); }
    }, { passive: true });
  })();

  function openPlayer() {
    $("#player").hidden = false;
    S.lyricAt = -1;
    syncLyric(true);
    updateSeekNow();
    maybeGestureHint();
  }
  function openLyricFull() {
    $("#lyricFull").hidden = false;
    S.lyricAt = -1;
    syncLyric(true);
    setTimeout(() => syncLyric(true), 260);
    setTimeout(() => syncLyric(true), 700);
  }
  function closePlayer() { $("#player").hidden = true; }

  function maybeGestureHint() {
    try {
      if (!localStorage.getItem("mdv3_gesture_v15")) {
        localStorage.setItem("mdv3_gesture_v15", "1");
        setTimeout(() => toast("左右滑切歌 · 迷你条上滑展开 · 左缘右滑返回"), 420);
      }
    } catch (e) {}
  }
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
    applyLrcAuto();
    syncResumeBtn();
    const savedSleep = store.get(LS.sleep, 0);
    if (savedSleep === "song") { S.sleepMin = -1; }
    else { S.sleepMin = 0; store.set(LS.sleep, 0); }
    updateSleepUI();
    bind();
    showView("home");
    /* 每 1 秒给正在播放的歌记时长（只在真的走带时计数）；离开页面时立刻落盘 */
  setInterval(() => {
    if (!audio.paused && !audio.ended && audio.currentTime > 0) statAddSec(1);
  }, 1000);
  window.addEventListener("pagehide", () => { saveStat(true); saveProg(true); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) saveStat(true); });

  renderHome();
    ensureIndex().catch(() => {});
    renderMine();
    loop();

    const dlq = $("#dlQualityBtn");
    if (dlq) dlq.textContent = brLabel(S.dlbr);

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













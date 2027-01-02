/* 音乐坞 · 随身版 2.0
   纯前端在线曲库：歌单与音频来自公开镜像，播放走 audio 直链。 */
(() => {
  "use strict";

  const MIRRORS = [
    "https://api.qijieya.cn/meting/",
    "https://api.injahow.cn/meting/"
  ];

  const VERSION = "4.45";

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

    /* ---- 4.35 郭德纲相声扩充（构建期接口发现 + Meting 抽样/逐首核验） ---- */
    { key: "c435x1", name: "德云社全收录·郭德纲于谦助眠", mark: "纲", server: "netease", id: "14097541060", desc: "54段 · 睡前长段连播", kind: "xs", tier: "shard" },
    { key: "c435x2", name: "郭德纲于谦岳云鹏·高清入睡", mark: "眠", server: "netease", id: "7695408982", desc: "82段 · 名家合集", kind: "xs", tier: "shard" },
    { key: "c435x3", name: "郭德纲相声精选·高清音质", mark: "清", server: "netease", id: "4930773955", desc: "56段 · 经典精选", kind: "xs", tier: "shard" },
    { key: "c435x4", name: "德云社相声·催眠长段", mark: "睡", server: "netease", id: "6754647291", desc: "121段 · 助眠长音频", kind: "xs", tier: "shard" },
    { key: "gd435", name: "郭德纲·德云社精选连播", mark: "选", server: "netease", kind: "xs", tier: "shard",
      desc: "郭德纲于谦岳云鹏 · 26段连播", ids: [
      ["2154228558","《给我个机会》岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2154235062","《杂学唱》岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2154230357","《看病》岳云鹏孙越","岳云鹏 · 孙越"],
      ["2153238890","《有哲理的人》","德云社名家"],
      ["2725397455","《马云爸爸》岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2153238077","《我的Style》（天津春晚）","德云社名家"],
      ["2151667884","《迷一样的男人》岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2725397470","《小孙孙》 岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2151668136","《只能听一半》岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2151668122","岳云鹏 孙越 湖南元宵晚会","岳云鹏 · 孙越"],
      ["2725353734","想唱就唱 岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2725305996","岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2725397465","《谜一样的男人》岳云鹏 孙越","岳云鹏 · 孙越"],
      ["2725350021","岳云鹏孙越 我的爸爸是马云","岳云鹏 · 孙越"],
      ["2725397481","《春天里》岳云鹏 孙越_","岳云鹏 · 孙越"],
      ["28731545","我的style","德云社名家"],
      ["2125123899","德云社-新年愿望.wav","德云社名家"],
      ["2081593585","《好朋友》（郭德纲、于谦）","郭德纲 · 于谦"],
      ["2076174336","《宇宙牌香烟》郭德纲 于谦","郭德纲 · 于谦"],
      ["2076174331","《特级烧烤师》郭德纲 于谦","郭德纲 · 于谦"],
      ["2727965185","学电台-郭德纲,于谦","郭德纲 · 于谦"],
      ["2727755202","婚姻与家庭-郭德纲,于谦｜2010","郭德纲 · 于谦"],
      ["28731688","白蛇传(郭德纲于谦十周年开幕)","郭德纲 · 于谦"],
      ["2725341974","岳云鹏 郭德纲 - 唐伯虎三笑点秋香","郭德纲 · 岳云鹏"],
      ["2725395747","《丧父之痛》岳云鹏 郭德纲","郭德纲 · 岳云鹏"],
      ["2108512356","香水有毒—郭德纲 曹云金","郭德纲 · 曹云金"],
    ] },
    { key: "xs436", name: "相声经典长段·连播", mark: "长", server: "netease", kind: "xs", tier: "shard",
      desc: "郭德纲德云社 · 刘宝瑞等名家 · 42段", ids: [
      ["2725353750","《酒令》岳云鹏 栾云平 郑好 张鹤伦","岳云鹏等 · 德云社"],
      ["2725350016","五阿哥岳云鹏","岳云鹏等 · 德云社"],
      ["2725353702","史飘香","相声经典"],
      ["2725341948","点歌台","相声经典"],
      ["1343818701","相声·有话好好说","相声经典"],
      ["1829833721","报菜名","相声经典"],
      ["1829833725","学电台","相声经典"],
      ["1829832947","口吐莲花","相声经典"],
      ["1829833720","八大吉祥","相声经典"],
      ["1829833724","数来宝","相声经典"],
      ["1829833723","三节会","相声经典"],
      ["1829832945","倒扎门","相声经典"],
      ["1829832948","拉洋片","相声经典"],
      ["1829833728","快板漫谈","相声经典"],
      ["1829832950","洋药房","相声经典"],
      ["1829833722","卖布头","相声经典"],
      ["1829832946","焦赞打严嵩","相声经典"],
      ["1829833727","珍珠衫","相声经典"],
      ["1829833726","玉堂春","相声经典"],
      ["1829832949","乌龙院","相声经典"],
      ["28283705","拴娃娃","相声经典"],
      ["28283709","自食其果","相声经典"],
      ["28283700","拉洋片","相声经典"],
      ["137341","吹牛","相声经典"],
      ["131630","连升三级(下)","相声经典"],
      ["28283708","学曲艺","相声经典"],
      ["137349","夸住宅","相声经典"],
      ["131628","解学士(下)","相声经典"],
      ["131629","连升三级(上)","相声经典"],
      ["131590","大闹县衙门(下)","相声经典"],
      ["137330","看不惯","相声经典"],
      ["131621","黄半仙(下)","相声经典"],
      ["131581","测字","相声经典"],
      ["1929065703","刘宝瑞 郭全宝 寸步难行","刘宝瑞 · 郭全宝"],
      ["1929062339","刘宝瑞 郭全宝 九点钟开始","刘宝瑞 · 郭全宝"],
      ["1929065758","刘宝瑞 郭全宝 韩青天","刘宝瑞 · 郭全宝"],
      ["1929062217","刘宝瑞 郭全宝 飞油壶","刘宝瑞 · 郭全宝"],
      ["1929065771","刘宝瑞 郭全宝 赶考","刘宝瑞 · 郭全宝"],
      ["1929065784","刘宝瑞 郭全宝 买猴","刘宝瑞 · 郭全宝"],
      ["1929062251","刘宝瑞 郭全宝 吃饭我掏钱","刘宝瑞 · 郭全宝"],
      ["1929065649","刘宝瑞 测字","刘宝瑞"],
      ["1929062214","刘宝瑞 郭启儒 学叫唤","刘宝瑞 · 郭启儒"],
    ] },
    { key: "xs442", name: "相声名家经典·马三立侯宝林马志明", mark: "典", server: "netease", kind: "xs", tier: "shard",
      desc: "马三立 · 侯宝林 · 马志明等 · 48段逐首核验", ids: [
      ["101528", "武松打虎", "相声经典"],
      ["28720972", "关公战秦琼", "相声经典"],
      ["28720969", "歪批三国", "相声经典"],
      ["101549", "讲帝号", "相声经典"],
      ["28720992", "北京话", "相声经典"],
      ["28720970", "相面", "相声经典"],
      ["101508", "卖马", "相声经典"],
      ["101504", "改行", "相声经典"],
      ["28720961", "醉酒", "相声经典"],
      ["28720955", "南方捷报", "相声经典"],
      ["28720981", "婚姻与迷信", "相声经典"],
      ["28720956", "讲贯口活", "相声经典"],
      ["28720954", "非洲独立进行曲", "相声经典"],
      ["28720982", "卖布头", "相声经典"],
      ["28720964", "批三国", "相声经典"],
      ["28720957", "文王卦签", "相声经典"],
      ["101530", "贼说话", "相声经典"],
      ["28720978", "捉放曹", "相声经典"],
      ["101564", "抬杠", "相声经典"],
      ["28720989", "猜谜语", "相声经典"],
      ["101518", "一贯道", "相声经典"],
      ["28720990", "卖包子", "相声经典"],
      ["101510", "猜字", "相声经典"],
      ["28720979", "阴阳五行", "相声经典"],
      ["28720994", "离婚前奏曲", "相声经典"],
      ["28720968", "追韩信", "相声经典"],
      ["28720965", "戏剧杂谈", "相声经典"],
      ["28720975", "买佛龛", "相声经典"],
      ["28720966", "文昭关", "相声经典"],
      ["28720988", "妙手成患", "相声经典"],
      ["28720980", "跳舞迷", "相声经典"],
      ["28720983", "规矩套子", "相声经典"],
      ["28720997", "不宜动土", "相声经典"],
      ["28720971", "学大鼓", "相声经典"],
      ["28720976", "阳平关", "相声经典"],
      ["28720967", "学越剧", "相声经典"],
      ["28720991", "三棒鼓", "相声经典"],
      ["28720996", "戏迷", "相声经典"],
      ["28720974", "串调", "相声经典"],
      ["28258277", "歪批三国", "相声经典"],
      ["28258278", "说字", "相声经典"],
      ["28258280", "八扇屏", "相声经典"],
      ["28258282", "当行论", "相声经典"],
      ["28258281", "批聊斋", "相声经典"],
      ["28258283", "画扇面儿", "相声经典"],
      ["137328", "夜来麻将声", "相声经典"],
      ["137329", "白事会", "相声经典"],
      ["137331", "打灯谜", "相声经典"],
    ] },
    { key: "c442talk", name: "开讲啦·名家演讲集", mark: "讲", server: "netease", kind: "course", tier: "shard",
      desc: "杨振宁莫言 · 科比 · 俞敏洪等 36 讲", ids: [
      ["28695376", "徐小平-出发,什么时候都不晚", "开讲啦"],
      ["28695400", "毕淑敏-别给人生留遗憾", "开讲啦"],
      ["28695380", "吴晓波-我懂你的焦虑", "开讲啦"],
      ["28695370", "陈可辛-你被改变了吗-", "开讲啦"],
      ["28695366", "沙祖康-做独一无二的自己", "开讲啦"],
      ["28695371", "杨振宁&莫言&范曾-科学与文学的对话", "开讲啦"],
      ["28695379", "文章-越幸运 越努力!", "开讲啦"],
      ["28695398", "科比-如果你永不畏惧", "开讲啦"],
      ["28695353", "陈一冰-人生总有不完美", "开讲啦"],
      ["28695351", "黄怒波-苦难是一种财富", "开讲啦"],
      ["28695350", "俞敏洪-相信奋斗的力量", "开讲啦"],
      ["28695343", "杨利伟-与责任对话", "开讲啦"],
      ["28695339", "冯仑-理想丰满", "开讲啦"],
      ["28695341", "朗朗-指尖上的青春", "开讲啦"],
      ["28695337", "陈坤-人生路莫慌张", "开讲啦"],
      ["28695392", "李健-时间会为你证明", "开讲啦"],
      ["28695345", "赵启正-我向世界说明中国", "开讲啦"],
      ["28695349", "李昌钰-不可能的可能", "开讲啦"],
      ["28695347", "冯小刚-温故知幸福", "开讲啦"],
      ["28695377", "李连杰-人生就是一场寻找", "开讲啦"],
      ["28695363", "王健林-再坚持一会儿", "开讲啦"],
      ["28695344", "葛剑雄-读书永无毕业", "开讲啦"],
      ["28695342", "王潮歌-那么,我是谁-", "开讲啦"],
      ["28695372", "王伟忠-创意要感谢经历", "开讲啦"],
      ["28695385", "赖声川-走别人不走的路", "开讲啦"],
      ["28695346", "王石-坚持与放下", "开讲啦"],
      ["28695386", "董明珠-对自己狠一点!", "开讲啦"],
      ["28695348", "成龙-没人能替你奋斗", "开讲啦"],
      ["28727490", "马道成功-创业教父马云的经营哲学", "开讲啦"],
      ["28727489", "马道成功-创业教父马云的经营哲学", "开讲啦"],
      ["28727485", "马道成功-创业教父马云的经营哲学", "开讲啦"],
      ["28727487", "马道成功-创业教父马云的经营哲学", "开讲啦"],
      ["28727488", "马道成功-创业教父马云的经营哲学", "开讲啦"],
      ["28727491", "马道成功-创业教父马云的经营哲学", "开讲啦"],
      ["28727486", "马道成功-创业教父马云的经营哲学", "开讲啦"],
      ["28727492", "马道成功-创业教父马云的经营哲学", "开讲啦"],
    ] },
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
    prog: "mdv3_prog_v16", intro: "mdv3_intro_v17",
    lrcOff: "mdv4_lrcoff_v1",
    custom: "mdv4_custom_v1"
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
    lrcOffMap: store.get(LS.lrcOff, {}),
    lrcOff: 0,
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

  /* 4.43 我的导入数据层：在线直链/RSS 持久化，本地文件仅会话 */
  const CUSTOM_KEY = "custom443";
  const CUSTOM_PL = { key: CUSTOM_KEY, name: "我的导入·链接与播客", mark: "导", server: "custom", kind: "book", tier: "shard", desc: "直链 · 播客RSS · 本地文件" };
  function customRead() { try { const a = store.get(LS.custom, []); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function customWrite(a) { store.set(LS.custom, a); try { memCache.delete(CUSTOM_KEY); } catch (e) {} }
  function customToTrack(x) { return { id: x.id, server: "custom", name: x.name, artist: x.artist || "我的导入", url: x.url, direct: true, dur: x.dur || 0 }; }
  function customTracks() { return customRead().map(customToTrack); }
  ALL.push(CUSTOM_PL);

  async function loadPlaylist(pl, force) {
    if (!force && memCache.has(pl.key)) return memCache.get(pl.key);
    if (!force && pendingLoad.has(pl.key)) return pendingLoad.get(pl.key);
    const job = (async () => {
    if (Array.isArray(pl.ids) && pl.ids.length) {
      const localItems = pl.ids.map(x => ({
        id: String(x[0]), server: "netease", name: x[1], artist: x[2] || "德云社名家"
      }));
      memCache.set(pl.key, localItems);
      return localItems;
    }
    if (pl.key === CUSTOM_KEY) {
      const customItems = customTracks();
      memCache.set(CUSTOM_KEY, customItems);
      return customItems;
    }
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
    const homeKeys = ["gd435", "xs436", "xs442", "c435x1", "c415x2", "c417x0", "c415p1", "c417p0", "bk4", "c417b1", "c442talk"];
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
    try { xsRow.appendChild(lgHomeCard()); } catch (e) {}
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
    showView("list");{const _ld=$("#listDl"),_fv=$("#listFav");if(_ld)_ld.style.display="";if(_fv)_fv.style.display="";}
    S.curList = pl;
    resetListTools();
    $("#listName").textContent = pl.name;
    $("#listMeta").textContent = "加载中…";
    $("#listCover").innerHTML = "";
    $("#listTracks").innerHTML = '<p class="empty">正在拉取曲目…</p>';
    syncPlFavBtn(pl);
    const list = await safeLoad(pl);
    if (!list.length) {
      if (pl.key === CUSTOM_KEY) {
        $("#listMeta").textContent = "0 条";
        $("#listTracks").innerHTML = '<p class="empty">还没有导入音频。<br>支持批量直链、播客 RSS 与本地文件。</p><div class="imp-empty-cta"><button class="pill-btn solid" id="impEmptyBtn" type="button">去导入</button></div>';
        const eb = $("#impEmptyBtn");
        if (eb) eb.addEventListener("click", () => { const ob = $("#importOpen"); if (ob) ob.click(); });
      } else {
        $("#listMeta").textContent = "没有拉到曲目";
        $("#listTracks").innerHTML = '<p class="empty">这个歌单暂时拉不到，回上一页再试一次。</p>';
      }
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
    showView("list");{const _ld=$("#listDl"),_fv=$("#listFav");if(_ld)_ld.style.display="";if(_fv)_fv.style.display="";}
    S.curList = pl;
    resetListTools();
    $("#listName").textContent = pl.name;
    $("#listMeta").textContent = "共 " + list.length + " 首";
    const _desc = $("#listDesc");
    if (_desc) {
      if (pl.lgDesc) { _desc.textContent = pl.lgDesc; _desc.hidden = false; }
      else { _desc.textContent = ""; _desc.hidden = true; }
    }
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
  "c418b0": 12959,
  "c435x1": 53170,
  "c435x2": 381602,
  "c435x3": 488034,
  "c435x4": 326909,
  "gd435": 2000000,
  "xs436": 1000000
};
  const AUDIO_YUE = new Set(["c417x0"]);
  const AUDIO_PIN = new Set(["gd435", "xs436", "xs442", "c442talk", "custom443"]); // 4.35/4.36 内置连播池置顶
  const AUDIO_KINDS = ["xs", "ps", "book", "course", "pod"];
  const AUDIO_KIND_LABEL = { xs: "相声", ps: "评书", book: "图书", course: "课堂", pod: "播客" };
  const PL_KIND_LABEL = Object.assign(
    { rank: "榜单", cat: "歌单", artist: "歌手" }, AUDIO_KIND_LABEL);
  function plKindLabel(p) { return (p && (p.cat || PL_KIND_LABEL[p.kind])) || "歌单"; }
  const SEG_NAME = {
    xs:     { unit: "段", head: "全部段子", sub: "郭德纲于谦 · 德云社岳云鹏 · 侯宝林等名家" },
    ps:     { unit: "回", head: "全部评书", sub: "袁阔成 · 单田芳 · 刘兰芳 · 连丽如等名家" },
    book:   { unit: "集", head: "全部图书", sub: "神医嫡女 · 鬼吹灯 · 盗墓悬疑 · 名著历史" },
    course: { unit: "讲", head: "全部演讲与课堂", sub: "名人演讲 · 访谈分享 · 国学哲学 · 创业" },
    pod:    { unit: "期", head: "全部节目", sub: "深夜电台 · 故事杂谈" }
  };
  function kindByCtx() {
    const k = S.ctxKey;
    if (!k) return "";
    if (String(k).indexOf("lg:") === 0) return S.lgKind || "ps";
    const p = ALL.find(x => x.key === k || ("id:" + x.id) === k);
    return p ? p.kind : "";
  }

  function switchXspSeg(seg) {
    xspSeg = seg;
    $$("#xspSeg .seg").forEach(b => b.classList.toggle("is-on", b.dataset.seg === seg));
    $("#xsTracks").innerHTML = "";
    renderXsp();
  }

  // 4.25 传奇书场按类融入有声页：相声/评书/图书 顶部横滑专区
  const LG_RAIL_MAP = {
    xs: { t: "crosstalk", title: "传奇书场 · 相声名家" },
    ps: { t: "storytelling", title: "传奇书场 · 名家评书" },
    book: { t: "audiobooks", title: "传奇书场 · 有声小说" }
  };
  function renderLgRail(xseg) {
    const wrap = $("#lgRailWrap");
    if (!wrap) return;
    const cfg = LG_RAIL_MAP[xseg];
    if (!cfg) { wrap.hidden = true; return; }
    const sg = LG.cat.sg;
    const sameType = (LG.cat.albums || []).filter(a => {
      if (a.t !== cfg.t) return false;
      // 评书 tab 顶部 hero 已主推三国，横滑里去重
      if (cfg.t === "storytelling" && sg && a.i === sg.i) return false;
      return true;
    });
    // 4.38：已内置分集的优先；不足用高播放专辑在线补足（点开按需拉全部回目）
    const hasEps = a => { const fi0 = lgFull(a.i); return !!(fi0 && fi0.e && fi0.e.length); };
    const built = sameType.filter(hasEps).sort((a, b) => (b.v || 0) - (a.v || 0));
    const builtIds = new Set(built.map(a => a.i));
    const online = sameType.filter(a => !builtIds.has(a.i)).sort((a, b) => (b.v || 0) - (a.v || 0));
    let list = built.concat(online).slice(0, 12);
    wrap.hidden = false;
    const title = $("#lgRailTitle");
    if (title) title.textContent = cfg.title;
    const box = $("#lgRail");
    if (!box) return;
    box.innerHTML = "";
    const liveSt = (typeof RDO_STATIONS !== "undefined" && RDO_STATIONS.find(s => s.id === "ahps")) || null;
    if (liveSt) {
      const lc = el("button", "xs-card");
      lc.type = "button";
      lc.appendChild(el("span", "xs-cover is-ph", "直"));
      lc.appendChild(el("p", "xs-name", "相声评书直播"));
      lc.appendChild(el("p", "xs-tip is-cont", "24小时 · 评书小说广播"));
      lc.addEventListener("click", () => {
        try { showView("radio"); } catch (_) {}
        try { rdoSetQueue(RDO_STATIONS, liveSt.id); } catch (_) {}
        rdoSelect(liveSt, "radio");
      });
      box.appendChild(lc);
    }
    list.forEach(a => {
      const fi = lgFull(a.i);
      let cont = null;
      try {
        const pp = S.prog && S.prog["lg:" + a.i];
        if (pp && pp.pos > 5 && !(pp.dur > 30 && pp.pos > pp.dur - 8)) cont = pp;
      } catch (_) {}
      const c = el("button", "xs-card");
      c.type = "button";
      const cover = el("span", "xs-cover");
      cover.style.overflow = "hidden";
      const img = document.createElement("img");
      img.loading = "lazy";
      img.src = lgPic(a.p);
      img.alt = "";
      img.addEventListener("error", () => {
        img.remove();
        cover.classList.add("is-ph");
        cover.textContent = (a.n || "书").slice(0, 1);
      });
      cover.appendChild(img);
      c.appendChild(cover);
      c.appendChild(el("p", "xs-name", a.n));
      let tip;
      if (cont) tip = "继续 · " + (cont.name || "接着听");
      else {
        const eps = fi && fi.e && fi.e.length ? fi.e.length : 0;
        tip = [fi && fi.a ? fi.a : "", eps ? eps + "集" : ""].filter(Boolean).join(" · ") || "点开加载全部回目";
      }
      c.appendChild(el("p", "xs-tip" + (cont ? " is-cont" : ""), tip));
      c.addEventListener("click", () => openLegendAlbum(a.i));
      box.appendChild(c);
    });
  }

  async function renderXsp() {
    const seg = xspSeg;
    const token = ++xspToken;
    const meta = SEG_NAME[seg] || SEG_NAME.xs;
    const grid = $("#xsGrid");
    renderLgRail(seg);
    const list = ALL.filter(x => x.kind === seg).sort((a, b) => {
      const ya = AUDIO_YUE.has(a.key) ? 1 : 0, yb = AUDIO_YUE.has(b.key) ? 1 : 0;
      const pa = AUDIO_PIN.has(a.key) ? 0 : 1, pb = AUDIO_PIN.has(b.key) ? 0 : 1;
      if (pa !== pb) return pa - pb;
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


  /* ================= 传奇书场音源（4.23） ================= */
  const LG_BOOT = {"types":[{"a":"music","n":"音乐"},{"a":"audiobooks","n":"小说"},{"a":"storytelling","n":"评书"},{"a":"crosstalk","n":"相声"}],"albums":[{"i":"9d040570-1b2b-442c-b38d-08eb14e0787e","n":"月光","p":"/storage/20240915/Uw2gTzqsGE5JLI7CFiuJf5QfPmrvYaTvouTJjwa9.jpg","v":1190,"t":"music"},{"i":"9d040885-9bf3-4341-80ef-06eaf7d96322","n":"如愿","p":"/storage/20240915/fd4o1gJZIv6BC3mCvjLVcaRt1rN8jspeQUFld7KR.jpg","v":1113,"t":"music"},{"i":"9d34f8e3-0558-49a0-82c6-37f855b6cbc2","n":"香水有毒","p":"/storage/20241009/Gk2V7jqSw2kv8Dbp70zCnhmTcQBENv0WD7brufCM.jpg","v":991,"t":"music"},{"i":"9d0c8fd3-7b8c-45c8-999b-18f2901e1198","n":"梦醒时分","p":"/storage/20240919/GE4OgIGkE9cHnn9uS1GRRXthVpuNJFGiJBDU4EAS.jpg","v":977,"t":"music"},{"i":"9d00b0bc-5e41-442d-b766-ee93e51a9f04","n":"后来","p":"/storage/20240913/LIYrdpD0ws4MCtJPMlO8VxaJBnfWjV7Rktj9EgQL.jpg","v":966,"t":"music"},{"i":"9d06126a-1ad9-4989-bf9c-90b49b76cbf9","n":"我的未来不是梦","p":"/storage/20240916/stLA5iyBYIAZ10jcFHVjJErorjPjtZtCmlwfhxzk.jpg","v":938,"t":"music"},{"i":"9d0402b6-c6ec-45eb-b941-2baaea2f9730","n":"左手指月","p":"/storage/20240915/7Ii5CsRUpvsIMOgBBle2CqQ0h0MyOD3P9dgzdroo.jpg","v":861,"t":"music"},{"i":"9de25b80-cf99-4438-ae5e-00e85faa75ae","n":"白狐","p":"/storage/20250103/p5lhn6QZGd2zqHOiOQMvWPHSccYUsQeetWRbRzBg.jpg","v":858,"t":"music"},{"i":"9d16b3e6-6cd7-4481-b7f8-9765edfb706e","n":"谢谢你","p":"/storage/20240924/L66TXENo3nplVK6O0uStOSEmDa296rGgvKa3hYGh.jpg","v":821,"t":"music"},{"i":"9e54e9eb-1eb9-4b8e-809f-cf10922672ca","n":"特别的人","p":"/storage/20250301/GzdkuEk1BXsMJvXPrT2UfdY0Hf3lAVaOzdIHhg93.jpg","v":821,"t":"music"},{"i":"9d3c52e4-a59c-4674-8996-b5ad0dcbbe03","n":"静夜思","p":"/storage/20241013/TqZ9kMWOgYDKCmaJyjiEm40CxhEX9ZjdUUchBpaI.jpg","v":808,"t":"music"},{"i":"9d0c9e17-082e-4c09-b182-0fe0018bcc58","n":"我是不是该安静的走开","p":"/storage/20240919/C0SEryEFrHdSqGryTqr7deWOGhh4nhePwcKpkbK2.jpg","v":802,"t":"music"},{"i":"9d043079-f903-4784-901d-4f89f1c33d23","n":"大海","p":"/storage/20240915/MDihULcZApfMJVMOlVGpfBRX0bgT02y4BYsUvcqw.jpg","v":776,"t":"music"},{"i":"9d040f5c-17f9-4d2f-b162-05fd725014e4","n":"忐忑","p":"/storage/20240915/NJxpPCCJA5tHCIHUdrq4FdYelQJSMHhnJoAoZXce.jpg","v":766,"t":"music"},{"i":"9d04fe31-6639-4bc5-95f9-4d0b4431da28","n":"千千阕歌","p":"/storage/20240915/TAmq0EtUU2i3low1J7Xu1FotrbtICGNkvAnQG8FD.jpg","v":765,"t":"music"},{"i":"9cfeac76-dc46-4fb2-823a-5b6729c2da02","n":"罗刹海市","p":"/storage/20240912/3PD32jsKpYjf6wmlyM7Df8y3buX5ksKyIyVonUZ3.jpg","v":748,"t":"music"},{"i":"9d16c58a-88ac-4d75-b1d9-65b86f421b4e","n":"翩翩","p":"/storage/20240924/TeAR9MQomyEta48QanEWBmRhNOO79iASjccUSNUv.jpg","v":744,"t":"music"},{"i":"9d04a16c-b479-46db-9c30-d4b995eef022","n":"星星点灯","p":"/storage/20240915/AjuXsqG37xWEdwFYdp9u4onfR2BEqoAefP3GLIFH.jpg","v":734,"t":"music"},{"i":"9d05fd58-e045-4563-b56b-da4c529c62b5","n":"为爱痴狂","p":"/storage/20240916/R63bJ9dewiDnrQeUFEeiAJcKY0bLCOcnn0UToWQj.jpg","v":724,"t":"music"},{"i":"9d04cd9f-8eef-40ab-9d94-946233bf3cc2","n":"大约在冬季","p":"/storage/20240915/gtnkG1y06GeOah8sbBBY5c0Cr1aTjGz2Qa96ceP6.jpg","v":719,"t":"music"},{"i":"9d040b2a-55d1-4dee-a16a-17462b303ab9","n":"难念的经","p":"/storage/20240915/NlZxSCNMWSLUpsIC9zj7GdsJzt1pmTwg29vaPn6h.jpg","v":694,"t":"music"},{"i":"9d042504-995b-4999-9ccd-9a19e65c17bb","n":"忘情水","p":"/storage/20240915/w9bJeppxkNZRJb4lVQbryz6DmPlCx12c1LIAEjuB.jpg","v":693,"t":"music"},{"i":"9d04c80c-a232-4591-ba34-3032e954b1b7","n":"爱如潮水","p":"/storage/20240915/mwwUqUyRcYFyW0NUmnuftoEjvH4TrWNbQjYZ76Ny.jpg","v":683,"t":"music"},{"i":"9d16c7a9-4bdd-4972-8fa8-6dfb637d43b2","n":"珠儿","p":"/storage/20240924/9Aw9gW6AceFKLW3AVakjongTArbm8dv4AIyMSinh.jpg","v":661,"t":"music"},{"i":"9d060122-ec48-4860-a746-01395d437654","n":"阳光总在风雨后","p":"/storage/20240916/fhuRJQYcMvvd0JrRVNz21EpJfoVqkGOKbCT32lnA.jpg","v":644,"t":"music"},{"i":"9d0604f3-e0d2-42cf-b331-ff1b17ba80f5","n":"城里的月光","p":"/storage/20240916/1uzTMJyV3vBuaCZSqrcaRzx95MLpkFmipMGcSOnt.jpg","v":593,"t":"music"},{"i":"9d00cb8d-7ef3-4df7-a6dc-d675ec109f37","n":"凉凉","p":"/storage/20240913/ZOwVmySRO0ez9BlOsxh74JC5k7VqM692lYWTfHbk.jpg","v":589,"t":"music"},{"i":"9d0cc014-b9d5-4c11-9f4e-879eb2a3c3db","n":"后海酒吧","p":"/storage/20240919/WACfdwujecyn7RmKcauki7bHZq10IiO5GENN7M8U.jpg","v":576,"t":"music"},{"i":"9d049357-a705-4bc7-aeeb-800c02a894f1","n":"传奇","p":"/storage/20240915/OkQCOSWh9z2TNKqz4riN36jANDMXwQJqDOXSfR90.jpg","v":572,"t":"music"},{"i":"9dbb1fd6-0930-45b1-9a65-0ef30ba1794e","n":"大东北我的家乡","p":"/storage/20241215/DOllTVun0CBEBBr2aFBB5u4SaNjUZmjHkXXxGLMv.jpg","v":564,"t":"music"},{"i":"9d041ea9-7f55-4b21-a74b-8c1454c664e3","n":"青藏高原","p":"/storage/20240915/Ve5r9XKNxSSbxrnupdKi6mFa3f3lS3KFk9qQb4k4.jpg","v":561,"t":"music"},{"i":"9d16b96f-6b76-474f-bc2c-0b0b6cb7e707","n":"永远的兄弟","p":"/storage/20240924/OZqqdp6ybyhoazka741eRd3rfrtK6tHozXSgzV2R.jpg","v":552,"t":"music"},{"i":"9d34fdee-8787-48dc-8940-a094202df491","n":"命中有你","p":"/storage/20241009/40erRwv3IFHVeamP5OYYeOE0QiTLgyJumPd5VQPY.jpg","v":512,"t":"music"},{"i":"9d16a54f-52bc-41fb-8d99-62821cbda100","n":"2002年的第一场雪","p":"/storage/20240924/bDx5AoYEcbEiz2PiiEgabLj9hqLXul8unH3VtEdH.jpg","v":508,"t":"music"},{"i":"9d0cacaf-b6e3-4b9d-a70a-89d851fd05e7","n":"我想有个家","p":"/storage/20240919/GYVntBj7bHjBcU7nrEd1WGvDsLzQJNXGZdrEjYVD.jpg","v":489,"t":"music"},{"i":"9d16a95c-148f-4235-8763-5bb40e7b5e29","n":"西海情歌","p":"/storage/20240924/jnJEiNApOt7ih4m4cHma5WJPwZToCspyedL0EnE4.jpg","v":484,"t":"music"},{"i":"9d081de2-0187-4b76-b79c-0cd1d141604d","n":"但愿人长久","p":"/storage/20240917/BTIerRM6HlY1Z7JLEumcSNVVtIef2cJmyNWVP6UX.jpg","v":470,"t":"music"},{"i":"9e84ce59-8618-4804-bd98-63927fe35047","n":"突然的自我","p":"/storage/20250325/ar0J5ODUpDrD8m1cXM1ZaXnWnXYbols84OX3qy3Z.jpg","v":465,"t":"music"},{"i":"9d0c996a-6064-41a9-af95-ed641a089990","n":"一场游戏一场梦","p":"/storage/20240919/R1u43MT4vgJWW6gAOs4X1ILt7Fmu7SuPUTRqQsKG.jpg","v":454,"t":"music"},{"i":"9d030216-904f-46e6-aa08-c5b3143b1060","n":"青花瓷","p":"/storage/20240914/paYiRyaOosWRSWjXT4tZxAoZmEBJ2eSQZd8TYoOs.jpg","v":448,"t":"music"},{"i":"9d05f881-ce0b-471f-b742-998d8e18ab32","n":"我愿意","p":"/storage/20240916/DP4G9FkBz0e3IcNn2F6FPyY6nMvcagwKh8hBV03Q.jpg","v":447,"t":"music"},{"i":"9e8b026b-76db-4961-bd76-4827f34629bc","n":"平凡日子里的挣扎","p":"/storage/20250328/U9mPxwwK90fbOXyT18WeaIjZPAwSM3Rc9E0OYc2j.jpg","v":387,"t":"music"},{"i":"9d16b0d2-9e2c-4d5e-ade9-f19fcd9e58f5","n":"披着羊皮的狼","p":"/storage/20240924/HAlshNxZPYqJZQPog77LxgQ4u0l2H32ErqdLtWlt.jpg","v":372,"t":"music"},{"i":"9d05f5c5-358c-4b6e-896c-9c3aab6f3edd","n":"容易受伤的女人","p":"/storage/20240916/b6tBGT7Xa3ftukZ1eH2REknEAciyyStcjVWpaAWA.jpg","v":370,"t":"music"},{"i":"9d060d04-24df-4e06-a2be-2ac05c2c1368","n":"一路上有你","p":"/storage/20240916/MsMk5yoetGjf1fmj91EvkLn2Cp6lRA57cL17Mblu.jpg","v":366,"t":"music"},{"i":"9d0ca38b-80e8-4f95-8c12-bec66cd01fa5","n":"笨小孩","p":"/storage/20240919/Al4PE0UTeUeZTwRGbKA88bll6lN5SkGGOr7JWfQu.jpg","v":365,"t":"music"},{"i":"9e0a31cc-24c0-4aaa-bccd-cfc539009052","n":"原来你也在这里","p":"/storage/20250123/WbqORpLrxxXtrjrVIOm8ytNsc1ALXED2oJGtcHMj.jpg","v":363,"t":"music"},{"i":"9d16ac8f-a8a6-467a-9ef6-236b09e5b9ef","n":"冲动的惩罚","p":"/storage/20240924/lW3ZMz7xVCsxh151r3Ivomeb6ygdrc1SVPWsmHWh.jpg","v":357,"t":"music"},{"i":"9d042976-cf3e-4791-a073-13ee91020195","n":"海阔天空","p":"/storage/20240915/rNcnFA68yqXszeQURr1q4TQR4uk0pfJECOqcvwTb.jpg","v":326,"t":"music"},{"i":"9d04caaa-ac47-4562-acac-b0ec8d6dfec7","n":"挪威的森林","p":"/storage/20240915/uvijvbTE6imD23y6Pwyu5IDDQMm1uIp69UPIkVxf.jpg","v":319,"t":"music"},{"i":"9d05035d-c720-4b36-bd3e-00cfc3a812ce","n":"童年","p":"/storage/20240915/PV5LodBHtQannEr7wMs7IGkvTy1ufSCWRd3ytUrI.jpg","v":314,"t":"music"},{"i":"9e3e66f1-7c27-4762-b9c5-f559e0f49772","n":"太想念","p":"/storage/20250218/SW0MS3Jfc8TpZpH6Pa3DhY8bXHrGPGXpz7twLehp.jpg","v":312,"t":"music"},{"i":"9d0c4542-2da1-4495-a2e8-1cf29b80f824","n":"爱的代价","p":"/storage/20240919/v3QPHAB7zLZYZ2azXxXZLaPWZC4Q56irivhKjvx6.jpg","v":304,"t":"music"},{"i":"9d16b755-c939-41d2-b835-a478af72bbe2","n":"喀什噶尔胡杨","p":"/storage/20240924/a7mFnWHrB5Q7Prt77fEk80x2emG5mfsSDhfpySzU.jpg","v":289,"t":"music"},{"i":"9d03f3d8-d681-4be9-8a72-68ab8e722ed3","n":"天堂","p":"/storage/20240915/aATHXXnaIsVRxqoumP4EGJosVqTHvaFn4MKbxYXh.jpg","v":280,"t":"music"},{"i":"9d049628-673c-4375-afa9-00dcd06ee38d","n":"红豆","p":"/storage/20240915/LSegZG8UOrNnJ13jwXqvMVJp3V9UHhhetYdrISGk.jpg","v":280,"t":"music"},{"i":"9d16bbd6-bb6f-4e13-8e92-cb5794194536","n":"手心里的温柔","p":"/storage/20240924/2bRvAEL1GssCByyFtFppbA5n7wauHSidhvJbEeuT.jpg","v":278,"t":"music"},{"i":"9e467cc3-b968-4ff4-bd5d-a7cf753e6659","n":"当爱已成往事","p":"/storage/20250222/Oua3awubdz4mZjd4igsO7AgNbQL1lJ85Xk24JDOB.jpg","v":276,"t":"music"},{"i":"9d3c4d05-4633-4879-8ed7-f9613947c735","n":"法海你不懂爱","p":"/storage/20241013/QV8yMvHx7rCjVCQ8PKzKjFO6UCIna6JezCI2pQ5h.jpg","v":261,"t":"music"},{"i":"9d0caa62-cb1c-44f0-b30e-3d56e733df4e","n":"狼","p":"/storage/20240919/d5fivA8juu3v6De8Lb84XwujYY1esymupKSnmA7S.jpg","v":258,"t":"music"},{"i":"9d0ca582-5df5-49f7-9abb-c3f1182a6026","n":"让我欢喜让我忧","p":"/storage/20240919/7j2lFnceGnJwsrIjSf3NpPqMw7LYgHoJdFhDVvLL.jpg","v":254,"t":"music"},{"i":"9d04a3e0-ccef-4eba-8676-1880defd0c0f","n":"浪人情歌","p":"/storage/20240915/yJa2K9ofoQBH69tz2ncTohxo2DUnEZno5ISBG19K.jpg","v":253,"t":"music"},{"i":"9d05efc6-679d-47ee-879e-8d4b0a5ceb1e","n":"你怎么舍得我难过","p":"/storage/20240916/jwsHmdHGFjeE0VgiSbAPtyN64l9MpWDCjgWKktEK.jpg","v":251,"t":"music"},{"i":"9e54f3c2-2f07-4413-8db3-acb01dfe7542","n":"爱爱爱","p":"/storage/20250301/gVZBqKuIRBhp95amSAUaVSfZkxd8Kxzoky7SrVa7.jpg","v":249,"t":"music"},{"i":"9d0498de-383f-43c3-b55f-1458df28bbe1","n":"吻别","p":"/storage/20240915/0gA7wLTbWXV4FtkCrAL2dotxHyoe2PJxEoJR3cpE.jpg","v":245,"t":"music"},{"i":"9d049bdc-93ae-4670-afd9-99b569ab239a","n":"明天你是否依然爱我","p":"/storage/20240915/Z2CxiPI4OqePBnVXyhuwdbqjcxbVIoHRknXBPjv3.jpg","v":241,"t":"music"},{"i":"9e4af824-69ba-4625-a325-cca8fd134758","n":"酒杯里的泪","p":"/storage/20250224/zA5zlEMmXyGzbq15tjiWlDQZNaLLqXFaHcRrCPiC.jpg","v":241,"t":"music"},{"i":"9d16bde9-3588-49ac-ac90-d4f936bdf65c","n":"花妖","p":"/storage/20240924/nIv208jo0bI4eC2OTeTCLtxO5cUrpVTwCzplFgPd.jpg","v":240,"t":"music"},{"i":"9d03eec7-db2d-4a00-920f-9346b97115ac","n":"刀剑如梦","p":"/storage/20240915/iIGzzF1zlTrZxZl6APMlXWJuJreTJzsL6lvodxcZ.jpg","v":231,"t":"music"},{"i":"9d0ca871-fcee-4ef2-9ea8-7adf7604d8ce","n":"花心","p":"/storage/20240919/hD1ZeVdHaH9w32Jn5FxCXPXv5tWDIg8c9XjKRUn9.jpg","v":231,"t":"music"},{"i":"9d042dec-f683-4151-8a95-b6770fadd8b7","n":"再回首","p":"/storage/20240915/E3QhfxUt95YpgMWgb40CWrESEvnUMeDg7Dmigm6t.jpg","v":230,"t":"music"},{"i":"9d0c8a0b-b1e1-42c9-93d9-61ea6887ba5d","n":"至少还有你","p":"/storage/20240919/bWRhlArSwRt5x65DmnzNB4yeTj9t8elLkbC1POmT.jpg","v":230,"t":"music"},{"i":"9d0cceee-5ae3-41e9-b69c-d13ae472645b","n":"红枣树","p":"/storage/20240919/nSGz48r3r9dcT9onig6nx7SlZkT2qWoNMfvIbfpc.jpg","v":229,"t":"music"},{"i":"9d061d4a-0078-46d1-8ab5-db4fdb7cb371","n":"晚秋","p":"/storage/20240916/rcGFqGGctx1mOIQSAqAGISAT72Dkvwp3QhCkHXlU.jpg","v":224,"t":"music"},{"i":"9d3c4f7e-bce1-4281-afbe-f161c0722d71","n":"金箍棒","p":"/storage/20241013/MhDSZzAXcy5Dnnt7tlv4XH86O3nMqELLU3vUhNrt.jpg","v":222,"t":"music"},{"i":"9d05fb01-4f0d-41c6-a5ed-2f31ff47efd2","n":"千纸鹤","p":"/storage/20240916/oKdW9G5tvixdGkmADIefOLzXurzWWh01HVtHPuHB.jpg","v":213,"t":"music"},{"i":"9e54e6bc-1ca7-450b-bbff-411f26f7a3d2","n":"三人游","p":"/storage/20250301/YZhsLt32x7shf53SMG2D6gfNO9MC0UHkC00cgVtX.jpg","v":208,"t":"music"},{"i":"9d0c491d-f574-4873-b648-ebbdf4cfd030","n":"沧海一声笑","p":"/storage/20240919/a9DlKrlXFzI6nwwHaEWWU11hfYyBfNHjxhdAXBlm.jpg","v":206,"t":"music"},{"i":"9d0c8d01-641e-4fef-a2a5-48fa9ae2a217","n":"无地自容","p":"/storage/20240919/pzMLUmidEfhHhpxHEwU7PNaXsVK9hof60lhGs5dm.jpg","v":197,"t":"music"},{"i":"9e3e4570-d940-467d-9b3d-36beb7f211a6","n":"小小","p":"/storage/20250218/W8FpoMWrdS25McMv8NUqLbo3J0K7ko0UYLEPqRob.jpg","v":190,"t":"music"},{"i":"9d0c422e-3d12-4e09-bd44-ee76a3f14b4a","n":"男儿当自强","p":"/storage/20240919/FPzy05V32MOjfU0I7yBn1gCTLxYAIGFZQbwmzUQt.jpg","v":188,"t":"music"},{"i":"9de254f0-fde8-4d81-bc0c-2f2004849bbc","n":"求佛","p":"/storage/20250103/CYSHkHHTxCYJy6fz2mundnleafNdAGhpfZsx23Aj.jpg","v":183,"t":"music"},{"i":"9e54f93d-558f-45db-a410-632043a70552","n":"红豆 (方大同)","p":"/storage/20250301/lN1XHSpZSvwOkJDPS0F1grtuC2gyTqwBNdN4U2Cq.jpg","v":182,"t":"music"},{"i":"9d041c1e-bbdf-4324-973b-7562bfb6b1fe","n":"拯救","p":"/storage/20240915/Vs0pF5MUcRUrN4ekWkvOdQ0slVt15vblLCVKXKTG.jpg","v":181,"t":"music"},{"i":"9e3e5c2b-9fdc-40e8-a080-b1bb3fd3c35a","n":"暧昧","p":"/storage/20250218/X5D7dNdyOFFDKvoXnOfk6tC4bMQcUG2wvnfwgUXa.jpg","v":179,"t":"music"},{"i":"9d40fde0-0907-423d-90b8-7eba6dbe4112","n":"凡人歌","p":"/storage/20241015/W3j4borjhnbfpAFDj4VZFYMGOjMvVPwVHOpf2KQf.jpg","v":177,"t":"music"},{"i":"9daf1b77-f458-4567-9850-2fce76dfd242","n":"七月七日晴","p":"/storage/20241209/bPjfeVX6wgXfw8wPPDdyst44Sh93OjHcxx9pf4cw.jpg","v":177,"t":"music"},{"i":"9d0607f1-073e-48fc-9fd8-0001cbd5977e","n":"同桌的你","p":"/storage/20240916/gkhpyQjMJ0Y4nZ9jhbKLOWkzz7uRFUtTjdWsRIaY.jpg","v":176,"t":"music"},{"i":"9db2cefb-28da-4148-969e-5273c1a14584","n":"听闻远方有你","p":"/storage/20241211/fqkFOqEUfHIDrUUl8NGPE4Rw3o8YqEsex9AWKIuC.jpg","v":175,"t":"music"},{"i":"9e54f761-a177-4e69-9193-a0095d1043a9","n":"春风吹","p":"/storage/20250301/g8DF6rfza3Pk295zMkwkSsGpdQhpkglRIqkhB4Gs.jpg","v":170,"t":"music"},{"i":"9e3e635e-466c-447a-b426-26d3c1de16fb","n":"那年的情书","p":"/storage/20250218/TfUphYLWan1B40d6iRoVbnvlNRmCeD6dlxYKxqRG.jpg","v":168,"t":"music"},{"i":"9d0cc629-9b1a-4389-beff-bd2dcbb5a1d4","n":"酒醉的蝴蝶","p":"/storage/20240919/FpRGp891XRFQ0j4HTTlf1mX75FJihtgMCwqkYa5Y.jpg","v":159,"t":"music"},{"i":"9d0cc394-8446-4baf-9499-d00583d5865e","n":"老妹儿","p":"/storage/20240919/jTL2k0cSSFlQrZOOs2MA01IgeCkzTrNnMKGLTjZV.jpg","v":156,"t":"music"},{"i":"9e4c10dd-a257-49e6-934c-f6ede73eb247","n":"千万不能爱上你","p":"/storage/20250225/CzpJBuMZ1jhvV5MIWSWTTegW0FFsajVBCUqdcS0t.jpg","v":156,"t":"music"},{"i":"9e7929b9-a0b3-40ad-86a6-7cd910027991","n":"你永远不懂我","p":"/storage/20250319/QrqICgAjD3ApmJgBAH6if2HreOPFwFaXJLBNP7Vl.jpg","v":156,"t":"music"},{"i":"9e992937-3d9a-4017-b22d-24bb846bdb3e","n":"领悟","p":"/storage/20250404/svXoQhyXJFzBVHts0pZRR1lxiZ0ezoYAZOSdZPO3.jpg","v":154,"t":"music"},{"i":"9cfeeb5f-2906-4e7a-878f-832ccdfa22a4","n":"神医嫡女","p":"/storage/20240912/qG477wHWidB3fb3wqs0sYlo5YZl9sBjRvrh6RTXD.jpg","v":1955,"t":"audiobooks"},{"i":"9d1b0a5a-f5d8-483b-b13d-be4d934a38d6","n":"天医凤九","p":"/storage/20240926/wyXHU8DSHcO7NUEGjnTIHDxl9gWkKBv9z0ik0vPS.jpg","v":1579,"t":"audiobooks"},{"i":"9d1b0608-8099-44c7-bd02-6db7ca337da5","n":"神医毒妃","p":"/storage/20240926/fplRVwGuaylisEMLX7b2shQ8cMv7Nt6s25SmKBeh.jpg","v":1428,"t":"audiobooks"},{"i":"9d06ace2-0a53-41a7-a1fe-460b166951ed","n":"鬼吹灯1 精绝古城","p":"/storage/20240916/U5WUT8HxP84eDutZF3doqqvb68lnJAxD2yQ5hQOX.jpg","v":1252,"t":"audiobooks"},{"i":"9d06b6e7-faf7-447d-bdbd-7f315f7da075","n":"鬼吹灯2 龙岭迷窟","p":"/storage/20240916/A5T0NIJC7SqCgeckGwKEJsFhC8l6q4FZ1o9N6uhu.jpg","v":1235,"t":"audiobooks"},{"i":"9d1b0ee6-dfe3-4358-b07e-5bf9602f1eaa","n":"雪中悍刀行","p":"/storage/20240926/fJd00Q7tYsvGjcN2kho603wprgxNHdlvU1VjOv82.jpg","v":1167,"t":"audiobooks"},{"i":"9d11ffc3-9c12-4a15-999c-3ba6d84abd81","n":"盗墓笔记1 七星鲁王宫","p":"/storage/20240922/Jpoe7nn9Q8PuFtRv6Y6ArtdPwimBIeuDQ1pbrVqN.jpg","v":1162,"t":"audiobooks"},{"i":"9d89d6f0-fb2c-4b90-814a-a6a0fe581ca6","n":"天才小药妃","p":"/storage/20241120/pnaKZy1yJFtEvt8jIuI4VetKwQAbb9nzrLWQo5DA.jpg","v":1155,"t":"audiobooks"},{"i":"9d171ab9-d922-4ea2-9521-5af307628a70","n":"国色生香","p":"/storage/20240924/m2dnlQEdXlWQjgjSMc2vkf0Ok7N9ZOKc0GjKoyYq.jpg","v":1083,"t":"audiobooks"},{"i":"9d2f3cf2-4d59-4104-be6a-1156870313f6","n":"家有王妃初长成","p":"/storage/20241006/xpfNLFS8c7lQ1mu9rfZaWYiF9AumJEKmZ70iCbw7.jpg","v":1015,"t":"audiobooks"},{"i":"9d09cab4-a5f0-408a-89b9-6f9bc097ac62","n":"鬼吹灯续集1 圣泉寻踪","p":"/storage/20240918/hbUvFMoIhKP11FXTODF3eM1wEllKy3h302DIIN6K.jpg","v":872,"t":"audiobooks"},{"i":"9d06f86f-29e5-4350-a977-f6f098fb2496","n":"鬼吹灯8 巫峡棺山","p":"/storage/20240916/4fMV9aTixtiTeoLr70G6YBJLTPAX9xDSFP8dKYcO.jpg","v":841,"t":"audiobooks"},{"i":"9d226d8a-031c-47fa-bbf9-722e35e50169","n":"花颜策","p":"/storage/20240930/H8WOcQC2iT3kn0vdTQ6dheczGcU0Fmk2D5dNo5iY.jpg","v":778,"t":"audiobooks"},{"i":"9d06cdcd-8cce-413f-9205-9092ba9c7b0b","n":"鬼吹灯4 昆仑神宫","p":"/storage/20240916/QaHvxZr5nsqS1v6rl1UaB1YB97lTBs6s60zCvaW0.jpg","v":728,"t":"audiobooks"},{"i":"9d2f3ac2-2a08-4260-a311-a61ddbf957d3","n":"冷王毒宠医妃","p":"/storage/20241006/mdQohk1RpxaziavpwWWjRnHlZjlSgQEF8QPonFwi.jpg","v":720,"t":"audiobooks"},{"i":"9d121378-d306-4f40-90ab-6c6c617ed4d2","n":"盗墓笔记3 云顶天宫","p":"/storage/20240922/9SNLzxNsgOjmrJHfPLiwSE9Sc44ZULqztpoJ3blU.jpg","v":697,"t":"audiobooks"},{"i":"9d06bf1c-6265-4a56-bc0f-f77862ec4ff4","n":"鬼吹灯3 云南虫谷","p":"/storage/20240916/iNM2A2zyCccpZu7qKgrvi09L9RaEq46MOLYOLUTF.jpg","v":677,"t":"audiobooks"},{"i":"9d1210ef-829e-420f-bdf3-a66eedb48e02","n":"盗墓笔记2 秦岭神树","p":"/storage/20240922/uNNLhIf35Wxq8LnryNt7RkVeRH2IFQgCzMThMwqN.jpg","v":655,"t":"audiobooks"},{"i":"9d121fef-f7c3-4dca-a2c9-f79dd8a4fe51","n":"盗墓笔记8 大结局（上）","p":"/storage/20240922/zRTtWlGVjTym82QY2MJTimrKs3t6W4SU9tdZOoqs.jpg","v":534,"t":"audiobooks"},{"i":"9d1219ce-4211-4280-a650-cea793649fd5","n":"盗墓笔记6 阴山古楼","p":"/storage/20240922/Axj3uEWcASzgpHobCu65o8uz6BL2ibD2I8FyAstT.jpg","v":526,"t":"audiobooks"},{"i":"9d89d065-fa08-44dc-9464-555eb87332b7","n":"盛宠之嫡女医妃","p":"/storage/20241120/VhGQo5vx8nDxgFnq5ZEM5u1ujiiGdK6qYOYcNSd8.jpg","v":524,"t":"audiobooks"},{"i":"9d09d37a-0c2f-4877-84f8-739ba50c77f8","n":"鬼吹灯续集3 山海妖冢","p":"/storage/20240918/uJZvUMgfxXF7N24POFI7m3sNlvkNsz4ctULYFcPB.jpg","v":520,"t":"audiobooks"},{"i":"9d06d960-6135-4988-b57a-9d3f1adea57d","n":"鬼吹灯6 南海归墟","p":"/storage/20240916/DsumfzNESiFbNN65RVL6gFRDoRTRoHeAEHNQjdGF.jpg","v":512,"t":"audiobooks"},{"i":"9d121d0d-af7c-42f6-8fad-c1c6cbeda171","n":"盗墓笔记7 邛笼石影","p":"/storage/20240922/OnRYvDuDRxpLwUZpmtR5gAM6XXIo14VnJk3ZlASo.jpg","v":506,"t":"audiobooks"},{"i":"9d06f132-e6d5-4973-9964-ed19389402de","n":"鬼吹灯7 怒晴湘西","p":"/storage/20240916/vqiKMalwry3wbyrjskr96TPux1uiAMuHynwGxY0L.jpg","v":500,"t":"audiobooks"},{"i":"9d09d05a-43f3-4833-8a16-ecad33293902","n":"鬼吹灯续集2 抚仙毒蛊","p":"/storage/20240918/hSir1A6V5spsISKEEl0DGUb9IGSPdsKt8XJF4xAr.jpg","v":416,"t":"audiobooks"},{"i":"9d76f6d4-a6a5-4f33-9b55-88d9e7a7804c","n":"神医魔后","p":"/storage/20241111/SbTcl5KFuVUwqrKscOq0z56Zkly3YJQIcRkk7tLX.jpg","v":404,"t":"audiobooks"},{"i":"9d06d3af-d00e-4648-827e-a0c33e4b9fe4","n":"鬼吹灯5 黄皮子坟","p":"/storage/20240916/8ImFcIWWRNK7rmrcodTla6WuKN15ES1ALKITXsYc.jpg","v":394,"t":"audiobooks"},{"i":"9d1215b3-2d48-4e0c-a037-65964f866376","n":"盗墓笔记4 蛇沼鬼城","p":"/storage/20240922/6lFLUn6aBMSiBWeEuaYOlqSf0jq4v0zp2BMG8lRd.jpg","v":371,"t":"audiobooks"},{"i":"9d09d89f-6dee-454b-a455-c9d564c429ca","n":"鬼吹灯续集4 湘西疑陵","p":"/storage/20240918/yhrcBW0ctmMPrt8Qxt8bL6WLrcFcECi7H92cX4Sg.jpg","v":358,"t":"audiobooks"},{"i":"9d181d17-ae64-4bcb-83f8-8bd66901e0d0","n":"盗墓笔记8 大结局（下）","p":"/storage/20240925/QfJU67UwiNpQbOr1kmFcVGql4tzsDxbo2GCvfvYg.jpg","v":356,"t":"audiobooks"},{"i":"9d1217c3-93f9-4962-8f63-59fcb81ff7d8","n":"盗墓笔记5 谜海归巢","p":"/storage/20240922/tUf08Y0oIMsT2PIOBkzBe29IJWk2vJ8OA27gnhGa.jpg","v":355,"t":"audiobooks"},{"i":"9d8b0ac7-2539-4276-8d16-365e53c64cad","n":"择天记","p":"/storage/20241121/mEQUbFaxyyW3IuOYQXbYloNoNCYPVRX3wqWe4US4.jpg","v":283,"t":"audiobooks"},{"i":"9e11dcfd-a0b0-4cdd-afa0-15950cf47e61","n":"锦绣皇后","p":"/storage/20250127/MgGhkYIbG00X2jMg8AXU0dooBOGqqionUkZSe3kY.jpg","v":217,"t":"audiobooks"},{"i":"9d89d9a2-1b39-4412-bc33-f0c72cef63f3","n":"天才小毒妃","p":"/storage/20241120/4SNelwstcDEZvGWptMtCsNXN9mzQCPWwL2T34Cjn.jpg","v":208,"t":"audiobooks"},{"i":"9d8b02e6-9df9-4a61-b71a-14dc0c366adf","n":"赘婿","p":"/storage/20241121/1DQwLX1nnF9R7CfsW0A1MBQmmjNeuvjYNcDKxWod.jpg","v":161,"t":"audiobooks"},{"i":"9d2f378b-da1c-4450-bb89-4b55ae616d0f","n":"重生八零：媳妇有点辣","p":"/storage/20241006/n7NlzQL1cSqLh8rgoylSJrI9fnNhWPIF5sCxR0fw.png","v":140,"t":"audiobooks"},{"i":"9d8b0d4b-7aef-4f1e-ad0d-d09fb56705d1","n":"凡人修仙传","p":"/storage/20241121/h6ljYVsCygZXmkOJIX97U5vA1Uwpa2hiNL57a69c.jpg","v":95,"t":"audiobooks"},{"i":"9d8b0812-7ab3-4d23-a686-9a10fffd80a0","n":"庆余年","p":"/storage/20241121/zsH7T9M4bDS2CbYs6oLlpaWwzNXxttDGz0cp98Ok.jpg","v":92,"t":"audiobooks"},{"i":"9d1017b7-2a82-4c87-beab-9262b55198df","n":"白眉大侠","p":"/storage/20240921/6ofWUBgCbh0a9gHUUrpI8BdNxcGZ7oUsUgvKlxS4.jpg","v":1277,"t":"storytelling"},{"i":"9d1303f8-9931-4f00-9a3e-4673d30c3a03","n":"岳飞传","p":"/storage/20240922/gd9VckeMkjdmItHwJsR4srUXVUDmIGlEihwcFL36.jpg","v":1245,"t":"storytelling"},{"i":"9d0a0ed5-7501-4660-a99e-5505a5dcb2f2","n":"三国演义","p":"/storage/20240918/TcT33fUEJkXM4odRifPou9qac2e5tISQtV54w7BB.jpg","v":1216,"t":"storytelling"},{"i":"9cfccf26-78fe-4561-8145-3609442b2575","n":"童林传","p":"/storage/20240911/vkgRDKcxKLb4sUlFm2m5asCh8zZ5uG2rY9RBjTnJ.jpg","v":1108,"t":"storytelling"},{"i":"9d1a311e-16b0-44f7-a71d-d0638fa95b4c","n":"薛家将","p":"/storage/20240926/pd1ehiVrxwg9Xt9i8DFK9hR0ZMJBWPy5ySlr3dMr.jpg","v":1096,"t":"storytelling"},{"i":"9d0bc9b4-a3b2-4d91-bd9c-1c2478c861bb","n":"杨家将","p":"/storage/20240919/gerTkNjmEaDRA5qP8r3ZDoUcHIin3qu8gptiAZQx.jpg","v":1033,"t":"storytelling"},{"i":"9d141350-6bfe-415c-9f62-5ebd2f6e8d0c","n":"封神演义","p":"/storage/20240923/MWd785jYWKyXalhjgLOrHRUeVNGJhDQKhewwpXHo.jpg","v":1011,"t":"storytelling"},{"i":"9d1f1a78-e53e-4f29-b80c-606de0aca0e6","n":"呼家将","p":"/storage/20240928/H4xpbwicUgUoR0Cu3KXT2iZBAiu511uDXq9yjHmp.jpg","v":977,"t":"storytelling"},{"i":"9d163286-7e2f-4445-9ceb-1b6006c4ad5f","n":"西游记","p":"/storage/20240924/8TdeacxQUqUKORHpdFQv9fquiAtTTVnVnfvU9Bcf.jpg","v":933,"t":"storytelling"},{"i":"9d0bd2e4-7017-4481-97e7-ea8b4d957dc1","n":"东汉演义","p":"/storage/20240919/0PseoWubizQ8lo3B9SkloQVJ5iRYtDWyz0RCg9Aj.jpg","v":907,"t":"storytelling"},{"i":"9d896869-aff2-432c-a462-2db3c50f66f8","n":"破晓记","p":"/storage/20241120/50SzMBZzO7DZ4fz05Oh7gfNyuTP0WBlSMBoxNpsZ.jpg","v":904,"t":"storytelling"},{"i":"9d28c7fd-844e-40e4-bfe4-6484610948cc","n":"大明演义","p":"/storage/20241003/XQOoJKY3ldLX74DicnD1zQXy0BWkVK3rhQxGKIah.jpg","v":829,"t":"storytelling"},{"i":"9d33374e-71a7-4eac-92ae-ea287af282d5","n":"赵武灵王","p":"/storage/20241008/1LmvgoSoox5L86JsypdqDApOTCMkAWGQiBLbs02I.jpg","v":815,"t":"storytelling"},{"i":"9d895ca2-2825-45d4-9b68-56a0ca093df3","n":"清官于成龙","p":"/storage/20241120/Z57Hg8ChDWQRiNJG7iX8z1TwsQSderAWsh4ja7NC.jpg","v":791,"t":"storytelling"},{"i":"9d896ca0-9636-4eef-a833-78b70dec2a8f","n":"曾国藩","p":"/storage/20241120/GAvyT7y22LVlEfk79xlWgmhB3WwwfF2iu2k3l2QG.jpg","v":767,"t":"storytelling"},{"i":"9d897b4c-a4e4-4ead-9676-51328a654e41","n":"说唐后传","p":"/storage/20241120/zFbXjGcgBgpt1AK4Dp7wYVCeOITh3HHgGyuKFD6V.jpg","v":749,"t":"storytelling"},{"i":"9d897e7a-4f79-477f-82e2-01dd73a55574","n":"海青天","p":"/storage/20241120/UncbK0hdFPwgj3duZy51W7C7yiJPwYRuZoje6zJ8.jpg","v":639,"t":"storytelling"},{"i":"9d1ff0a3-9a03-43dc-93e9-fe59bdf8b419","n":"乱世枭雄","p":"/storage/20240929/gH6EX2fYzvUXu7zQYGr6wAuxnK8CmcjWArfyhqrk.jpg","v":614,"t":"storytelling"},{"i":"9d8977a9-0bf8-4f81-9200-e10cef4be27c","n":"天京血泪","p":"/storage/20241120/kqZXCDdWRVapZwXVas8JVu9LTbCsUsvugsKkWPha.jpg","v":611,"t":"storytelling"},{"i":"9d8963c4-ae87-4852-8d84-ea4c359f0fa4","n":"宏碧缘","p":"/storage/20241120/CHWeOJq8aUfoKueABCte49ZWpxHMHT5BDI8y9hjm.jpg","v":609,"t":"storytelling"},{"i":"9d151028-9727-4800-a3fb-090291d3cccb","n":"水浒传","p":"/storage/20240923/LsUkkvGBm8kspGqjp5GbHv3w533PYU7yqpNTcRYs.jpg","v":591,"t":"storytelling"},{"i":"9d1a1761-8551-44f0-af08-7f525d1e9ddc","n":"薛刚反唐","p":"/storage/20240926/U0C9dxP5jj4K3yGytN1re0ml7GzHTl4CslvBuUGe.jpg","v":563,"t":"storytelling"},{"i":"9d89659f-e2bb-4ef2-bfdc-dadf9d3c8405","n":"话说台湾","p":"/storage/20241120/G7QUiSSZlwGSQ5lFYL8Vdn5mEIIB3IBILaqBDon4.jpg","v":559,"t":"storytelling"},{"i":"9d1b2296-496b-4697-9abf-13c7849aaf4b","n":"隋唐演义","p":"/storage/20240926/kgXje5AxelrSNOiwVGfaiOtAx9ez0tda0pr4eBgt.jpg","v":553,"t":"storytelling"},{"i":"9d1a500f-d9c7-4a6a-98de-4f471f7c2b9d","n":"薛丁山征西","p":"/storage/20240926/9n30HcqQ0oI8bXTeyp9IyJsxHtnd2Aw9Luxw9xQU.jpg","v":502,"t":"storytelling"},{"i":"9d2128cc-8977-4983-891c-c7af05ff7c86","n":"铁伞怪侠","p":"/storage/20240929/7zjsYSZHEihLu3Rr9rHT1Xaw18Ufs0mC0D8e3nG9.jpg","v":486,"t":"storytelling"},{"i":"9d897c2e-68a8-409e-8850-d222e02af688","n":"杨幺传","p":"/storage/20241120/aEZgeBL28CdmgaRuLa9x8FXY49Q53v4OV7njGSv9.jpg","v":469,"t":"storytelling"},{"i":"9d8969e3-aa8d-4538-ab98-69c107a3bc70","n":"三侠五义","p":"/storage/20241120/jPGc2GgjbHjnNGxxUxQeyzslJnm2BYFh9tw8ZuVt.jpg","v":442,"t":"storytelling"},{"i":"9d13d6c5-e4ea-40cd-bc8c-580327f99c8f","n":"红楼梦","p":"/storage/20240923/6TxoCgK2b8DU8s6lb17OqwnxBmdaemEh14xoKKIZ.jpg","v":385,"t":"storytelling"},{"i":"9d896b1a-3c7b-46e5-8eb2-9a9632af2fa8","n":"刘伶传奇","p":"/storage/20241120/kByVB9G0wvpWeZ1s7JvgYxJbAS3QjdJ8CawuhV3n.jpg","v":346,"t":"storytelling"},{"i":"9d895f34-6da9-411c-9a2a-82506b82ec5a","n":"大唐惊雷","p":"/storage/20241120/biSo1aPElg7fwsx1e0bQKgJtjMaTTtG6VmS3dBY1.jpg","v":333,"t":"storytelling"},{"i":"9d897a5a-e63c-417b-9158-ad10f221062c","n":"深宫惊变","p":"/storage/20241120/mTVv5J9pSJMSi1PHIVHF1IOaxsfNR4wPtJOUnKN8.jpg","v":295,"t":"storytelling"},{"i":"9d332651-b12a-4b08-ac6e-a2dfe79e1283","n":"古今奇案","p":"/storage/20241008/4ZFakko74O88wYdQRBeE2kYtxcI1wxioeIT3JCKv.jpg","v":274,"t":"storytelling"},{"i":"9d8980d2-93df-4dfd-b951-10082c112157","n":"西楚霸王","p":"/storage/20241120/4N1AG3lfWcL8aqfGnr8Mosypc9391SumuO18UebW.jpg","v":239,"t":"storytelling"},{"i":"9d897915-b2fa-4d92-a016-11865ce2534c","n":"侠侣情仇","p":"/storage/20241120/RfbTW5pmSMLtA6khRTEExQyMSMYx3jbnPEIVaohJ.jpg","v":130,"t":"storytelling"},{"i":"9d895b76-9507-4598-a1ae-e3936239a3d8","n":"言归正传","p":"/storage/20241120/sWa7WQqjZ2n4aO5LZvkdM2uOnn0tdRjZ2riBuDVn.jpg","v":108,"t":"storytelling"},{"i":"9d8966aa-95cf-4df5-9239-96e1cd40378a","n":"清末风云录","p":"/storage/20241120/moaHtQjD8fksKeETClekg0LX7I3j4piTedFbnU81.jpg","v":100,"t":"storytelling"},{"i":"9d896793-a506-47a6-af86-fb25b571b34a","n":"清官册","p":"/storage/20241120/IQP3lr0CabNODRaN92EmGlxmtJxBpuvSkI2vgGMP.jpg","v":88,"t":"storytelling"},{"i":"9d895e21-2f83-42f0-9ba5-e882a654b889","n":"百年风云","p":"/storage/20241120/x3LfOjXC3MXBnbgFgGQYSxd9xcmMCO3DK10qU5d8.jpg","v":87,"t":"storytelling"},{"i":"9d8959a1-cdbd-4d87-ae0c-858f7724cb3c","n":"三侠剑","p":"/storage/20241120/pK4PhsV4xtQLR9CCecMZ7TRmJdME2QpTguKWRNXx.jpg","v":77,"t":"storytelling"},{"i":"9d0e3b55-fa7c-4a20-8895-2c9d98b926cd","n":"东游记","p":"/storage/20240920/DctrW0ZHrpTch1sDWBHPIkjDzXL440Faw0R4RH8Z.jpg","v":582,"t":"crosstalk"},{"i":"9d0e2b20-391f-4924-8fc3-6fca58509958","n":"败家子","p":"/storage/20240920/VhnV6dXTTh0PIFfGJvKApt1Kj0fo0hLSE5M8If7s.jpg","v":546,"t":"crosstalk"},{"i":"9d0e3829-4003-4860-a00d-686c99e8f96e","n":"扒马褂","p":"/storage/20240920/ho0bawZIupEhqVdZoCSLW50spA1FZ6agwOGq4DqV.jpg","v":534,"t":"crosstalk"},{"i":"9d111113-0f36-467b-a438-dcb4b98fcf0a","n":"小偷公司","p":"/storage/20240921/vd83DyvGozU8kBbNT5eijRASTgdmPZN40WTOHnQX.jpg","v":380,"t":"crosstalk"},{"i":"9d0e30c8-3125-49e2-b27e-1ca52448fa82","n":"怯富贵","p":"/storage/20240920/8RCPGbZgEvcnJqmQfFqZWrxZDR32Rum1vB3UC7E1.jpg","v":372,"t":"crosstalk"},{"i":"9d11157f-76ae-43e5-b422-e1db1985e904","n":"瞧这俩爹","p":"/storage/20240921/RGvs5p1c7wGsNmiv0OQ3Q30ZyFi3d7A6lZmO1ReM.jpg","v":286,"t":"crosstalk"},{"i":"9d049eec-acb2-4ae4-9101-e946319f2446","n":"水手","p":"/storage/20240915/WaCsEMMeVyUapaKf5jPCbGGQ6KESwp3TwEv7nmT6.jpg","v":152,"t":"music"},{"i":"9d061930-2b69-4121-92ca-5d603c677e7e","n":"味道","p":"/storage/20240916/3nt3hNYONrBTWXRCNdLpPer6BFL5RuN8A1v24Aad.jpg","v":152,"t":"music"},{"i":"9d0cbd04-b7c6-45b6-a37f-ea80e91cf646","n":"东方之珠","p":"/storage/20240919/IOwiveVEylAbPoMMXWHXKaHzpIN7eCEovsXq5wUy.jpg","v":147,"t":"music"},{"i":"9e4c1db8-a537-45d9-bf26-b7583af954e1","n":"离别的眼泪","p":"/storage/20250225/DPrO0GbkCbT7VDOWRGNXuXKixE3Xx1f1tXvCK6F9.jpg","v":144,"t":"music"},{"i":"9e0a34db-ce11-45f5-bea2-cebf6423304b","n":"亲爱的你怎么不在我身边","p":"/storage/20250123/HvsYPvbu2NzckQpvFISuzGoOTNgoAtt9q7LUS2Rr.jpg","v":143,"t":"music"},{"i":"9e54f59e-8f15-4d3b-b356-4389f1c4976c","n":"Love Song","p":"/storage/20250301/jeH4zln4F7eGkaiPZvKGflrtL8cpLRe5EsgQtzGZ.jpg","v":142,"t":"music"},{"i":"9d34ebfe-4a63-455a-aeee-95628ec76c56","n":"让泪化作相思雨","p":"/storage/20241009/ZArmf7Lv2S6CvBI9o9Gbvf1QKOfGZ0x3bIaa0Djd.jpg","v":136,"t":"music"},{"i":"9d04c528-d974-4024-bcc9-7c8b2877024b","n":"我很丑，可是我很温柔","p":"/storage/20240915/IHPLjTihmLwWj7oL28TnDPexNrJqXdtvZ8QLIbyz.jpg","v":128,"t":"music"},{"i":"9e468c84-510e-4e77-9dec-60267bc0fb8e","n":"用余生忘记你","p":"/storage/20250222/X13RpHjIkGICK9ajNIX9R8CoRWdLIqeUVmWWZuzN.jpg","v":125,"t":"music"},{"i":"9e088b0d-1843-4d97-9d47-684ecdf67f2f","n":"孤独患者","p":"/storage/20250122/Dh0vF0oND7ClAeirbGSBUGzEOShDPfGTfl8oKUvM.jpg","v":122,"t":"music"},{"i":"9e3e4bd2-9288-426f-a0e0-28cfe1811d55","n":"烟霞","p":"/storage/20250218/V7EpiaHK4lXnMUbvUnWBUCNsWgMqtNLx7fxvpdsn.jpg","v":115,"t":"music"},{"i":"9d0615f4-b689-47e1-8909-5bb802ee7eba","n":"爱江山更爱美人","p":"/storage/20240916/v07Cuo3gtsbjGjpRVOQytw2DqPRniuqfrIoa1jP4.jpg","v":113,"t":"music"},{"i":"9e3e6953-4141-4c8f-9c06-30f3c3576653","n":"恋曲1990","p":"/storage/20250218/h33qgT79btPumAe6R30yLe0gFdNly5O5MHyhNvko.jpg","v":111,"t":"music"},{"i":"9db153f5-1ddc-489e-89c3-4c7b216314b4","n":"离别开出花","p":"/storage/20241210/3g9hMSwGmnBRTWYw6m2XzDSYhtPrmVsFJczJChLB.jpg","v":108,"t":"music"},{"i":"9e681494-2c0d-4e01-b103-4f5778210d40","n":"世界赠予我的","p":"/storage/20250311/tEr7uYa6JTd88KZbPn0l8paJZ7KZZBRe6o8B8ehv.jpg","v":106,"t":"music"},{"i":"9e0a28e0-41c9-4baf-afd2-7276fb748d3e","n":"当你老了","p":"/storage/20250123/uMwLu0JiQkuN7QXFM7DnOj5s38s0Foker068f4ru.jpg","v":105,"t":"music"},{"i":"9db15753-784d-45cf-a6a1-853360e518f4","n":"情难断","p":"/storage/20241210/NVAIaVdPJF8iQUKybzRJdtX5XAghB3i82d7baApO.jpg","v":93,"t":"music"},{"i":"9db15042-4bc4-444a-bf3a-adde53b03929","n":"年少的你啊","p":"/storage/20241210/JQm4wl8XGxK3Wo8oIErji9t0H634XcjhG477AvB3.jpg","v":89,"t":"music"},{"i":"9e46914e-a388-4f11-a56f-447094eff763","n":"可可托海的牧羊人","p":"/storage/20250222/uY8w4wfmjtO7ZSKuVV1k1qb1wbV5qqqNkK2gBdGJ.jpg","v":89,"t":"music"},{"i":"9d05eaa0-b188-4588-9b54-6b0caf79bbb1","n":"宝贝对不起","p":"/storage/20240916/t3XCGErxpS1L65AbpfuGpmWNdNXC0HoyhL561lzi.jpg","v":88,"t":"music"},{"i":"9e991dc8-535f-4eac-bd5f-2a0c898734b0","n":"漂洋过海来看你","p":"/storage/20250404/Ie1PMB1ChF1yXvigXQgDfYPFiHk8IwhxcANIBesK.jpg","v":86,"t":"music"},{"i":"9e0a2c63-802c-4b89-a937-a13313b4070a","n":"南方姑娘","p":"/storage/20250123/uYBLKotmZiQDu0TJ4V9hBoNrTj03kekQVi6gWsHP.jpg","v":82,"t":"music"},{"i":"9d04a783-1a22-46b0-8b37-8333d9a55f54","n":"红日","p":"/storage/20240915/GUkDwPtumJKRcTgExTHzp1a9yBE76xlSoZ5GMCab.jpg","v":77,"t":"music"},{"i":"9e9b4043-be35-4d1c-9ce1-42cce309bb63","n":"可惜我两手空空","p":"/storage/20250405/WcshaUdFhKJv8SeDIKnRV7U5ntpN4i2mbozZuQbz.jpg","v":72,"t":"music"},{"i":"9e5cc9f2-7a2a-4f78-b6b5-7e110aaaf21c","n":"旧的不去新的不来","p":"/storage/20250305/fF1mK2o4aj1qDS4ZEVjwETiTQKGXTebnv5RVoNAU.jpg","v":70,"t":"music"},{"i":"9d0ca06c-1847-472f-bed0-9b8942212ca1","n":"雨一直下","p":"/storage/20240919/kfZruQTsJy0qFb3Hc58uW5OvUCJZqng5bjEb3UrA.jpg","v":64,"t":"music"},{"i":"9d0c4d73-85a6-4b21-b094-bdf49e1a1bd6","n":"特别的爱给特别的你","p":"/storage/20240919/JeDJ04vqiEp92zfYSypClcHQNGXpCGw9BsqVD7Ja.jpg","v":42,"t":"music"},{"i":"9e76688b-d811-438b-8af7-ee7b4dbb29f8","n":"五十岁的年纪","p":"/storage/20250318/QeGnyQO5wrUFd7QpmKF40KX9Ud1yjAVj4X4I6ue5.jpg","v":40,"t":"music"},{"i":"9e7920a3-1448-46e6-a876-62eaad4a512a","n":"红尘情歌","p":"/storage/20250319/AhittgBkkW1bPMcwCBslW43WlSzljN2fmmcM3uIC.jpg","v":27,"t":"music"},{"i":"9e78dc8f-9fca-4c4d-bfd2-b0cccde2845b","n":"我的快乐就是想你","p":"/storage/20250319/RSvdJasvdSGae7IN9w1C9rPb4XZDzdPKhWOL7KY9.jpg","v":23,"t":"music"},{"i":"9e78d725-8b74-4a04-8e38-c93efff28ea7","n":"想你的心好苦","p":"/storage/20250319/z9s6SUq34yKVUQM8YdfAamLAL3aW57g77ORB4QCh.jpg","v":22,"t":"music"},{"i":"9e78e30f-f8ae-497d-8f5f-4cd548f1b06d","n":"等你等了那么久","p":"/storage/20250319/G3F29c1URpnadtSNjFrxYJiG4vbgkxUkjUQ5JSOJ.jpg","v":22,"t":"music"},{"i":"9e0a2530-5932-4433-82b8-8a02edd5b813","n":"安和桥","p":"/storage/20250123/or01L8yfBFhrRxIkA9VTCAyoKff9vXEPY364KPdz.jpg","v":18,"t":"music"},{"i":"9e4c0c1c-35f7-4d25-9f4e-b56f59ce7ae6","n":"在最美的时光遇见你","p":"/storage/20250225/4Q30Oh1V3aq6aw9vUkzgENUzcB2EVfRz5dHlZrqg.jpg","v":14,"t":"music"},{"i":"9e9930ee-af1e-44ca-bd9b-7148b3ef42f3","n":"开始懂了","p":"/storage/20250404/Xm10nazdMUfWekxp9Yy7TSAI9NEsn8GdNlcPPx0a.jpg","v":12,"t":"music"},{"i":"9e0a2157-af16-4192-905b-e9197eace0d9","n":"北京东路的日子","p":"/storage/20250123/uhUc48B8RIypwsfQuYOQ2HS6VCpoPS4fwT5F957u.jpg","v":10,"t":"music"},{"i":"9e78f0bf-7fba-4dbd-9bce-ccc168d285ea","n":"哭砂","p":"/storage/20250319/AhUi9qWw1Hjs2Cl1pSvtKUKH6Ch1O6TJy4OvtQrh.jpg","v":10,"t":"music"},{"i":"9e3e4e1d-7fa3-45c0-bc6f-e476180cdb02","n":"儿时","p":"/storage/20250218/yFY8TBTfgrpgx90uDriWKt9QeeSepszMax2ZpT8p.jpg","v":8,"t":"music"},{"i":"9e3e507c-63c6-4fbd-9c35-a4869712bcc1","n":"采茶纪","p":"/storage/20250218/dfyKimysU1PdHjgtL6Q5IxfSATEOhYhT6OhU4DSQ.jpg","v":8,"t":"music"},{"i":"9e3e5664-a09f-4313-9f18-914bfa8f8cbb","n":"阿婆说","p":"/storage/20250218/RH1X0WF0w7wPuulZFnDW20e9GHklHPJD3wmrQbq6.jpg","v":8,"t":"music"},{"i":"9e9925c9-43cb-4452-9f2d-ab51eafef10f","n":"我怀念的","p":"/storage/20250404/nKCNGbj8zCPq6L8RlfmBlH4A8BlDjgmo7rWSM9Fk.jpg","v":7,"t":"music"},{"i":"9e3e6cc1-502c-40ad-8394-99bfe5b07f2c","n":"等你爱我","p":"/storage/20250218/BzVqIR2XG2toDJRJowUuq00JNMBBSEUh6Yo7DQ70.jpg","v":6,"t":"music"},{"i":"9e4c1572-90ab-40c9-97bb-16955ada4c24","n":"最远的你是我最近的爱","p":"/storage/20250225/nghIqqJpV5yW2qhbVf67X0vy4yBjhL8AP8uxPdsh.jpg","v":6,"t":"music"},{"i":"9e4aa95d-bd7c-4f10-b482-578a98bc808f","n":"小苹果","p":"/storage/20250224/qcYh8msjvNQUayoAEkVrHTO325NOMRUWxf4s1MSY.jpg","v":5,"t":"music"},{"i":"9e8ef558-a39f-4e1d-bd5b-1626a6709a6a","n":"骇河街","p":"/storage/20250330/FEeqB1UIKvFVHdBwAqJgKt8COqMsD8iPqjC2pKvR.jpg","v":5,"t":"music"},{"i":"9ef18ae7-cf47-433b-9a18-a3257491f1a1","n":"爱情转移","p":"/storage/20250518/8biHSU6C9PvtFTifpuHKR0Lx3ln01d58PinKOLOi.jpg","v":5,"t":"music"},{"i":"9e8eee45-0894-4781-bbc5-2c1e4ee1106e","n":"青春告别诗","p":"/storage/20250330/R8mlZ0w0zJcyzVfnxPdZyDSoVX0mqVvt3KlG6YhP.jpg","v":4,"t":"music"},{"i":"9e992bb4-20a8-496b-9938-452b7fe49ea8","n":"最熟悉的陌生人","p":"/storage/20250404/G6h8jEuhjImM03x5fD3s8Xd6sAFxClIGy3396uYL.jpg","v":4,"t":"music"},{"i":"9e3e5f4c-668d-4d89-861a-7200db169f84","n":"我的滑板鞋","p":"/storage/20250218/TJ0wwyfih60265jhfmAWkxgznXOTx2rofUnLCxHq.jpg","v":3,"t":"music"},{"i":"9e5cc551-e032-4af1-a78f-c550abe86269","n":"陪伴","p":"/storage/20250305/SmTmcOlKXaGwVx8nF5WzdYyHptkxIDFWHLWigzuU.jpg","v":3,"t":"music"},{"i":"9e9921ae-7b25-406f-ba85-ed7cc94813be","n":"当我想你的时候","p":"/storage/20250404/DWBTWmxzAQ5r0ztraK0M79W4RoCCFgcrKgbHpKYx.jpg","v":3,"t":"music"},{"i":"9e5cc153-6516-43a6-8aa6-9dc986cc007e","n":"心锁","p":"/storage/20250305/eINy0kenlATpgalBfYOIQbHJezZ9OfjG2kIrovNZ.jpg","v":2,"t":"music"}],"sg":{"i":"9d0a0ed5-7501-4660-a99e-5505a5dcb2f2","n":"三国演义","p":"20240918/TcT33fUEJkXM4odRifPou9qac2e5tISQtV54w7BB.jpg","d":"评书《三国演义》是袁阔成创作的长篇评书。主要讲述东汉末年，黄巾起义，天下大乱，董卓废少帝，拥立献帝，独掌朝政。曹操大败袁绍，统一北方。刘备三顾茅庐，终得诸葛亮出山相助，遂联合东吴孙权，形成了三分天下局面。孙权为夺回荆州，与曹操结盟。诸葛亮六出祁山欲收复中原，最终病殁五丈原。刘禅软弱，终为司马氏所灭。西晋灭吴，三国归于一统。\n评书《三国演义》以魏、蜀、吴三国的兴亡为线索，描绘了汉末至晋统一的一百年间历史，描述了魏、蜀、吴三国之间的政治和军事斗争，对当时动乱的社会状况有所反映，塑造了刘备、诸葛亮、曹操、孙权、周瑜、关羽、张飞等众多的人物。表现出鲜明的儒家仁政思想。同时也遣责了军阀混战及暴君的苛政，寄托了人民渴求明君仁政、社会安定的愿望。\n袁阔成以独特的视角，对历史事件和历史人物进行演义和评说。评书《三国演义》在艺术结构、人物命运和重要事件的表述和处理，因为说书人艺术功力的不同，表现上也有所不同。袁阔成的评书《三国演义》，吸收南北评书评话的众家优长，形成独家特色，得到广泛的好评。","a":"袁阔成","tot":366,"e":[["001","鞭督邮刘备走代州"],["002","竖宦作乱董卓进京"],["003","杀丁原认贼做父"],["004","谋董卓孟德献刀"],["005","中牟县陈宫捉放曹"],["006","讨董卓曹操诏群英"],["007","虎牢关三英战吕布"],["008","藏玉玺坚背盟约"],["009","起内讧讨贼成泡影"],["010","王司徒巧使连环计"],["011","董卓伏诛万民同庆"],["012","治国失策王允附城"],["013","报父仇曹操战徐州"],["014","吕奉先濮阳烧曹操"],["015","败吕布孟德平山东"],["016","张翼德醉酒失徐州"],["017","孙伯符江东战刘繇"],["018","破刘繇孙策定江东"],["019","吕奉先射戟救刘备"],["020","失小沛刘备投曹操"],["021","战宛城曹操失爱将"],["022","吕奉先徐州胜袁术"],["023","曹孟德初战袁公禄"],["024","下邳城曹操战吕布"],["025","困吕布水淹下邳城"],["026","吕奉先命丧白门楼"],["027","许田围猎曹操僭越"],["028","藏血诏董国舅遇险"],["029","巧试探煮酒论英雄"],["030","离虎穴刘备诛袁术"],["031","斩车胄刘备得徐州"],["032","弥正平裸衣骂曹操"],["033","借刀讲黄祖杀弥衡"],["034","吉太医下毒泄机密"],["035","失徐州刘备投袁绍"],["036","屯土山关公约三事"],["037","爱英才曹操收关羽"],["038","关云长矢志忠刘备"],["039","救白马关公斩颜良"],["040","诛文丑刘备访云长"],["041","挂印封金关羽寻兄"],["042","辞曹操灞桥挑袍"],["043","东岭关刀挑孔秀"],["044","展神勇连闯三关"],["045","过五关千里走单骑"],["046","汝南寻兄义收周仓"],["047","斩蔡阳兄弟释疑"],["048","古城会张飞赔罪"],["049","杀许贡孙策捐命"],["050","招贤纳士仲谋守业"],["051","官渡陈兵曹备战"],["052","审时设事龙争虎斗"],["053","弃袁绍许攸投曹操"],["054","许攸献计火烧乌巢"],["055","错用计袁绍失官渡"],["056","十面埋伏血战仓亭"],["057","失汝南刘备投刘表"],["058","决漳河曹操得冀州"],["059","追穷冠曹操征乌恒"],["060","平北方兴造铜雀台"],["061","伊籍传信玄德脱险"],["062","进襄阳刘备再遇险"],["063","马跃檀溪刘备访贤"],["064","遇良才刘备得单福"],["065","巧用兵单福得樊城"],["066","彷笔迹程昱赚徐母"],["067","徐元直走马荐诸葛"],["068","戒徐庶徐母全大义"],["069","顾茅芦遇司马徽"],["070","二顾茅芦会黄浩然"],["071","三顾茅芦三分天下"],["072","奉母命孙权伐黄祖"],["073","收甘宁孙权定夏口"],["074","刘公子巧赚诸葛亮"],["075","未雨绸缪孔明治兵"],["076","夏候惇领兵战新野"],["077","博望坡诸葛初用兵"],["078","除异已曹操杀孔融"],["079","蔡氏乱政失九郡"],["080","烧新野曹军丧胆"],["081","得荆襄曹操除刘琮"],["082","追刘备血战长坂坡"],["083","赵子龙单骑救阿斗"],["084","喝断桥粱惊曹兵"],["085","玄德奔命投江夏"],["086","子敬江夏探虚实"],["087","孔明险险走柴桑郡"],["088","诸葛亮舌战群儒"],["089","集贤堂老将陈大义"],["090","说仲谋孙刘联手"],["091","外事不决问周郎"],["092","巧用计孔明说二乔"],["093","定乾坤兴兵拒曹"],["094","将帅和程普请罪"],["095","探虚实糜竺犒三军"],["096","三江口刘玄德赴宴"],["097","初交战东吴胜曹"],["098","群英会蒋干中计"],["099","将计就计除蔡瑁"],["100","周公瑾设计难孔明"],["101","神机妙算草船借箭"],["102","戏中戏曹刘孙斗智"],["103","苦肉计老黄盖受刑"],["104","阚德润密献诈降书"],["105","探虚实蒋干再过江"],["106","庞士元巧授连环计"],["107","大江高歌孟德明志"],["108","万事俱备只欠东风"],["109","七星坛孔明借东风"],["110","赵子龙神箭退吴兵"],["111","破曹兵孙刘战长江"],["112","烧赤壁黄盖建头功"],["113","张文远舍命救曹操"],["114","曹孟德兵败走华容"],["115","华容道关羽释曹操"],["116","庆胜利魏蜀吴鼎立"],["117","获全胜江东宴群臣"],["118","三击掌孙刘争荆襄"],["119","战南郡周瑜中箭"],["120","诸葛亮一气周瑜"],["121","鲁子敬初讨荆州"],["122","孔明小计取零陵"],["123","取桂阳子龙拒婚"],["124","战长沙关黄对刀"],["125","鲁子敬二讨荆州"],["126","吕范荆州牵红线"],["127","玄德就亲赴南徐"],["128","赵子龙依计访国老"],["129","吴国太甘露寺相亲"],["130","计中计龙凤呈祥"],["131","图享乐不思霸业"],["132","夫喝妇随回荆州"],["133","斥吴将郡主助玄德"],["134","诸葛亮二气周公瑾"],["135","铜雀台曹操宴文武"],["136","魏蜀吴荆襄齐用计"],["137","诸葛亮三气周公瑾"],["138","一代天骄巴丘陨命"],["139","哭知音诸葛亮吊孝"],["140","鲁子敬为主举贤才"],["141","庞士元耒阳理政"],["142","识大贤玄德拜凤雏"],["143","玉带恨曹操杀马腾"],["144","报父仇马孟起发兵"],["145","马曹对垒潼关大战"],["146","渭水避箭虎痴救主"],["147","许褚裸衣战马超"],["148","曹操抺书疑韩遂"],["149","收韩遂曹操定西凉"],["150","探许都张永年受辱"],["151","赴荆州张松献图"],["152","刘备统兵取西川"],["153","会刘璋虚设鸿门宴"],["154","赵子龙截江夺阿斗"],["155","濡须口孙曹会战"],["156","庞统兵取涪陵关"],["157","魏延争功失小计"],["158","黄忠一箭救文长"],["159","庞统命丧落凤坡"],["160","关羽受命守荆州"],["161","张翼德计取严颜"],["162","孔明定计擒张任"],["163","马超攻打葭萌关"],["164","战马超孔明激将"],["165","张飞挑灯战马超"],["166","马超明义投刘备"],["167","马孟起领兵收刘璋"],["168","刘玄德自领益州牧"],["169","诸葛亮定法治蜀"],["170","孙仲谋再索荆州"],["171","诸葛谨荆州讨三郡"],["172","关云长单刀赴会"],["173","取汉中曹操伐张鲁"],["174","曹孟德西征定汉中"],["175","张辽威震逍遥津"],["176","甘宁百骑劫曹营"],["177","曹孟德自封魏王"],["178","讨曹操五臣死节"],["179","二老将大败张郃"],["180","黄汉升计夺天荡山"],["181","曹孟德发兵救汉中"],["182","定军山黄忠激曹将"],["183","黄汉升刀劈夏候渊"],["184","突敌阵子龙抖雄风"],["185","渡汉水王平投西蜀"],["186","诸葛亮妙计得汉中"],["187","说鸡肋曹操疑杨修"],["188","争王位兄弟暗用计"],["189","论家事魏王斩杨修"],["190","曹孟德退兵斜谷口"],["191","刘玄德晋位汉王"],["192","满宠江东说孙权"],["193","关公拒婚伤东吴"],["194","费祎荆州送印绶"],["195","奉军令关羽取襄阳"],["196","庞令明抬榇战关羽"],["197","为争功鸣金制肘"],["198","关云长水淹七军"],["199","庞德死命报曹操"],["200","战樊城关羽中箭"],["201","刮骨疗毒神医惊叹"],["202","司马懿设计间孙权"],["203","孙权识才拜吕蒙"],["204","陆逊妙计助子明"],["205","吕子明白衣渡江"],["206","献公安二将降江东"],["207","徐公明勇夺十二寨"],["208","关云长败走麦城"],["209","搬救兵廖化求刘封"],["210","诸葛瑾麦城说关羽"],["211","弃孤城父子双突围"],["212","关二爷罗汉峪归天"],["213","献首级孙权上表"],["214","计中计厚葬云长"],["215","玄德血泪祭关羽"],["216","评功论过话云长"],["217","将计就计封孙权"],["218","阿瞒疑心斩华陀"],["219","巨星陨落孟德归天"],["220","一世挥鞭筑魏疆"],["221","动干戈兄弟争权"],["222","诸葛亮智除刘封"],["223","废献帝曹丕登基"],["224","刘备正位继大统"],["225","报兄仇翼德起兵"],["226","范疆张达刺张飞"],["227","雪弟恨先主兴兵"],["228","孙权上表降曹歪"],["229","魏主坐山观虎斗"],["230","显神威汉升舍命"],["231","追吴兵误走山庄"],["232","报父仇关兴斩潘璋"],["233","杀马忠糜芳请罪"],["234","拒西蜀阚泽荐才"],["235","仲谋纳谏授重权"],["236","守江口陆逊拜帅"],["237","忍辱负重陆逊用计"],["238","陈重兵连营七百里"],["239","探虚实陆逊初用兵"],["240","陆伯言大火烧连营"],["241","彝陵战刘玄德惨败"],["242","赵子龙夔关救刘备"],["243","八封阵惊退陆伯言"],["244","遥寄夫君郡主投江"],["245","谏曹丕老臣尽忠心"],["246","白帝城刘备托孤"],["247","扶刘禅后主继位"],["248","司马懿献计取西川"],["249","诸葛亮安居平五路"],["250","守江东孙权拒出兵"],["251","邓伯苗大义说东吴"],["252","难张温秦宓逞天辨"],["253","曹丕南下伐曹兵"],["254","吴蜀联盟拒曹兵"],["255","丞相亲征平四郡"],["256","离间计高定除雍凯"],["257","孔明马谡议南中"],["258","孟获劫营失三将"],["259","诸葛亮一擒孟获"],["260","南中五泸水筑城"],["261","访猎户马岱渡河"],["262","诸葛亮二擒孟获"],["263","诸葛亮三擒孟获"],["264","诸葛亮三纵孟获"],["265","诸葛亮四擒孟获"],["266","诸葛亮四纵孟获"],["267","秃龙洞主助孟获"],["268","万安隐士救蜀兵"],["269","诸葛亮五擒孟获"],["270","诸葛亮五纵孟获"],["271","银坑山赵云擒祝融"],["272","六擒六纵南中王"],["273","查地形孔明定计"],["274","烧藤甲七擒孟获"],["275","祭泸水汉相班师"],["276","托后事曹丕晏驾"],["277","华歆谗言侮司马"],["278","伐中原武候上表"],["279","诸葛亮出祁山"],["280","常胜将军显神威"],["281","再上表二出祁山"],["282","老将生擒夏候懋"],["283","姜维请令战赵云"],["284","姜维中计失天水"],["285","失三城姜维归降"],["286","武乡候骂死王朗"],["287","曹真偷营失三军"],["288","司马懿复出拜都督"],["289","司马懿克日擒孟获"],["290","马谡讨令守街亭"],["291","马谡拒谏失街亭"],["292","夺街亭魏延中计"],["293","设空城孔明弄险"],["294","武候扶琴退仲达"],["295","赵云断后保蜀军"],["296","败而整旅赞赵云"],["297","孔明挥泪斩马谡"],["298","诸葛亮上表自贬"],["299","周鲂断发赚曹休"],["300","赵去谢世谥顺平"],["301","再上表二出祁山"],["302","破曹兵姜维祚降"],["303","袭陈仓武候取胜"],["304","仲谋登基称帝"],["305","下国书孙刘再联盟"],["306","诸葛亮出祁山"],["307","司马懿探病接帅印"],["308","引蛇出洞诱仲达"],["309","孔明用计败张郃"],["310","染重病诸葛加兵"],["311","曹真司马打赌分兵"],["312","先锋廖化败曹真"],["313","气曹真诸葛用计"],["314","斗阵法棋逢对手"],["315","误军粮苟安投魏"],["316","阉臣谗言诬丞相"],["317","增灶减兵惑仲达"],["318","诸葛亮五出祁山"],["319","出陇上诸葛妆神"],["320","抡收表两军斗智"],["321","欲劫反中连环弩"],["322","木门道魏延诱张"],["323","误军机谎报军情"],["324","明大义恩威并施"],["325","诸葛亮六出祁山"],["326","负重任费祎说孙权"],["327","持久战蜀魏对峙"],["328","诸葛亮造术牛流马"],["329","武乡候汉中屯田"],["330","泄机密上方谷屯粮"],["331","司马懿兵困上方谷"],["332","红粉女妆辱仲达"],["333","识谋略仲达破计"],["334","五丈原诸葛禳星"],["335","诸葛重病托后事"],["336","鞠躬尽瘁孔明巡营"],["337","陨大星孔明归天"],["338","武候术像退司马"],["339","杨魏延姜奖表章"],["340","孔明预伏锦囊计"],["341","马岱遵计斩魏延"],["342","诸葛大名垂宇宙"],["343","公孙渊兵败丧襄平"],["344","司马懿祚病赚曹爽"],["345","司马围困洛阳城"],["346","曹爽仲达争兵权"],["347","司马仪教子归天"],["348","孙权病逝石头城"],["349","邓艾挂帅拒姜维"],["350","诸葛诞讨司马昭"],["351","姜维邓艾双斗智"],["352","黄皓受贿调姜维"],["353","刘禅昏庸信奸佞"],["354","司马昭试君刺曹髦"],["355","袭祁山姜维困邓艾"],["356","姜伯约避祸屯田"],["357","钟会分兵汉中道"],["358","兵退剑阁保成都"],["359","邓士载偷度阴平"],["360","葛诸诞战死绵竹"],["361","献成都刘禅降魏"],["362","司马昭一计除三将"],["363","废曹奂司马炎称帝"],["364","息干戈羊祜退陆抗"],["365","降孙皓三分归一统"],["366","三国演义后记"]]}};
  const LG_URL_KEY = "mdv4_lgurl_v1";
  function lgUrlLoad() {
    try { return JSON.parse(localStorage.getItem(LG_URL_KEY) || "{}") || {}; }
    catch (_) { return {}; }
  }
  function lgUrlSave() {
    try {
      const m = LG.urlCache;
      const ks = Object.keys(m);
      if (ks.length > 3000) ks.slice(0, ks.length - 3000).forEach(k => { delete m[k]; });
      localStorage.setItem(LG_URL_KEY, JSON.stringify(m));
    } catch (_) {}
  }
  const LG = {
    base: "https://legend-audios.com",
    cat: LG_BOOT || { types: [], albums: [], sg: null },
    seg: "storytelling",
    q: "",
    urlCache: lgUrlLoad(),
    bound: false
  };
  // 4.24 构建期内置的全量集表（lg_data.js: window.LG_FULL），缺失时回退实时接口
  function lgFull(id) {
    const F = window.LG_FULL && window.LG_FULL.albums;
    return (F && F[id]) || null;
  }
  const LG_TYPE_ORDER = ["storytelling", "audiobooks", "crosstalk", "music"];

  function lgPic(p) {
    if (!p) return "";
    if (/^https?:\/\//i.test(p)) return p;
    return LG.base + (p.indexOf("/storage/") === 0 ? p : "/storage/" + p);
  }
  function lgMedia(path) {
    return encodeURI(LG.base + "/storage/" + path);
  }
  function lgFmtV(v) {
    v = Number(v) || 0;
    if (v >= 10000) return (v / 10000).toFixed(1) + "万";
    return String(v);
  }
  function lgKindOf(t) {
    if (t === "storytelling") return "ps";
    if (t === "crosstalk") return "xs";
    if (t === "audiobooks") return "book";
    return "";
  }
  async function lgApi(path) {
    let last = null;
    for (let i = 0; i < 6; i++) {
      try {
        const res = await fetch(LG.base + path, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const d = await res.json();
        if (d && d.status === 200) return d.data;
        throw new Error("bad payload");
      } catch (e) {
        last = e;
        await new Promise(r => setTimeout(r, Math.min(900 * (i + 1), 5000)));
      }
    }
    throw last || new Error("legend api failed");
  }
  async function lgResolvePath(t) {
    if (t.lgPath) return t.lgPath;
    if (t.lgId && LG.urlCache[t.lgId]) { t.lgPath = LG.urlCache[t.lgId]; return t.lgPath; }
    const d = await lgApi("/api/episodes/" + encodeURIComponent(t.lgId));
    const p = d && d.url;
    if (!p) throw new Error("no media url");
    LG.urlCache[t.lgId] = p;
    lgUrlSave();
    t.lgPath = p;
    return p;
  }
  async function lgDownload(t) {
    try {
      const p = await lgResolvePath(t);
      const a = document.createElement("a");
      a.href = lgMedia(p);
      a.target = "_blank";
      a.rel = "noopener";
      try {
        const base = (typeof safeName === "function")
          ? safeName(t.artist + " - " + t.name) : (t.name || "audio");
        a.download = base + ".mp3";
      } catch (_) {}
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 4000);
      toast("已唤起下载；若浏览器直接播放，可用菜单保存到本地");
      return true;
    } catch (e) {
      toast("下载地址获取失败，请稍后再试");
      return false;
    }
  }
  function lgTrack(e, album) {
    const num = e.episodeNum || e.num || "";
    const nm = e.episodeName || e.name || "";
    const n = parseInt(num, 10);
    let name;
    if (nm) name = num ? ("第" + n + "集 " + nm) : String(nm);
    else if (num) name = "第" + n + "集";
    else name = (album && album.name) || "单集";
    const actor = (album && (album.actor || (album.actors || []).map(x => x.name).join(" / "))) || "";
    return {
      id: "lg_" + (e.id || num),
      server: "legend",
      lgId: e.id || "",
      lgPath: e.url || e.path || "",
      name: name,
      artist: actor || (album && album.name) || "传奇书场",
      pic: lgPic(album && album.poster),
      lgAlbum: album && album.id,
      lgAlbumName: album && album.name
    };
  }
  function lgCoverNode(p, name) {
    const cover = el("div", "pl-cover");
    const u = lgPic(p);
    if (u) {
      const img = document.createElement("img");
      img.loading = "lazy";
      img.src = u;
      img.alt = "";
      img.addEventListener("error", () => {
        img.remove();
        cover.classList.add("is-ph");
        cover.textContent = (name || "书").slice(0, 1);
      });
      cover.appendChild(img);
    } else {
      cover.classList.add("is-ph");
      cover.textContent = (name || "书").slice(0, 1);
    }
    return cover;
  }

  function renderLegend() {
    const segBox = $("#lgSeg");
    if (segBox) {
      segBox.innerHTML = "";
      const types = (LG.cat.types || []).slice().sort((a, b) =>
        LG_TYPE_ORDER.indexOf(a.a) - LG_TYPE_ORDER.indexOf(b.a));
      if (!types.some(t => t.a === LG.seg)) LG.seg = "storytelling";
      types.forEach(t => {
        const b = el("button", "seg" + (t.a === LG.seg ? " is-on" : ""), t.n);
        b.type = "button";
        b.dataset.lg = "seg";
        b.dataset.t = t.a;
        segBox.appendChild(b);
      });
    }
    renderLegendGrid();
  }

  function renderLegendGrid() {
    const grid = $("#lgGrid");
    if (!grid) return;
    const q = (LG.q || "").trim().toLowerCase();
    let list;
    if (q) {
      list = (LG.cat.albums || []).filter(a => (a.n || "").toLowerCase().includes(q));
    } else {
      list = (LG.cat.albums || []).filter(a => a.t === LG.seg);
    }
    list = list.slice().sort((a, b) => (b.v || 0) - (a.v || 0));
    grid.innerHTML = "";
    if (!list.length) {
      grid.innerHTML = '<p class="empty">没有匹配的专辑，换个书名试试。</p>';
      return;
    }
    list.forEach(a => {
      const card = el("button", "pl-card");
      card.type = "button";
      card.appendChild(lgCoverNode(a.p, a.n));
      const cnt = el("span", "pl-count", lgFmtV(a.v) + " 播放");
      card.firstChild.appendChild(cnt);
      card.appendChild(el("p", "pl-name", a.n));
      const fi = lgFull(a.i);
      const sg0 = LG.cat.sg;
      const isSgCard = !!(sg0 && a.i === sg0.i);
      const subParts = [];
      if (isSgCard) {
        subParts.push(sg0.a || "袁阔成");
        subParts.push("366集");
      } else {
        if (fi && fi.a) subParts.push(fi.a);
        if (fi && fi.e && fi.e.length) subParts.push(fi.e.length + "集");
        else if (a.typeName) subParts.push(a.typeName);
      }
      card.appendChild(el("p", "pl-desc", subParts.join(" · ") || "传奇书场"));
      card.addEventListener("click", () => openLegendAlbum(a.i));
      grid.appendChild(card);
    });
  }

  async function openLegendAlbum(id, resumePos) {
    const sg = LG.cat.sg;
    const isSg = !!(sg && id === sg.i);
    const meta = (LG.cat.albums || []).find(a => a.i === id);
    showView("list");
    S.listFrom = "lg";
    S.lgKind = isSg ? "ps" : lgKindOf(meta && meta.t);
    const dl = $("#listDl"), fv = $("#listFav");
    if (dl) dl.style.display = "none";
    if (fv) fv.style.display = "none";
    $("#listName").textContent = isSg ? sg.n : (meta ? meta.n : "传奇书场");
    $("#listMeta").textContent = "正在加载集数…";
    const _ld0 = $("#listDesc");
    if (_ld0) { _ld0.textContent = ""; _ld0.hidden = true; }
    $("#listCover").innerHTML = "";
    $("#listTracks").innerHTML = '<p class="empty">正在拉取回目…</p>';

    let album = null, eps = [];
    try {
      if (isSg) {
        album = { id: sg.i, name: sg.n, poster: sg.p, actor: sg.a, typeAlias: "storytelling",
          description: "袁阔成评书代表作，366 回全本，普通话经典版本。" };
        eps = sg.e.map(pair => ({
          id: "sg-" + pair[0], episodeNum: pair[0], episodeName: pair[1],
          url: "storytelling/三国演义/" + pair[0] + ".mp3"
        }));
      } else {
        const full = lgFull(id);
        if (full && full.e && full.e.length) {
          // 4.24 内置全量集表：零分段请求，秒开
          album = {
            id: id,
            name: (meta && meta.n) || id,
            poster: meta && meta.p,
            actor: full.a || "",
            description: full.d || "",
            typeAlias: (meta && meta.t) || ""
          };
          S.lgKind = lgKindOf(meta && meta.t);
          eps = full.e.map(x => ({ episodeNum: x[0], episodeName: x[1] || "", id: x[2] || "" }));
        } else {
          album = await lgApi("/api/albums/" + encodeURIComponent(id));
          S.lgKind = lgKindOf(album.typeAlias || (meta && meta.t));
          const secs = (album.episodeSections || []).map(x => x.value);
          let ix = 0;
          const worker = async () => {
            while (ix < secs.length) {
              const rng = secs[ix++];
              try {
                const arr = await lgApi("/api/albums/" + encodeURIComponent(id) +
                  "/getSectionEpisodes?range=" + encodeURIComponent(rng));
                (arr || []).forEach(e => eps.push(e));
              } catch (_) {}
            }
          };
          await Promise.all([worker(), worker(), worker()]);
        }
      }
    } catch (e) {
      $("#listMeta").textContent = "加载失败";
      $("#listTracks").innerHTML =
        '<p class="empty">传奇书场接口暂时不稳定，请返回后重试。</p>';
      return;
    }

    const byKey = new Map();
    eps.forEach(e => byKey.set(String(e.episodeNum || e.num || e.id), e));
    const arr = Array.from(byKey.values()).sort((a, b) =>
      (parseInt(a.episodeNum || a.num, 10) || 0) - (parseInt(b.episodeNum || b.num, 10) || 0));

    if (!arr.length) {
      $("#listMeta").textContent = "暂未公开集数";
      $("#listTracks").innerHTML =
        '<p class="empty">源站暂未开放这部书的集数（可能需要登录、已下架或仅开放部分），先听听其他专辑吧。</p>';
      return;
    }

    const actor = album.actor ||
      ((album.actors || []).map(x => x.name).filter(Boolean).join(" / "));
    const pl = {
      key: "lg:" + id,
      name: album.name,
      pic: lgPic(album.poster),
      kind: S.lgKind || "ps",
      lg: true,
      lgDesc: album.description || ""
    };
    const tracks = arr.map(e => lgTrack(e, album));
    openListData(pl, tracks);
    $("#listMeta").textContent =
      (actor ? actor + " · " : "") + "共 " + tracks.length + " 集 · 传奇书场";
    if (dl) dl.style.display = "none";
    if (fv) fv.style.display = "none";
    if (resumePos && resumePos.id != null) {
      const ridx = tracks.findIndex(t => String(t.id) === String(resumePos.id));
      if (ridx >= 0) {
        playQueue(tracks, ridx, pl.name, "lg:" + id);
        const rseek = () => { try { if (audio.duration && isFinite(audio.duration) && resumePos.pos < audio.duration - 3) audio.currentTime = resumePos.pos; } catch (_) {} };
        audio.addEventListener("loadedmetadata", rseek, { once: true });
        setTimeout(rseek, 1500);
        openPlayer();
      }
    }
  }

  function renderLgHit(q) {
    const box = $("#lgHit");
    if (!box) return;
    box.innerHTML = "";
    const k = (q || "").trim();
    if (!k) return;
    const low = k.toLowerCase();
    const hits = [];
    const sg = LG.cat.sg;
    if (sg && (sg.n.toLowerCase().includes(low) || k.indexOf("三国") >= 0 || k.indexOf("袁阔成") >= 0)) {
      hits.push({ i: sg.i, n: sg.n, p: sg.p, a: sg.a, tot: sg.tot });
    }
    (LG.cat.albums || []).forEach(a => {
      if (a.n && a.n.toLowerCase().includes(low) && !hits.some(h => h.i === a.i)) hits.push(a);
    });
    // 播讲人名命中（如搜“单田芳/郭德纲”）
    (LG.cat.albums || []).forEach(a => {
      if (hits.some(h => h.i === a.i)) return;
      const fi = lgFull(a.i);
      if (fi && fi.a && fi.a.toLowerCase().includes(low)) hits.push(a);
    });
    if (!hits.length) return;

    box.appendChild(el("div", "lg-hit-title", "传奇书场 · 名家原声"));
    hits.slice(0, 4).forEach(a => {
      const c = el("button", "lg-hit-card");
      c.type = "button";
      const cov = lgCoverNode(a.p, a.n);
      cov.classList.remove("pl-cover");
      cov.classList.add("lg-hit-cover");
      c.appendChild(cov);
      const mid = el("span", "lg-hit-meta");
      mid.appendChild(el("strong", null, a.n));
      const fi = lgFull(a.i);
      const actor = a.a || (fi && fi.a) || "";
      const tot = a.tot || (fi && fi.e && fi.e.length) || 0;
      mid.appendChild(el("em", null,
        (actor ? actor + " · " : "") + (tot ? "全" + tot + "集" : "传奇有声")));
      c.appendChild(mid);
      c.appendChild(el("span", "lg-hit-go", "收听 ›"));
      c.addEventListener("click", () => openLegendAlbum(a.i));
      box.appendChild(c);
    });
  }

  function lgHomeCard() {
    const sg = LG.cat.sg;
    const c = el("button", "xs-card");
    c.type = "button";
    const cover = el("span", "xs-cover");
    cover.style.overflow = "hidden";
    const img = document.createElement("img");
    img.src = lgPic(sg.p);
    img.loading = "lazy";
    img.style.cssText = "width:100%;height:100%;object-fit:cover";
    img.addEventListener("error", () => { img.remove(); cover.classList.add("is-ph"); cover.textContent = "三国"; });
    cover.appendChild(img);
    c.appendChild(cover);
    c.appendChild(el("p", "xs-name", "袁阔成·三国演义"));
    c.appendChild(el("p", "xs-tip", "传奇书场 · 366回全本"));
    c.addEventListener("click", () => openLegendAlbum(sg.i));
    return c;
  }

  function initLegend() {
    if (LG.bound) return;
    LG.bound = true;
    document.addEventListener("click", (e) => {
      const b = e.target.closest ? e.target.closest("[data-lg]") : null;
      if (!b) return;
      const act = b.dataset.lg;
      if (act === "back") showView("xsp");
      else if (act === "more") showView("lg");
      else if (act === "rail-more") {
        const map = { xs: "crosstalk", ps: "storytelling", book: "audiobooks" };
        LG.seg = map[xspSeg] || "storytelling";
        LG.q = "";
        const si = $("#lgSearch");
        if (si) si.value = "";
        showView("lg");
      }
      else if (act === "open-sg") openLegendAlbum(LG.cat.sg.i);
      else if (act === "seg") { LG.seg = b.dataset.t; renderLegend(); }
    });
    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "lgSearch") {
        LG.q = e.target.value;
        renderLegendGrid();
      }
    });
  }
  initLegend();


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
    showView("list");{const _ld=$("#listDl"),_fv=$("#listFav");if(_ld)_ld.style.display="";if(_fv)_fv.style.display="";}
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
    if (t.server === "legend") return lgDownload(t);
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

  function progAlbumTitle(key, p) {
    if (p && p.title) return p.title;
    try { const pl = byKey(key); if (pl && pl.name) return pl.name; } catch (_) {}
    if (key && key.indexOf("lg:") === 0) {
      const id = key.slice(3);
      const a = (LG.cat.albums || []).find(x => x.i === id);
      if (a) return a.n;
    }
    if (key && key.indexOf("id:") === 0) {
      const pid = key.slice(3);
      const a = ALL.find(x => String(x.id) === pid);
      if (a) return a.name;
    }
    return (p && p.artist) || "正在收听";
  }
  function renderProgHistory() {
    const head = $("#progHead"), box = $("#progList"), tip = $("#progTip");
    if (!head || !box) return;
    const rows = Object.keys(S.prog || {}).map(k => ({ key: k, p: S.prog[k] }))
      .filter(r => r.p && r.p.pos > 5 && !(r.p.dur > 30 && r.p.pos > r.p.dur - 8))
      .sort((a, b) => (b.p.at || 0) - (a.p.at || 0))
      .slice(0, 15);
    if (!rows.length) { head.hidden = true; box.innerHTML = ""; return; }
    head.hidden = false;
    if (tip) {
      const au = (S.stat && S.stat.audioSec) || 0;
      tip.textContent = au >= 60 ? "评书有声 · 累计 " + fmtLong(au) : "评书有声 · 按回目续播";
    }
    const clearBtn = $("#progClear");
    if (clearBtn && !clearBtn.dataset.bound) {
      clearBtn.dataset.bound = "1";
      clearBtn.addEventListener("click", () => {
        if (!Object.keys(S.prog || {}).length) { toast("还没有收听进度"); return; }
        if (!confirm("清空全部收听进度？\n各专辑里的“继续收听”也会一起清除（收藏与歌曲不受影响）。")) return;
        S.prog = {};
        store.set(LS.prog, S.prog);
        renderProgHistory();
        toast("已清空收听历史");
      });
    }
    box.innerHTML = "";
    rows.forEach(({ key, p }) => {
      const b = el("button", "mine-row");
      b.type = "button";
      const ico = el("span", "mine-ico");
      ico.innerHTML = '<svg><use href="#i-ear"/></svg>';
      const txt = el("div", "mine-txt");
      txt.appendChild(el("strong", "", p.name || "上一回"));
      const sub = progAlbumTitle(key, p) + " · 听到 " + fmt(p.pos) + (p.dur > 30 ? " / " + fmt(p.dur) : "");
      txt.appendChild(el("span", "", sub));
      const del = el("span", "prog-del");
      del.setAttribute("role", "button");
      del.setAttribute("aria-label", "删除这条记录");
      del.textContent = "\u2715";
      del.addEventListener("click", (e) => {
        e.stopPropagation();
        try { delete S.prog[key]; } catch (_) {}
        store.set(LS.prog, S.prog);
        renderProgHistory();
        toast("已移除这条收听记录");
      });
      b.appendChild(ico); b.appendChild(txt); b.appendChild(del);
      b.addEventListener("click", () => resumeProg(key));
      box.appendChild(b);
    });
  }
  async function resumeProg(key) {
    const p = S.prog && S.prog[key];
    if (!p) return;
    if (key.indexOf("lg:") === 0) { openLegendAlbum(key.slice(3), p); return; }
    let pl = null;
    try { pl = byKey(key); } catch (_) {}
    if (!pl && key.indexOf("id:") === 0) {
      const pid = key.slice(3);
      pl = ALL.find(a => String(a.id) === pid) || null;
    }
    if (!pl) { toast("原来的专辑暂时找不到了，可从最近播放里重开"); return; }
    await openList(pl);
    const list = S.listAll || [];
    const idx = list.findIndex(t => String(t.id) === String(p.id));
    if (idx < 0) { toast("这份曲目有更新，可在列表里手动选回"); return; }
    playQueue(list, idx, pl.name, ctxKeyOf(pl));
    const seek = () => { try { if (audio.duration && isFinite(audio.duration) && p.pos < audio.duration - 3) audio.currentTime = p.pos; } catch (_) {} };
    audio.addEventListener("loadedmetadata", seek, { once: true });
    setTimeout(seek, 1500);
    openPlayer();
  }

  function renderMine() {
    renderProgHistory();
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

  function curIsAudioCtx() {
    const k = S.ctxKey || "";
    if (k.indexOf("lg:") === 0) return true;
    try {
      const pl = byKey(k);
      if (pl && (pl.kind === "xs" || pl.kind === "ps" || pl.kind === "book")) return true;
    } catch (_) {}
    return false;
  }
  function statAddSec(n) {
    const st = S.stat;
    st.sec = (st.sec || 0) + n;
    if (curIsAudioCtx()) st.audioSec = (st.audioSec || 0) + n;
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
    const ea = $("#stAudio");
    if (ea) ea.textContent = fmtLong(st.audioSec || 0);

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
    if (t.ephemeral) return;
    if (audio.dataset.tid && audio.dataset.tid !== String(t.id)) return;
    if (!isFinite(audio.currentTime) || audio.currentTime < 2) return;
    const now = Date.now();
    if (!force && now - progSaveAt < 4000) return;
    progSaveAt = now;
    const pos = Math.floor(audio.currentTime);
    const dur = isFinite(audio.duration) && audio.duration > 0 ? Math.floor(audio.duration) : 0;
    S.prog[key] = { id: t.id, name: t.name, artist: t.artist || "", i: S.qIndex, pos, dur, at: now, title: (typeof S.curList === "string" ? S.curList : "") };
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

  const SPEEDS = [1, 1.25, 1.5, 2, 0.8];
  function speedText(v) { return (v === 1 ? "1.0" : String(v)) + "×"; }
  function applySpeed() {
    audio.playbackRate = S.speed;
    const b = $("#speedBtn");
    if (b) b.textContent = speedText(S.speed);
    const c = $("#pvSpeedChip");
    if (c) c.textContent = speedText(S.speed);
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

  /* ==================== 4.44 听书操控：±15s / 倍速快捷 / 锁屏耳机线控 ==================== */
  let msState444 = "";
  function seekBy444(delta) {
    if (!audio.duration || !isFinite(audio.duration)) { toast("还没缓冲好，稍等再拖进度"); return; }
    const d = audio.duration;
    audio.currentTime = Math.max(0, Math.min(d, audio.currentTime + delta));
    try { saveProg(true); } catch (e) {}
  }
  function syncListen444(playing) {
    const box = $("#pvListenCtl");
    if (box) box.hidden = !curIsAudioCtx();
    if ("mediaSession" in navigator) {
      const st = playing ? "playing" : "paused";
      if (st !== msState444) {
        msState444 = st;
        try { navigator.mediaSession.playbackState = st; } catch (e) {}
      }
    }
  }
  function updateMediaMeta444() {
    if (!("mediaSession" in navigator) || !S.track) return;
    try {
      const pl = S.ctxKey ? byKey(S.ctxKey) : null;
      const isLg = S.ctxKey && S.ctxKey.indexOf("lg:") === 0;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: S.track.name || "音乐坞",
        artist: S.track.artist || "",
        album: (pl && pl.name) || (isLg ? "传奇书场" : "") || ""
      });
    } catch (e) {}
  }
  function setupMediaSession444() {
    if (!("mediaSession" in navigator)) return;
    try {
      const ms = navigator.mediaSession;
      ms.setActionHandler("play", () => audio.play().catch(() => {}));
      ms.setActionHandler("pause", () => audio.pause());
      ms.setActionHandler("previoustrack", () => prev());
      ms.setActionHandler("nexttrack", () => next(true));
      try { ms.setActionHandler("seekbackward", d => seekBy444(-((d && d.seekOffset) || 15))); } catch (e) {}
      try { ms.setActionHandler("seekforward", d => seekBy444((d && d.seekOffset) || 15)); } catch (e) {}
      try {
        ms.setActionHandler("seekto", d => {
          if (d && isFinite(d.seekTime)) {
            audio.currentTime = d.seekTime;
            try { saveProg(true); } catch (e) {}
          }
        });
      } catch (e) {}
    } catch (e) {}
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
    resetCircuit();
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

    let url;
    try {
      url = (t.direct || (t.url && t.server !== "legend"))
        ? t.url
        : t.server === "legend"
          ? lgMedia(await lgResolvePath(t))
          : api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br);
    } catch (e) {
      if (S.track && S.track.id === t.id) toast("这一集地址没取到，可换一集或稍后重试");
      return;
    }
    if (!S.track || S.track.id !== t.id) return;
    audio.playbackRate = S.speed;
    audio.dataset.tid = String(t.id);
    audio.dataset.lgErr = "";
    audio.src = url;
    /* 注意：不 await play()。线路不通时这个 promise 会一直悬着，
       等到它会连带把后面的兜底和歌词一起卡死。 */
    audio.play().catch(async () => {
      if (!S.track || S.track.id !== t.id) return;
      if (t.direct) { autoSkip("这个导入链接暂时播不了，已跳到下一条"); return; }
      if (t.server === "legend") { toast("这集加载失败，试试下一集"); return; }
      if (await blobFallback(t, 0)) return;
      audio.src = api(MIRRORS[1], "url", t.server, t.id, "br=" + S.br);
      audio.play().catch(async () => {
        if (!S.track || S.track.id !== t.id) return;
        if (await blobFallback(t, 0)) return;
        autoSkip("这首暂时播不了，已跳到下一首");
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

  /* 4.37 连续死链熔断：版权灰单上不再一首接一首空跳。
     同一首的 play 拒绝 / error / 卡顿守护可能同时回调，用 skipFiredFor 去重；
     连续 FAIL_LIMIT 首自动失败就停下，等用户手动选曲或切歌恢复。 */
  const FAIL_LIMIT = 5;
  let failStreak = 0;
  let skipFiredFor = "";
  let circuitOpen = false;
  function notePlayOk() {
    failStreak = 0;
    skipFiredFor = "";
    if (circuitOpen) circuitOpen = false;
  }
  function resetCircuit() {
    failStreak = 0;
    skipFiredFor = "";
    circuitOpen = false;
  }
  function autoSkip(msg) {
    const t = S.track;
    if (!t || t.server === "legend") return; // 传奇书场为独立源，不自动切，避免误停
    if (skipFiredFor === String(t.id)) return; // 同一首只自动跳一次
    skipFiredFor = String(t.id);
    failStreak++;
    clearStallGuard();
    if (failStreak >= FAIL_LIMIT) {
      circuitOpen = true;
      try { audio.pause(); } catch (_) {}
      toast("连续 " + FAIL_LIMIT + " 首无法播放，已停止自动切歌；请手动选曲或切下一首，也可去收音机换个台");
      return;
    }
    toast(msg || "这首暂时播不了，已跳到下一首");
    setTimeout(() => next(true), 650);
  }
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
    if (t && (t.server === "legend" || t.direct)) return;
    stallTimer = setTimeout(async () => {
      stallTimer = null;
      if (!S.track || S.track.id !== t.id) return;
      if (audio.currentTime > 0.4 || audio.readyState >= 2) return;
      const ok = await blobFallback(t, 0);
      if (!ok) autoSkip("这首线路不通，已跳过");
    }, 4500);
  }

  function next(auto) {
    saveProg(true);
    if (!auto) resetCircuit();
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
    resetCircuit();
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
    if (t.server === "legend") {
      if (audio.dataset.lgErr === String(t.id)) return;
      audio.dataset.lgErr = String(t.id);
      toast("这集播放出错，可能是源站抖动，可重试或换一集");
      return;
    }
    if (t.direct) {
      if (audio.dataset.dirErr === String(t.id)) return;
      audio.dataset.dirErr = String(t.id);
      toast("导入的音频加载失败，可能链接已失效或被源站限制");
      return;
    }
    const alt = audio.src.includes("qijieya") ? MIRRORS[1] : MIRRORS[0];
    const target = api(alt, "url", t.server, t.id, "br=" + S.br);
    if (audio.dataset.retried === target) { autoSkip("这首播不了，跳过"); return; }
    audio.dataset.retried = target;
    const pos = audio.currentTime;
    audio.src = target;
    audio.currentTime = pos || 0;
    audio.play().catch(() => {});
  });
  audio.addEventListener("play", syncPlayUI);
  audio.addEventListener("playing", notePlayOk);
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
    const needle = $("#pvNeedle");
    if (needle) needle.classList.toggle("is-playing", playing);
    renderPvSub();
    syncRowHighlight();
    syncListen444(playing);
  }

  function updateNowPlaying() {
    const t = S.track;
    if (!t) return;
    $("#pvTitle").textContent = t.name;
    renderPvSub();
    updateMediaMeta444();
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
    const brTxt0 = $("#pvBrTxt");
    if (brTxt0) brTxt0.textContent = t.server === "legend" ? "原声" : brLabel(S.br);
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

  /* 4.26 播放页副标题：歌手 + 队列序号（对应 24/27） */
  function renderPvSub() {
    const t = S.track;
    const a = $("#pvArtist");
    if (!t || !a) return;
    let s = t.artist || "";
    if (S.queue && S.queue.length > 1 && S.qIndex >= 0) {
      s += (s ? " · " : "") + (S.qIndex + 1) + "/" + S.queue.length;
    }
    a.textContent = s;
  }

  /* 4.26 歌词偏移校准：按曲目记忆；正值=歌词延后（歌词比人声快时调） */
  function lrcTrackKey(t) {
    t = t || S.track;
    return t ? (t.server || "x") + "::" + (t.id != null ? t.id : "") : "";
  }
  function lrcOffsetFor(t) {
    const k = lrcTrackKey(t);
    const v = k ? +(S.lrcOffMap || {})[k] : 0;
    return isFinite(v) ? v : 0;
  }
  function saveLrcOffMap() {
    try {
      const keys = Object.keys(S.lrcOffMap || {});
      if (keys.length > 600) keys.slice(0, keys.length - 600).forEach(k => { delete S.lrcOffMap[k]; });
      store.set(LS.lrcOff, S.lrcOffMap);
    } catch {}
  }
  function updateLrcOffUI() {
    const el = $("#lfOffVal");
    if (el) {
      const v = S.lrcOff || 0;
      el.textContent = (v > 0 ? "+" : "") + v.toFixed(1) + "s";
    }
  }
  function adjustLrcOff(d) {
    if (!S.lyrics || !S.lyrics.length) { toast("当前没有可校准的歌词"); return; }
    let v = Math.round(((S.lrcOff || 0) + d) * 10) / 10;
    v = Math.max(-5, Math.min(5, v));
    S.lrcOff = v;
    const k = lrcTrackKey();
    if (k) {
      if (Math.abs(v) < 0.05) delete S.lrcOffMap[k];
      else S.lrcOffMap[k] = v;
      saveLrcOffMap();
    }
    updateLrcOffUI();
    S.lyricAt = -1;
    syncLyric(true);
    toast(Math.abs(v) < 0.05
      ? "歌词偏移已复位"
      : (v > 0 ? "歌词延后 " : "歌词提前 ") + Math.abs(v).toFixed(1) + " 秒");
  }
  function resetLrcOff() {
    if (!S.lyrics || !S.lyrics.length) { toast("当前没有可校准的歌词"); return; }
    S.lrcOff = 0;
    const k = lrcTrackKey();
    if (k) { delete S.lrcOffMap[k]; saveLrcOffMap(); }
    updateLrcOffUI();
    S.lyricAt = -1;
    syncLyric(true);
    toast("歌词偏移已复位");
  }

  function lgLyricLines(t) {
    const alb = t && t.lgAlbumName ? "《" + t.lgAlbumName + "》" : "传奇书场";
    return { now: (t && t.artist ? t.artist + " · " : "") + alb, next: "有声节目暂无逐字歌词，静心聆听即可" };
  }
  async function loadLyric(t) {
    S.lyrics = [];
    S.lrcOff = lrcOffsetFor(t);
    updateLrcOffUI();
    renderLyricFull();
    if (t && t.server === "legend") {
      const L = lgLyricLines(t);
      $("#pvLyricNow").textContent = L.now;
      $("#pvLyricNext").textContent = L.next;
      const p1 = $("#pvLyricP1"), p2 = $("#pvLyricP2"), n2 = $("#pvLyricN2");
      if (p1) p1.textContent = ""; if (p2) p2.textContent = ""; if (n2) n2.textContent = "";
      return;
    }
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
        if (S.track && S.track.server === "legend") {
          const L = lgLyricLines(S.track);
          now.textContent = L.now; nx.textContent = L.next;
        } else {
          now.textContent = "纯音乐，请欣赏";
          nx.textContent = "";
        }
        if (n2) n2.textContent = "";
      }
      return;
    }
    const t = audio.currentTime;
    let idx = -1;
    for (let i = 0; i < list.length; i++) {
      if (list[i].t + (S.lrcOff || 0) <= t + 0.15) idx = i; else break;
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
      box.innerHTML = S.track && S.track.server === "legend"
        ? '<p class="empty">传奇书场 · 本节目暂无逐字字幕</p>'
        : '<p class="empty">纯音乐或暂无歌词</p>';
      return;
    }
    S.lyrics.forEach((l, i) => {
      const prev = i ? S.lyrics[i - 1] : null;
      const n = el("button", "lf-line" + (prev && l.t - prev.t > 5 ? " gap" : ""), l.text);
      n.type = "button";
      n.dataset.t = String(l.t);
      n.addEventListener("click", () => {
        audio.currentTime = l.t + (S.lrcOff || 0);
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
  const VIEWS = ["home", "list", "xsp", "lg", "mine", "search", "set", "artist", "pls", "rank", "square", "dl", "minepl", "stat", "radio", "au"];
  function showView(name) {
    VIEWS.forEach(v => {
      const n = $("#view-" + v);
      if (n) n.hidden = v !== name;
    });
    const tabView = (name === "radio" || name === "au") ? "home" : name;
    $$("#tabbar .tab").forEach(t => t.classList.toggle("is-on", t.dataset.view === tabView));
    window.scrollTo({ top: 0 });
    if (name === "radio") { rdoRender(); rbOnShow(); }
    if (name === "au") auOnShow();
    if (name === "mine") renderMine();
    if (name === "search") applySearchTab();
    if (name === "stat") renderStat();
    if (name === "xsp" && !$("#xsTracks").children.length) renderXsp();
    if (name === "lg") renderLegend();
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
      try { renderLgHit(""); } catch (e) {}
      tip.textContent = "输入关键词，在全库曲目里找";
      return;
    }
    const token = ++searchToken;
    tip.textContent = "正在曲库里找…";
    box.innerHTML = "";
    arBox.innerHTML = "";
    const low = k.toLowerCase();
    try { renderLgHit(k); } catch (e) {}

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

    $("#listBack").addEventListener("click", () => {
      if (S.listFrom === "lg") { S.listFrom = ""; showView("lg"); }
      else showView("home");
    });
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
      S.stat = { songs: {}, artists: {}, sec: 0, audioSec: 0, plays: 0, days: {} };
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
      if (S.track && S.track.server === "legend") { toast("传奇书场为源站原声，无需切换音质"); return; }
      const order = [128, 192, 320, 740, 999];
      S.br = order[(order.indexOf(S.br) + 1) % order.length];
      store.set(LS.br, S.br);
      $("#pvBrTxt").textContent = brLabel(S.br);
      toast("音质：" + ($("#pvBrTxt").textContent));
      if (S.track) { const t = S.track; const pos = audio.currentTime; audio.src = api(MIRRORS[0], "url", t.server, t.id, "br=" + S.br); audio.currentTime = pos; audio.play().catch(() => {}); }
      syncQuality();
    });

    $("#openLyric").addEventListener("click", () => {
      if (Date.now() - (S.swipeAt || 0) < 500) return;
      openLyricFull();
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
      if (S.track && S.track.server !== "legend") {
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
    const bBack15 = $("#pvBack15"), bFwd15 = $("#pvFwd15"), bChip444 = $("#pvSpeedChip");
    if (bBack15) bBack15.addEventListener("click", () => seekBy444(-15));
    if (bFwd15) bFwd15.addEventListener("click", () => seekBy444(15));
    if (bChip444) bChip444.addEventListener("click", cycleSpeed);
    setupMediaSession444();
    $("#lrcScrollBtn").addEventListener("click", toggleLrcAuto);
    $("#resumeBtn").addEventListener("click", resumeLast);
    $("#lfMinus").addEventListener("click", () => stepLfz(-1));
    $("#lfPlus").addEventListener("click", () => stepLfz(1));
    $("#lfOffBtn").addEventListener("click", () => {
      if (!S.lyrics || !S.lyrics.length) { toast("当前是纯音乐或有声节目，没有逐字歌词可校准"); return; }
      const bar = $("#lfOffBar");
      if (bar) bar.hidden = !bar.hidden;
    });
    document.querySelectorAll("#lfOffBar [data-off]").forEach(b =>
      b.addEventListener("click", () => adjustLrcOff(+b.dataset.off)));
    $("#lfOffReset").addEventListener("click", resetLrcOff);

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
    if (t) t.textContent = (S.track && S.track.server === "legend") ? "原声" : brLabel(S.br);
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

  /* 4.45 播放页水平手势：封面/歌词整片跟手滑动切歌，点封面播放暂停；
     垂直方向不锁定，交给播放页统一的下滑收起/上滑歌词手势。 */
  (function bindPlayerHSwipe445() {
    const body = document.querySelector("#player .pv-body");
    const disc = $("#pvDisc");
    if (!body) return;
    let sx = 0, sy = 0, st = 0, dx = 0, locked = "", tracking = false;
    const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) {} };
    const movers = () => body.querySelectorAll(".pv-disc-wrap, #openLyric");
    const paint = x => movers().forEach(el => {
      el.style.transition = "none";
      el.style.transform = "translateX(" + x + "px)";
      el.style.opacity = String(Math.max(0.32, 1 - Math.abs(x) / 460));
    });
    const rebound = () => movers().forEach(el => {
      el.style.transition = "transform .22s ease, opacity .22s ease";
      el.style.transform = "";
      el.style.opacity = "";
      setTimeout(() => { el.style.transition = ""; }, 240);
    });
    // 进度条、播放控制、操作按钮、听书胶囊等保留各自的触摸行为
    const interactive = t => !!(t && t.closest && t.closest(
      "input,textarea,select,a,.pv-seek,.pv-ctrl,.pv-actions,.pv-listen,.pv-times,.pv-lf"
    ));
    body.addEventListener("touchstart", e => {
      if (e.touches.length !== 1 || interactive(e.target)) { tracking = false; return; }
      const p = e.touches[0];
      sx = p.clientX; sy = p.clientY; st = Date.now(); dx = 0; locked = ""; tracking = true;
    }, { passive: true });
    body.addEventListener("touchmove", e => {
      if (!tracking) return;
      const p = e.touches[0];
      dx = p.clientX - sx;
      const dy = p.clientY - sy;
      if (!locked && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) {
        locked = Math.abs(dx) > Math.abs(dy) * 1.25 ? "x" : "y";
      }
      if (locked === "x") paint(dx);
    }, { passive: true });
    body.addEventListener("touchend", e => {
      if (!tracking) return;
      tracking = false;
      const p = e.changedTouches[0];
      const ex = p.clientX - sx, ey = p.clientY - sy, dt = Date.now() - st;
      const fast = dt < 320 && Math.abs(ex) > 38 && Math.abs(ex) > Math.abs(ey) * 1.2;
      const far = Math.abs(ex) > 62 && Math.abs(ex) > Math.abs(ey) * 1.3;
      if (locked === "x") {
        rebound();
        if (fast || far) {
          S.swipeAt = Date.now();
          buzz(8);
          if (ex < 0) next(true); else prev();
        }
      }
      locked = "";
    }, { passive: true });
    if (disc) {
      disc.style.cursor = "pointer";
      disc.addEventListener("click", () => {
        if (Date.now() - (S.swipeAt || 0) < 500) return; // 刚结束滑动，不当作点击
        togglePlay();
      });
    }
  })();

  /* 4.45 手势说明弹层 */
  (function bindGestureHelp445() {
    const btn = $("#gestureHelpBtn"), sh = $("#gestureSheet");
    if (!btn || !sh) return;
    const close = () => { sh.hidden = true; };
    btn.addEventListener("click", () => { sh.hidden = false; });
    const d = $("#gstDown");
    if (d) d.addEventListener("click", close);
    sh.addEventListener("click", e => { if (e.target === sh) close(); });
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
    initRadio();
    initAudius();
    initRb();
    showView("home");
    try { const dv = new URLSearchParams(location.search).get("view"); if (dv && VIEWS.indexOf(dv) >= 0) showView(dv); } catch (e) {}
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

  /* ==================== 4.27 广播电台 / 助眠白噪音 ====================
     独立音频通路：电台走单独 Audio，白噪音用 WebAudio 实时合成，
     不进入主播放队列 / 续播 / 歌词逻辑；与主播放器单向互斥。 */
  const RDO_STATIONS = [
    { id: "cnr1", name: "中国之声", cat: "央广新闻", url: "https://lhttp.qtfm.cn/live/15318317/64k.mp3", tone: 0 },
    { id: "cri-old", name: "CRI 怀旧金曲", cat: "经典老歌", url: "https://lhttp.qingting.fm/live/5022038/64k.mp3", tone: 0 },
    { id: "asiafm", name: "Asia FM 亚洲音乐台", cat: "流行音乐", url: "https://lhttp.qingting.fm/live/5022405/64k.mp3", tone: 4 },
    { id: "classic947", name: "上海经典 947", cat: "古典音乐", url: "https://lhttp.qingting.fm/live/267/64k.mp3", tone: 2 },
    { id: "suzhou", name: "苏州音乐广播", cat: "城市音乐", url: "https://lhttp.qingting.fm/live/2803/64k.mp3", tone: 5 },
    { id: "hz968", name: "杭州动听 968", cat: "流行音乐", url: "https://lhttp.qingting.fm/live/4866/64k.mp3", tone: 1 },
    { id: "harbin", name: "哈尔滨音乐广播", cat: "城市音乐", url: "https://lhttp.qingting.fm/live/839/64k.mp3", tone: 3 },
    { id: "morning", name: "清晨音乐台", cat: "轻音乐", url: "https://lhttp.qingting.fm/live/4915/64k.mp3", tone: 2 },
    { id: "radioio", name: "R/a/dio 二次元", cat: "动画歌曲", url: "https://relay0.r-a-d.io/main.mp3", tone: 3 },
    { id: "npr", name: "NPR News", cat: "英语新闻", url: "https://npr-ice.streamguys1.com/live.mp3", tone: 1 },
    { id: "ahps", name: "安徽小说评书广播", cat: "相声评书", url: "https://lhttp.qtfm.cn/live/1951/64k.mp3", tone: 3 },
    { id: "brtv876", name: "北京文艺广播", cat: "相声评书", url: "https://brtv-radiolive.rbc.cn/alive/fm876.m3u8", tone: 4 },
    { id: "dexs", name: "德云社相声台", cat: "相声评书", url: "https://proxy.breezeradio.com.cn/proxy/audio?url=https%3A%2F%2Fstream.zeno.fm%2Fyqawwmweq8mtv", tone: 3 },
    { id: "hsps", name: "衡水评书广播", cat: "相声评书", url: "https://lhttp.qtfm.cn/live/5021940/64k.mp3", tone: 4 },
    { id: "shxq", name: "上海戏剧曲艺广播", cat: "相声评书", url: "https://lhttp-hw.qtfm.cn/live/269/64k.mp3", tone: 2 },
    { id: "hnxi", name: "河南戏曲广播", cat: "戏曲", url: "https://stream.hndt.com/live/yule/playlist.m3u8", tone: 5 },
    { id: "czxi", name: "潮州戏曲广播", cat: "戏曲", url: "https://lhttp.qingting.fm/live/4595/64k.mp3", tone: 1 }
  ];
  const RDO_NOISES = [
    { id: "rain", name: "雨声", cat: "沙沙落雨", kind: "rain", tone: 5 },
    { id: "waves", name: "海浪", cat: "起伏潮声", kind: "waves", tone: 2 },
    { id: "stream", name: "溪流", cat: "潺潺流水", kind: "stream", tone: 2 },
    { id: "wind", name: "夜风", cat: "低沉嗡鸣", kind: "wind", tone: 1 },
    { id: "fire", name: "篝火", cat: "噼啪柴火", kind: "fire", tone: 3 },
    { id: "night", name: "夜虫", cat: "林间虫鸣", kind: "night", tone: 4 },
    { id: "chime", name: "风铃", cat: "清透随风", kind: "chime", tone: 5 },
    { id: "white", name: "白噪音", cat: "均匀嘶声", kind: "white", tone: 0 }
  ];
  const RDO_VOL = 0.9;
  const RDO_FADE_S = 20; // 定时结束前多少秒开始渐弱
  let rdoAudio = null, rdoAC = null, rdoGain = null, rdoCur = null, rdoStatus = "";
  let rdoSleepTimer = null, rdoSleepEnd = 0;
  let rdoFxTimer = null, rdoFxGen = 0;
  let rdoQueue = [], rdoQi = -1, rdoFailStreak = 0, rdoSkipTimer = null;
  let rdoHls = null, rdoSrcToken = 0;

  function rdoPlaying() {
    if (!rdoCur) return false;
    if (rdoCur.type === "noise") return !!rdoAC && rdoAC.state === "running";
    return !!rdoAudio && !rdoAudio.paused && !rdoAudio.ended;
  }

  function rdoSleepText() {
    if (!rdoSleepEnd) return "";
    const s = Math.max(0, Math.round((rdoSleepEnd - Date.now()) / 1000));
    return " · " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " 后关闭";
  }

  function rdoSetState(msg) {
    rdoStatus = msg || "";
    const st = $("#rnState");
    if (st && rdoCur) st.textContent = (msg || (rdoPlaying() ? "播放中" : "已暂停")) + rdoSleepText();
  }

  function rdoStopNoiseGraph() {
    rdoFxGen++;
    if (rdoFxTimer) { clearTimeout(rdoFxTimer); rdoFxTimer = null; }
    if (rdoAC) { try { rdoAC.close(); } catch (e) {} rdoAC = null; }
    rdoGain = null;
  }

  // 取消渐弱并把电台/合成音景音量复位（手动暂停、重设定时、切台时调用）
  function rdoRestoreVolume() {
    if (rdoAudio) { try { rdoAudio.volume = RDO_VOL; } catch (e) {} }
    if (rdoGain && rdoAC) {
      try {
        const t = rdoAC.currentTime;
        rdoGain.gain.cancelScheduledValues(t);
        rdoGain.gain.setValueAtTime(RDO_VOL, t);
      } catch (e) {}
    }
  }

  function rdoNoiseBuffer(ctx, kind) {
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    if (kind === "wind" || kind === "waves" || kind === "fire" || kind === "night" || kind === "chime") {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.4;
      }
    } else {
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function rdoStartNoise(kind) {
    rdoStopNoiseGraph();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { toast("这台设备不支持合成音景"); return false; }
    const ctx = new AC();
    rdoAC = ctx;
    const gen = rdoFxGen;

    // 所有声部统一汇到 master，做淡入与总音量
    const master = ctx.createGain();
    rdoGain = master;
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    // 持续噪声床
    const src = ctx.createBufferSource();
    src.buffer = rdoNoiseBuffer(ctx, kind);
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    const bed = ctx.createGain();
    let fType = "lowpass", fFreq = 5200, fQ = 0.6, bedVol = 0.5, lfo = null;
    if (kind === "rain") { fType = "bandpass"; fFreq = 2400; fQ = 0.5; bedVol = 0.5; }
    else if (kind === "waves") { fFreq = 620; bedVol = 0.5; lfo = { rate: 0.12, depth: 260, gdepth: 0.18 }; }
    else if (kind === "wind") { fFreq = 320; bedVol = 0.5; lfo = { rate: 0.07, depth: 120, gdepth: 0.16 }; }
    else if (kind === "stream") { fType = "bandpass"; fFreq = 1700; fQ = 0.4; bedVol = 0.42; lfo = { rate: 0.2, depth: 480, gdepth: 0.08 }; }
    else if (kind === "fire") { fFreq = 520; bedVol = 0.32; }
    else if (kind === "night") { fFreq = 240; bedVol = 0.12; }
    else if (kind === "chime") { fFreq = 480; bedVol = 0.07; }
    else { fFreq = 5200; bedVol = 0.42; }
    filter.type = fType; filter.frequency.value = fFreq; filter.Q.value = fQ;
    bed.gain.value = bedVol;
    src.connect(filter); filter.connect(bed); bed.connect(master);
    src.start();
    master.gain.linearRampToValueAtTime(RDO_VOL, ctx.currentTime + 1.0);

    if (lfo) {
      const fLfo = ctx.createOscillator();
      const fDepth = ctx.createGain();
      fLfo.frequency.value = lfo.rate; fDepth.gain.value = lfo.depth;
      fLfo.connect(fDepth); fDepth.connect(filter.frequency); fLfo.start();
      const gLfo = ctx.createOscillator();
      const gDepth = ctx.createGain();
      gLfo.frequency.value = lfo.rate; gDepth.gain.value = lfo.gdepth;
      gLfo.connect(gDepth); gDepth.connect(bed.gain); gLfo.start();
    }

    // 离散事件音景：篝火噼啪 / 夜虫鸣叫 / 风铃
    if (kind === "fire" || kind === "night" || kind === "chime") {
      const whiteBuf = kind === "fire" ? rdoNoiseBuffer(ctx, "white") : null;
      rdoScheduleFx(ctx, gen, kind, master, whiteBuf);
    }

    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return true;
  }

  // 事件声源结束后断开中间节点，避免整夜播放累积节点
  function rdoAutoFree(src, nodes) {
    src.onended = () => {
      try { src.disconnect(); } catch (e) {}
      (nodes || []).forEach(n => { try { n.disconnect(); } catch (e) {} });
    };
  }

  function rdoFxPan(ctx, dest) {
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.random() * 1.4 - 0.7;
      p.connect(dest);
      return p;
    }
    return dest;
  }

  function rdoScheduleFx(ctx, gen, kind, master, whiteBuf) {
    const range = kind === "fire" ? [120, 430] : kind === "night" ? [850, 2600] : [2300, 6200];
    const tick = () => {
      if (gen !== rdoFxGen || rdoAC !== ctx) return;
      if (ctx.state === "running") {
        try {
          if (kind === "fire") rdoFxCrackle(ctx, master, whiteBuf);
          else if (kind === "night") rdoFxChirps(ctx, master);
          else rdoFxChime(ctx, master);
        } catch (e) {}
      }
      rdoFxTimer = setTimeout(tick, range[0] + Math.random() * (range[1] - range[0]));
    };
    rdoFxTimer = setTimeout(tick, 350);
  }

  // 篝火：高通短噪声爆点
  function rdoFxCrackle(ctx, master, whiteBuf) {
    if (!whiteBuf || Math.random() > 0.82) return;
    const t = ctx.currentTime;
    const dur = 0.02 + Math.random() * 0.06;
    const s = ctx.createBufferSource();
    s.buffer = whiteBuf;
    s.playbackRate.value = 0.8 + Math.random() * 1.6;
    const f = ctx.createBiquadFilter();
    f.type = "highpass"; f.frequency.value = 900 + Math.random() * 2600;
    const g = ctx.createGain();
    const peak = RDO_VOL * (0.07 + Math.random() * 0.2);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const out = rdoFxPan(ctx, master);
    s.connect(f); f.connect(g); g.connect(out);
    s.start(t, Math.random() * 1.4, dur + 0.03);
    s.stop(t + dur + 0.05);
    rdoAutoFree(s, [f, g]);
  }

  // 夜虫：一组高频脉冲鸣叫
  function rdoFxChirps(ctx, master) {
    const t0 = ctx.currentTime + 0.02;
    const n = 5 + Math.floor(Math.random() * 6);
    const base = 3800 + Math.random() * 900;
    const out = rdoFxPan(ctx, master);
    for (let i = 0; i < n; i++) {
      const t = t0 + i * 0.055;
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = base + (Math.random() * 120 - 60);
      const g = ctx.createGain();
      const peak = RDO_VOL * 0.05;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      o.connect(g); g.connect(out);
      o.start(t); o.stop(t + 0.05);
      rdoAutoFree(o, [g]);
    }
  }

  // 风铃：五声音阶基音 + 轻微泛音，长衰减，偶尔叠加和声
  function rdoFxChime(ctx, master) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const pick = () => scale[Math.floor(Math.random() * scale.length)];
    const freqs = Math.random() < 0.3 ? [pick(), pick() * (Math.random() < 0.5 ? 1.5 : 2)] : [pick()];
    const out = rdoFxPan(ctx, master);
    freqs.forEach((freq, ni) => {
      const t = ctx.currentTime + ni * 0.12;
      const decay = 2.6 + Math.random() * 1.4;
      [[1, 0.15], [2.01, 0.05], [2.99, 0.02]].forEach(h => {
        const o = ctx.createOscillator();
        o.type = "sine"; o.frequency.value = freq * h[0];
        const g = ctx.createGain();
        const peak = RDO_VOL * h[1];
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        o.connect(g); g.connect(out);
        o.start(t); o.stop(t + decay + 0.1);
        rdoAutoFree(o, [g]);
      });
    });
  }

  function rdoEnsureAudio() {
    if (rdoAudio) return rdoAudio;
    const a = new Audio();
    a.preload = "none";
    a.volume = RDO_VOL;
    a.addEventListener("playing", () => {
      rdoFailStreak = 0;
      if (rdoSkipTimer) { clearTimeout(rdoSkipTimer); rdoSkipTimer = null; }
      rdoRender();
    });
    a.addEventListener("pause", () => rdoRender());
    a.addEventListener("waiting", () => rdoSetState("正在缓冲…"));
    a.addEventListener("error", () => {
      if (rdoCur && rdoCur.type === "radio") rdoScheduleSkip(rdoCur.id);
    });
    rdoAudio = a;
    return a;
  }

  function rdoDestroyHls() {
    if (rdoHls) {
      try { rdoHls.destroy(); } catch (e) {}
      rdoHls = null;
    }
  }

  function rdoHaltSources() {
    rdoSrcToken++;
    rdoDestroyHls();
    if (rdoAudio) {
      try { rdoAudio.pause(); rdoAudio.removeAttribute("src"); rdoAudio.load(); } catch (e) {}
    }
    rdoStopNoiseGraph();
  }

  // 4.34 直播流失败统一处理：原生 error 与 hls.js fatal 共用，防抖避免连跳
  function rdoScheduleSkip(failId) {
    if (!rdoCur || rdoCur.type !== "radio") { rdoRender(); return; }
    if (rdoSkipTimer) return;
    if (rdoQueue.length > 1 && rdoFailStreak < 6) {
      rdoFailStreak++;
      rdoSetState("连不上，自动换下一台…");
      rdoRender();
      rdoSkipTimer = setTimeout(() => {
        rdoSkipTimer = null;
        if (rdoCur && rdoCur.id === failId && !rdoPlaying()) rdoStep(1);
      }, 800);
    } else {
      rdoSetState("这台暂时连不上，点下一台或换个地区/分类");
      toast("电台连接失败，可点下一台");
      rdoRender();
    }
  }

  // 4.33 电台换台队列（仅电台；音景不进换台队列）
  function rdoSetQueue(list, id) {
    rdoQueue = (list || []).filter(x => x && x.id && x.url);
    const k = String(id);
    rdoQi = rdoQueue.findIndex(x => String(x.id) === k);
    rdoFailStreak = 0;
  }
  function rdoStep(dir) {
    if (rdoCur && rdoCur.type !== "radio") return;
    if (rdoQueue.length < 2) { toast("当前列表可换的电台不足"); return; }
    if (rdoSkipTimer) { clearTimeout(rdoSkipTimer); rdoSkipTimer = null; }
    const n = rdoQueue.length;
    rdoQi = rdoQi < 0 ? 0 : (rdoQi + dir + n) % n;
    rdoFailStreak = 0;
    rdoSelect(rdoQueue[rdoQi], "radio");
  }

  // 4.34 模拟调频刻度：队列按顺序均匀分布在 88.0–107.9MHz（仅交互隐喻，实为网络流）
  let fmDragging = false;
  function fmFreqOf(i, n) {
    if (n <= 1) return 92.0;
    return 88.0 + i * (19.9 / (n - 1));
  }
  function fmNearest(v) {
    const n = rdoQueue.length;
    if (n < 2) return 0;
    let best = 0, bd = Infinity;
    for (let i = 0; i < n; i++) {
      const d = Math.abs(fmFreqOf(i, n) - v);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function fmSync() {
    const deck = $("#fmDeck");
    if (!deck) return;
    const multi = !!(rdoCur && rdoCur.type === "radio" && rdoQueue.length > 1);
    deck.hidden = !multi;
    if (!multi) return;
    const n = rdoQueue.length;
    const i = rdoQi < 0 ? 0 : Math.min(rdoQi, n - 1);
    const f = fmFreqOf(i, n);
    const dial = $("#fmDial"), freq = $("#fmFreq"), name = $("#fmName");
    if (!fmDragging && dial) dial.value = f.toFixed(1);
    if (!fmDragging && freq) freq.textContent = f.toFixed(1);
    if (name) name.textContent = (rdoCur && rdoCur.name) || (rdoQueue[i] && rdoQueue[i].name) || "—";
  }
  function fmPreview(v) {
    const i = fmNearest(v);
    const f = fmFreqOf(i, rdoQueue.length);
    const freq = $("#fmFreq"), name = $("#fmName");
    if (freq) freq.textContent = f.toFixed(1);
    if (name && rdoQueue[i]) name.textContent = rdoQueue[i].name;
    return i;
  }

  function rdoSelect(item, type) {
    if (rdoCur && rdoCur.type === type && rdoCur.id === item.id) { rdoToggle(); return; }
    rdoHaltSources();
    try { audio.pause(); } catch (e) {}
    try { auYield(); } catch (e) {}
    rdoCur = { id: item.id, name: item.name, cat: item.cat, type: type, url: item.url || "", kind: item.kind || "", tone: (item.tone == null ? 2 : item.tone) };
    if (type === "radio") {
      const a = rdoEnsureAudio();
      const tok = ++rdoSrcToken;
      a.volume = RDO_VOL;
      rdoSetState(/\.m3u8(\?|$)/i.test(item.url) ? "正在连接直播流…" : "正在连接…");
      const isHls = /\.m3u8(\?|$)/i.test(item.url);
      const nativeHls = a.canPlayType && a.canPlayType("application/vnd.apple.mpegurl");
      if (isHls && !nativeHls && window.Hls && Hls.isSupported()) {
        rdoDestroyHls();
        const hls = new Hls({ liveDurationInfinity: true, lowLatencyMode: false });
        rdoHls = hls;
        hls.loadSource(item.url);
        hls.attachMedia(a);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          if (tok === rdoSrcToken) a.play().catch(() => rdoSetState("浏览器拦截了自动播放，再点一下播放"));
        });
        hls.on(Hls.Events.ERROR, (ev, data) => {
          if (tok !== rdoSrcToken) return;
          if (data && data.fatal) rdoScheduleSkip(item.id);
        });
      } else {
        rdoDestroyHls();
        a.src = item.url;
        a.play().catch(() => rdoSetState("浏览器拦截了自动播放，再点一下播放"));
      }
    } else {
      rdoSetState("正在生成…");
      if (!rdoStartNoise(item.kind)) { rdoCur = null; rdoRender(); return; }
      rdoSetState("循环播放中");
    }
    rdoRender();
  }

  function rdoToggle() {
    if (!rdoCur) return;
    if (rdoPlaying()) {
      if (rdoCur.type === "radio") { try { rdoAudio.pause(); } catch (e) {} }
      else if (rdoAC) { rdoAC.suspend().catch(() => {}); }
      rdoRestoreVolume();
      rdoSetState("已暂停");
    } else {
      try { audio.pause(); } catch (e) {}
      try { auYield(); } catch (e) {}
      if (rdoCur.type === "radio") {
        const a = rdoEnsureAudio();
        if (!a.src && rdoCur.url) a.src = rdoCur.url;
        a.play().catch(() => { rdoSetState("暂时播不了，换一台试试"); toast("这台暂时连不上"); });
        rdoSetState("直播中");
      } else {
        if (!rdoAC) rdoStartNoise(rdoCur.kind);
        else rdoAC.resume().catch(() => {});
        rdoSetState("循环播放中");
      }
    }
    rdoRender();
  }

  function rdoSetSleep(min) {
    if (rdoSleepTimer) { clearInterval(rdoSleepTimer); rdoSleepTimer = null; }
    rdoSleepEnd = min > 0 ? Date.now() + min * 60000 : 0;
    rdoRestoreVolume();
    $$("#radioSleep .chip").forEach(c => c.classList.toggle("is-on", parseInt(c.dataset.min, 10) === min));
    if (min > 0) {
      toast(min + " 分钟后自动关闭");
      rdoSleepTimer = setInterval(rdoTick, 1000);
    }
    rdoRender();
  }

  function rdoTick() {
    if (rdoSleepEnd && rdoSleepEnd <= Date.now()) {
      if (rdoSleepTimer) { clearInterval(rdoSleepTimer); rdoSleepTimer = null; }
      rdoSleepEnd = 0;
      if (rdoPlaying()) rdoToggle();
      rdoSetState("定时已到，已关闭");
      $$("#radioSleep .chip").forEach(c => c.classList.toggle("is-on", c.dataset.min === "0"));
      return;
    }
    // 结束前 RDO_FADE_S 秒渐弱（电台调 HTMLAudio 音量，合成音景调总增益）
    let fading = false;
    if (rdoSleepEnd && rdoPlaying()) {
      const remain = (rdoSleepEnd - Date.now()) / 1000;
      if (remain <= RDO_FADE_S) {
        fading = true;
        const ratio = Math.max(0.0001, remain / RDO_FADE_S);
        if (rdoCur.type === "radio" && rdoAudio) {
          try { rdoAudio.volume = RDO_VOL * ratio; } catch (e) {}
        } else if (rdoGain && rdoAC && rdoAC.state === "running") {
          try { rdoGain.gain.setTargetAtTime(RDO_VOL * ratio, rdoAC.currentTime, 0.3); } catch (e) {}
        }
      }
    }
    const st = $("#rnState");
    if (st && rdoCur) {
      const base = fading ? "渐弱关闭中" : (rdoStatus || (rdoPlaying() ? "播放中" : "已暂停"));
      st.textContent = base + rdoSleepText();
    }
  }

  function rdoCardInner(it, mark) {
    return '<span class="rc-cover tone-' + it.tone + '">' +
      '<span class="rc-mark">' + mark + '</span>' +
      '<span class="rc-eq"><i></i><i></i><i></i></span></span>' +
      '<span class="rc-meta"><strong>' + it.name + '</strong><em>' + it.cat + '</em></span>';
  }

  function rdoBuildGrids() {
    const rg = $("#radioGrid");
    if (rg && !rg.children.length) {
      RDO_STATIONS.forEach(it => {
        const b = el("button", "r-card");
        b.type = "button"; b.dataset.id = it.id; b.dataset.type = "radio";
        b.innerHTML = rdoCardInner(it, it.name.slice(0, 1));
        b.addEventListener("click", () => { rdoSetQueue(RDO_STATIONS, it.id); rdoSelect(it, "radio"); });
        rg.appendChild(b);
      });
    }
    const ng = $("#noiseGrid");
    if (ng && !ng.children.length) {
      RDO_NOISES.forEach(it => {
        const b = el("button", "r-card");
        b.type = "button"; b.dataset.id = it.id; b.dataset.type = "noise";
        b.innerHTML = rdoCardInner(it, it.name.slice(0, 1));
        b.addEventListener("click", () => rdoSelect(it, "noise"));
        ng.appendChild(b);
      });
    }
  }

  /* 4.31 广播收藏：内置/全球电台与合成音景统一存本机 */
  const RDO_FAV_KEY = "mdv4_radiofav_v1";
  let rdoFavs = store.get(RDO_FAV_KEY, []);
  function rdoFavKeyOf(o) { return (o.type || "radio") + "::" + o.id; }
  function rdoFavIndex(cur) {
    if (!cur) return -1;
    const k = rdoFavKeyOf(cur);
    return rdoFavs.findIndex(f => f.k === k);
  }
  function rdoSaveFavs() { store.set(RDO_FAV_KEY, rdoFavs); }
  function rdoToggleFavCur() {
    if (!rdoCur) return;
    const i = rdoFavIndex(rdoCur);
    if (i >= 0) {
      rdoFavs.splice(i, 1);
      toast("已取消收藏");
    } else {
      rdoFavs.unshift({
        k: rdoFavKeyOf(rdoCur), type: rdoCur.type, id: rdoCur.id,
        name: rdoCur.name, cat: rdoCur.cat || "", url: rdoCur.url || "",
        kind: rdoCur.kind || "", tone: rdoCur.tone
      });
      if (rdoFavs.length > 80) rdoFavs.length = 80;
      toast("已收藏，可在广播页顶部续听");
    }
    rdoSaveFavs();
    rdoBuildFavs();
    rdoRender();
  }
  function rdoRemoveFav(k) {
    const i = rdoFavs.findIndex(f => f.k === k);
    if (i < 0) return;
    rdoFavs.splice(i, 1);
    rdoSaveFavs();
    rdoBuildFavs();
    rdoRender();
  }
  function rdoBuildFavs() {
    const head = $("#rdoFavHead"), grid = $("#favRadioGrid"), cnt = $("#rdoFavCount");
    if (!grid) return;
    const has = rdoFavs.length > 0;
    if (head) head.hidden = !has;
    grid.hidden = !has;
    if (cnt) cnt.textContent = has ? (rdoFavs.length + " 个") : "";
    grid.innerHTML = "";
    rdoFavs.forEach(it => {
      const b = el("button", "r-card");
      b.type = "button";
      b.dataset.id = it.id; b.dataset.type = it.type;
      b.innerHTML = rdoCardInner(it, (it.name || "?").slice(0, 1));
      const x = el("button", "rc-unfav");
      x.type = "button";
      x.setAttribute("aria-label", "取消收藏");
      x.innerHTML = '<svg><use href="#i-heart-fill"/></svg>';
      x.addEventListener("click", e => { e.stopPropagation(); rdoRemoveFav(it.k); });
      const cover = b.querySelector(".rc-cover");
      (cover || b).appendChild(x);
      b.addEventListener("click", () => {
        if (it.type === "radio") rdoSetQueue(rdoFavs.filter(f => f.type === "radio"), it.id);
        else { rdoQueue = []; rdoQi = -1; }
        rdoSelect(it, it.type);
      });
      grid.appendChild(b);
    });
  }

  function rdoRender() {
    const playing = rdoPlaying();
    ["#radioGrid", "#noiseGrid", "#favRadioGrid"].forEach(sel => {
      const box = $(sel);
      if (!box) return;
      box.querySelectorAll(".r-card").forEach(card => {
        const on = !!rdoCur && card.dataset.id === rdoCur.id && card.dataset.type === rdoCur.type;
        card.classList.toggle("is-on", on);
        card.classList.toggle("is-playing", on && playing);
      });
    });
    const now = $("#radioNow");
    if (!now) return;
    now.hidden = !rdoCur;
    now.classList.toggle("is-playing", playing);
    if (rdoCur) {
      const nm = $("#rnName"); if (nm) nm.textContent = rdoCur.name;
      const st = $("#rnState");
      if (st) st.textContent = (rdoStatus || (playing ? "播放中" : "已暂停")) + rdoSleepText();
      const use = $("#rnPlay svg use");
      if (use) use.setAttribute("href", playing ? "#i-pause" : "#i-play");
      const favBtn = $("#rnFav");
      if (favBtn) {
        const favOn = rdoFavIndex(rdoCur) >= 0;
        favBtn.classList.toggle("is-on", favOn);
        favBtn.setAttribute("aria-pressed", favOn ? "true" : "false");
        const fu = favBtn.querySelector("use");
        if (fu) fu.setAttribute("href", favOn ? "#i-heart-fill" : "#i-heart");
      }
      const multi = rdoCur.type === "radio" && rdoQueue.length > 1;
      ["#rnPrev", "#rnNext"].forEach(sel => {
        const b = $(sel);
        if (b) b.hidden = !multi;
      });
    } else {
      ["#rnPrev", "#rnNext"].forEach(sel => { const b = $(sel); if (b) b.hidden = true; });
    }
    try { fmSync(); } catch (e) {}
    try { if (typeof rbSync === "function") rbSync(); } catch (e) {}
  }

  function initRadio() {
    rdoBuildGrids();
    rdoBuildFavs();
    const entry = $("#radioEntry");
    if (entry) entry.addEventListener("click", () => showView("radio"));
    const back = $("#radioBack");
    if (back) back.addEventListener("click", () => showView("home"));
    const play = $("#rnPlay");
    if (play) play.addEventListener("click", rdoToggle);
    const fav = $("#rnFav");
    if (fav) fav.addEventListener("click", rdoToggleFavCur);
    const prev = $("#rnPrev");
    if (prev) prev.addEventListener("click", () => rdoStep(-1));
    const next = $("#rnNext");
    if (next) next.addEventListener("click", () => rdoStep(1));
    const fmPrev = $("#fmPrev");
    if (fmPrev) fmPrev.addEventListener("click", () => rdoStep(-1));
    const fmNext = $("#fmNext");
    if (fmNext) fmNext.addEventListener("click", () => rdoStep(1));
    const fmScan = $("#fmScan");
    if (fmScan) fmScan.addEventListener("click", () => rdoStep(1));
    const dial = $("#fmDial");
    if (dial) {
      dial.addEventListener("pointerdown", () => { fmDragging = true; });
      dial.addEventListener("input", () => fmPreview(parseFloat(dial.value) || 88));
      dial.addEventListener("change", () => {
        const i = fmPreview(parseFloat(dial.value) || 88);
        fmDragging = false;
        if (i !== rdoQi && rdoQueue[i]) {
          rdoQi = i; rdoFailStreak = 0;
          rdoSelect(rdoQueue[i], "radio");
        } else {
          fmSync();
        }
      });
      dial.addEventListener("pointerup", () => { fmDragging = false; });
    }
    const chips = $("#radioSleep");
    if (chips) chips.addEventListener("click", e => {
      const b = e.target.closest("[data-min]");
      if (b) rdoSetSleep(parseInt(b.dataset.min, 10) || 0);
    });
    // 主播放器一旦出声，自动让电台/白噪音让路（单向，不反向抢主播放器）
    try {
      audio.addEventListener("play", () => { if (rdoCur && rdoPlaying()) rdoToggle(); });
    } catch (e) {}
    rdoRender();
  }

  /* ==================== 4.28 Audius 免费曲库 ====================
     独立点播通路：自己的 Audio 与播放条，不进主队列/歌词/续播；
     与主播放器、广播模块三方互斥。数据来自 Audius 公开接口（无需 Key）。 */
  const AU_APP = "musicdock";
  const AU_DISCOVER = "https://api.audius.co";
  const AU_PAGE = "https://audius.co";
  let auHost = "";
  let auList = [];
  let auCur = null;
  let auAudio = null;
  let auSeq = 0;
  let auLoaded = false;
  let auScrubbing = false;

  function auEsc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function auFmt(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function auArtist(t) {
    return (t.user && (t.user.name || t.user.handle)) || t.artist || "Audius 艺人";
  }
  function auArt(t) {
    const a = t.artwork || {};
    return a["150x150"] || a["480x480"] || (typeof t.cover_art_sizes === "string" ? t.cover_art_sizes : "") || "";
  }
  function auPageUrl(t) { return AU_PAGE + (t.permalink || ""); }

  async function auDiscover() {
    if (auHost) return auHost;
    try {
      const res = await fetch(AU_DISCOVER, { cache: "no-store" });
      const j = await res.json();
      if (j && Array.isArray(j.data) && j.data[0]) { auHost = j.data[0]; return auHost; }
    } catch (e) {}
    auHost = AU_DISCOVER;
    return auHost;
  }

  function auIcon(playing) {
    const use = document.querySelector("#auPlay use");
    if (use) use.setAttribute("href", playing ? "#i-pause" : "#i-play");
    const now = $("#auNow");
    if (now) now.classList.toggle("is-playing", playing);
  }

  function auSyncRows() {
    const box = $("#auList");
    if (!box) return;
    box.querySelectorAll(".au-row").forEach((row, i) => {
      const t = auList[i];
      const on = !!auCur && t && t.id === auCur.id;
      row.classList.toggle("is-on", on);
      row.classList.toggle("is-playing", on && !!auAudio && !auAudio.paused && !auAudio.ended);
    });
  }

  function auSyncNow() {
    auIcon(!!auAudio && !auAudio.paused && !auAudio.ended);
    auSyncRows();
  }

  function auEnsure() {
    if (auAudio) return auAudio;
    const a = new Audio();
    a.preload = "metadata";
    a.volume = 0.95;
    a.addEventListener("playing", auSyncNow);
    a.addEventListener("pause", auSyncNow);
    a.addEventListener("ended", auSyncNow);
    a.addEventListener("timeupdate", () => {
      if (auScrubbing || !auAudio) return;
      const d = a.duration || (auCur && auCur.duration) || 0;
      const sk = $("#auSeek");
      if (sk && d) sk.value = String(Math.round(a.currentTime / d * 1000));
      const ct = $("#auCurT");
      if (ct) ct.textContent = auFmt(a.currentTime);
    });
    a.addEventListener("loadedmetadata", () => {
      const tt = $("#auTotal");
      if (tt && a.duration) tt.textContent = auFmt(a.duration);
    });
    a.addEventListener("error", () => {
      if (auCur) toast("这首暂时连不上，换一首试试");
      auIcon(false);
      auSyncRows();
    });
    auAudio = a;
    return a;
  }

  function auYield() {
    if (auAudio && !auAudio.paused) { try { auAudio.pause(); } catch (e) {} }
    auSyncNow();
  }

  function auSelect(t) {
    if (auCur && auCur.id === t.id) { auToggle(); return; }
    try { audio.pause(); } catch (e) {}
    try { if (typeof rdoPlaying === "function" && rdoPlaying()) rdoToggle(); } catch (e) {}
    const a = auEnsure();
    auCur = t;
    const now = $("#auNow"); if (now) now.hidden = false;
    const nm = $("#auName"); if (nm) nm.textContent = t.title || "未知曲目";
    const ar = $("#auArtist"); if (ar) ar.textContent = auArtist(t);
    const tt = $("#auTotal"); if (tt) tt.textContent = auFmt(t.duration);
    const ct = $("#auCurT"); if (ct) ct.textContent = "0:00";
    const sk = $("#auSeek"); if (sk) sk.value = "0";
    const img = $("#auCoverImg");
    if (img) {
      const u = auArt(t);
      if (u) { img.style.display = ""; img.src = u; }
      else { img.removeAttribute("src"); img.style.display = "none"; }
    }
    const orig = $("#auOrig"); if (orig) orig.href = auPageUrl(t);
    auIcon(false);
    auSyncRows();
    auDiscover().then(h => {
      if (auCur !== t) return;
      a.src = h + "/v1/tracks/" + encodeURIComponent(t.id) + "/stream?app_name=" + AU_APP;
      a.play().then(auSyncNow).catch(() => { auIcon(false); toast("再点一下播放键开始"); });
    }).catch(() => toast("曲库连接失败，请稍后重试"));
  }

  function auToggle() {
    if (!auCur) return;
    const a = auEnsure();
    if (a.paused) {
      try { audio.pause(); } catch (e) {}
      try { if (typeof rdoPlaying === "function" && rdoPlaying()) rdoToggle(); } catch (e) {}
      if (!a.src) {
        auDiscover().then(h => {
          a.src = h + "/v1/tracks/" + encodeURIComponent(auCur.id) + "/stream?app_name=" + AU_APP;
          a.play().catch(() => toast("这首先播不了，换一首试试"));
        });
      } else {
        a.play().catch(() => toast("这首先播不了，换一首试试"));
      }
    } else {
      a.pause();
    }
  }

  function auRender() {
    const box = $("#auList");
    if (!box) return;
    if (!auList.length) {
      box.innerHTML = '<div class="au-empty">没有找到可播放的曲目，换个关键词试试。</div>';
      return;
    }
    box.innerHTML = auList.map((t, i) => {
      const cover = auArt(t);
      const genre = t.genre ? " · " + auEsc(t.genre) : "";
      return '<button class="au-row" data-i="' + i + '" type="button">' +
        '<span class="au-cover"><span class="au-fallback">♪</span>' +
        (cover ? '<img src="' + auEsc(cover) + '" alt="" loading="lazy">' : "") +
        '<span class="au-eq"><i></i><i></i><i></i></span></span>' +
        '<span class="au-meta"><strong>' + auEsc(t.title || "未知曲目") + '</strong>' +
        '<em>' + auEsc(auArtist(t)) + genre + '</em></span>' +
        '<span class="au-dur">' + auFmt(t.duration) + '</span></button>';
    }).join("");
    box.querySelectorAll("img").forEach(img => img.addEventListener("error", () => { img.style.display = "none"; }));
    box.querySelectorAll(".au-row").forEach(row => row.addEventListener("click", () => {
      const t = auList[Number(row.dataset.i)];
      if (t) auSelect(t);
    }));
    auSyncRows();
  }

  async function auLoad(q, mode) {
    const box = $("#auList");
    const title = $("#auListTitle");
    const cnt = $("#auCount");
    if (!box) return;
    if (title) title.textContent = mode === "trending" ? "热门作品" : ("搜索：" + q);
    if (cnt) cnt.textContent = "";
    box.innerHTML = '<div class="au-loading">正在连接 Audius 曲库…</div>';
    const seq = ++auSeq;
    try {
      const h = await auDiscover();
      const url = mode === "trending"
        ? h + "/v1/tracks/trending?app_name=" + AU_APP + "&limit=30"
        : h + "/v1/tracks/search?app_name=" + AU_APP + "&limit=30&query=" + encodeURIComponent(q);
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const j = await res.json();
      if (seq !== auSeq) return;
      auList = (j.data || []).filter(t => t && t.id && t.is_streamable !== false && !t.is_stream_gated);
      if (cnt) cnt.textContent = auList.length ? auList.length + " 首" : "";
      auRender();
    } catch (e) {
      if (seq !== auSeq) return;
      box.innerHTML = '<div class="au-empty">曲库暂时连不上（公共接口网络波动时，稍后重试）。<br>' +
        '<button class="au-retry" id="auRetry" type="button">重新加载</button></div>';
      const rb = $("#auRetry");
      if (rb) rb.addEventListener("click", () => auLoad(q, mode));
    }
  }

  function auOnShow() {
    if (!auLoaded) { auLoaded = true; auLoad("", "trending"); }
  }

  function initAudius() {
    const entry = $("#auEntry");
    if (entry) entry.addEventListener("click", () => showView("au"));
    const back = $("#auBack");
    if (back) back.addEventListener("click", () => showView("home"));
    const form = $("#auForm");
    if (form) form.addEventListener("submit", ev => {
      ev.preventDefault();
      const inp = $("#auInput");
      const q = ((inp && inp.value) || "").trim();
      $$("#auChips .chip").forEach(c => c.classList.remove("is-on"));
      auLoad(q, q ? "search" : "trending");
    });
    const chips = $("#auChips");
    if (chips) chips.addEventListener("click", ev => {
      const c = ev.target.closest(".chip");
      if (!c) return;
      $$("#auChips .chip").forEach(x => x.classList.toggle("is-on", x === c));
      const q = c.dataset.q || "";
      const inp = $("#auInput");
      if (inp) inp.value = q;
      auLoad(q, c.dataset.mode || "search");
    });
    const play = $("#auPlay");
    if (play) play.addEventListener("click", auToggle);
    const seek = $("#auSeek");
    if (seek) {
      seek.addEventListener("input", () => {
        auScrubbing = true;
        if (auAudio && auAudio.duration) {
          const ct = $("#auCurT");
          if (ct) ct.textContent = auFmt(auAudio.duration * (Number(seek.value) / 1000));
        }
      });
      seek.addEventListener("change", () => {
        if (auAudio && auAudio.duration) auAudio.currentTime = auAudio.duration * (Number(seek.value) / 1000);
        auScrubbing = false;
      });
    }
    const coverImg = $("#auCoverImg");
    if (coverImg) coverImg.addEventListener("error", () => { coverImg.style.display = "none"; });
    try { audio.addEventListener("play", auYield); } catch (e) {}
    auSyncNow();
  }

  /* ==================== 4.29 全球电台目录 radio-browser ====================
     只负责检索/过滤/渲染；播放、定时、互斥与错误提示全部复用 4.27 广播通路。
     仅保留 HTTPS 直链并剔除 HLS(.m3u8)，避免混合内容与原生不支持的流。 */
  const RB_HOSTS = ["de1", "de2", "at1", "fi1"].map(h => "https://" + h + ".api.radio-browser.info");
  let rbHostIdx = 0;
  let rbSeq = 0;
  let rbLoaded = false;
  let rbList = [];

  function rbCat(s, isHls) {
    const parts = [];
    if (isHls) parts.push("HLS直播");
    if (s.countrycode) parts.push(s.countrycode);
    if (s.codec) parts.push(String(s.codec).toUpperCase());
    if (s.bitrate) parts.push(s.bitrate + "k");
    const tag = String(s.tags || "").split(",").map(x => x.trim()).filter(Boolean)[0];
    if (tag) parts.push(tag);
    return parts.slice(0, 3).join(" · ") || "网络电台";
  }

  function rbNorm(arr) {
    const seen = new Set();
    const out = [];
    (arr || []).forEach(s => {
      const u = s.url_resolved || s.url || "";
      if (!s.name || u.indexOf("https://") !== 0) return;
      // 4.34 起保留 HLS（iOS 原生、其他端 hls.js）；仍剔除 http 以避免 HTTPS 混合内容拦截
      const isHls = /\.m3u8(\?|$)/i.test(u);
      const key = u.split("?")[0];
      if (seen.has(key)) return;
      seen.add(key);
      out.push({
        uuid: s.stationuuid || u,
        name: String(s.name).trim(),
        url: u,
        hls: isHls,
        cat: rbCat(s, isHls),
        tone: out.length % 6
      });
    });
    return out;
  }

  async function rbFetch(path) {
    let lastErr = null;
    for (let k = 0; k < RB_HOSTS.length; k++) {
      const idx = (rbHostIdx + k) % RB_HOSTS.length;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 9000);
      try {
        const res = await fetch(RB_HOSTS[idx] + path, { signal: ctrl.signal, cache: "no-store" });
        clearTimeout(timer);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        rbHostIdx = idx;
        return data;
      } catch (e) {
        clearTimeout(timer);
        lastErr = e;
      }
    }
    throw lastErr || new Error("radio-browser unavailable");
  }

  function rbSync() {
    const box = $("#rbList");
    if (!box) return;
    const playing = typeof rdoPlaying === "function" && rdoPlaying();
    box.querySelectorAll(".rb-row").forEach((row, i) => {
      const s = rbList[i];
      const on = !!rdoCur && !!s && rdoCur.type === "radio" && rdoCur.id === s.uuid;
      row.classList.toggle("is-on", on);
      row.classList.toggle("is-playing", on && playing);
    });
  }

  function rbRender() {
    const box = $("#rbList");
    if (!box) return;
    if (!rbList.length) {
      box.innerHTML = '<div class="au-empty">没有找到可直接播放的 HTTPS 电台，换个关键词或分类试试。</div>';
      return;
    }
    box.innerHTML = rbList.map((s, i) => {
      const ch = (s.name[0] || "电");
      return '<button class="au-row rb-row" data-i="' + i + '" type="button">' +
        '<span class="au-cover tone-' + s.tone + '"><span class="au-fallback">' + auEsc(ch) + '</span>' +
        '<span class="au-eq"><i></i><i></i><i></i></span></span>' +
        '<span class="au-meta"><strong>' + auEsc(s.name) + '</strong><em>' + auEsc(s.cat) + '</em></span>' +
        '<span class="rb-live">直播</span></button>';
    }).join("");
    box.querySelectorAll(".rb-row").forEach(row => row.addEventListener("click", () => {
      const s = rbList[Number(row.dataset.i)];
      if (!s) return;
      const item = { id: s.uuid, name: s.name, cat: s.cat, url: s.url, tone: s.tone, hls: s.hls };
      rdoSetQueue(rbList.map(x => ({ id: x.uuid, name: x.name, cat: x.cat, url: x.url, tone: x.tone, hls: x.hls })), s.uuid);
      rdoSelect(item, "radio");
    }));
    rbSync();
  }

  async function rbLoad(q, mode, label) {
    const box = $("#rbList");
    const cnt = $("#rbCount");
    const title = $("#rbTitle");
    if (!box) return;
    const titles = {
      top: "全球热门电台",
      cn: "国内推荐电台",
      region: "地区电台 · " + (label || q || ""),
      city: "城市电台 · " + (label || q || ""),
      tag: "分类 · " + q,
      search: "搜索：" + q
    };
    if (title) title.textContent = titles[mode] || "电台目录";
    if (cnt) cnt.textContent = "";
    box.innerHTML = '<div class="au-loading">正在连接电台目录…</div>';
    const seq = ++rbSeq;
    const ord = "order=clickcount&reverse=true&hidebroken=true";
    let path;
    if (mode === "cn") {
      path = "/json/stations/bycountrycodeexact/CN?limit=60&" + ord;
    } else if (mode === "region") {
      path = "/json/stations/search?countrycode=CN&state=" + encodeURIComponent(q) + "&limit=60&" + ord;
    } else if (mode === "city") {
      path = "/json/stations/search?countrycode=CN&name=" + encodeURIComponent(q) + "&limit=50&" + ord;
    } else if (mode === "tag") {
      path = "/json/stations/bytag/" + encodeURIComponent(q) + "?limit=40&" + ord;
    } else if (mode === "search") {
      path = "/json/stations/search?limit=40&" + ord + "&name=" + encodeURIComponent(q);
    } else {
      path = "/json/stations/topclick/40?hidebroken=true";
    }
    try {
      const data = await rbFetch(path);
      if (seq !== rbSeq) return;
      rbList = rbNorm(data);
      if (cnt) cnt.textContent = rbList.length ? ("可播 " + rbList.length + " 台") : "";
      rbRender();
    } catch (e) {
      if (seq !== rbSeq) return;
      box.innerHTML = '<div class="au-empty">电台目录暂时连不上（公共目录节点波动），稍后重试。<br>' +
        '<button class="au-retry" id="rbRetry" type="button">重新加载</button></div>';
      const rb = $("#rbRetry");
      if (rb) rb.addEventListener("click", () => rbLoad(q, mode));
    }
  }

  function rbOnShow() {
    if (!rbLoaded) { rbLoaded = true; rbLoad("", "top"); }
  }

  function rbClearRegion() {
    const pv = $("#rbProvince");
    if (pv) pv.value = "";
    $$("#rbCityChips .chip").forEach(c => c.classList.remove("is-on"));
  }
  function initRb() {
    const form = $("#rbForm");
    if (form) form.addEventListener("submit", ev => {
      ev.preventDefault();
      const inp = $("#rbInput");
      const q = ((inp && inp.value) || "").trim();
      $$("#rbChips .chip").forEach(c => c.classList.remove("is-on"));
      rbClearRegion();
      rbLoad(q, q ? "search" : "top");
    });
    const chips = $("#rbChips");
    if (chips) chips.addEventListener("click", ev => {
      const c = ev.target.closest(".chip");
      if (!c) return;
      $$("#rbChips .chip").forEach(x => x.classList.toggle("is-on", x === c));
      rbClearRegion();
      const q = c.dataset.q || "";
      const inp = $("#rbInput");
      if (inp) inp.value = (c.dataset.mode === "tag") ? q : "";
      rbLoad(q, c.dataset.mode || "top");
    });
    const pv = $("#rbProvince");
    if (pv) pv.addEventListener("change", () => {
      $$("#rbChips .chip").forEach(c => c.classList.remove("is-on"));
      $$("#rbCityChips .chip").forEach(c => c.classList.remove("is-on"));
      const inp = $("#rbInput");
      if (inp) inp.value = "";
      if (pv.value) {
        const label = pv.options[pv.selectedIndex] ? pv.options[pv.selectedIndex].textContent : pv.value;
        rbLoad(pv.value, "region", label);
      } else {
        const top = document.querySelector('#rbChips .chip[data-mode="top"]');
        if (top) top.classList.add("is-on");
        rbLoad("", "top");
      }
    });
    const cityBox = $("#rbCityChips");
    if (cityBox) cityBox.addEventListener("click", ev => {
      const c = ev.target.closest(".chip[data-city]");
      if (!c) return;
      $$("#rbChips .chip").forEach(x => x.classList.remove("is-on"));
      if (pv) pv.value = "";
      const on = c.classList.contains("is-on");
      $$("#rbCityChips .chip").forEach(x => x.classList.remove("is-on"));
      const inp = $("#rbInput");
      if (on) {
        if (inp) inp.value = "";
        const top = document.querySelector('#rbChips .chip[data-mode="top"]');
        if (top) top.classList.add("is-on");
        rbLoad("", "top");
      } else {
        c.classList.add("is-on");
        const city = c.dataset.city;
        if (inp) inp.value = city;
        rbLoad(city, "city", city);
      }
    });
    rbSync();
  }

  document.addEventListener("DOMContentLoaded", init);
  if (document.readyState !== "loading") init();

  /* ==================== 4.43 我的导入：批量直链 / 播客RSS / 本地文件 ==================== */
  function impUid(prefix) {
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function impParseLine(line) {
    const m = line.match(/https?:\/\/[^\s,，|]+/);
    const url = m ? m[0] : "";
    if (!url) return null;
    let name = line.replace(url, "")
      .replace(/^[\s\-–—|,，:：]+|[\s\-–—|,，:：]+$/g, "").trim();
    if (!name) {
      try { name = decodeURIComponent(url.split("?")[0].split("/").pop() || ""); } catch (e) { name = ""; }
    }
    name = (name || "导入音频").replace(/\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i, "").slice(0, 80);
    return { id: impUid("cus_"), name: name, artist: "我的导入", url: url };
  }
  function impAddItems(items) {
    const cur = customRead();
    const have = new Set(cur.map(x => x.url));
    let n = 0;
    (items || []).forEach(it => {
      if (it && it.url && !have.has(it.url)) { have.add(it.url); cur.push(it); n++; }
    });
    if (n) customWrite(cur);
    return n;
  }
  function impRenderList() {
    const box = $("#impList");
    if (!box) return;
    const items = customRead();
    box.innerHTML = "";
    if (!items.length) {
      box.innerHTML = '<p class="empty">还没有在线导入。粘贴直链或解析 RSS 后保存在本机。</p>';
      return;
    }
    items.slice().reverse().forEach(it => {
      const row = el("div", "mine-row imp-row-item");
      const ico = el("span", "mine-ico"); ico.textContent = "导";
      const txt = el("span", "mine-txt");
      txt.appendChild(el("strong", null, it.name));
      txt.appendChild(el("span", null, (it.artist || "我的导入") + " · 点击打开并连播"));
      const del = el("button", "prog-del imp-del");
      del.type = "button"; del.setAttribute("aria-label", "删除"); del.textContent = "✕";
      del.addEventListener("click", e => {
        e.stopPropagation();
        customWrite(customRead().filter(x => x.id !== it.id));
        impRenderList();
      });
      row.appendChild(ico); row.appendChild(txt); row.appendChild(del);
      row.addEventListener("click", () => {
        const sh = $("#importSheet"); if (sh) sh.hidden = true;
        openList(CUSTOM_PL);
      });
      box.appendChild(row);
    });
  }
  async function impFetchText(url) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (r.ok) {
        const tx = await r.text();
        if (tx && tx.length > 20) return tx;
      }
    } catch (e) {}
    const proxies = [
      "https://api.allorigins.win/raw?url=" + encodeURIComponent(url),
      "https://corsproxy.io/?url=" + encodeURIComponent(url)
    ];
    let last = "公共代理暂不可用";
    for (const p of proxies) {
      try {
        const r = await fetch(p, { cache: "no-store" });
        if (r.ok) {
          const tx = await r.text();
          if (tx && tx.length > 20 && /<(rss|feed|\?xml)/i.test(tx)) return tx;
          last = "代理返回的不是 RSS 内容";
        } else { last = "代理 HTTP " + r.status; }
      } catch (e) { last = String((e && e.message) || e); }
    }
    throw new Error(last);
  }
  function impParseRss(xml) {
    const doc = new DOMParser().parseFromString(xml, "text/xml");
    if (doc.querySelector("parsererror")) throw new Error("RSS 格式解析失败");
    const titleEl = doc.querySelector("channel > title") || doc.querySelector("title");
    const feedTitle = (titleEl && titleEl.textContent || "播客导入").trim();
    let nodes = Array.from(doc.querySelectorAll("item"));
    if (!nodes.length) nodes = Array.from(doc.querySelectorAll("entry"));
    const out = [];
    nodes.forEach(node => {
      const tEl = node.querySelector("title");
      const title = (tEl && tEl.textContent || "未命名单集").trim();
      let url = "";
      const enc = node.querySelector("enclosure");
      if (enc) url = enc.getAttribute("url") || "";
      if (!url) {
        const links = Array.from(node.querySelectorAll("link"));
        const au = links.find(l =>
          l.getAttribute("rel") === "enclosure" ||
          /audio/i.test(l.getAttribute("type") || ""));
        if (au) url = au.getAttribute("href") || au.getAttribute("url") || "";
      }
      if (url) out.push({ id: impUid("cus_"), name: title.slice(0, 90), artist: feedTitle.slice(0, 40), url: url });
    });
    return { title: feedTitle, items: out.slice(0, 60) };
  }
  function initImport443() {
    const openBtn = $("#importOpen");
    const sheet = $("#importSheet");
    if (!openBtn || !sheet) return;
    const close = () => { sheet.hidden = true; };
    openBtn.addEventListener("click", () => { impRenderList(); sheet.hidden = false; });
    const down = $("#impDown");
    if (down) down.addEventListener("click", close);
    sheet.addEventListener("click", e => { if (e.target === sheet) close(); });
    const listBtn = $("#impOpenList");
    if (listBtn) listBtn.addEventListener("click", () => { close(); openList(CUSTOM_PL); });

    const batch = $("#impBatch"), batchBtn = $("#impBatchAdd");
    if (batch && batchBtn) batchBtn.addEventListener("click", () => {
      const items = batch.value.split(/\n+/).map(s => impParseLine(s.trim())).filter(Boolean);
      if (!items.length) { toast("没识别到 http(s) 音频链接"); return; }
      const n = impAddItems(items);
      batch.value = "";
      impRenderList();
      toast(n ? ("已添加 " + n + " 条到我的导入") : "这些链接都已在列表里");
      if (n) { close(); openList(CUSTOM_PL); }
    });

    const rss = $("#impRss"), rssBtn = $("#impRssAdd"), state = $("#impRssState");
    if (rss && rssBtn) rssBtn.addEventListener("click", async () => {
      const u = rss.value.trim();
      if (!/^https?:\/\//.test(u)) { toast("请粘贴 http(s) 开头的 RSS 地址"); return; }
      rssBtn.disabled = true;
      const oldTxt = rssBtn.textContent;
      rssBtn.textContent = "解析中…";
      if (state) state.textContent = "正在获取订阅，跨域时会尝试公共代理，可能稍慢…";
      try {
        const xml = await impFetchText(u);
        const parsed = impParseRss(xml);
        if (!parsed.items.length) throw new Error("这个订阅里没找到音频单集");
        const n = impAddItems(parsed.items);
        if (state) state.textContent = "";
        rss.value = "";
        toast(parsed.title + "：新增 " + n + " 集（最多前 60 集）");
        impRenderList();
        if (n) { close(); openList(CUSTOM_PL); }
      } catch (e) {
        if (state) state.textContent = "获取失败：" + ((e && e.message) || e) + "。可改用批量直链，或换一个 RSS 源。";
      } finally {
        rssBtn.disabled = false;
        rssBtn.textContent = oldTxt;
      }
    });

    const files = $("#impFiles");
    if (files) files.addEventListener("change", () => {
      const fs = Array.from(files.files || []);
      if (!fs.length) return;
      const tracks = fs.map(f => ({
        id: impUid("loc_"),
        name: f.name.replace(/\.[^.]+$/, ""),
        artist: "本地文件",
        url: URL.createObjectURL(f),
        direct: true,
        ephemeral: true
      }));
      close();
      playQueue(tracks, 0, "本地文件", CUSTOM_KEY);
      try { openPlayer(); } catch (e) {}
      toast("本次打开内连播 " + tracks.length + " 个本地文件，刷新后需重新选择");
      files.value = "";
    });
  }
  initImport443();
})();













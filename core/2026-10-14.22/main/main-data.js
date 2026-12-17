// The public post 796 returns the channel avatar. Prefer a real cover when available.
(() => {
  const feed = window.RGBY_NEWS_TG;
  if (!feed || feed.channel !== "rgby_feed") return;
  const existing = feed.list.find(p => p.id === "tg-796");
  if (existing && (!existing.previewOnly || existing.cover)) return;
  const post = existing || {
    id:"tg-796",date:"2026-12-16",status:"published",source:"tg",tag:"Статья",previewOnly:true,
    title:"Как региональному бренду выйти на федеральную аудиторию и не потерять локальность?",
    link:"https://t.me/rgby_feed/796",
    excerpt:"Когда региональный бренд выходит на федеральный рынок, его подстерегают две ловушки.",
    body:"Как сохранить локальный характер бренда\nКогда региональный бренд выходит на федеральный рынок, его подстерегают две ловушки. Можно стереть все местное, чтобы бренд «был понятен всем», и потерять тех, кто его любил. Можно ничего не менять, и тогда отсылки, понятные дома, за пределами региона никто не считает. В карточках разбираем на реальных кейсах, как найти баланс 👇"
  };
  Object.assign(post,{cover:"news/articles/796-a.png",ratio:474/266,layout:"horizontal",
    frame:[12,105,474,266,488,883],alt:"Из региона — на федеральную аудиторию"});
  if (!existing) feed.list.push(post);
})();
// RGBY — главная (разводящая). Тексты — из экспорта Tilda (release/refs/rgby-main-texts.txt).
// Пометка draft: true — текст написан для прототипа, в экспорте его нет.
(function () {
  const IMG = (window.RGBY_BASE ?? "../../") + "assets/images/";
  const DIRECTIONS = [
    { id: "media", n: "01", title: "ТВ/Медиа", sub: "Оформление телеканалов и медиапроектов", text: "Запускаем и переоформляем телеканалы и шоу. Делаем эфирные пакеты, заставки и промо.", tags: ["Айдентика", "Эфирный пакет", "Промо"], href: "../landing/index.html", img: IMG + "cases/k1-1.jpg", ready: true },
    { id: "web", n: "02", title: "Веб", sub: "Сайты и цифровые продукты", text: "Проектируем и делаем сайты для брендов и компаний.", tags: ["Сайты", "Спецпроекты", "CMS"], href: "../web/index.html", img: IMG + "cases/rw-1.jpg", draft: true, ready: true },
    { id: "production", n: "03", title: "Продакшн", sub: "Рекламный продакшн и корпоративное видео", text: "Снимаем рекламные и имиджевые ролики, создаём 3D-графику и анимацию.", tags: ["Съёмки", "CG", "Пост"], href: "../dir/production.html", img: IMG + "cases/start-3.jpg" },
    { id: "rnd", n: "04", title: "R&D", sub: "Исследования и технологии", text: "Тестируем визуальные идеи и технологии для сложной графики до начала производства.", tags: ["CG", "AI", "Реалтайм"], href: "../dir/rnd.html", img: IMG + "cases/tv3-wonderland-2.jpg", draft: true },
    { id: "branding", n: "05", title: "Брендинг", sub: "Диджитал и медиа-брендинг", text: "Придумываем названия и визуальный стиль. Готовим айдентику для упаковки, видео и других носителей.", tags: ["Айдентика", "Стратегия", "Исследования"], href: "../dir/branding.html", img: IMG + "cases/rw-tech-1.jpg" },
    { id: "multimedia", n: "06", title: "Мультимедиа", sub: "Мультимедиа для больших экранов", text: "Создаём CG для выставочных стендов, сцен и больших экранов.", tags: ["Медиафасады", "Выставки", "Форумы"], href: "../dir/multimedia.html", img: IMG + "cases/energiya-pera-5.jpg" }
  ];
  // Новости — из общей базы (content/news/news.js), правятся в CMS новостей
  const NB1 = t => String(t || "").replace(/(^|[\s(«„"])([а-яёА-ЯЁa-zA-Z]{1,2}|[—–])\s+/g, (m, a, w) => a + w + "\u00A0").replace(/\s+([—–])/g, "\u00A0$1");
  const NB = t => NB1(NB1(t));
  const NIMG = s => !s ? "" : /^(https?:|data:|\/)/.test(s) ? s : IMG + s;
  // Лента из Telegram — сотни постов: в блоке только свежие NEWS_MAX (остальные — в канале); ссылка на пост — в окне новости (релиз .13)
  const NEWS_MAX = 15;
  // альбом поста Telegram: все картинки по порядку; если обложку заменили в CMS — она первой
  const nGal = n => { const g = (n.gallery || []).map(x => ({ img: NIMG(x.src), ratio: x.ratio || 0, video: !!x.video })); if (g.length && n.cover && n.gallery[0].src !== n.cover) g.unshift({ img: NIMG(n.cover), ratio: 0, video: false }); return g.length > 1 ? g : []; };
  const NEWS = (window.RGBY_NEWS ? window.RGBY_NEWS.feed() : []).slice(0, NEWS_MAX).map(n => ({ id: n.id, layout: n.previewOnly && n.cover ? "horizontal" : n.layout || "", kind: n.tag, title: NB(n.title), text: NB(n.excerpt), body: NB(n.previewOnly ? String(n.body || "").split(/\n\s*\n/)[0] : n.body), img: NIMG(n.cover), date: window.RGBY_NEWS.fmtDate(n.date), read: window.RGBY_NEWS.readMin(n), draft: n.status !== "published", link: n.link || "", video: !!n.video, ratio: n.ratio || 0, article: n.previewOnly ? { img:NIMG(n.cover), frame:n.frame, alt:n.alt || n.title } : null, gallery: nGal(n), html: n.html || "", head: NB(n.titleFull && n.titleFull.indexOf(String(n.title).replace(/…$/, "")) === 0 ? n.titleFull : n.title) }));
  // Проекты — из общей базы кейсов (content/cases/cases.js, список PAGES.main). Обложки и тексты — те же, что в окне кейса на ТВ/Медиа.
  const DIRID = { "ТВ/Медиа": "media", "Веб": "web", "Продакшн": "production", "R&D": "rnd", "Брендинг": "branding", "Мультимедиа": "multimedia" };
  const LC = (window.RGBY_DATA && window.RGBY_DATA.CASES) || [], RC = window.RGBY_CASES;
  // «Наши проекты» и обложка: все кейсы базы, у которых есть картинки (сначала опубликованные, затем черновики без текстов). imgs — все кадры кейса, чередуются в отображении.
  const asI = v => !v ? "" : /^(https?:|data:|\.|\/)/.test(v) ? v : IMG + v;
  const withPics = RC?.portfolio() || [];
  const PROJECTS = withPics.map(c => { const imgs = [c.media.cover].concat(c.media.gallery || []).map(asI); return { caseId: c.id, kind: c.category, title: c.title, dir: DIRID[c.primary] || "", text: c.short, tags: c.deliverables.slice(0, 3), img: imgs[0], imgs,
    full: { id: c.id, column: c.media.column, year: c.year, title: c.title, client: c.client, category: c.category, short: c.short, description: c.description.join("\n\n"), services: c.deliverables.join(", "), cover: imgs[0], placeholder: false, gallery: imgs.slice(1), video: c.media.video, format: c.media.format, directions: c.directions, flagship: c.flagship, links: c.links, awards: c.awards } }; });
  // Плитки с разными кейсами рядом: по кругу берём k-й кадр каждого кейса (сначала все обложки, затем вторые кадры и т.д.)
  const TILES = []; for (let k = 0, more = true; more; k++) { more = false; PROJECTS.forEach(p => { if (p.imgs[k]) { more = true; TILES.push({ img: p.imgs[k], t: p.title, dir: p.dir || "media", id: p.caseId }); } }); }
  const AWARDS = window.RGBY_AWARDS || [];
  const CLIENT_GROUPS = (window.RGBY_CLIENTS && window.RGBY_CLIENTS.GROUPS) || ["Медиа", "Продакшн", "Бренды"];
  // Логотипы — заглушки из ассетов дизайн-системы; реальные логотипы клиентов нужно получить
  const CLIENTS = window.RGBY_CLIENTS ? window.RGBY_CLIENTS.LIST.map(c => ({ ...c, logo: null })) : [];
  // в собранном файле картинки лежат внутри #rgby-images (data:), путь ../../assets/images/ там не существует
  const IMGMAP = {};
  document.querySelectorAll("#rgby-images img[data-key]").forEach(i => { IMGMAP[i.dataset.key] = i.getAttribute("src"); });
  const fixImg = o => { if (o && typeof o.img === "string" && o.img.indexOf(IMG) === 0) { const k = o.img.slice(IMG.length); if (IMGMAP[k]) o.img = IMGMAP[k]; } return o; };
  [DIRECTIONS, NEWS, PROJECTS].forEach(a => a.forEach(fixImg));
  window.RGBY_MAIN = { TILES,
    DIRECTIONS, NEWS, PROJECTS, AWARDS, CLIENTS, CLIENT_GROUPS,
    HERO: { title: "Креативное агентство\nи CG-продакшн полного цикла", tagline: ["Эфир", "Диджитал", "Большие экраны"] },
    ABOUT: { title: "Придумываем, как бренд выглядит, звучит и движется", text: "Мы работаем там, где ваш бренд встречается со зрителем — в эфире и онлайне, на упаковке и медиафасаде. От первой идеи и ключевого визуала до финального рендера собираем команду под задачу и доводим до результата, который замечают" },
    CLIENTS_LEAD: "Телеканалы и платформы, продакшены и агентства, технологические компании и бренды",
    NEWS_LEAD: "Вот чем заняты прямо сейчас: свежие кейсы, публикации и новости",
    NEWS_PORTAL: "https://t.me/rgby_feed", // портала новостей пока нет — «Все новости» ведут в Telegram-канал (релиз .13); вернуть адрес портала, когда появится
    AWARDS_LEAD: "Хороший кейс всегда говорит сам за себя. Вот чем гордимся:"
  };
})();

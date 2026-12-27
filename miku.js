/* Tenrai's public anime API is authless: https://api.tenrai.org/documentation */
const API = "https://api.tenrai.org/v1";
const GENRES = {
  Action: 1,
  Adventure: 2,
  Comedy: 4,
  Drama: 8,
  Fantasy: 10,
  Horror: 14,
  Mystery: 7,
  Romance: 22,
  "Sci-Fi": 24,
  "Slice of Life": 36,
  Sports: 30,
  Supernatural: 37,
  Suspense: 41,
};
const UI = {
  en: {
    navHome: "Home",
    navBrowse: "Browse",
    navList: "My list",
    searchPlaceholder: "Search any anime...",
    searchLabel: "Search anime",
    languageTitle: "Switch between English and Japanese",
    eyebrow: "Anime discovery",
    heroStart: "Find your next",
    heroAccent: "favourite",
    heroEnd: "anime",
    heroLead:
      "Browse thousands of anime, watch trailers and save your favourites in one place.",
    exploreNow: "Explore now",
    browseAll: "Browse all",
    statAnime: "Anime in the database",
    statGenres: "Genres you can filter",
    statList: "In your list",
    discover: "Discover anime",
    chooseList: "Choose a list",
    browseTitle: "Browse anime",
    allTypes: "All types",
    tvSeries: "TV series",
    movie: "Movie",
    special: "Special",
    ona: "ONA (web)",
    anyStatus: "Any status",
    airingNow: "Airing now",
    finished: "Finished",
    upcoming: "Upcoming",
    anyScore: "Any score",
    score6: "6+ score",
    score7: "7+ score",
    score8: "8+ score",
    score9: "9+ score",
    genre: "Genre",
    type: "Type",
    status: "Status",
    minimumScore: "Minimum score",
    sortBy: "Sort by",
    mostPopular: "Most popular",
    highestRated: "Highest rated",
    newest: "Newest",
    alphabetical: "A to Z",
    bestMatch: "Best match",
    resetFilters: "Reset filters",
    listTitle: "My list",
    animeDetails: "Anime details",
     close: "Close",
    backToTop: "Back to top",
    footerIntro: "Your gateway to the world of anime. Discover new titles, explore genres, and build your personal anime collection.",
    footerNav: "Footer",
    footerDiscover: "Discover",
    footerHome: "Home",
    footerBrowse: "Explore Anime",
    footerList: "My Collection",
    footerAbout: "About AniVerse",
    footerAboutOne: "Anime Discovery Platform",
    footerAboutTwo: "Personalised Watchlist",
    footerAboutThree: "Trailer Integration",
    footerTagline: "Explore more. Discover more.",
    footerDisclaimer:
      "Anime information provided through the Tenrai API. Trailer content is embedded from YouTube. AniVerse is an independent anime discovery project and is not affiliated with MyAnimeList or YouTube.",
    footerCredit: "All rights reserved.",
    savedCount: "Saved anime count",
    all: "All",
    trending: "Trending",
    popular: "Popular",
    topRated: "Top rated",
    action: "Action",
    romance: "Romance",
    drama: "Drama",
    movies: "Movies",
    allGenres: "All genres",
    noAnime: "No anime found.",
    browseEmpty:
      "No anime found. Try a different title or adjust your filters.",
    connectionError:
      "Could not load anime. Check your connection and try again.",
    tryAgain: "Try again",
    loadingMore: "Loading more anime...",
    endOfList: "You have reached the end. That is all the anime for this list.",
    searching: "Searching...",
    loadingAnime: "Loading anime...",
    retryBrowse: "Could not load anime. Please retry.",
    showing: "Showing",
    results: "results",
    listEmpty:
      "Your list is empty. Tap the heart on any anime to save it here.",
    untitled: "Untitled",
    poster: "poster",
    addToList: "Add to my list",
    removeFromList: "Remove from my list",
    episodes: "episodes",
    noDescription: "No description available.",
    trailer: "Trailer",
    noTrailer: "No trailer available for this title.",
    scoreMissing: "N/A",
    dataNotReady: "This anime is not ready to save. Please try again.",
    storageError:
      "Your browser could not save the list. Check your storage settings.",
    languageStorageError:
      "Your language preference could not be saved in this browser.",
    animeTitle: "AniVerse - Anime discovery",
  },
  ja: {
    navHome: "ホーム",
    navBrowse: "作品を探す",
    navList: "マイリスト",
    searchPlaceholder: "アニメを検索...",
    searchLabel: "アニメを検索",
    languageTitle: "日本語と英語を切り替え",
    eyebrow: "アニメを見つけよう",
    heroStart: "次のお気に入りの",
    heroAccent: "アニメ",
    heroEnd: "を見つけよう",
    heroLead:
      "たくさんのアニメを探し、予告編を見て、お気に入りを保存しましょう。",
    exploreNow: "作品を見る",
    browseAll: "すべての作品",
    statAnime: "データベース内の作品数",
    statGenres: "絞り込み可能なジャンル",
    statList: "マイリストの作品数",
    discover: "アニメを見つける",
    chooseList: "リストを選択",
    browseTitle: "アニメを探す",
    allTypes: "すべての種類",
    tvSeries: "テレビシリーズ",
    movie: "映画",
    special: "スペシャル",
    ona: "ONA（ネット配信）",
    anyStatus: "すべての放送状況",
    airingNow: "放送中",
    finished: "放送終了",
    upcoming: "放送予定",
    anyScore: "すべての評価",
    score6: "評価 6 以上",
    score7: "評価 7 以上",
    score8: "評価 8 以上",
    score9: "評価 9 以上",
    genre: "ジャンル",
    type: "種類",
    status: "放送状況",
    minimumScore: "最低評価",
    sortBy: "並べ替え",
    mostPopular: "人気順",
    highestRated: "高評価順",
    newest: "新着順",
    alphabetical: "タイトル順",
    bestMatch: "関連度順",
    resetFilters: "条件をリセット",
    listTitle: "マイリスト",
    animeDetails: "作品の詳細",
    close: "閉じる",
    backToTop: "ページ上部へ",
    footerIntro: "アニメを探して、予告編を見て、お気に入りを保存しましょう。",
    footerNav: "フッター",
    footerDisclaimer:
      "アニメデータはTenrai API（MyAnimeList）を使用しています。予告編はYouTubeで再生されます。このサイトでは本編を配信していません。作品画像の権利は各権利者に帰属します。",
    footerCredit: "Web Technology PBL制作。",
    savedCount: "保存した作品数",
    all: "すべて",
    trending: "話題",
    popular: "人気",
    topRated: "高評価",
    action: "アクション",
    romance: "恋愛",
    drama: "ドラマ",
    movies: "映画",
    allGenres: "すべてのジャンル",
    noAnime: "作品が見つかりません。",
    browseEmpty:
      "作品が見つかりません。別のタイトルを検索するか、条件を変更してください。",
    connectionError:
      "作品を読み込めませんでした。接続を確認して、もう一度お試しください。",
    tryAgain: "再試行",
    loadingMore: "作品を読み込み中...",
    endOfList: "このリストの最後まで表示しました。",
    searching: "検索中...",
    loadingAnime: "作品を読み込み中...",
    retryBrowse: "作品を読み込めませんでした。もう一度お試しください。",
    showing: "表示中",
    results: "件",
    listEmpty: "マイリストは空です。作品のハートを押すとここに保存されます。",
    untitled: "タイトルなし",
    poster: "ポスター",
    addToList: "マイリストに追加",
    removeFromList: "マイリストから削除",
    episodes: "話",
    noDescription: "あらすじはありません。",
    trailer: "予告編",
    noTrailer: "この作品の予告編はありません。",
    scoreMissing: "未評価",
    dataNotReady: "この作品はまだ保存できません。もう一度お試しください。",
    storageError:
      "リストを保存できませんでした。ブラウザーのストレージ設定を確認してください。",
    languageStorageError: "言語設定を保存できませんでした。",
    animeTitle: "AniVerse - アニメを見つけよう",
  },
};
const T = (key) => UI[S.jp ? "ja" : "en"][key] || key;
const JP_GENRES = {
  Action: "アクション",
  Adventure: "冒険",
  Comedy: "コメディ",
  Drama: "ドラマ",
  Fantasy: "ファンタジー",
  Horror: "ホラー",
  Mystery: "ミステリー",
  Romance: "恋愛",
  "Sci-Fi": "SF",
  "Slice of Life": "日常",
  Sports: "スポーツ",
  Supernatural: "超常現象",
  Suspense: "サスペンス",
};
/* The lists on the home page. Each one is loaded page by page while you scroll. */
const FEEDS = [
  { k: "all", u: "/anime?order_by=popularity&sort=asc" },
  { k: "trending", u: "/top/anime?filter=airing" },
  { k: "popular", u: "/top/anime?filter=bypopularity" },
  { k: "topRated", u: "/top/anime" },
  { k: "action", u: "/anime?genres=1&order_by=score&sort=desc&min_score=7.5" },
  {
    k: "romance",
    u: "/anime?genres=22&order_by=score&sort=desc&min_score=7.5",
  },
  { k: "drama", u: "/anime?genres=8&order_by=score&sort=desc&min_score=7.8" },
  { k: "movies", u: "/top/anime?type=movie" },
];
const PAGE_SIZE = 24;

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};

const savedList = read("av_list", []);
const S = {
  jp: read("av_jp", false) === true,
  list: Array.isArray(savedList)
    ? savedList
        .filter(
          (a) =>
            a && Number.isFinite(Number(a.id)) && typeof a.img === "string",
        )
        .map((a) => ({
          id: Number(a.id),
          t: a.t || a.jp || "",
          jp: a.jp || a.t || "",
          img: a.img,
          score: a.score,
          type: a.type,
          eps: a.eps,
          year: a.year,
          status: a.status,
          genres: Array.isArray(a.genres)
            ? a.genres.filter((g) => typeof g === "string")
            : [],
          syn: a.syn,
          yt: a.yt,
        }))
    : [],
};
const data = {
  browseLoaded: false,
  total: null,
  totalFailed: false,
};
const reg = Object.create(null); // id -> anime (used by the popup and My List)
const cache = new Map(); // path -> API answer
const pending = new Map(); // path -> request that is still running
S.list.forEach((a) => (reg[a.id] = a));

/* ---------- API: pace requests, retry temporary failures, avoid duplicate calls ---------- */
let nextRequestAt = 0;
async function waitForRequestSlot() {
  const now = Date.now();
  const wait = Math.max(0, nextRequestAt - now);
  nextRequestAt = now + wait + 350;
  if (wait) await sleep(wait);
}
const timeout = (ms) =>
  typeof AbortSignal !== "undefined" && AbortSignal.timeout
    ? AbortSignal.timeout(ms)
    : undefined;
async function api(path) {
  if (cache.has(path)) return cache.get(path);
  if (pending.has(path)) return pending.get(path);

  const request = (async () => {
    let failure;
    for (let attempt = 0; attempt < 3; attempt++) {
      await waitForRequestSlot();
      try {
        const separator = path.includes("?") ? "&" : "?";
        const response = await fetch(`${API}${path}${separator}sfw=true`, {
          signal: timeout(15000),
        });
        if (response.status === 429 || response.status >= 500) {
          failure = new Error(`Tenrai API returned HTTP ${response.status}`);
        } else if (!response.ok) {
          throw new Error(`Tenrai API returned HTTP ${response.status}`);
        } else {
          const result = await response.json();
          if (!result || !Array.isArray(result.data))
            throw new Error("Tenrai API returned an unexpected response.");
          cache.set(path, result);
          return result;
        }
      } catch (error) {
        if (
          error.message.startsWith("Tenrai API returned HTTP ") &&
          !/HTTP (429|5\d\d)$/.test(error.message)
        )
          throw error;
        failure = error;
      }
      if (attempt < 2)
        await sleep(
          failure?.message.includes("HTTP 429")
            ? 1200 * (attempt + 1)
            : 500 * (attempt + 1),
        );
    }
    throw failure || new Error("Tenrai API request failed after retries");
  })();
  pending.set(path, request);
  try {
    return await request;
  } finally {
    pending.delete(path);
  }
}
const norm = (a) => {
  if (!a || !Number.isFinite(a.mal_id)) return null;
  return (reg[a.mal_id] = {
    id: a.mal_id,
    t: a.title_english || a.title || T("untitled"),
    jp: a.title_japanese || a.title || T("untitled"),
    img: a.images?.jpg?.large_image_url || a.images?.jpg?.image_url,
    score: a.score,
    type: a.type,
    eps: a.episodes,
    year: a.year || a.aired?.prop?.from?.year,
    status: a.status,
    genres: (a.genres || []).map((g) => g.name).filter(Boolean),
    syn: a.synopsis,
    yt: a.trailer?.youtube_id,
  });
};
const clean = (list) => {
  const seen = new Set();
  return (Array.isArray(list) ? list : [])
    .map(norm)
    .filter((a) => a?.img && !seen.has(a.id) && seen.add(a.id));
};

/* ---------- cards ---------- */
const name = (a) => (S.jp ? a.jp : a.t) || a.jp || a.t || T("untitled");
const inList = (id) => S.list.some((a) => a.id === id);
const skeletons = (n) => '<div class="sk"></div>'.repeat(n);
const typeName = (value) => {
  if (!S.jp) return value || "";
  return (
    {
      tv: "テレビシリーズ",
      movie: "映画",
      ova: "OVA",
      ona: "ONA（ネット配信）",
      special: "スペシャル",
    }[String(value || "").toLowerCase()] ||
    value ||
    ""
  );
};
const statusName = (value) => {
  if (!S.jp) return value || "";
  return (
    {
      "currently airing": "放送中",
      "finished airing": "放送終了",
      "not yet aired": "放送予定",
    }[String(value || "").toLowerCase()] ||
    value ||
    ""
  );
};
const genreName = (value) => (S.jp ? JP_GENRES[value] || value : value);
/* drop = true gives the card the waterfall animation. i = its position in the new batch (sets the delay). */
const card = (
  a,
  drop = false,
  i = 0,
) => `<article class="card${drop ? " drop" : ""}" tabindex="0" data-id="${a.id}"${drop ? ` style="--d:${Math.min(i * 60, 600)}ms"` : ""}>
  <div class="poster"><img loading="lazy" src="${esc(a.img)}" alt="${esc(name(a))} ${T("poster")}">
  <span class="score">&#9733; ${a.score ?? T("scoreMissing")}</span>
  <button class="heart ${inList(a.id) ? "on" : ""}" data-heart="${a.id}" aria-label="${T(inList(a.id) ? "removeFromList" : "addToList")}" aria-pressed="${inList(a.id)}">&#9829;</button></div>
  <h3>${esc(name(a))}</h3><p>${esc(typeName(a.type))}${a.eps ? " / " + a.eps + " " + T("episodes") : ""}</p></article>`;
const retry = (key) =>
  `<p class="err">${T("connectionError")}<button data-retry="${key}">${T("tryAgain")}</button></p>`;
let noticeTimer;
function notify(message) {
  const el = $("#notice");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    el.hidden = true;
  }, 4000);
}

/* ---------- hero: real numbers ---------- */
function renderStats() {
  const t = $("#statTotal");
  t.parentElement.hidden = data.totalFailed; // hide the stat if the API gave no number
  t.textContent = data.total
    ? Number(data.total).toLocaleString(S.jp ? "ja-JP" : "en-US")
    : "...";
  $("#statList").textContent = S.list.length;
}
async function loadTotal() {
  try {
    const j = await api("/anime?limit=1"); // we only need pagination.items.total
    const t = j.pagination?.items?.total;
    if (t) data.total = t;
    else data.totalFailed = true;
  } catch (error) {
    data.totalFailed = true;
    console.warn("AniVerse: could not load the anime total.", error);
  }
  renderStats();
}

function renderList(animate = false) {
  $("#mylist").innerHTML = S.list.length
    ? S.list.map((a, i) => card(a, animate, i)).join("")
    : `<p class="muted">${T("listEmpty")}</p>`;
}

/* ---------- infinite scroll ----------
   A "feed" loads one page at a time. An invisible element (the sentinel) sits under the grid.
   When it comes within 800px of the screen, the next page is loaded and added below. */
const io =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            const f = en.target._feed;
            if (en.isIntersecting && f) f.load();
          });
        },
        { rootMargin: "800px 0px" },
      )
    : null;

function makeFeed(o) {
  const f = {
    items: [],
    page: 1,
    more: true,
    loading: false,
    error: false,
    total: 0,
    seq: 0,
  };
  const watch = () => {
    if (io) {
      io.unobserve(o.sentinel);
      io.observe(o.sentinel);
    }
  }; // check again after every page
  const message = () => {
    if (f.error) o.status.innerHTML = retry(o.key);
    else if (f.loading && f.items.length)
      o.status.textContent = T("loadingMore");
    else if (!f.more && f.items.length) o.status.textContent = T("endOfList");
    else o.status.textContent = "";
  };
  f.message = message;
  f.redraw = () => {
    if (f.items.length) o.grid.innerHTML = f.items.map((a) => card(a)).join("");
  }; // no animation
  f.load = async () => {
    if (f.loading || !f.more || f.error) return;
    f.loading = true;
    const my = f.seq,
      first = f.page === 1;
    message();
    try {
      const j = await api(o.path(f.page));
      if (my !== f.seq) return; // an older search finished late: ignore it
      const have = new Set(f.items.map((a) => a.id));
      const fresh = clean(j.data).filter((a) => !have.has(a.id));
      f.items.push(...fresh);
      f.page++;
      f.total = j.pagination?.items?.total;
      f.more = !!j.pagination?.has_next_page && j.data.length > 0;
      if (first)
        o.grid.innerHTML = fresh.length
          ? ""
          : `<p class="muted">${T(o.empty || "noAnime")}</p>`;
      o.grid.insertAdjacentHTML(
        "beforeend",
        fresh.map((a, i) => card(a, true, i)).join(""),
      ); // waterfall only for new cards
      if (o.onPage) o.onPage(f, first);
    } catch (error) {
      if (my !== f.seq) return;
      f.error = true;
      if (first) o.grid.innerHTML = "";
      if (o.onFail) o.onFail(f, first);
      console.warn("AniVerse: could not load a page from Tenrai.", error);
    } finally {
      if (my === f.seq) {
        f.loading = false;
        message();
        watch();
      }
    }
  };
  f.reset = () => {
    f.seq++;
    f.items = [];
    f.page = 1;
    f.more = true;
    f.loading = false;
    f.error = false;
    f.total = 0;
    o.grid.innerHTML = skeletons(12);
    o.status.textContent = "";
    if (o.onReset) o.onReset();
    f.load();
  };
  o.sentinel._feed = f;
  return f;
}

let cur = 0; // which chip (list) is selected on the home page
const sep = (u) => (u.includes("?") ? "&" : "?");
const homeFeed = makeFeed({
  key: "home",
  grid: $("#feed"),
  status: $("#feedStatus"),
  sentinel: $("#feedEnd"),
  path: (page) =>
    FEEDS[cur].u + sep(FEEDS[cur].u) + `limit=${PAGE_SIZE}&page=${page}`,
});

function query(page) {
  const [ob, so] = $("#sort").value.split(":");
  const p = new URLSearchParams({
    limit: String(PAGE_SIZE),
    page: String(page),
  });
  if (ob && so) {
    p.set("order_by", ob);
    p.set("sort", so);
  }
  const q = $("#q").value.trim();
  if (q) p.set("q", q);
  if ($("#genre").value) p.set("genres", $("#genre").value);
  if ($("#type").value) p.set("type", $("#type").value);
  if ($("#status").value) p.set("status", $("#status").value);
  if ($("#score").value) p.set("min_score", $("#score").value);
  return p.toString();
}
const browseFeed = makeFeed({
  key: "browse",
  grid: $("#grid"),
  status: $("#browseStatus"),
  sentinel: $("#browseEnd"),
  path: (page) => "/anime?" + query(page),
  empty: "browseEmpty",
  onReset() {
    updateBrowseInfo();
  },
  onPage: updateBrowseInfo,
  onFail() {
    updateBrowseInfo();
  },
});
function updateBrowseInfo() {
  if (browseFeed.error) $("#info").textContent = T("retryBrowse");
  else if (browseFeed.loading && !browseFeed.items.length)
    $("#info").textContent = $("#q").value.trim()
      ? T("searching")
      : T("loadingAnime");
  else if (browseFeed.items.length)
    $("#info").textContent =
      `${T("showing")} ${browseFeed.items.length}${browseFeed.total ? " / " + browseFeed.total : ""} ${T("results")}`;
  else $("#info").textContent = "";
}
function startBrowse() {
  data.browseLoaded = true;
  browseFeed.reset();
}

function renderAll() {
  homeFeed.redraw();
  browseFeed.redraw();
  renderList(false);
  if (!$("#modal").hidden) {
    const id = Number($("#mbtn")?.dataset.heart);
    const opener = modalOpener;
    if (Number.isFinite(id)) openModal(id);
    modalOpener = opener;
  }
}

function renderChips() {
  $("#chips").innerHTML = FEEDS.map(
    (c, i) =>
      `<button type="button" class="chip${i === cur ? " on" : ""}" data-feed="${i}" aria-pressed="${i === cur}">${T(c.k)}</button>`,
  ).join("");
}
function applyLanguage() {
  $$("[data-i18n]").forEach((el) => {
    el.textContent = T(el.dataset.i18n);
  });
  ["placeholder", "aria-label", "title"].forEach((attribute) => {
    $$(`[data-i18n-${attribute}]`).forEach((el) => {
      const key = attribute
        .split("-")
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join("");
      el.setAttribute(attribute, T(el.dataset[`i18n${key}`]));
    });
  });
  document.documentElement.lang = S.jp ? "ja" : "en";
  document.title = T("animeTitle");
  $("#lang").textContent = S.jp ? "JP" : "EN";
  $("#count").setAttribute("aria-label", T("savedCount"));

  const selectedGenre = $("#genre").value;
  $("#genre").innerHTML =
    `<option value="">${T("allGenres")}</option>` +
    Object.entries(GENRES)
      .map(
        ([genre, id]) =>
          `<option value="${id}">${esc(S.jp ? JP_GENRES[genre] : genre)}</option>`,
      )
      .join("");
  $("#genre").value = selectedGenre;
  renderChips();
  renderAll();
  renderStats();
  homeFeed.message();
  browseFeed.message();
  updateBrowseInfo();
}

/* ---------- views, watchlist, popup ---------- */
function show(v, load = true) {
  $$(".view").forEach((s) => (s.hidden = s.id !== v));
  document.body.classList.toggle("home-active", v === "home");
  $$(".links button").forEach((b) => {
    const active = b.dataset.view === v;
    b.classList.toggle("on", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  if (v === "browse" && load && !data.browseLoaded) startBrowse();
  if (v === "list") renderList(true);
  scrollTo(0, 0);
}
function toggle(id) {
  const i = S.list.findIndex((a) => a.id === id);
  if (i < 0 && !reg[id]) return notify(T("dataNotReady"));
  const previous = S.list.slice();
  i >= 0 ? S.list.splice(i, 1) : S.list.push(reg[id]);
  try {
    localStorage.setItem("av_list", JSON.stringify(S.list));
  } catch (error) {
    S.list = previous;
    console.warn("AniVerse: could not save the watchlist.", error);
    return notify(T("storageError"));
  }
  $("#count").textContent = S.list.length;
  renderStats();
  $$(`[data-heart="${id}"]`).forEach((b) => {
    b.classList.toggle("on", inList(id));
    b.setAttribute("aria-pressed", String(inList(id)));
    b.setAttribute(
      "aria-label",
      T(inList(id) ? "removeFromList" : "addToList"),
    );
  });
  const mb = $("#mbtn");
  if (mb && +mb.dataset.heart === id)
    mb.textContent = T(inList(id) ? "removeFromList" : "addToList");
  if (!$("#list").hidden) renderList(false);
}
let modalOpener = null;
function openModal(id) {
  const a = reg[id];
  if (!a) return;
  modalOpener = document.activeElement;
  $("#mbody").innerHTML =
    `<div class="detail"><img src="${esc(a.img)}" alt="${esc(name(a))} ${T("poster")}"><div>
    <h2>${esc(name(a))}</h2><p class="muted">${esc(S.jp ? a.t : a.jp)}</p>
    <div class="meta"><span class="s">&#9733; ${a.score ?? T("scoreMissing")}</span><span>${esc(typeName(a.type))}</span><span>${a.eps ? a.eps + " " + T("episodes") : ""}</span><span>${esc(statusName(a.status))}</span><span>${a.year || ""}</span></div>
    <div class="tags">${a.genres.map((g) => `<span>${esc(genreName(g))}</span>`).join("")}</div>
    <p class="syn">${esc(a.syn || T("noDescription"))}</p>
    <button class="btn" id="mbtn" data-heart="${a.id}" aria-pressed="${inList(a.id)}">${T(inList(a.id) ? "removeFromList" : "addToList")}</button></div></div>
    ${a.yt ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(a.yt)}" title="${T("trailer")}" allowfullscreen loading="lazy"></iframe></div>` : `<p class="muted" style="margin-top:14px">${T("noTrailer")}</p>`}`;
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#close").focus();
}
function closeModal() {
  $("#modal").hidden = true;
  $("#mbody").innerHTML = "";
  document.body.style.overflow = "";
  if (modalOpener?.isConnected) modalOpener.focus();
  modalOpener = null;
}
/* ---------- events ---------- */
document.addEventListener("click", (e) => {
  const t = e.target;
  const v = t.closest("[data-view]");
  if (v) {
    e.preventDefault();
    return show(v.dataset.view);
  }
  const h = t.closest("[data-heart]");
  if (h) return toggle(+h.dataset.heart);
  const ch = t.closest("[data-feed]");
  if (ch) {
    cur = +ch.dataset.feed;
    $$("#chips .chip").forEach((b) => {
      const on = +b.dataset.feed === cur;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    return homeFeed.reset();
  }
  const r = t.closest("[data-retry]");
  if (r) {
    const f = r.dataset.retry === "browse" ? browseFeed : homeFeed;
    f.error = false;
    return f.load();
  }
  if (t.closest("[data-top]")) return scrollTo({ top: 0, behavior: "smooth" });
  if (t === $("#modal")) return closeModal();
  const c = t.closest("[data-id]");
  if (c) openModal(+c.dataset.id);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#modal").hidden) closeModal();
  if (e.key === "Enter" && e.target.classList?.contains("card"))
    openModal(+e.target.dataset.id);
});
window.addEventListener(
  "scroll",
  () => {
    $("#up").hidden = window.scrollY < 700;
  },
  { passive: true },
);
$("#close").onclick = closeModal;
$("#filters").addEventListener("change", startBrowse);
$("#reset").onclick = () => {
  HTMLFormElement.prototype.reset.call($("#filters"));
  $("#q").value = "";
  startBrowse();
};
let timer;
$("#q").addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if ($("#browse").hidden) show("browse", false);
    startBrowse();
  }, 450);
});
$("#lang").onclick = () => {
  S.jp = !S.jp;
  try {
    localStorage.setItem("av_jp", JSON.stringify(S.jp));
  } catch (error) {
    console.warn("AniVerse: could not save the selected language.", error);
    notify(T("languageStorageError"));
  }
  applyLanguage();
};

$("#count").textContent = S.list.length;
$("#year").textContent = new Date().getFullYear();
$("#filters").addEventListener("submit", (e) => e.preventDefault());
$("#statGenres").textContent = Object.keys(GENRES).length;
applyLanguage();
renderStats();
homeFeed.reset();
loadTotal();
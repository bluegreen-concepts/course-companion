// Searches this site's pages with Pagefind, the index Starlight builds for its own search box.
// It runs in the student's browser, so it's free and nothing they type is sent anywhere.

export type Result = { title: string; url: string; excerpt: string };

type Match = { score: number; data: () => Promise<{ url: string; excerpt: string; meta: { title: string } }> };
type Pagefind = { search: (query: string) => Promise<{ results: (Match & { id: string })[] }> };

const MAX_RESULTS = 4;

// Pagefind only returns pages that contain every word, so whole questions
// ("What do I do if...") would find nothing. These words don't help find a page.
const filler = new Set(
  `a about after all am an and any are as at be been but by can can't cannot could did do does doesn't don't for from
  get got had has have help how i i'm i've if in into is isn't it it's just keep keeps me my need not of on or our out
  please say says should so that that's the their them then there these they this to up us want was we what what's when
  where which who why will with won't would you your`.split(/\s+/),
);

let loading: Promise<Pagefind> | undefined;

function load() {
  // Only exists on the finished site, so it's loaded by address and not bundled.
  const address = "/pagefind/pagefind.js";
  loading ??= import(/* @vite-ignore */ address).catch((error) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

function keywords(question: string) {
  const words = question.toLowerCase().replaceAll("’", "'").match(/[\p{L}\p{N}][\p{L}\p{N}'.-]*/gu) ?? [];
  const useful = [...new Set(words)].filter((word) => !filler.has(word));
  return useful.length ? useful : words;
}

export async function searchSite(question: string): Promise<Result[]> {
  const pagefind = await load();
  const words = keywords(question);
  if (!words.length) return [];

  const found = new Map<string, { match: Match; words: number; score: number }>();
  const add = (results: (Match & { id: string })[], weight: number) => {
    for (const match of results) {
      const page = found.get(match.id) ?? { match, words: 0, score: 0 };
      page.words += weight;
      page.score += match.score;
      found.set(match.id, page);
    }
  };

  // Pages with every word come first, then pages with the most of them.
  add((await pagefind.search(words.join(" "))).results, words.length);
  if (words.length > 1 && found.size < MAX_RESULTS) {
    for (const { results } of await Promise.all(words.map((word) => pagefind.search(word)))) add(results, 1);
  }

  const best = [...found.values()].sort((a, b) => b.words - a.words || b.score - a.score).slice(0, MAX_RESULTS + 1);
  const pages = await Promise.all(best.map(({ match }) => match.data()));
  return pages
    .filter((page) => page.url !== "/ask/") // the help panel already offers the assistant
    .slice(0, MAX_RESULTS)
    .map((page) => ({ title: page.meta.title, url: page.url, excerpt: plainText(page.excerpt) }));
}

function plainText(html: string) {
  return new DOMParser().parseFromString(html, "text/html").body.textContent ?? "";
}

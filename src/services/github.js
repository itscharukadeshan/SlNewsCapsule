/** @format */

export const REPO_OWNER = "itscharukadeshan";
export const REPO_NAME = "sl_news_archive_data";
export const BRANCH = "main";

const ARCHIVE_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/archive`;

export function getLastYearDateISO() {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 1);
  return d.toISOString().split("T")[0];
}

export async function fetchArticlesForDate(dateStr) {
  const cacheKey = `sl-news-capsule-${dateStr}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) return JSON.parse(cached);

  const papersRes = await fetch(ARCHIVE_API);
  const papers = await papersRes.json();

  const all = [];

  for (const paper of papers) {
    if (paper.type !== "dir") continue;

    const rawUrl = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}/archive/${paper.name}/${dateStr}/articles.json`;

    try {
      const res = await fetch(rawUrl);
      if (!res.ok) continue;

      const items = await res.json();
      items.forEach((a) => {
        a.source = paper.name;
        a.date = dateStr;
      });
      all.push(...items);
    } catch (error) {
      console.error(
        `Error fetching articles for ${paper.name} on ${dateStr}:`,
        error
      );
    }
  }

  localStorage.setItem(cacheKey, JSON.stringify(all));
  return all;
}

export async function fetchArticles() {
  const dateStr = getLastYearDateISO();
  return fetchArticlesForDate(dateStr);
}

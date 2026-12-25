// Runs for every page. The previous and next links use the sidebar's short names
// ("Overview", "Homework"), which don't say which session they belong to.
// This swaps in the full title of the page they go to.
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { getCollection } from "astro:content";

const titles = new Map((await getCollection("docs")).map(({ id, data }) => [id, data.title]));

export const onRequest = defineRouteMiddleware(({ locals }) => {
  const { prev, next } = locals.starlightRoute.pagination;
  for (const link of [prev, next]) {
    const title = link && titles.get(link.href.replace(/^\/|\/$/g, ""));
    if (title) link.label = title;
  }
});

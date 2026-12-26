import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "@consts";

export async function GET({ site }: APIContext) {
  const link = (path: string) => new URL(path, site).href;
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const lines = [
    `# ${SITE.TITLE}`,
    "",
    `> ${SITE.DESCRIPTION}`,
    "",
    "## Posts",
    "",
    ...posts.map(({ id, data }) => `- [${data.title}](${link(`/blog/${id}.md`)}): ${data.description}`),
    "",
    "## Pages",
    "",
    `- [Projects](${link("/projects/")}): Projects and open source work.`,
    `- [Uses](${link("/uses/")}): Tools, and how I work with coding agents.`,
    `- [RSS](${link("/rss.xml")}): New posts.`,
  ];
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

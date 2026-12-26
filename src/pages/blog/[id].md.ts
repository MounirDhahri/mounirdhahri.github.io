import type { APIContext } from "astro";
import { type CollectionEntry, getCollection } from "astro:content";

export async function getStaticPaths() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.map((post) => ({ params: { id: post.id }, props: post }));
}

export function GET({ props, site }: APIContext<CollectionEntry<"blog">>) {
  const url = new URL(`/blog/${props.id}`, site);
  return new Response(`# ${props.data.title}\n\n${url}\n\n${props.body ?? ""}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

import { readFile } from "node:fs/promises";
import { type CollectionEntry, getCollection } from "astro:content";
import satori from "satori";
import sharp from "sharp";
import { SITE } from "@consts";

const font = (weight: number) =>
  readFile(`node_modules/@fontsource/geist-sans/files/geist-sans-latin-${weight}-normal.woff`);

export async function getStaticPaths() {
  const posts = await getCollection("blog", (post) => !post.data.draft);
  return posts.map((post) => ({ params: { id: post.id }, props: post }));
}

export async function GET({ props }: { props: CollectionEntry<"blog"> }) {
  const text = (children: string, style: object) => ({ type: "div", props: { style, children } });
  const svg = await satori(
    {
      type: "div",
      props: {
        style: { width: "100%", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#ffffff", color: "#1a1a19" },
        children: [
          text(props.data.title, { fontSize: 64, fontWeight: 700, lineHeight: 1.2 }),
          text(SITE.TITLE, { fontSize: 32 }),
        ],
      },
    } as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: await font(400), weight: 400 },
        { name: "Geist", data: await font(700), weight: 700 },
      ],
    },
  );
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}

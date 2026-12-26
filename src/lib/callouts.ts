type Node = {
  type: string;
  value?: string;
  children?: Node[];
  data?: { hName?: string; hProperties?: Record<string, unknown> };
};

const MARKER = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\n|$)/;

function toCallout(quote: Node) {
  const first = quote.children?.[0];
  const text = first?.type === "paragraph" ? first.children?.[0] : undefined;
  const match = text?.type === "text" ? text.value?.match(MARKER) : undefined;
  if (!match || !first?.children || !text?.value) return;

  text.value = text.value.slice(match[0].length);
  if (!text.value) first.children.shift();
  if (first.children[0]?.type === "break") first.children.shift();
  if (!first.children.length) quote.children!.shift();

  const kind = match[1].toLowerCase();
  quote.data = { hName: "div", hProperties: { className: ["callout", `callout-${kind}`], role: "note" } };
  quote.children!.unshift({
    type: "paragraph",
    data: { hProperties: { className: ["callout-title"] } },
    children: [{ type: "text", value: kind[0].toUpperCase() + kind.slice(1) }],
  });
}

/** Turns GitHub's `> [!NOTE]` quotes into callouts. */
export function remarkCallouts() {
  return function walk(node: Node) {
    if (node.type === "blockquote") toCallout(node);
    node.children?.forEach(walk);
  };
}

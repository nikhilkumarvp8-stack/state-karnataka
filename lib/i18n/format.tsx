import { Fragment, type ReactNode } from "react";

// Fills in {placeholders}: format("Margin: {n} votes", { n: "9,649" })
// Only the site's own word lists go through here, never anything a visitor typed.
export function format(template: string, values: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}

// Like format(), but the values can be pieces of page (links, bold text), and
// **text** becomes bold. Returns React elements, so nothing is ever treated as HTML.
export function rich(template: string, values: Record<string, ReactNode> = {}): ReactNode {
  const parts = template.split(/(\{\w+\}|\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    const placeholder = part.match(/^\{(\w+)\}$/);
    if (placeholder && placeholder[1] in values) return <Fragment key={i}>{values[placeholder[1]]}</Fragment>;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i} className="font-semibold">{bold[1]}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

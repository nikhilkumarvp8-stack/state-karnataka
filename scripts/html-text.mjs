// Small helpers for reading text out of saved web pages (used by the data tools).

// Page HTML -> the pieces of text between its tags, leaving out everything inside
// <script> and <style>. It walks through the page once from start to end, instead
// of deleting parts of it, because deleting can join the leftovers into a new tag.
export function textBetweenTags(html) {
  const lower = html.toLowerCase();
  const pieces = [];
  let pos = 0;
  while (pos < html.length) {
    const open = html.indexOf("<", pos);
    if (open < 0) {
      pieces.push(html.slice(pos));
      break;
    }
    pieces.push(html.slice(pos, open));
    const close = html.indexOf(">", open);
    if (close < 0) break; // a tag that never ends
    pos = close + 1;
    const skipped = lower.slice(open, pos).match(/^<(script|style)\b/);
    if (skipped) {
      const end = lower.indexOf(`</${skipped[1]}`, pos);
      if (end < 0) break;
      pos = end;
    }
  }
  return pieces;
}

// "Arts &amp; Science" -> "Arts & Science". "&amp;" must come last: otherwise
// "&amp;lt;" (which means the text "&lt;") would be decoded twice, into "<".
export function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

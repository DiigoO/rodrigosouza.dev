import type { TypewriterLine } from '../types';

export function flatten(tokens: TypewriterLine): string {
  return tokens.map((t) => t.text).join('');
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function renderUpTo(tokens: TypewriterLine, n: number): string {
  let remaining = n;
  let html = '';
  for (const { text, cls } of tokens) {
    if (remaining <= 0) break;
    const take = Math.min(text.length, remaining);
    const chunk = escapeHtml(text.substring(0, take));
    html += cls ? `<span class="${cls}">${chunk}</span>` : chunk;
    remaining -= take;
  }
  return html;
}

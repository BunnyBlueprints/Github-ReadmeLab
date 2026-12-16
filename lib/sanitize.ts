/**
 * Sanitizes rendered Markdown HTML for safe display in DemoShowcase.
 * Preserves GitHub-compatible layout tags (div, p, img, h1-h6, a, br, pre, code)
 * while stripping dangerous tags, inline event handlers, and javascript: URIs.
 */
export function sanitizeMarkdownHtml(html: string): string {
  return html
    // Remove script, iframe, object, embed, form, style tags and their contents
    .replace(/<(script|iframe|object|embed|form|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|iframe|object|embed|form|style)\b[^>]*\/?>/gi, "")
    // Remove inline event handlers (onmouseover=, onerror=, onload=, etc.)
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    // Neutralize javascript:, vbscript:, and data:text/html URIs in href/src
    .replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html):[^"']*\2/gi, '$1=$2#$2');
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

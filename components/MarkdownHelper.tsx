"use client";

import { useState } from "react";

export function MarkdownHelper() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="text-sm text-gray-500 hover:text-black transition-colors"
      >
        {open ? "− Hide markdown help" : "+ Markdown help"}
      </button>
      {open && (
        <div className="mt-3 p-4 bg-gray-50 rounded border border-gray-200 text-sm font-mono space-y-2">
          <div><code># Heading 1</code></div>
          <div><code>## Heading 2</code></div>
          <div><code>### Heading 3</code></div>
          <div><code>**bold**</code> or <code>__bold__</code></div>
          <div><code>*italic*</code> or <code>_italic_</code></div>
          <div><code>[link](https://example.com)</code></div>
          <div><code>- list item</code></div>
          <div><code>1. numbered list</code></div>
          <div><code>{`\`inline code\``}</code></div>
          <div><code>{"```"}code block{"```"}</code></div>
          <div><code>&gt; blockquote</code></div>
          <div><code>---</code> horizontal rule</div>
          <div className="pt-2 text-gray-600">Blank line between paragraphs.</div>
        </div>
      )}
    </div>
  );
}

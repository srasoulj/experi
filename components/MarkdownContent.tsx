"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownContentProps {
  children: string;
  className?: string;
}

export function MarkdownContent({ children, className = "" }: MarkdownContentProps) {
  const content = typeof children === "string" ? children : String(children ?? "");
  return (
    <div className={`prose prose-lg max-w-none prose-headings:font-normal prose-p:text-gray-800 prose-p:leading-relaxed prose-p:mb-6 prose-a:text-black prose-a:underline prose-a:no-underline hover:prose-a:opacity-60 prose-strong:font-semibold prose-code:bg-gray-100 prose-code:px-1 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-gray-100 prose-pre:border prose-pre:border-gray-200 ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

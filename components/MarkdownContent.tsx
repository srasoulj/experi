"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownContentProps {
  children: string;
  className?: string;
}

export function MarkdownContent({ children, className = "" }: MarkdownContentProps) {
  return (
    <div className={`prose prose-lg max-w-none ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl mb-8">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl mt-8 mb-4">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-lg mt-6 mb-3">{children}</h3>
          ),
          p: ({ children }) => (
            <p className="leading-relaxed text-gray-800 mb-6">{children}</p>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-black hover:opacity-60 transition-opacity underline"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside mb-6 space-y-2 text-gray-800">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside mb-6 space-y-2 text-gray-800">
              {children}
            </ol>
          ),
          hr: () => <hr className="my-8 border-gray-200" />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

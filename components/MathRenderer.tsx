import React from 'react';
import katex from 'katex';

interface Props {
  text: string;
  className?: string;
}

export const MathRenderer: React.FC<Props> = ({ text, className = '' }) => {
  // Simple parser to detect $...$ and render it using KaTeX
  const parts = text.split(/(\$[^$]+\$)/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$')) {
          const content = part.slice(1, -1);
          try {
            const html = katex.renderToString(content, {
              throwOnError: false,
              displayMode: false // Inline math
            });
            return (
              <span 
                key={index} 
                dangerouslySetInnerHTML={{ __html: html }}
                className="inline-block mx-1" // Add slight spacing for inline formulas
              />
            );
          } catch (e) {
            console.error("KaTeX error:", e);
            // Fallback to basic text if KaTeX fails
            return <span key={index} className="text-red-500">{content}</span>;
          }
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
};
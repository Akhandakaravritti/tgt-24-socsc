import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderMarkdownInline(segment: string, keyPrefix: string): React.ReactNode[] {
  const parts = segment.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-bold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

function renderLineWithMath(line: string, lineIdx: number): React.ReactNode[] {
  // Split display math $$...$$ and inline math $...$ while preserving escaped \$
  const tokens: Array<{ kind: 'text' | 'display' | 'inline'; value: string }> = [];
  let i = 0;
  let buffer = '';

  while (i < line.length) {
    if (line[i] === '\\' && line[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }
    if (line[i] === '$' && line[i + 1] === '$') {
      const end = line.indexOf('$$', i + 2);
      if (end !== -1) {
        if (buffer) tokens.push({ kind: 'text', value: buffer });
        buffer = '';
        tokens.push({ kind: 'display', value: line.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    if (line[i] === '$') {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === '\\' && line[end + 1] === '$') {
          end += 2;
          continue;
        }
        if (line[end] === '$') break;
        end++;
      }
      if (end < line.length) {
        if (buffer) tokens.push({ kind: 'text', value: buffer });
        buffer = '';
        tokens.push({ kind: 'inline', value: line.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    buffer += line[i];
    i++;
  }
  if (buffer) tokens.push({ kind: 'text', value: buffer });

  return tokens.map((tok, idx) => {
    if (tok.kind === 'text') {
      return <React.Fragment key={`l-${lineIdx}-t-${idx}`}>{renderMarkdownInline(tok.value, `l-${lineIdx}-t-${idx}`)}</React.Fragment>;
    }
    try {
      const html = katex.renderToString(tok.value.trim(), {
        displayMode: tok.kind === 'display',
        throwOnError: false,
        strict: false
      });
      if (tok.kind === 'display') {
        return (
          <span
            key={`l-${lineIdx}-m-${idx}`}
            className="block my-1.5 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      return (
        <span
          key={`l-${lineIdx}-m-${idx}`}
          className="inline-block align-middle mx-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } catch {
      return <code key={`l-${lineIdx}-e-${idx}`}>{tok.value}</code>;
    }
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const lines = text.split('\n');
  return (
    <div className={`leading-relaxed break-words ${className}`}>
      {lines.map((line, idx) => (
        <React.Fragment key={idx}>
          {renderLineWithMath(line, idx)}
          {idx < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </div>
  );
};

export const FormulaBox: React.FC<{ formula: string }> = ({ formula }) => {
  const html = katex.renderToString(formula, {
    displayMode: true,
    throwOnError: false,
    strict: false
  });
  return (
    <div
      className="my-2 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-slate-900 overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

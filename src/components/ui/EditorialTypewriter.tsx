"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

interface EditorialTypewriterProps {
  lines: readonly string[];
  closing?: string;
  className?: string;
  lineClassName?: string;
  closingClassName?: string;
  highlightLastWord?: boolean;
  charDelayMs?: number;
  linePauseMs?: number;
}

interface ParsedLine {
  full: string;
  prefix: string;
  accentWord: string;
  startIdx: number;
  endIdx: number;
}

export function EditorialTypewriter({
  lines,
  closing,
  className = "",
  lineClassName = "font-serif text-3xl sm:text-5xl lg:text-6xl text-ice leading-[1.08]",
  closingClassName = "font-serif italic text-2xl sm:text-3xl text-silver",
  highlightLastWord = true,
  charDelayMs = 26,
  linePauseMs = 240,
}: EditorialTypewriterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  const { parsedLines, totalChars, lineEndSet } = useMemo(() => {
    let cursor = 0;
    const allTexts = closing ? [...lines, closing] : [...lines];
    const ends = new Set<number>();

    const parsed: ParsedLine[] = allTexts.map((text, idx) => {
      const startIdx = cursor;
      const endIdx = cursor + text.length;
      cursor = endIdx;
      if (idx < allTexts.length - 1) {
        ends.add(endIdx);
      }

      const isClosingLine = Boolean(closing) && idx === allTexts.length - 1;
      if (!highlightLastWord || isClosingLine) {
        return { full: text, prefix: text, accentWord: "", startIdx, endIdx };
      }

      const lastSpace = text.lastIndexOf(" ");
      if (lastSpace === -1) {
        return { full: text, prefix: "", accentWord: text, startIdx, endIdx };
      }

      return {
        full: text,
        prefix: text.slice(0, lastSpace + 1),
        accentWord: text.slice(lastSpace + 1),
        startIdx,
        endIdx,
      };
    });

    return { parsedLines: parsed, totalChars: cursor, lineEndSet: ends };
  }, [lines, closing, highlightLastWord]);

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion || typedCount >= totalChars) return;

    const pause = lineEndSet.has(typedCount) ? linePauseMs : charDelayMs;
    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 1, totalChars));
    }, pause);

    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion, typedCount, totalChars, lineEndSet, charDelayMs, linePauseMs]);

  const visibleCount = reduceMotion ? totalChars : typedCount;
  const isComplete = visibleCount >= totalChars;

  const mainLines = closing ? parsedLines.slice(0, -1) : parsedLines;
  const closingLine = closing ? parsedLines[parsedLines.length - 1] : null;

  function renderLineContent(line: ParsedLine, isAccentClosing = false) {
    const lineVisibleChars = Math.max(
      0,
      Math.min(line.full.length, visibleCount - line.startIdx)
    );
    const isActiveLine =
      inView &&
      !reduceMotion &&
      !isComplete &&
      visibleCount >= line.startIdx &&
      visibleCount <= line.endIdx &&
      (visibleCount < line.endIdx || line.endIdx === totalChars);

    const prefixLen = line.prefix.length;

    return (
      <>
        {line.prefix.split("").map((ch, idx) => {
          const shown = idx < lineVisibleChars;
          return (
            <span
              key={`p-${idx}`}
              className={shown ? "opacity-100" : "opacity-0"}
            >
              {ch}
              {isActiveLine && lineVisibleChars === idx + 1 && (
                <span className="relative inline-block w-0 align-baseline">
                  <span
                    aria-hidden="true"
                    className="absolute left-0.5 -top-[0.76em] w-[2px] h-[0.8em] bg-champagne animate-pulse"
                  />
                </span>
              )}
            </span>
          );
        })}

        {line.accentWord && (
          <em className={isAccentClosing ? undefined : "italic text-silver"}>
            {line.accentWord.split("").map((ch, idx) => {
              const globalCharInLine = prefixLen + idx;
              const shown = globalCharInLine < lineVisibleChars;
              return (
                <span
                  key={`a-${idx}`}
                  className={
                    shown
                      ? "opacity-100 transition-opacity duration-150"
                      : "opacity-0"
                  }
                >
                  {ch}
                  {isActiveLine &&
                    lineVisibleChars === globalCharInLine + 1 && (
                      <span className="relative inline-block w-0 align-baseline">
                        <span
                          aria-hidden="true"
                          className="absolute left-0.5 -top-[0.76em] w-[2px] h-[0.8em] bg-champagne animate-pulse"
                        />
                      </span>
                    )}
                </span>
              );
            })}
          </em>
        )}

        {isActiveLine && lineVisibleChars === 0 && (
          <span className="relative inline-block w-0 align-baseline">
            <span
              aria-hidden="true"
              className="absolute left-0 -top-[0.76em] w-[2px] h-[0.8em] bg-champagne animate-pulse"
            />
          </span>
        )}
      </>
    );
  }

  return (
    <div ref={ref} className={className}>
      <span className="sr-only">
        {lines.join(" ")} {closing ?? ""}
      </span>

      <div aria-hidden="true" className="space-y-3 sm:space-y-4">
        {mainLines.map((line) => (
          <p key={line.full} className={lineClassName}>
            {renderLineContent(line)}
          </p>
        ))}
      </div>

      {closingLine && (
        <div aria-hidden="true" className="mt-10 pt-10 border-t border-charcoal max-w-2xl mx-auto">
          <p className={closingClassName}>
            {renderLineContent(closingLine, true)}
          </p>
        </div>
      )}
    </div>
  );
}

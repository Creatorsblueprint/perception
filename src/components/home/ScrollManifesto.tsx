"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { HOME_CONTENT } from "@/src/content/home";
import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";

interface ScrubWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isHighlight: boolean;
}

function ScrubWord({ word, progress, range, isHighlight }: ScrubWordProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={isHighlight ? "italic text-champagne-light" : "text-ice"}
    >
      {word}
    </motion.span>
  );
}

const HIGHLIGHTS = new Set(["value.", "influence.", "opportunity."]);

export function ScrollManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { statement } = HOME_CONTENT;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lineScale = useTransform(scrollYProgress, [0.45, 0.88], [0, 1]);
  const closingOpacity = useTransform(scrollYProgress, [0.58, 0.9], [0.12, 1]);
  const closingY = useTransform(scrollYProgress, [0.58, 0.9], [20, 0]);

  const linesWithWords = statement.lines.map((line) => line.split(" "));
  const totalWords = linesWithWords.reduce((sum, words) => sum + words.length, 0);

  if (reduceMotion) {
    return (
      <section className="bg-navy border-t border-charcoal py-28 sm:py-36">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <Eyebrow className="mb-8">{statement.eyebrow}</Eyebrow>
            <div className="space-y-4">
              {statement.lines.map((line) => (
                <p
                  key={line}
                  className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ice leading-[1.08]"
                >
                  {line}
                </p>
              ))}
            </div>
            <div className="max-w-xs mx-auto my-10 h-px bg-champagne" />
            <p className="font-serif italic text-2xl sm:text-3xl text-silver">
              {statement.closing}
            </p>
          </div>
        </Container>
      </section>
    );
  }

  let runningIndex = 0;

  return (
    <section
      ref={sectionRef}
      className="relative h-[135vh] sm:h-[165vh] bg-navy border-t border-charcoal"
    >
      <div className="sticky top-0 h-[100svh] flex items-center py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(25,48,73,0.5)_0%,_rgba(12,32,53,0)_68%)]"
        />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Eyebrow className="mb-7 sm:mb-10 !text-champagne/90">
              {statement.eyebrow}
            </Eyebrow>

            <div className="space-y-3 sm:space-y-4">
              {linesWithWords.map((words, lineIdx) => (
                <p
                  key={lineIdx}
                  className="font-serif text-[1.85rem] sm:text-5xl lg:text-[64px] leading-[1.12] sm:leading-[1.06]"
                >
                  {words.map((word, wordIdx) => {
                    const idx = runningIndex++;
                    const start = (idx / totalWords) * 0.68;
                    const end = Math.min(start + 0.16, 0.85);
                    return (
                      <span key={`${lineIdx}-${wordIdx}`}>
                        <ScrubWord
                          word={word}
                          progress={scrollYProgress}
                          range={[start, end]}
                          isHighlight={HIGHLIGHTS.has(word.toLowerCase())}
                        />
                        {wordIdx < words.length - 1 ? " " : ""}
                      </span>
                    );
                  })}
                </p>
              ))}
            </div>

            <motion.div
              aria-hidden="true"
              style={{ scaleX: lineScale }}
              className="max-w-xs mx-auto my-7 sm:my-10 h-px bg-champagne origin-left will-change-transform"
            />

            <motion.p
              style={{ opacity: closingOpacity, y: closingY }}
              className="font-serif italic text-2xl sm:text-3xl text-silver will-change-transform"
            >
              {statement.closing}
            </motion.p>
          </div>
        </Container>
      </div>
    </section>
  );
}

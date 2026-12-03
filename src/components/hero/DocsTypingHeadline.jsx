import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import "./DocsTypingHeadline.css";

const DESKTOP_LINES = ["I make sense of", "problems through", "design and technology."];
const MOBILE_LINES = ["I make sense of", "problems through", "design and", "technology."];
const INTRODUCTION = DESKTOP_LINES.join(" ");
const INTRO_LENGTH = INTRODUCTION.length;

function getLineState(position, lines) {
  let start = 0;
  for (let index = 0; index < lines.length; index += 1) {
    if (position <= start + lines[index].length) return { index, length: Math.max(0, position - start) };
    start += lines[index].length + 1;
  }
  return { index: lines.length - 1, length: lines.at(-1).length };
}

function lineBreakPositions(lines) {
  let offset = 0;
  return lines.slice(0, -1).map(line => {
    offset += line.length;
    const breakPosition = offset;
    offset += 1;
    return breakPosition;
  });
}

export default function DocsTypingHeadline() {
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const headingRef = useRef(null);
  const lineRefs = useRef([]);
  const textRefs = useRef([]);
  const timerRef = useRef(null);
  const positionRef = useRef(0);
  const correctionDoneRef = useRef(false);
  const [position, setPosition] = useState(() => reducedMotion ? INTRO_LENGTH : 0);
  const [layoutTick, setLayoutTick] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [isPaused, setIsPaused] = useState(false);
  const [showCursor, setShowCursor] = useState(!reducedMotion);
  const lines = isMobile ? MOBILE_LINES : DESKTOP_LINES;

  useLayoutEffect(() => {
    if (reducedMotion || !headingRef.current) return;
    const { index, length } = getLineState(position, lines);
    const line = lineRefs.current[index];
    if (!line) return;

    const range = document.createRange();
    const textNode = textRefs.current[index];
    if (textNode) range.setStart(textNode, Math.min(length, textNode.length));
    else range.setStart(line, 0);
    range.collapse(true);
    const caret = range.getBoundingClientRect();
    const heading = headingRef.current.getBoundingClientRect();
    const lineBox = line.getBoundingClientRect();
    setCursor({
      x: caret.height ? caret.left - heading.left : (length ? lineBox.right : lineBox.left) - heading.left,
      y: caret.height ? caret.top - heading.top : lineBox.top - heading.top
    });
  }, [position, reducedMotion, layoutTick, lines]);

  useEffect(() => {
    if (reducedMotion) {
      positionRef.current = INTRO_LENGTH;
      setPosition(INTRO_LENGTH);
      setShowCursor(false);
      return undefined;
    }

    let disposed = false;
    const schedule = (delay) => {
      timerRef.current = window.setTimeout(() => {
        if (!disposed) step();
      }, delay);
    };
    const step = () => {
      const current = positionRef.current;
      const correctionAt = DESKTOP_LINES[0].length;

      if (!correctionDoneRef.current && current === correctionAt) {
        correctionDoneRef.current = true;
        setIsPaused(true);
        timerRef.current = window.setTimeout(() => {
          if (disposed) return;
          positionRef.current = correctionAt - 2;
          setPosition(correctionAt - 2);
          setIsPaused(false);
          schedule(180);
        }, 520);
        return;
      }

      if (current >= INTRO_LENGTH) {
        setIsPaused(true);
        return;
      }

      positionRef.current = current + 1;
      setPosition(current + 1);
      const nextChar = INTRODUCTION[current];
      const activeLines = window.matchMedia("(max-width: 767px)").matches ? MOBILE_LINES : DESKTOP_LINES;
      const isLineBreak = lineBreakPositions(activeLines).includes(current);
      setIsPaused([" ", ".", ",", ";"].includes(nextChar) || isLineBreak);
      const delay = isLineBreak ? 420 : nextChar === "." ? 620 : nextChar === " " ? 160 + Math.random() * 100 : 60 + Math.random() * 40;
      schedule(delay);
    };

    schedule(420);
    return () => {
      disposed = true;
      window.clearTimeout(timerRef.current);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const media = window.matchMedia("(max-width: 767px)");
    const updatePosition = () => {
      setIsMobile(media.matches);
      setLayoutTick(value => value + 1);
    };
    window.addEventListener("resize", updatePosition);
    document.fonts?.ready?.then(updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [reducedMotion]);

  let start = 0;
  const visibleLines = lines.map(line => {
    const length = Math.min(Math.max(position - start, 0), line.length);
    start += line.length + 1;
    return line.slice(0, length);
  });

  return <h1 ref={headingRef} className="premium-headline docs-typing-headline">
    <span className="docs-typing-sr">{INTRODUCTION}</span>
    <span className="docs-typing-visual" aria-hidden="true">
      {lines.map((_, index) => <span className="docs-typing-line" key={index} ref={node => { lineRefs.current[index] = node; }}>
        <span ref={node => { textRefs.current[index] = node?.firstChild || null; }}>{visibleLines[index]}</span>
      </span>)}
    </span>
    {showCursor && !reducedMotion && <span className={`docs-typing-cursor${isPaused ? " is-paused" : ""}`} style={{ "--cursor-x": `${cursor.x}px`, "--cursor-y": `${cursor.y}px` }} aria-hidden="true">
      <i />
      <b className="docs-typing-name-desktop">Khaleed</b>
    </span>}
  </h1>;
}

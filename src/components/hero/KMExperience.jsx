import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./KMExperience.css";

const PHRASES = [
  "Problem Solver",
  "Human Centred",
  "Curious Mind",
  "Think Deeper",
  "Ideas Simplified",
  "Meaningful Design",
  "Business Minded",
];

const STARTS = [
  { x: 50, y: 8, rotation: -3 },
  { x: 77, y: 23, rotation: 4 },
  { x: 84, y: 59, rotation: 2 },
  { x: 65, y: 88, rotation: 5 },
  { x: 35, y: 88, rotation: 3 },
  { x: 16, y: 59, rotation: -4 },
  { x: 23, y: 23, rotation: -3 },
];

const INITIAL_PLACEMENTS = Object.fromEntries(
  PHRASES.map((phrase, index) => [phrase, { letter: null, ...STARTS[index] }]),
);

const LETTERS = [
  { id: "K", name: "Khaleed" },
  { id: "M", name: "Mogaji" },
];

const ASSIGNMENT_SPOTS = [
  { x: 27, y: 29 }, { x: 73, y: 28 }, { x: 25, y: 70 }, { x: 75, y: 72 },
  { x: 50, y: 19 }, { x: 50, y: 82 }, { x: 18, y: 50 }, { x: 82, y: 50 },
];

function letterSize(width) {
  return Math.min(226, Math.max(96, width * 0.38));
}

function createClosedPath(points) {
  if (!points.length) return "";
  if (points.length < 3) return `${points.map((point, index) => `${index ? "L" : "M"} ${point.x} ${point.y}`).join(" ")} Z`;

  return points.reduce((path, point, index) => {
    const next = points[(index + 1) % points.length];
    const previous = points[(index - 1 + points.length) % points.length];
    const afterNext = points[(index + 2) % points.length];
    const firstControl = { x: point.x + (next.x - previous.x) / 6, y: point.y + (next.y - previous.y) / 6 };
    const secondControl = { x: next.x - (afterNext.x - point.x) / 6, y: next.y - (afterNext.y - point.y) / 6 };
    const command = `C ${firstControl.x} ${firstControl.y}, ${secondControl.x} ${secondControl.y}, ${next.x} ${next.y}`;
    return index === 0 ? `M ${point.x} ${point.y} ${command}` : `${path} ${command}`;
  }, "") + " Z";
}

function pulseOrbitPoints(points, center, targetAngle) {
  return points.map(point => {
    const dx = point.x - center.x;
    const dy = point.y - center.y;
    const radius = Math.hypot(dx, dy) || 1;
    const angle = Math.atan2(dy, dx);
    const delta = Math.atan2(Math.sin(angle - targetAngle), Math.cos(angle - targetAngle));
    const amount = 5.2 * Math.exp(-((delta / 0.48) ** 2) / 2);
    return { ...point, x: point.x + (dx / radius) * amount, y: point.y + (dy / radius) * amount };
  });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export default function KMExperience() {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClick = useRef(false);
  const [placements, setPlacements] = useState(INITIAL_PLACEMENTS);
  const [selectedPhrase, setSelectedPhrase] = useState(null);
  const [dragPreview, setDragPreview] = useState(null);
  const [canvasWidth, setCanvasWidth] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const observer = new ResizeObserver(([entry]) => setCanvasWidth(entry.contentRect.width));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const counts = LETTERS.reduce((result, { id }) => {
    result[id] = Object.values(placements).filter(placement => placement.letter === id).length;
    return result;
  }, {});

  const orbitPoints = PHRASES.map(phrase => {
    const placement = placements[phrase];
    const point = dragPreview?.phrase === phrase ? dragPreview : placement;
    const offset = placement.letter === "M" ? 50 : 0;
    return {
      phrase,
      x: dragPreview?.phrase === phrase || !placement.letter ? point.x : offset + point.x / 2,
      y: point.y,
    };
  });
  const orbitCenter = orbitPoints.reduce((center, point) => ({ x: center.x + point.x / orbitPoints.length, y: center.y + point.y / orbitPoints.length }), { x: 0, y: 0 });
  // Order the live phrase nodes around their shared center so the outline deforms without crossing through the monogram.
  const orderedOrbitPoints = [...orbitPoints].sort((a, b) => (
    Math.atan2(a.y - orbitCenter.y, a.x - orbitCenter.x) - Math.atan2(b.y - orbitCenter.y, b.x - orbitCenter.x)
  ));
  const orbitPath = createClosedPath(orderedOrbitPoints);
  const orbitNodeAngles = orderedOrbitPoints.map(point => (
    Math.atan2(point.y - orbitCenter.y, point.x - orbitCenter.x)
  ));
  const orbitPointFrames = reduceMotion || dragPreview
    ? [orderedOrbitPoints]
    : [...orbitNodeAngles, orbitNodeAngles[0]].map(angle => pulseOrbitPoints(orderedOrbitPoints, orbitCenter, angle));
  const orbitPaths = orbitPointFrames.map(createClosedPath);

  const getPoint = (clientX, clientY) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: clamp(((clientX - rect.left) / rect.width) * 100, 2, 98),
      y: clamp(((clientY - rect.top) / rect.height) * 100, 3, 97),
    };
  };

  const getTarget = (clientX, clientY) => {
    for (const { id } of LETTERS) {
      const target = canvasRef.current?.querySelector(`[data-km-letter="${id}"]`);
      const rect = target?.getBoundingClientRect();
      if (rect && clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) return id;
    }
    return null;
  };

  const placeOnLetter = (phrase, letter, clientX, clientY) => {
    const letterElement = canvasRef.current?.querySelector(`[data-km-letter="${letter}"]`);
    const rect = letterElement?.getBoundingClientRect();
    const prior = placements[phrase];
    const targetCount = counts[letter] - (prior?.letter === letter ? 1 : 0);
    const baseSpot = ASSIGNMENT_SPOTS[targetCount % ASSIGNMENT_SPOTS.length];
    const anchor = letter === "K" ? 75 : 25;
    const spot = { ...baseSpot, x: clamp(anchor + (baseSpot.x - 50) * 0.35, 12, 88) };
    const point = rect && clientX != null
      ? {
          x: clamp(((clientX - rect.left) / rect.width) * 100, 12, 88),
          y: clamp(((clientY - rect.top) / rect.height) * 100, 12, 88),
        }
      : spot;
    setPlacements(current => ({
      ...current,
      [phrase]: { letter, ...point, rotation: (Math.random() * 12) - 6 },
    }));
    setSelectedPhrase(null);
    setAnnouncement(`${phrase} placed on ${letter === "K" ? "Khaleed's K" : "Mogaji's M"}.`);
  };

  const removeFromLetter = phrase => {
    const point = STARTS[PHRASES.indexOf(phrase)];
    setPlacements(current => ({
      ...current,
      [phrase]: { letter: null, ...point, rotation: (Math.random() * 10) - 5 },
    }));
    setSelectedPhrase(null);
    setAnnouncement(`${phrase} returned around the letters.`);
  };

  const handlePhraseClick = (event, phrase) => {
    event.stopPropagation();
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (selectedPhrase === phrase) {
      if (placements[phrase].letter) removeFromLetter(phrase);
      else setSelectedPhrase(null);
      return;
    }
    setSelectedPhrase(phrase);
  };

  const handlePointerDown = (event, phrase) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      phrase,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
  };

  const handlePointerMove = event => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 7) return;
    drag.moved = true;
    const point = getPoint(event.clientX, event.clientY);
    setDragPreview({ phrase: drag.phrase, ...point });
  };

  const handlePointerUp = event => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragPreview(null);
    if (!drag.moved) return;

    suppressClick.current = true;
    const letter = getTarget(event.clientX, event.clientY);
    if (letter) placeOnLetter(drag.phrase, letter, event.clientX, event.clientY);
    else if (placements[drag.phrase].letter) removeFromLetter(drag.phrase);
    else {
      const point = getPoint(event.clientX, event.clientY);
      setPlacements(current => ({ ...current, [drag.phrase]: { ...current[drag.phrase], ...point } }));
    }
  };

  const handlePointerCancel = () => {
    dragRef.current = null;
    setDragPreview(null);
  };

  const handleLetterClick = (event, letter) => {
    if (event.target.closest(".km-floating-phrase")) return;
    if (!selectedPhrase) return;
    placeOnLetter(selectedPhrase, letter, null, null);
  };

  const reset = () => {
    setPlacements(INITIAL_PLACEMENTS);
    setSelectedPhrase(null);
    setDragPreview(null);
    setAnnouncement("The letters and phrases are back to their starting positions.");
  };

  const renderPhrase = phrase => {
    const placement = placements[phrase];
    const isDragging = dragPreview?.phrase === phrase;
    const point = isDragging ? dragPreview : placement;
    const assigned = placement.letter;
    const letterOffset = assigned === "M" ? 50 : 0;
    const style = {
      left: `${isDragging ? point.x : (assigned ? letterOffset + point.x / 2 : point.x)}%`,
      top: `${point.y}%`,
      rotate: `${placement.rotation}deg`,
      opacity: isDragging ? 0.12 : 1,
    };
    const nodeIndex = orderedOrbitPoints.findIndex(node => node.phrase === phrase);
    const phraseFrames = orbitPointFrames.map(frame => frame[nodeIndex]);
    const animatedPosition = !reduceMotion && !dragPreview && phraseFrames.length > 1;

    return (
      <motion.button
        type="button"
        key={phrase}
        className={`km-floating-phrase${selectedPhrase === phrase ? " is-selected" : ""}${assigned ? " is-placed" : ""}`}
        style={style}
        animate={animatedPosition
          ? { left: phraseFrames.map(node => `${node.x}%`), top: phraseFrames.map(node => `${node.y}%`) }
          : { left: style.left, top: style.top }}
        transition={animatedPosition
          ? { duration: 12, ease: "linear", repeat: Infinity }
          : { duration: 0 }}
        aria-pressed={selectedPhrase === phrase}
        aria-label={assigned
          ? `${phrase}, placed on ${assigned}. Select and tap again to remove, tap the other letter to move, or drag to reposition.`
          : `${phrase}. Select it and tap a letter, or drag it onto a letter.`}
        onClick={event => handlePhraseClick(event, phrase)}
        onPointerDown={event => handlePointerDown(event, phrase)}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={event => {
          if (assigned && (event.key === "Backspace" || event.key === "Delete")) {
            event.preventDefault();
            removeFromLetter(phrase);
          }
        }}
      >
        {phrase}
      </motion.button>
    );
  };

  return (
    <section
      className="km-experience"
      aria-label="Interactive Khaleed and Mogaji monogram"
      onKeyDown={event => {
        if (event.key === "Escape") reset();
      }}
    >
      <div className="km-canvas" ref={canvasRef}>
        <svg className="km-phrase-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <motion.path
            initial={false}
            d={orbitPath}
            animate={{ d: dragPreview ? orbitPath : orbitPaths }}
            transition={dragPreview || reduceMotion
              ? { duration: 0 }
              : { duration: 8, ease: "linear", repeat: Infinity }}
          />
        </svg>
        <div className="km-letters" aria-label="Khaleed and Mogaji initials">
          {LETTERS.map(({ id, name }) => (
            <div
              className="km-letter-unit"
              key={id}
              data-km-letter={id}
              onClick={event => handleLetterClick(event, id)}
            >
              <button
                className="km-letter-target"
                type="button"
                aria-label={`${id} for ${name}, ${counts[id]} phrases placed`}
              >
                <span
                  className="km-letter"
                  aria-hidden="true"
                  style={{ fontSize: `${letterSize(canvasWidth || 360)}px` }}
                >
                  {id}
                </span>
              </button>
            </div>
          ))}
        </div>

        {PHRASES.map(renderPhrase)}

        {dragPreview && (
          <span className="km-drag-ghost" style={{ left: `${dragPreview.x}%`, top: `${dragPreview.y}%` }} aria-hidden="true">
            {dragPreview.phrase}
          </span>
        )}

        <span className="km-live-region" role="status" aria-live="polite">{announcement}</span>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import "./KMExperience.css";

const PHRASES = [
  "Problem Solver",
  "Human Centred",
  "Business Minded",
  "Technically Minded",
];

const NODES = [
  { x: 18, y: 18 },
  { x: 82, y: 18 },
  { x: 82, y: 82 },
  { x: 18, y: 82 },
];

function moveNode(point, center, activeIndex, amount = 5) {
  const dx = point.x - center.x;
  const dy = point.y - center.y;
  const radius = Math.hypot(dx, dy) || 1;
  const distance = activeIndex === null || activeIndex === undefined ? 0 : amount;
  return { x: point.x + (dx / radius) * distance, y: point.y + (dy / radius) * distance };
}

function createNetworkPath(points, center, activeIndex) {
  const moved = points.map((point, index) => {
    return moveNode(point, center, index === activeIndex ? activeIndex : null);
  });

  return moved.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ") + " Z";
}

export default function KMExperience() {
  const reduceMotion = useReducedMotion();
  const [nodes, setNodes] = useState(NODES);
  const [draggingIndex, setDraggingIndex] = useState(null);
  const canvasRef = useRef(null);
  const draggedIndexRef = useRef(null);
  const center = nodes.reduce((sum, point) => ({ x: sum.x + point.x / nodes.length, y: sum.y + point.y / nodes.length }), { x: 0, y: 0 });
  const paths = nodes.map((_, index) => createNetworkPath(nodes, center, index));
  const phrasePositions = nodes.map((point, phraseIndex) => [
    ...nodes.map((_, activeIndex) => moveNode(point, center, activeIndex === phraseIndex ? activeIndex : null)),
    moveNode(point, center, phraseIndex === 0 ? 0 : null),
  ]);
  const phrases = PHRASES.map((label, index) => ({ label, point: nodes[index] }));

  function updateNode(index, x, y) {
    setNodes(current => current.map((point, pointIndex) => pointIndex === index
      ? { x: Math.max(2, Math.min(98, x)), y: Math.max(3, Math.min(97, y)) }
      : point));
  }

  function movePointer(event) {
    const index = draggedIndexRef.current;
    const bounds = canvasRef.current?.getBoundingClientRect();
    if (index === null || !bounds) return;
    updateNode(index, ((event.clientX - bounds.left) / bounds.width) * 100, ((event.clientY - bounds.top) / bounds.height) * 100);
  }

  function finishPointer(event) {
    if (draggedIndexRef.current === null) return;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    draggedIndexRef.current = null;
    setDraggingIndex(null);
  }

  function moveWithKeyboard(event, index) {
    const step = event.shiftKey ? 5 : 2;
    const delta = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    updateNode(index, nodes[index].x + delta[0], nodes[index].y + delta[1]);
  }

  return (
    <section className="km-experience" aria-label="A movable square network of design values">
      <div className="km-canvas" ref={canvasRef} onPointerMove={movePointer}>
        <svg className="km-phrase-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <motion.path
            initial={false}
            d={createNetworkPath(nodes, center, 0)}
            animate={reduceMotion || draggingIndex !== null
              ? { d: createNetworkPath(nodes, center, null) }
              : { d: [...paths, paths[0]] }}
            transition={reduceMotion ? { duration: 0 } : draggingIndex !== null
              ? { type: "spring", stiffness: 280, damping: 28 }
              : { duration: 12, ease: "easeInOut", repeat: Infinity }}
          />
        </svg>
        {phrases.map(({ label, point }, index) => (
          <motion.span
            className={`km-floating-phrase${index < 2 ? " is-top-node" : ""}`}
            key={label}
            initial={false}
            role="button"
            tabIndex={0}
            aria-label={`${label}. Drag to reshape the network, or use the arrow keys to move it.`}
            aria-roledescription="movable phrase"
            onPointerDown={event => {
              event.preventDefault();
              draggedIndexRef.current = index;
              setDraggingIndex(index);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerUp={finishPointer}
            onPointerCancel={finishPointer}
            onKeyDown={event => moveWithKeyboard(event, index)}
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
            animate={reduceMotion || draggingIndex !== null
              ? { left: `${point.x}%`, top: `${point.y}%` }
              : {
                left: phrasePositions[index].map(position => `${position.x}%`),
                top: phrasePositions[index].map(position => `${position.y}%`),
              }}
            transition={reduceMotion ? { duration: 0 } : draggingIndex !== null
              ? { type: "spring", stiffness: 320, damping: 30 }
              : { duration: 12, ease: "easeInOut", repeat: Infinity }}
          >
            <span className="km-node-marker" aria-hidden="true"><span className="km-node-dot" /></span>
            <span className="km-node-label">{label}</span>
          </motion.span>
        ))}
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
const SHAPE_MOTION = { duration: 4.8, ease: "easeInOut", repeat: Infinity };

function createNetworkPath(points) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ") + " Z";
}

function moveNode(point, center, active, amount = 13) {
  if (!active) return point;
  const dx = point.x - center.x;
  const dy = point.y - center.y;
  const radius = Math.hypot(dx, dy) || 1;
  return { x: point.x + (dx / radius) * amount, y: point.y + (dy / radius) * amount };
}

export default function KMExperience() {
  const [nodes, setNodes] = useState(NODES);
  const [draggingIndex, setDraggingIndex] = useState(null);
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const draggedIndexRef = useRef(null);
  const center = nodes.reduce((sum, point) => ({ x: sum.x + point.x / nodes.length, y: sum.y + point.y / nodes.length }), { x: 0, y: 0 });
  const frames = nodes.map((_, activeIndex) =>
    nodes.map((point, index) => moveNode(point, center, index === activeIndex))
  );
  frames.push(frames[0]);
  const animateShape = draggingIndex === null && !reduceMotion;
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
            d={createNetworkPath(nodes)}
            animate={{ d: animateShape ? frames.map(createNetworkPath) : createNetworkPath(nodes) }}
            transition={animateShape ? SHAPE_MOTION : { duration: 0 }}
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
            animate={animateShape
              ? {
                left: frames.map(frame => `${frame[index].x}%`),
                top: frames.map(frame => `${frame[index].y}%`),
              }
              : { left: `${point.x}%`, top: `${point.y}%` }}
            transition={animateShape ? SHAPE_MOTION : { duration: 0 }}
          >
            <span className="km-node-marker" aria-hidden="true"><span className="km-node-dot" /></span>
            <span className="km-node-label">{label}</span>
          </motion.span>
        ))}
      </div>
    </section>
  );
}

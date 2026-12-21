import { useCallback, useEffect, useRef } from "react";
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

function createNetworkPath(points) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ") + " Z";
}

function createFrames(nodes) {
  const center = nodes.reduce((sum, point) => ({
    x: sum.x + point.x / nodes.length,
    y: sum.y + point.y / nodes.length,
  }), { x: 0, y: 0 });
  const outward = nodes.map((point, activeIndex) => nodes.map((node, index) => {
    if (index !== activeIndex) return node;
    const dx = node.x - center.x;
    const dy = node.y - center.y;
    const radius = Math.hypot(dx, dy) || 1;
    return {
      x: Math.max(4, Math.min(96, node.x + dx / radius * 13)),
      y: Math.max(4, Math.min(96, node.y + dy / radius * 13)),
    };
  }));
  return [nodes, ...outward, nodes];
}

function interpolateFrames(frames, progress) {
  const position = progress * (frames.length - 1);
  const index = Math.min(Math.floor(position), frames.length - 2);
  const fraction = position - index;
  const eased = (1 - Math.cos(fraction * Math.PI)) / 2;
  return frames[index].map((point, nodeIndex) => ({
    x: point.x + (frames[index + 1][nodeIndex].x - point.x) * eased,
    y: point.y + (frames[index + 1][nodeIndex].y - point.y) * eased,
  }));
}

export default function KMExperience() {
  const canvasRef = useRef(null);
  const pathRef = useRef(null);
  const nodeRefs = useRef([]);
  const baseNodes = useRef(NODES);
  const framesRef = useRef(createFrames(NODES));
  const draggedIndexRef = useRef(null);

  const paint = useCallback(points => {
    pathRef.current?.setAttribute("d", createNetworkPath(points));
    points.forEach((point, index) => {
      const node = nodeRefs.current[index];
      if (!node) return;
      node.style.left = `${point.x}%`;
      node.style.top = `${point.y}%`;
    });
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    let startTime = null;

    function tick(time) {
      if (draggedIndexRef.current !== null) {
        startTime = null;
      } else {
        if (startTime === null) startTime = time;
        const progress = ((time - startTime) % 4800) / 4800;
        paint(interpolateFrames(framesRef.current, progress));
      }
      frameId = window.requestAnimationFrame(tick);
    }

    function updateMotion() {
      window.cancelAnimationFrame(frameId);
      startTime = null;
      if (preference.matches) {
        paint(baseNodes.current);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => {
      window.cancelAnimationFrame(frameId);
      preference.removeEventListener("change", updateMotion);
    };
  }, [paint]);

  function updateNode(index, x, y) {
    const next = baseNodes.current.map((point, pointIndex) => pointIndex === index
      ? { x: Math.max(2, Math.min(98, x)), y: Math.max(3, Math.min(97, y)) }
      : point);
    baseNodes.current = next;
    framesRef.current = createFrames(next);
    paint(next);
  }

  function movePointer(event) {
    const index = draggedIndexRef.current;
    const bounds = canvasRef.current?.getBoundingClientRect();
    if (index === null || !bounds) return;
    updateNode(index, ((event.clientX - bounds.left) / bounds.width) * 100, ((event.clientY - bounds.top) / bounds.height) * 100);
  }

  function finishPointer(event) {
    if (draggedIndexRef.current === null) return;
    draggedIndexRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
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
    const point = baseNodes.current[index];
    updateNode(index, point.x + delta[0], point.y + delta[1]);
  }

  return (
    <section className="km-experience" aria-label="A movable square network of design values">
      <div className="km-canvas" ref={canvasRef} onPointerMove={movePointer}>
        <svg className="km-phrase-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path ref={pathRef} d={createNetworkPath(NODES)} />
        </svg>
        {PHRASES.map((label, index) => (
          <span
            className={`km-floating-phrase${index < 2 ? " is-top-node" : ""}`}
            key={label}
            ref={element => { nodeRefs.current[index] = element; }}
            role="button"
            tabIndex={0}
            aria-label={`${label}. Drag to reshape the network, or use the arrow keys to move it.`}
            aria-roledescription="movable phrase"
            onPointerDown={event => {
              event.preventDefault();
              draggedIndexRef.current = index;
              paint(baseNodes.current);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerUp={finishPointer}
            onPointerCancel={finishPointer}
            onLostPointerCapture={() => { draggedIndexRef.current = null; }}
            onKeyDown={event => moveWithKeyboard(event, index)}
            style={{ left: `${NODES[index].x}%`, top: `${NODES[index].y}%` }}
          >
            <span className="km-node-marker" aria-hidden="true"><span className="km-node-dot" /></span>
            <span className="km-node-label">{label}</span>
          </span>
        ))}
      </div>
    </section>
  );
}

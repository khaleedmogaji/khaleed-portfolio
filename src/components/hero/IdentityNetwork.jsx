import React, { useEffect, useRef, useState } from "react";
import "./IdentityNetwork.css";

const originalNodes = [
  { id: "product", label: "Product Designer", x: 24, y: 30 },
  { id: "ux", label: "UI/UX Designer", x: 76, y: 32 },
  { id: "cs", label: "Computer Science Graduate", x: 51, y: 75 }
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function IdentityNetwork() {
  const areaRef = useRef(null);
  const draggedNode = useRef(null);
  const [nodes, setNodes] = useState(originalNodes);
  const [hovered, setHovered] = useState(null);
  const [phase, setPhase] = useState(0);
  const [nodeIsDragging, setNodeIsDragging] = useState(false);
  const phaseRef = useRef(0);

  useEffect(() => {
    const stage = areaRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!stage || reduceMotion.matches) return;
    let active = false;
    let frame = 0;
    let start = 0;
    const tick = now => {
      if (!active) return;
      const next = (now - start) / 1000;
      phaseRef.current = next;
      setPhase(next);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active && !frame) {
        start = performance.now() - phaseRef.current * 1000;
        frame = requestAnimationFrame(tick);
      } else if (!active && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(stage);
    if (nodeIsDragging) observer.disconnect();
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [nodeIsDragging]);

  const pointFromEvent = event => {
    const rect = areaRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, width: rect.width, height: rect.height };
  };

  const animatedPosition = (node, index, time = phase) => {
    if (nodeIsDragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return node;
    const angle = time * .18;
    const scale = 1 + Math.sin(time * .42) * .055;
    const dx = node.x - 50;
    const dy = node.y - 50;
    const wobbleX = Math.sin(time * .57 + index * 2.2) * 8.5;
    const wobbleY = Math.cos(time * .49 + index * 1.8) * 7;
    return {
      ...node,
      x: 50 + (dx * Math.cos(angle) - dy * Math.sin(angle)) * scale + wobbleX,
      y: 50 + (dx * Math.sin(angle) + dy * Math.cos(angle)) * scale + wobbleY
    };
  };

  const followPointer = event => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = areaRef.current?.closest(".premium-hero");
    if (hero) {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty("--identity-pointer-x", `${event.clientX - rect.left}px`);
      hero.style.setProperty("--identity-pointer-y", `${event.clientY - rect.top}px`);
    }
  };

  const clearPointer = () => {
    if (!draggedNode.current) {
      const hero = areaRef.current?.closest(".premium-hero");
      hero?.style.setProperty("--identity-pointer-x", "-500px");
      hero?.style.setProperty("--identity-pointer-y", "-500px");
    }
  };

  const startNodeDrag = (event, node) => {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = pointFromEvent(event);
    const currentNodes = nodes.map((item, index) => animatedPosition(item, index, phaseRef.current));
    const nodeRect = event.currentTarget.getBoundingClientRect();
    const areaRect = areaRef.current.getBoundingClientRect();
    setNodes(currentNodes);
    phaseRef.current = 0;
    setPhase(0);
    setNodeIsDragging(true);
    draggedNode.current = { id: node.id, pointerId: event.pointerId, dx: point.x - (nodeRect.left + nodeRect.width / 2 - areaRect.left), dy: point.y - (nodeRect.top + nodeRect.height / 2 - areaRect.top) };
  };

  const moveNode = event => {
    const drag = draggedNode.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const point = pointFromEvent(event);
    const x = clamp((point.x - drag.dx) / point.width * 100, 8, 92);
    const y = clamp((point.y - drag.dy) / point.height * 100, 12, 88);
    setNodes(items => items.map(item => item.id === drag.id ? { ...item, x, y } : item));
  };

  const finishNodeDrag = event => {
    if (draggedNode.current?.pointerId === event.pointerId) {
      draggedNode.current = null;
      phaseRef.current = 0;
      setPhase(0);
      setNodeIsDragging(false);
    }
  };

  const moveNodeByKeyboard = (event, node) => {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const delta = event.shiftKey ? 5 : 2;
    setNodes(items => items.map(item => item.id !== node.id ? item : ({
      ...item,
      x: clamp(item.x + (event.key === "ArrowLeft" ? -delta : event.key === "ArrowRight" ? delta : 0), 8, 92),
      y: clamp(item.y + (event.key === "ArrowUp" ? -delta : event.key === "ArrowDown" ? delta : 0), 12, 88)
    })));
  };

  const shownNodes = nodes.map((node, index) => animatedPosition(node, index));

  return <section className="identity-network" aria-label="Explore my professional identity">
    <div className="identity-network-stage" ref={areaRef} onPointerMove={followPointer} onPointerLeave={clearPointer}>
      <div className="identity-network-orbit">
        <svg className="identity-network-lines" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
          {[[0, 1], [1, 2], [2, 0]].map(([a, b]) => <line key={`${a}-${b}`} x1={shownNodes[a].x * 10} y1={shownNodes[a].y * 7} x2={shownNodes[b].x * 10} y2={shownNodes[b].y * 7} className={`identity-network-line ${(hovered === nodes[a].id || hovered === nodes[b].id) ? "is-active" : ""}`} />)}
        </svg>
        {nodes.map((node, index) => <button
          key={node.id}
          type="button"
          className="identity-network-node"
          style={{ left: `${shownNodes[index].x}%`, top: `${shownNodes[index].y}%` }}
          aria-label={`${node.label}. Drag or use arrow keys to reposition.`}
          onPointerEnter={() => setHovered(node.id)}
          onPointerLeave={() => setHovered(null)}
          onPointerDown={event => startNodeDrag(event, node)}
          onPointerMove={moveNode}
          onPointerUp={finishNodeDrag}
          onPointerCancel={finishNodeDrag}
          onKeyDown={event => moveNodeByKeyboard(event, node)}
        >
          <span className="identity-node-orbit" aria-hidden="true" />
          <span className="identity-node-core"><i className="identity-node-dot" /></span>
          <span className="identity-node-label">{node.label}</span>
        </button>)}
      </div>
      <div className="identity-network-core" aria-hidden="true"><i /></div>
    </div>
  </section>;
}

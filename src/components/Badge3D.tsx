"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Badge3DProps = {
  name: string;
  src?: string;
  label?: string;
  back: React.ReactNode;
  size?: number;
};

const DEPTH = 15; // px of thickness

// The badge's hexagon, in % of its size (measured from the AWS image).
// The walls, the back face and the planned badge all use it, so they line up.
const HEX: [number, number][] = [
  [50, 1.3],
  [91.7, 25.3],
  [91.7, 74.7],
  [50, 98.3],
  [8.3, 74.7],
  [8.3, 25.3],
];
const HEX_CLIP = `polygon(${HEX.map(([x, y]) => `${x}% ${y}%`).join(", ")})`;
const HEX_POINTS = HEX.map(([x, y]) => `${x},${y}`).join(" ");

// One wall per side of the hexagon: centred on the side, as long as it,
// and darker the more it faces away from the light (top left)
const WALLS = HEX.map(([x1, y1], i) => {
  const [x2, y2] = HEX[(i + 1) % HEX.length];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  const facing = (dy * -0.5 + dx * 0.85) / length; // -1 away … 1 toward
  return {
    left: (x1 + x2) / 2,
    top: (y1 + y2) / 2,
    length,
    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
    dark: Math.round(35 - 20 * facing),
  };
});

const DRAG_START = 6; // px before a press counts as a drag
const DEG_PER_PX = 1.1; // how far a drag turns the badge
const HOVER_TURN = 30; // degrees across the full width on hover

type Drag = { startX: number; startAngle: number; moved: boolean };

export default function Badge3D({
  name,
  src,
  label,
  back,
  size = 212,
}: Badge3DProps) {
  const badgeRef = useRef<HTMLDivElement>(null);
  const angle = useRef(0); // 0 = front, 180 = back, 360 = front again
  const drag = useRef<Drag | null>(null);
  const hoverStart = useRef<number | null>(null);
  const [flipped, setFlipped] = useState(false);

  // Dragging changes CSS variables directly, so React doesn't re-render
  // on every mouse move
  function setVar(property: string, value: string) {
    badgeRef.current?.style.setProperty(property, value);
  }

  function turnTo(degrees: number) {
    angle.current = degrees;
    setVar("--angle", `${degrees}deg`);
    setFlipped(Math.round(degrees / 180) % 2 !== 0);
  }

  // The idle sway pauses while the mouse is on the badge or it's being
  // dragged, and carries on from the same angle when you let go
  function pauseSway(paused: boolean) {
    badgeRef.current?.toggleAttribute("data-active", paused);
  }

  function flip() {
    turnTo(angle.current + 180);
  }

  // Hover: a small left/right turn measured from where the mouse came in,
  // so the badge never jumps to face the mouse
  function hover(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    pauseSway(true);
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width; // 0 … 1
    hoverStart.current ??= x;
    setVar("--hover", `${(x - hoverStart.current) * HOVER_TURN}deg`);
  }

  function handleLeave() {
    hoverStart.current = null;
    if (drag.current) return;
    setVar("--hover", "0deg");
    pauseSway(false);
  }

  function handleDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    pauseSway(true);
    drag.current = {
      startX: event.clientX,
      startAngle: angle.current,
      moved: false,
    };
  }

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return hover(event);

    const dx = event.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < DRAG_START) return; // still a click

    if (!d.moved) {
      d.moved = true;
      // Keep getting moves even if the pointer leaves the badge
      event.currentTarget.setPointerCapture(event.pointerId);
      badgeRef.current?.setAttribute("data-dragging", "");
      // Fold the hover turn into the drag so nothing jumps
      const hoverTurn = parseFloat(
        badgeRef.current?.style.getPropertyValue("--hover") || "0",
      );
      d.startAngle += hoverTurn;
      setVar("--hover", "0deg");
    }

    angle.current = d.startAngle + dx * DEG_PER_PX;
    setVar("--angle", `${angle.current}deg`);
  }

  // Release: a drag settles on the nearest side. A click on the back turns
  // it; the front button and the Credly link handle their own clicks.
  function handleUp(event: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    badgeRef.current?.removeAttribute("data-dragging");

    if (d.moved) return turnTo(Math.round(angle.current / 180) * 180);
    if (!(event.target as HTMLElement).closest("a, button")) flip();
  }

  function handleCancel() {
    drag.current = null;
    badgeRef.current?.removeAttribute("data-dragging");
    pauseSway(false);
  }

  const face = (className: string) =>
    src ? (
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        draggable={false}
        className={className}
      />
    ) : (
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className={className}
        style={{ clipPath: HEX_CLIP }}
      >
        <polygon
          points={HEX_POINTS}
          fill="var(--paper)"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="4 4"
          pathLength={288}
          strokeDashoffset="2"
        />
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fontSize="13"
          fill="currentColor"
          className="font-mono"
        >
          {label}
        </text>
      </svg>
    );

  return (
    <div className="flex flex-col items-center">
      <div
        className="badge3d-stage"
        style={{ width: size, height: size }}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleCancel}
        onPointerLeave={handleLeave}
      >
        <div
          ref={badgeRef}
          className={src ? "badge3d" : "badge3d badge3d-planned"}
        >
          {/* Thickness: a solid wall along each side of the hexagon */}
          {WALLS.map((wall) => (
            <span
              key={wall.angle}
              aria-hidden="true"
              className="badge3d-wall"
              style={
                {
                  left: `${wall.left}%`,
                  top: `${wall.top}%`,
                  width: `${wall.length}%`,
                  height: DEPTH,
                  "--dark": `${wall.dark}%`,
                  transform: `translate(-50%, -50%) translateZ(${-DEPTH / 2}px) rotateZ(${wall.angle}deg) rotateX(-90deg)`,
                } as React.CSSProperties
              }
            />
          ))}
          {/* Front: the one keyboard stop. Enter turns it either way. */}
          <button
            type="button"
            className="badge3d-layer badge3d-front"
            aria-pressed={flipped}
            aria-label={`${name} badge. Turn to see details`}
            onClick={flip}
          >
            {face("badge3d-img")}
            {src && (
              <span
                className="badge3d-shine"
                style={{ maskImage: `url(${src})` }}
              />
            )}
          </button>

          {/* Back: behind the thickness, turned around.
              inert while hidden, so Tab never lands on a link you can't see. */}
          <div
            className="badge3d-layer badge3d-back"
            style={{
              transform: `translateZ(${-DEPTH}px) rotateY(180deg)`,
              clipPath: HEX_CLIP,
            }}
            inert={!flipped}
          >
            <div className="badge3d-back-text">{back}</div>
          </div>
        </div>
        <span aria-hidden="true" className="badge3d-shadow" />
      </div>

      <p
        aria-hidden="true"
        className="mt-9 font-mono text-[0.65rem] tracking-wider text-muted uppercase"
      >
        Click or drag to turn ↻
      </p>
    </div>
  );
}

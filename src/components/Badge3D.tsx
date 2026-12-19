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

const LAYERS = 10; // copies stacked behind the face = thickness
const STEP = 1.5; // px between copies
const DEPTH = LAYERS * STEP;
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

  // The idle sway stops for good the first time someone touches the
  // badge, frozen at its current angle so nothing jumps
  function stopSway() {
    const el = badgeRef.current;
    if (!el || el.hasAttribute("data-still")) return;
    const sway = getComputedStyle(el).getPropertyValue("--sway") || "0deg";
    el.style.setProperty("--sway", sway);
    el.style.transition = "none";
    el.setAttribute("data-still", "");
    // Turn the transition back on after the browser has drawn the frozen angle
    requestAnimationFrame(() =>
      requestAnimationFrame(() => (el.style.transition = "")),
    );
  }

  function flip() {
    stopSway();
    turnTo(angle.current + 180);
  }

  // Hover: a small left/right turn measured from where the mouse came in,
  // so the badge never jumps to face the mouse
  function hover(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    stopSway();
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width; // 0 … 1
    hoverStart.current ??= x;
    setVar("--hover", `${(x - hoverStart.current) * HOVER_TURN}deg`);
  }

  function handleLeave() {
    hoverStart.current = null;
    if (!drag.current) setVar("--hover", "0deg");
  }

  function handleDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    stopSway();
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
  }

  const face = (className: string) =>
    src ? (
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        draggable={false}
        loading="eager"
        className={className}
      />
    ) : (
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className={className}
      >
        <polygon
          points="50,4 90,27 90,73 50,96 10,73 10,27"
          fill="var(--paper)"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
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
          {/* Thickness: darker copies stacked behind the face */}
          {Array.from({ length: LAYERS }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="badge3d-layer"
              style={{ transform: `translateZ(${-(i + 1) * STEP}px)` }}
            >
              {face("badge3d-img badge3d-edge")}
            </span>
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
              transform: `translateZ(${-DEPTH - 0.5}px) rotateY(180deg)`,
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

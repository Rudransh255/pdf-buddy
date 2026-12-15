import { useState, useRef } from "react";

function cordTravel(start, current) {
  return Math.max(0, Math.min(80, current - start));
}
function activatesCord(downward, totalTravel) {
  return downward >= 40 || totalTravel <= 5;
}

export default function ReadingLamp({ dark, onToggle }) {
  const [offset, setOffset] = useState(0);
  const [pulling, setPulling] = useState(false);
  const pointer = useRef(null);
  const suppress = useRef(false);

  function cancel(event) {
    pointer.current = null;
    setOffset(0);
    setPulling(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  }
  return (
    <div
      className="bulb-module"
      data-pulling={pulling}
      data-ready={offset >= 40}
    >
      <div className="bulb-fixture" aria-hidden="true">
        <span className="socket" />
        <span className="bulb-wire" />
        <span className="bulb-glass">
          <span />
        </span>
      </div>
      <button
        className={`cord-handle ${pulling ? "pulling" : ""}`}
        style={{ height: 58 + offset }}
        type="button"
        aria-label={
          dark
            ? "Switch to light theme; pull or click cord"
            : "Switch to dark theme; pull or click cord"
        }
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          suppress.current = false;
          setPulling(true);
          pointer.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            maxTravel: 0,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const start = pointer.current;
          if (!start || start.id !== event.pointerId) return;
          start.maxTravel = Math.max(
            start.maxTravel,
            Math.hypot(event.clientX - start.x, event.clientY - start.y),
          );
          setOffset(cordTravel(start.y, event.clientY));
        }}
        onPointerUp={(event) => {
          const start = pointer.current;
          if (!start || start.id !== event.pointerId) return;
          suppress.current = true;
          if (
            activatesCord(
              cordTravel(start.y, event.clientY),
              Math.max(
                start.maxTravel,
                Math.hypot(event.clientX - start.x, event.clientY - start.y),
              ),
            )
          )
            onToggle();
          cancel(event);
        }}
        onPointerCancel={(event) => {
          suppress.current = true;
          cancel(event);
        }}
        onLostPointerCapture={() => {
          if (pointer.current) suppress.current = true;
          pointer.current = null;
          setOffset(0);
          setPulling(false);
        }}
        onClick={(event) => {
          if (event.detail === 0 || !suppress.current) onToggle();
          suppress.current = false;
        }}
      >
        <span className="cord-string" aria-hidden="true" />
        <span className="cord-bead" aria-hidden="true" />
      </button>
      <span className="cord-hint" aria-hidden="true">
        {pulling
          ? offset >= 40
            ? "RELEASE TO SWITCH"
            : "KEEP PULLING"
          : `PULL TO ${dark ? "LIGHT" : "DARK"}`}
      </span>
    </div>
  );
}

import { useRef } from "react";

export default function ReadingLamp({ dark, onToggle }) {
  const drag = useRef(null);
  const cord = useRef(null);
  const frame = useRef(0);
  const offset = useRef(0);
  const scale = useRef(1);

  function move(y) {
    offset.current = y;
    cord.current.style.transform = `translateY(${y / scale.current}px)`;
  }

  function release(speed) {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return move(0);
    let last = performance.now();
    function spring(now) {
      if (!cord.current) return;
      const dt = Math.min(0.025, Math.max(0, now - last) / 1000);
      last = now;
      speed += (-510 * offset.current - 31 * speed) * dt;
      move(offset.current + speed * dt);
      if (Math.abs(offset.current) < 0.1 && Math.abs(speed) < 1) return move(0);
      frame.current = requestAnimationFrame(spring);
    }
    frame.current = requestAnimationFrame(spring);
  }

  function start(e) {
    if (e.button !== 0 || !e.isPrimary) return;
    cancelAnimationFrame(frame.current);
    scale.current = e.currentTarget.clientWidth / 90;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, start: e.clientY, x: e.clientX, y: e.clientY,
      initial: offset.current, time: e.timeStamp, velocity: 0 };
  }

  function track(e) {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    const distance = Math.max(0, e.clientY - d.start + d.initial);
    const elapsed = e.timeStamp - d.time;
    if (elapsed > 0) d.velocity = (e.clientY - d.y) * 1000 / elapsed;
    d.time = e.timeStamp;
    d.y = e.clientY;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.start) > 5) d.moved = true;
    move(distance < 38 ? distance : 38 + Math.min(20, Math.sqrt(distance - 38)));
  }

  function finish(e) {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    drag.current = null;
    const speed = e.timeStamp - d.time < 65 ? Math.max(-500, Math.min(500, d.velocity)) : 0;
    if (e.type === "pointerup") {
      if (!d.moved) return tap();
      if (offset.current >= 20 || (offset.current > 9 && speed > 320)) onToggle();
    }
    release(speed);
  }

  function tap() {
    onToggle();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) move(12);
    release(0);
  }

  return <button className="reading-lamp" aria-label="Dark mode" aria-pressed={dark}
    title={`Pull or click to switch to ${dark ? "light" : "dark"} mode`}
    onPointerDown={start} onPointerMove={track} onPointerUp={finish}
    onPointerCancel={finish} onLostPointerCapture={finish}
    onClick={e => { if (e.detail === 0) tap(); }}>
    <svg viewBox="0 0 90 102" aria-hidden="true">
      <defs>
        <linearGradient id="brass"><stop stopColor="#8c4720"/><stop offset=".3" stopColor="#ffce74"/><stop offset=".65" stopColor="#d88a37"/><stop offset="1" stopColor="#91502c"/></linearGradient>
        <clipPath id="cord-window"><rect x="0" y="46" width="90" height="120"/></clipPath>
      </defs>
      <path d="M45 0v24" stroke="currentColor" strokeWidth="3"/>
      <g clipPath="url(#cord-window)">
        <g ref={cord}>
          <path d="M62 -18V77" stroke="#ad733e" strokeWidth="2.5" strokeDasharray="1 3" strokeLinecap="round"/>
          <path d="M62 75c-2 0-5 6-5 9a5 5 0 0 0 10 0c0-3-3-9-5-9Z" fill="url(#brass)" stroke="#874923"/>
        </g>
      </g>
      <ellipse className="glow" cx="45" cy="55" rx="34" ry="23" fill="#ffc450"/>
      <rect x="36" y="15" width="18" height="16" rx="5" fill="url(#brass)"/>
      <ellipse cx="45" cy="49" rx="34" ry="6" fill="#88512c"/>
      <circle className="bulb" cx="45" cy="49" r="11"/>
      <path d="M10 49C16 44 18 24 40 23H50C72 24 74 44 80 49Z" fill="url(#brass)" stroke="#924922" strokeWidth="1.3"/>
      <path d="M24 42Q29 30 39 28" stroke="#fff4c8" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <rect x="8" y="46" width="74" height="5" rx="2.5" fill="url(#brass)" stroke="#86441b"/>
      <path className="rays" d="M45 66v6m-11-9-4 5m-4-12-6 3m49-3 5 3" stroke="#d58b24" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  </button>;
}

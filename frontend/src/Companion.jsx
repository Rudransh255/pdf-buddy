import { useEffect, useRef, useState } from "react";
import { Face } from "./StudyArt.jsx";
import "./Companion.css";

import { pets } from "./companionState.js";
const colors = ["#ec994f", "#e8b16a", "#fff7e5", "#9bcbc7", "#92bd58", "#fffae7"];

function Portrait({ pet, walking }) {
  return <svg viewBox="12 0 72 66" aria-hidden="true" shapeRendering="crispEdges">
    {walking && <>
      <path fill="#302b25" d="M33 40h30v19h-4v4H37v-4h-4z"/>
      <path fill={colors[pets.indexOf(pet)]} d="M35 43h26v14h-4v4H39v-4h-4z"/>
      <path fill="#fff1cb" d="M42 51h12v10H42z"/>
      <path fill="#b74c33" d="M32 45h32v5H32zM58 49h5v9h-5z"/>
      <path className="feet" fill="#352f28" d="M32 59h13v6H32zM51 59h13v6H51z"/>
    </>}
    <g transform={walking ? undefined : "translate(0 8)"}>
      <Face pet={pet}/>
      {!walking && <path fill="#352f28" d="M27 45h42v2H27z"/>}
    </g>
  </svg>;
}

export default function Companion({ pet, roaming, change }) {
  const menu = useRef(null);
  const [toss, setToss] = useState(0);

  function choose(next, roam) {
    change({ pet: next, roaming: roam });
    setToss(0);
    menu.current.hidePopover();
  }

  return <>
    <button className="buddy-toggle" popoverTarget="buddies" aria-label={`Choose companion, current ${pet}`} title="Choose companion">
      <Portrait pet={pet}/><span>Companion</span>
      <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
    </button>
    <div id="buddies" popover="auto" ref={menu} role="group" aria-label="Companions">
      <header>Study companion<button aria-label="Close companions" popoverTarget="buddies" popoverTargetAction="hide">×</button></header>
      <div className="pet-grid">
        {pets.map(name => <button key={name} aria-pressed={name === pet} onClick={() => choose(name, true)}>
          <Portrait pet={name}/>{name}
        </button>)}
      </div>
      <p>{roaming ? "Tap to pet or drag to move." : "Choose a companion to let it roam."}</p>
      <div className="pet-actions">
        <button className="btn" onClick={() => choose(pet, !roaming)}>{roaming ? "Back to book" : "Let roam"}</button>
        <button className="btn primary" onClick={() => {
          change({ pet, roaming: true });
          setToss(n => n + 1);
          menu.current.hidePopover();
        }}>Play fetch</button>
      </div>
    </div>
    {roaming && <Walker key={pet} pet={pet} toss={toss}/>}
  </>;
}

function Walker({ pet, toss }) {
  const buddy = useRef(null);
  const ball = useRef(null);
  const drag = useRef(null);
  const [hearts, setHearts] = useState(0);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    if (!hearts) return;
    const expiry = setTimeout(() => setHearts(0), 900);
    return () => clearTimeout(expiry);
  }, [hearts]);

  useEffect(() => {
    const el = buddy.current;
    const toy = ball.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame, timer, target, last;
    const bounds = () => ({
      x: Math.max(0, innerWidth - el.offsetWidth - 4),
      y: Math.max(0, innerHeight - el.offsetHeight - 4),
    });
    function stop() {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      toy.hidden = true;
      setMoving(false);
    }
    function rest() {
      stop();
      if (!reduced.matches) timer = setTimeout(() => walk(false), 3200 + Math.random() * 3700);
    }
    function step(now) {
      const dt = Math.min(50, now - last);
      last = now;
      const x = parseFloat(el.style.left), y = parseFloat(el.style.top);
      const dx = target.x - x, dy = target.y - y;
      const distance = Math.hypot(dx, dy);
      const stride = dt * (toy.hidden ? .105 : .44);
      if (distance <= stride || reduced.matches) {
        el.style.left = target.x + "px";
        el.style.top = target.y + "px";
        if (!toy.hidden) setHearts(n => n + 1);
        rest();
        return;
      }
      el.style.left = x + dx * stride / distance + "px";
      el.style.top = y + dy * stride / distance + "px";
      frame = requestAnimationFrame(step);
    }
    function walk(fetching) {
      if (drag.current || el.matches(":focus-visible")) return rest();
      const { x, y } = bounds();
      // Rest near the edges, away from the header and text inputs.
      const high = Math.min(y, innerWidth < 981 ? 195 : 142);
      const low = Math.max(high, y - 135);
      target = {
        x: el.offsetLeft < x / 2 ? x - Math.random() * x * .18 : Math.random() * x * .18,
        y: high + Math.random() * (low - high),
      };
      if (fetching) {
        toy.hidden = false;
        toy.style.left = target.x + el.offsetWidth / 2 + "px";
        toy.style.top = target.y + el.offsetHeight / 2 + "px";
      }
      setMoving(true);
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
    function reset() {
      const { x, y } = bounds();
      el.style.left = Math.min(x, el.style.left ? el.offsetLeft : x * (reduced.matches ? .95 : .5)) + "px";
      el.style.top = Math.min(y, el.style.top ? el.offsetTop : y * .45) + "px";
      rest();
    }
    reset();
    if (toss) {
      clearTimeout(timer);
      walk(true);
    } else if (!reduced.matches) {
      clearTimeout(timer);
      timer = setTimeout(() => walk(false), 650);
    }
    window.addEventListener("resize", reset);
    reduced.addEventListener("change", reset);
    el.addEventListener("gotpointercapture", stop);
    el.addEventListener("focus", rest);
    el.addEventListener("lostpointercapture", rest);
    return () => {
      stop();
      window.removeEventListener("resize", reset);
      reduced.removeEventListener("change", reset);
      el.removeEventListener("gotpointercapture", stop);
      el.removeEventListener("focus", rest);
      el.removeEventListener("lostpointercapture", rest);
    };
  }, [toss]);

  return <>
    <span className="pet-ball" ref={ball} hidden aria-hidden="true"/>
    <button ref={buddy} className="walker" data-moving={moving} aria-label={`Pet ${pet}`} title="Tap to pet or drag to move"
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return;
        const el = e.currentTarget;
        el.setPointerCapture(e.pointerId);
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop };
      }}
      onPointerMove={e => {
        const start = drag.current;
        if (start?.id !== e.pointerId) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (!start.moved && Math.hypot(dx, dy) < 5) return;
        start.moved = true;
        const el = e.currentTarget;
        el.style.left = Math.max(0, Math.min(innerWidth - el.offsetWidth, start.left + dx)) + "px";
        el.style.top = Math.max(0, Math.min(innerHeight - el.offsetHeight, start.top + dy)) + "px";
      }}
      onPointerUp={e => {
        if (drag.current?.id === e.pointerId && !drag.current.moved) setHearts(n => n + 1);
      }}
      onLostPointerCapture={() => { drag.current = null; }}
      onClick={e => { if (!e.detail) setHearts(n => n + 1); }}>
      <Portrait pet={pet} walking/>
      {hearts > 0 && <span key={hearts} className="pet-heart" aria-hidden="true">♥</span>}
    </button>
  </>;
}

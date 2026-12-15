export function StudyArt() {
  return <svg className="study-art" viewBox="0 0 300 175" fill="none" stroke="#50332a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <ellipse cx="151" cy="160" rx="119" ry="6" fill="currentColor" opacity=".12" stroke="none"/>
    <g stroke="#748464" strokeWidth="3">
      <path d="M72 147Q37 119 28 79m26 51q-4-23 6-44m170 56q26-20 36-59"/>
      <path fill="#92a17d" d="M35 98Q14 90 18 70q20 8 17 28Zm11 18Q21 117 14 97q22-1 32 19Zm7-9q-6-22 14-31 2 15-14 31Zm200 6q0-23-13-30-6 19 13 30Zm9-15q-2-23 17-29 1 15-17 29Zm-14 28q12-23 34-18-9 19-34 18Z"/>
    </g>
    <path fill="#dd9950" d="M70 129h171q-9 14 0 29H70q-18-14 0-29Z"/>
    <path fill="#fff1cd" d="M85 134h154q-4 8 0 19H85q-9-10 0-19Z"/>
    <path d="M103 142h111m-63 5h83" stroke="#daba88" strokeWidth="1.5"/>
    <path fill="#648377" d="M53 102h171q20 15 0 29H53q8-14 0-29Z"/>
    <path fill="#fff6dd" d="M56 107h148q9 8 0 19H56q6-10 0-19Z"/>
    <path d="M60 113h98m-51 7h88" stroke="#daba88" strokeWidth="1.5"/>
    <path fill="#ce542e" d="M98 114h15v28l-8-6-7 6Z"/>
    <g fill="#e57a3d">
      <path d="M119 95C119 35 201 17 226 72Q232 89 219 102H121Z"/>
      <path d="M77 75Q65 58 71 33L99 50Q112 46 123 50L147 32Q153 54 144 73Q159 100 113 102Q67 106 77 75Z"/>
      <path d="M188 61c39-28 68 31 24 43-24 7-66 3-78-13 24-14 38-19 53-9" fill="#d66533"/>
    </g>
    <path fill="#7c392a" stroke="none" d="m77 45 14 10-11 8zm53 10 12-11-2 19z"/>
    <path fill="#ffedce" stroke="none" d="M77 77Q90 63 110 87Q126 66 144 77Q151 99 111 101Q69 104 77 77Z"/>
    <path d="M86 77q5 6 11 0m25 0q6 6 11 0m-26 10h6l-3 3Z" fill="#50332a"/>
    <path d="M109 58l-1 6m7-5-1 4M83 85l-11 2m12 3-9 4" strokeWidth="1.5"/>
    <path fill="#ffedce" d="M135 91c5-5 19-13 33-13l-5 9 9 2-9 5 8 10q-25 0-36-13Z"/>
    <path d="M184 94q25 5 30-9" stroke="#a34529"/>
    <g stroke="#da9944" strokeWidth="2.5">
      <path d="M39 40v15m-7-8h14m192-19v16m-8-8h16M169 16v9m-5-5h10"/>
    </g>
    <path className="snooze" d="M92 37h8l-8 8h8m6-26h12l-12 12h12m9-24h9l-9 9h9" stroke="currentColor"/>
  </svg>;
}

export function Sketch({ note = false }) {
  return <svg className="sketch" viewBox="0 0 94 76" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="47" cy="66" rx="34" ry="4" fill="currentColor" stroke="none" opacity=".1"/>
    {note ? <g transform="rotate(-9 47 38)">
      <rect x="23" y="11" width="42" height="51" rx="5" fill="var(--panel-2)"/>
      <path d="M20 20h8m-8 11h8m-8 11h8m-8 11h8M36 24h19m-19 8h15m-15 8h9"/>
      <path fill="#f6bf65" d="m47 51 3-10 24-24 7 7-24 24Z"/>
      <path d="m50 41 7 7m13-27 7 7"/>
    </g> : <>
      <rect x="13" y="17" width="49" height="41" rx="5" transform="rotate(-14 37 37)" fill="var(--panel-2)"/>
      <g transform="rotate(9 52 40)">
        <rect x="26" y="19" width="53" height="42" rx="5" fill="var(--field)"/>
        <path d="M45 34c0-10 16-9 14 0-1 5-8 4-8 10m0 6v1" strokeWidth="3"/>
      </g>
    </>}
    <path d="M78 6v8m-4-4h8M10 50v6m-3-3h6" stroke="#db9944"/>
  </svg>;
}

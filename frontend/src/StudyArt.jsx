const faces = {
  Cat: <>
            {/* Tabby ears, stripes and cheeks */}
            <path fill="#352f28" d="M48 17H37v-3h-4v-3h-4V9h-6v19h-2v5h-2v11h3v5h26z" />
            <path fill="#ec994f" d="M48 19H36v-3h-4v-3h-4v-2h-3v18h-2v5h-2v9h3v4h24z" />
            <path fill="#b75c34" d="M27 16h2v2h3v3h-2v2h-3zM39 19h3v6h-3zM46 19h2v9h-2zM23 31h6v3h-6zM21 37h6v3h-6z" />
            <path fill="#ffe6ba" d="M48 36h-6v2h-4v3h-6v5h16z" />
            <path fill="#dc7555" d="M29 37h6v2h-6z" />
            <path fill="#352f28" d="M46 35h2v3h-1v2h-4v-2h3zM16 39h8v1h-8zM14 43h9v1h-9z" />
  </>,
  Dog: <>
    <path fill="#352f28" d="M48 14H32v3H22v4h-4v7h-3v12h10v-3h2v10h21z"/>
    <path fill="#e8b16a" d="M48 16H33v4h-5v22h4v4h16z"/>
    <path fill="#91502f" d="M29 19h-6v4h-3v6h-3v9h6v-3h2v-7h2v-5h2z"/>
    <path fill="#fff0cb" d="M48 16h-3v15h-2v4h-5v8h4v4h6z"/>
    <path fill="#352f28" d="M48 34h-4v3h2v2h2z"/>
    <path fill="#df7869" d="M48 40h-2v4h2z"/>
  </>,
  Rabbit: <>
    <path fill="#493a37" d="M48 20h-8V8h-3V3H27v4h-2v11h3v7h-3v5h-3v11h4v6h22z"/>
    <path fill="#fff7e5" d="M48 22H38V9h-3V5h-6v4h-2v8h3v9h-3v5h-3v9h4v5h20z"/>
    <path fill="#ed9b9d" d="M31 9h3v6h2v8h-4v-6h-1zM28 37h7v3h-7zM48 34h-3v2h3z"/>
    <path fill="#493a37" d="M48 36h-1v2h-4v2h4v-1h1z"/>
  </>,
  Robot: <>
    <path fill="#253435" d="M48 5h-4v7h3v5H29v4h-5v6h-5v13h5v4h6v3h18z"/>
    <path fill="#f47950" d="M48 6h-3v4h3zM21 29h3v9h-3z"/>
    <path fill="#9bcbc7" d="M48 19H30v4h-4v18h6v4h16z"/>
    <path fill="#253435" d="M48 24H31v2h-2v12h3v2h16z"/>
    <path fill="#77eac1" d="M48 36h-4v-2h-2v3h2v1h4z"/>
    <path fill="#fffde8" d="M32 20h7v2h-7z"/>
  </>,
  Frog: <>
    <path fill="#293b23" d="M48 22h-5v-4h-4v-3H28v3h-4v13h-4v12h6v4h22z"/>
    <path fill="#92bd58" d="M48 24h-7v-5h-4v-2h-8v3h-3v12h-4v9h6v4h20z"/>
    <path fill="#fff6d4" d="M28 21h10v11H28zM48 40H34v6h14z"/>
    <path fill="#e98b67" d="M26 34h7v3h-7z"/>
    <path fill="#293b23" d="M48 37h-9v-2h-2v4h11z"/>
  </>,
  Panda: <>
    <path fill="#26272a" d="M48 16H37v-5H25v3h-4v11h5v4h-3v12h4v6h21z"/>
    <path fill="#fffae7" d="M48 18H36v3h-5v5h-3v5h-3v9h4v5h19z"/>
    <path fill="#353537" d="M32 26h8v3h2v7h-4v3h-9v-9h3zM48 35h-3v2h2v2h1z"/>
    <path fill="#f19f92" d="M28 39h6v2h-6z"/>
  </>,
};

export function Face({ pet }) {
  return [false, true].map(mirror => (
    <g key={String(mirror)} transform={mirror ? "translate(96 0) scale(-1 1)" : undefined}>
      {faces[pet]}
      <g transform={pet === "Frog" ? "translate(-3 -6)" : undefined}>
        <g className="cat-eye">
          <path fill={pet === "Robot" ? "#77eac1" : "#251f1d"} d="M33 29h6v7h-6z"/>
          <path fill="#fffbed" d="M34 29h2v2h-2z"/>
        </g>
      </g>
    </g>
  ));
}

export function StudyArt({ pet, roaming }) {
  return (
    <div className="workshop-scene">
      <svg className="scene-svg" viewBox="0 0 96 72" aria-hidden="true" shapeRendering="crispEdges">
        <rect width="96" height="72" fill="var(--scene-sky)" />
        <g className="scene-day">
          <path fill="#ffdb82" d="M74 6h8v2h3v3h2v7h-2v3h-3v2h-8v-2h-3v-3h-2v-7h2V8h3z" />
          <path fill="#fff6de" d="M0 17h6v-4h5v-3h9v4h5v3h6v3H0zM67 23h7v-3h5v-3h10v4h7v5H67z" />
        </g>
        <g className="scene-night" fill="#ffdf94">
          <path d="M74 5h6v2h-4v8h3v3h7v-3h2v5h-3v3H74v-2h-3v-3h-2v-8h2V7h3z" />
          <path d="M7 7h2v2H7zM35 9h2v2h-2zM57 5h2v2h-2zM88 30h2v2h-2zM11 28h2v2h-2z" />
        </g>
        <path fill="var(--scene-mountain-back)" d="M0 32h6v-3h10v4h6v4h53v-3h5v-3h6v-3h10v30H0z" />
        <path fill="var(--scene-mountain)" d="M0 38h9v4h7v3h62v-4h7v-4h11v20H0z" />
        <path fill="var(--scene-wood)" d="M0 52h96v20H0z" />
        <path fill="var(--scene-wood-dark)" d="M0 53h96v2H0zM5 66h86v2H5zM0 59h7v1H0zM89 62h7v1h-7z" />
        <g fill="#fff2b4" className="sparkles">
          <path d="M13 22h2v4h3v2h-3v4h-2v-4h-3v-2h3zM80 33h2v3h3v2h-3v3h-2v-3h-3v-2h3zM46 6h2v2h2v2h-2v2h-2v-2h-2V8h2z" />
        </g>
        {!roaming && <Face pet={pet} />}
        {[false, true].map(mirror => (
          <g key={String(mirror)} transform={mirror ? "translate(96 0) scale(-1 1)" : undefined}>
            {/* Open book and paw */}
            <path fill="#26362c" d="M48 47h-5v-2h-7v-2H12v4H9v18h26v1h7v2h6z" />
            <path fill="#b65337" d="M11 49h37v17h-5v-2h-8v-1H11z" />
            <path fill="#dbc697" d="M14 45h21v2h7v2h5v14h-5v-1h-7v-1H14z" />
            <path fill="#fff4d7" d="M15 45h20v2h7v2h4v11h-5v-1h-6v-1H15z" />
            <path fill="#998a69" d="M19 51h15v1H19zM19 54h16v1H19zM36 52h5v1h-5zM36 55h4v1h-4z" />
            {!roaming && <>
            <path fill="#352f28" d="M23 41h8v2h2v5h-2v2h-9v-2h-2v-5h3z" />
            <path fill="#ffe6ba" d="M23 43h7v1h1v4h-2v-2h-1v2h-3v-2h-1v2h-2v-4h1z" />
            </>}
          </g>
        ))}
        <path fill="#aa442b" d="M64 55h5v14h-1v-1h-1v-1h-1v1h-1v1h-1z" />
      </svg>
    </div>
  );
}

export function Sketch({ note = false }) {
  return <svg className="sketch" viewBox="0 0 64 52" aria-hidden="true" shapeRendering="crispEdges">
    <ellipse cx="32" cy="46" rx="26" ry="2" fill="var(--line)" />
    {note ? <>
      <path fill="var(--shadow-color)" d="M14 6h32v39H14z" />
      <path fill="var(--green)" d="M11 3h32v39H11z" />
      <path fill="var(--green-soft)" d="M17 6h23v33H17z" />
      <path fill="var(--green)" d="M21 12h15v2H21zm0 6h12v2H21zm0 6h8v2h-8z" />
      <path fill="#d3a149" d="M26 33h5v-5h5v-5h5v-5h5v-5h5V8h5v7h-5v5h-5v5h-5v5h-5v5h-5v2h-5z" />
      <path fill="var(--primary)" d="M51 8h6v6h-6zM25 34h5v4h-5z" />
    </> : <>
      <path fill="var(--green)" d="M9 11h36v26H9z" />
      <path fill="var(--shadow-color)" d="M18 17h36v27H18z" />
      <path fill="var(--green-soft)" stroke="var(--green)" strokeWidth="2" d="M16 15h35v26H16z" />
      <path fill="var(--green)" d="M27 20h12v3h3v5h-3v2h-4v3h-4v-5h5v-2h2v-3h-8v3h-4v-5h1zm4 15h4v3h-4z" />
    </>}
    <path fill="var(--gold)" d="M51 1h2v4h4v2h-4v4h-2V7h-4V5h4zM5 35h2v3h3v2H7v3H5v-3H2v-2h3z" />
  </svg>;
}

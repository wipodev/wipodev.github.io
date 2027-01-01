// Dibujos para las apps que aún no tienen captura.
const wave = [18, 34, 62, 40, 88, 120, 74, 104, 56, 92, 44, 66, 28, 16];
const bars = [38, 60, 48, 84, 70, 104];

const art = {
  voice: (
    <>
      <rect width="400" height="250" fill="#ffc83d" />
      {wave.map((h, i) => <rect x={60 + i * 20.5} y={125 - h / 2} width="12" height={h} fill="#1d1740" />)}
    </>
  ),
  panel: (
    <>
      <rect width="400" height="250" fill="#2fd0c0" />
      <path d="M50 36h300v214H50z" fill="#fff" />
      <path d="M50 36h72v214H50z" fill="#1d1740" />
      {[62, 90, 118, 146].map((y, i) => <rect x="66" y={y} width="40" height="10" fill={i ? "#5d55a0" : "#2fd0c0"} />)}
      {bars.map((h, i) => <rect x={146 + i * 31} y={226 - h} width="20" height={h} fill={i === 5 ? "#e5383b" : "#1d1740"} />)}
      <path d="M146 62h90v14h-90zM146 84h54v8h-54z" fill="#c9c6e0" />
    </>
  ),
  loans: (
    <>
      <rect width="400" height="250" fill="#ff8a5c" />
      {[40, 102, 164].map((y, i) => (
        <>
          <rect x="60" y={y} width="280" height="50" fill="#fff" />
          <rect x="72" y={y + 11} width="28" height="28" fill={["#1d1740", "#0b7570", "#e5383b"][i]} />
          <rect x="114" y={y + 14} width={[90, 70, 104][i]} height="9" fill="#1d1740" />
          <rect x="114" y={y + 29} width="52" height="7" fill="#c9c6e0" />
          <rect x="270" y={y + 19} width="56" height="12" fill="#eceaf6" />
          <rect x="270" y={y + 19} width={[56, 36, 16][i]} height="12" fill="#0b7570" />
        </>
      ))}
    </>
  ),
};

export const Art = ({ name }) => <svg viewBox="0 0 400 250" aria-hidden="true">{art[name]}</svg>;

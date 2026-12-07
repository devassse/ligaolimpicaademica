const labels = [["Norte", 73, 18, "n"], ["Centro", 42, 41, "c"], ["Sul", 32, 78, "s"]];
export default function RegionMap({ size = 190 }) {
  return (
    <div className="ad-map" style={{ height: size, "--h": `${size}px` }}>
      <img src="/admin/mz-map.png" alt="Mapa de Moçambique dividido em Sul, Centro e Norte" />
      {labels.map(([n, x, y, c]) => <span key={n} className={`lbl ${c}`} style={{ left: `${x}%`, top: `${y}%` }}>{n}</span>)}
    </div>
  );
}

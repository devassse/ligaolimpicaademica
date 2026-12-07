import { MapPin } from "lucide-react";
import { regionShare } from "@/lib/data";

export default function RegionCards() {
  return (
    <div className="zones">
      <h3>Distribuição por Região (Sul, Centro e Norte)</h3>
      <div className="zrow">
        {regionShare.map((r) => (
          <div key={r.name}><span><MapPin size={18} fill={r.color} color={r.color} /> {r.name}</span><b className="serif">{r.pct}%</b></div>
        ))}
      </div>
    </div>
  );
}

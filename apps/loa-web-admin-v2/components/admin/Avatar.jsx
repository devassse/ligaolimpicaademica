export default function Avatar({ photo, name = "", initials, size = 40, square = false }) {
  const txt = initials || name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const style = { "--s": `${size}px` };
  return photo
    ? <img className={`ad-av${square ? " sq" : ""}`} src={photo} alt="" style={style} />
    : <span className={`ad-av ini${square ? " sq" : ""}`} style={style} aria-hidden="true">{txt}</span>;
}

export default function PageHead({ title, desc, children }) {
  return (
    <div className="ad-head"><div><h1>{title}</h1>{desc && <p>{desc}</p>}</div>{children}</div>
  );
}

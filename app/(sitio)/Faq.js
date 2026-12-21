export default function Faq({ items }) {
  return (
    <div className="s-faq">
      {items.map((it) => (
        <details key={it.p}>
          <summary>{it.p}</summary>
          <div className="s-resp"><p>{it.r}</p></div>
        </details>
      ))}
    </div>
  );
}

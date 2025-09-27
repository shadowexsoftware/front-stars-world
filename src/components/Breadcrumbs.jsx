export default function Breadcrumbs({ items }) {
  const wrap = {fontSize:13, color:'#6b7280'};
  return (
    <nav aria-label="Хлебные крошки" style={wrap}>
      {items.map((it, i) => (
        <span key={i}>
          {i>0 && ' / '}
          {it.href ? <a href={it.href} style={{color:'#6b7280', textDecoration:'none'}}>{it.label}</a> : it.label}
        </span>
      ))}
    </nav>
  );
}

export default function MainNav({ onFees }) {
  const bar = {background:'linear-gradient(90deg, #6d28d9, #7c3aed)', color:'#fff', position:'sticky', top:0, zIndex:20};
  const container = {maxWidth:1200, margin:'0 auto', padding:'10px 20px', display:'flex', alignItems:'center', gap:16, flexWrap:'wrap'};
  const link = {color:'#fff', textDecoration:'none', padding:'8px 10px', borderRadius:10, opacity:.95};
  const active = {...link, background:'rgba(255,255,255,.15)', opacity:1};
  const chip = {marginLeft:'auto', background:'#22c55e', color:'#064e3b', border:'1px solid #16a34a', padding:'10px 14px', borderRadius:12, cursor:'pointer', fontWeight:700, boxShadow:'0 6px 14px rgba(0,0,0,.15)'};

  return (
    <div style={bar}>
      <nav style={container}>
        <a href="#" style={link}>Российские артисты ▾</a>
        <a href="#" style={active}>Зарубежные звезды эстрады ▾</a>
        <a href="#" style={link}>Все для мероприятия ▾</a>
        <a href="#" style={link}>Под ключ ▾</a>
        <button onClick={onFees} style={chip}>Гонорары артистов</button>
      </nav>
    </div>
  );
}

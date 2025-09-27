export default function Header({ onCTAClick }) {
  return (
    <header style={{position:'sticky', top:0, background:'#fff', borderBottom:'1px solid #eee'}}>
      <nav style={{maxWidth:1120, margin:'0 auto', padding:'12px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif'}}>
        <div style={{fontWeight:700}}>BigCity Artists <span style={{fontSize:12, color:'#666'}}>Agency</span></div>
        <div style={{display:'flex', gap:8}}>
          <a href="#catalog" style={{padding:'8px 12px', border:'1px solid #ddd', borderRadius:10, textDecoration:'none', color:'#111'}}>Каталог</a>
          <button onClick={onCTAClick} style={{padding:'8px 12px', borderRadius:10, border:'1px solid #0b75ff', background:'#0b75ff', color:'#fff', cursor:'pointer'}}>Заявка</button>
        </div>
      </nav>
    </header>
  );
}

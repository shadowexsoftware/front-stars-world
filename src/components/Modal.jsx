export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  const overlay = { position:'fixed', inset:0, background:'rgba(0,0,0,.35)', display:'flex', alignItems:'center', justifyContent:'center', padding:16, zIndex:50 };
  const panel = { width:'min(640px, 100%)', background:'#fff', border:'1px solid #e9ecf1', borderRadius:18, padding:16, boxShadow:'0 16px 40px rgba(16,24,40,.18)' };
  return (
    <div style={overlay} onClick={onClose}>
      <div style={panel} onClick={e=>e.stopPropagation()}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
          <h3 style={{margin:0}}>{title}</h3>
          <button onClick={onClose} aria-label="Закрыть" style={{border:'1px solid #dadde2', background:'#fff', borderRadius:10, padding:'6px 10px', cursor:'pointer'}}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

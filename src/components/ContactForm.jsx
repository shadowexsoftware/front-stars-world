export default function ContactForm(){
  const grid = {display:'grid', gap:12, gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))'};
  const full = {gridColumn:'1 / -1'};
  const input = { padding:'12px 14px', border:'1px solid #d5d9e3', borderRadius:12, background:'#fff' };
  const btn  = { padding:'12px 16px', border:'1px solid #dadde2', borderRadius:12, background:'#f6f7f9', cursor:'pointer' };
  const btnPrimary = { ...btn, border:'1px solid #7c3aed', background:'linear-gradient(180deg,#7c3aed,#6d28d9)', color:'#fff', boxShadow:'0 8px 18px rgba(124,58,237,.25)' };

  return (
    <div>
      <h3 style={{margin:'0 0 8px'}}>Узнать цену услуги</h3>
      <p style={{margin:'0 0 16px', color:'#475467'}}>Опишите формат и дату — ответим с доступными артистами и гонорарами.</p>
      <form onSubmit={(e)=>{e.preventDefault(); alert('Заявка отправлена. Мы свяжемся с вами.');}} style={grid}>
        <div style={{display:'grid', gap:6}}>
          <label>Ваше имя</label>
          <input style={input} required placeholder="Имя" />
        </div>
        <div style={{display:'grid', gap:6}}>
          <label>Телефон или E-mail</label>
          <input style={input} required placeholder="+7 (___) ___-__-__ / you@example.com" />
        </div>
        <div style={{display:'grid', gap:6}}>
          <label>Дата и город (Москва/…)</label>
          <input style={input} placeholder="напр., 12.12.2025, Москва" />
        </div>
        <div style={{display:'grid', gap:6}}>
          <label>Категория / артисты</label>
          <input style={input} placeholder="Поп, рок, DJ… или конкретные имена" />
        </div>
        <div style={{...full, display:'flex', gap:10}}>
          <button type="submit" style={btnPrimary}>Отправить запрос</button>
          <a href="#top" style={{...btn, textDecoration:'none', color:'#111'}}>Наверх</a>
        </div>
      </form>
    </div>
  );
}

export default function TopBar({ onCall }) {
  // Контейнер: правая колонка подстраивается по содержимому
  const container = {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '8px 20px',
    display: 'grid',
    gridTemplateColumns: '220px 1fr auto',
    alignItems: 'center',
    gap: 16
  };

  const logo = {
    display: 'flex', alignItems: 'center', gap: 10,
    fontWeight: 800, fontSize: 18, color: '#111'
  };

  const input = {
    flex: 1, padding: '10px 12px',
    border: '1px solid #dadde2', borderRadius: 12, background: '#fff'
  };

  const searchWrap = { display: 'flex', alignItems: 'center', gap: 10 };

  // Блок телефона: не сжимается и не переносится
  const phoneBox = {
    display: 'grid',
    justifyItems: 'end',
    minWidth: 260,              // не дает блоку «схлопнуться»
  };

  const phoneLink = {
    fontWeight: 900,
    fontSize: 20,
    lineHeight: 1.15,
    color: '#111',
    textDecoration: 'none',
    whiteSpace: 'nowrap',       // ключ: номер не переносится
    letterSpacing: '0.2px'
  };

  const sub = {
    fontSize: 12,
    color: '#667085',
    marginTop: 2,
    whiteSpace: 'nowrap'        // подпись тоже без переносов
  };

  const right = {
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    alignItems: 'center',
    gap: 10,
    justifyItems: 'end'
  };

  const iconBtn = {
    border: '1px solid #dadde2',
    background: '#fff',
    borderRadius: 12,
    padding: '8px 10px',
    cursor: 'pointer'
  };

  const callBtn = {
    border: '2px solid #7c3aed',
    background: '#fff',
    color: '#7c3aed',
    borderRadius: 12,
    padding: '10px 14px',
    cursor: 'pointer',
    boxShadow: '0 6px 14px rgba(124,58,237,.15)'
  };

  return (
    <div style={{ borderBottom: '1px solid #e9ecf1', background: '#fff' }}>
      <div style={container}>
        <div style={logo}>
          <span style={{ color: '#6d28d9' }}>★</span>
          BigCity Artists
        </div>

        <div style={searchWrap}>
          <input style={input} placeholder="Поиск по сайту" />
        </div>

        <div style={right}>
          {/* Телефон — кликабельно и не сжимается */}
          <div style={phoneBox}>
            <a href="tel:+7XXXXXXXXXX" style={phoneLink}>+7XXXXXXXXXX</a>
            <div style={sub}>Ежедневно 10:00–20:00</div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button title="Написать" style={iconBtn}>✉️</button>
            <button title="TG/WA" style={iconBtn}>✈️</button>
            <button onClick={onCall} style={callBtn}>Заказать звонок</button>
          </div>
        </div>
      </div>
    </div>
  );
}

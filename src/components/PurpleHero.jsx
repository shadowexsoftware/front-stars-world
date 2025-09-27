export default function PurpleHero() {
  const box = {
    marginTop: 12,
    padding: '22px 22px',
    borderRadius: 24,
    color: '#fff',
    background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 45%, #4c1d95 100%)',
    boxShadow: '0 16px 40px rgba(76,29,149,.35)',
    border: '1px solid rgba(255,255,255,.18)'
  };

  const chips = { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 };
  const chip = {
    padding: '6px 10px',
    borderRadius: 999,
    background: 'rgba(255,255,255,.16)',
    border: '1px solid rgba(255,255,255,.28)',
    backdropFilter: 'blur(2px)',
    color: 'rgba(255,255,255,.95)',
    fontWeight: 700
  };

  const h1 = {
    margin: '6px 0 10px',
    fontSize: 34,
    lineHeight: 1.22,
    letterSpacing: '.1px',
    textShadow: '0 2px 6px rgba(0,0,0,.25)',
    fontFamily: 'Montserrat, Manrope, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    fontWeight: 800
  };

  const lead = {
    margin: '0 0 18px',
    color: 'rgba(255,255,255,.92)',
    maxWidth: 900
  };

  const ctas = { display: 'flex', gap: 10, flexWrap: 'wrap' };
  const btnGhost = {
    padding: '12px 14px',
    borderRadius: 14,
    background: 'transparent',
    border: '1px solid rgba(255,255,255,.55)',
    color: '#fff',
    cursor: 'pointer',
    boxShadow: '0 6px 14px rgba(0,0,0,.18)',
    textDecoration: 'none',
    fontWeight: 700
  };
  const btnPrimary = {
    ...btnGhost,
    background: '#fff',
    color: '#4c1d95',
    border: '1px solid #fff'
  };

  return (
    <section style={box}>
      <div style={chips}>
        <span style={chip}>Москва</span>
        <span style={chip}>Эстрада</span>
        <span style={chip}>Зарубежные артисты</span>
      </div>

      <h1 style={h1}>Заказ зарубежных артистов в Москве — каталог и расчёт цены выступления</h1>

      <p style={lead}>
        Подберём и привезём зарубежных артистов под ваш формат и бюджет. Смотрите категории ниже и отправляйте запрос — пришлём
        предложение с гонораром и условиями.
      </p>

      <div style={ctas}>
        <a href="#catalog" style={btnGhost}>Смотреть категории</a>
        <a href="#contact" style={btnPrimary}>Узнать цену</a>
      </div>
    </section>
  );
}

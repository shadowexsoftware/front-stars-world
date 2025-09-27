import TopBar from './components/TopBar';
import Breadcrumbs from './components/Breadcrumbs';
import PurpleHero from './components/PurpleHero';
import CategoryGrid from './components/CategoryGrid';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Modal from './components/Modal';
import { useState } from 'react';

export default function App() {
  const [openCall, setOpenCall] = useState(false);

  const container = { maxWidth: 1200, margin: '0 auto', padding: '0 20px' };

  return (
    <>
      <header>
        <TopBar onCall={() => setOpenCall(true)} />
        {/* Навигацию убрали насовсем */}
      </header>

      <main style={container}>
        <div style={{ height: 16 }} />

        <Breadcrumbs items={[{ label: 'Главная', href: '#' }, { label: 'Зарубежные звезды эстрады' }]} />

        {/* НОВЫЙ ФИОЛЕТОВЫЙ HERO */}
        <PurpleHero />

        <section id="catalog">
          <CategoryGrid />
        </section>

        <section
          id="contact"
          style={{
            margin: '34px 0',
            padding: 18,
            border: '1px solid #e8eaf4',
            background: '#fff',
            borderRadius: 18,
            boxShadow: '0 8px 24px rgba(16,24,40,.06)',
          }}
        >
          <ContactForm />
        </section>
      </main>

      <Footer />

      <Modal open={openCall} onClose={() => setOpenCall(false)} title="Заказать звонок">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert('Спасибо! Мы перезвоним.');
          }}
          style={{ display: 'grid', gap: 10 }}
        >
          <div style={{ display: 'grid', gap: 6 }}>
            <label>Ваше имя</label>
            <input required placeholder="Имя" />
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <label>Телефон</label>
            <input required placeholder="+7 (___) ___-__-__" />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button style={btnPrimary} type="submit">
              Жду звонка
            </button>
            <button style={btn} type="button" onClick={() => setOpenCall(false)}>
              Отмена
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}

const btn = {
  padding: '10px 14px',
  border: '1px solid #dadde2',
  borderRadius: 12,
  background: '#f6f7f9',
  cursor: 'pointer',
};
const btnPrimary = {
  ...btn,
  border: '1px solid #6d28d9',
  background: 'linear-gradient(180deg,#7c3aed,#6d28d9)',
  color: '#fff',
};

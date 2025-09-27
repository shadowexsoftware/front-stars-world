import { useEffect, useState } from 'react';
import { categories } from '../data/categories';
import CategoryCard from './CategoryCard';

export default function CategoryGrid(){
  // Колонки: 3 (≥1024px), 2 (≥680px), 1 (<680px)
  const calcCols = () => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    if (w >= 1024) return 3;
    if (w >= 680) return 2;
    return 1;
  };

  const [cols, setCols] = useState(calcCols());

  useEffect(() => {
    const onResize = () => setCols(calcCols());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const grid = {
    display: 'grid',
    gridTemplateColumns: `repeat(${cols}, 1fr)`,
    gap: 20,
    margin: '16px 0 24px'
  };

  return (
    <section>
      <h2 style={{fontSize: 22, margin: '0 0 12px'}}>Зарубежные звезды эстрады</h2>
      <div style={grid}>
        {categories.slice(0, 6).map(c => (
          <CategoryCard key={c.id} item={c} />
        ))}
      </div>
    </section>
  );
}

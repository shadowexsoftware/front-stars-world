export default function FilterBar({
  query, setQuery,
  genre, setGenre, genres,
  country, setCountry, countries,
  budget, setBudget, budgets,
  total
}) {
  const wrap = { display:'grid', gridTemplateColumns:'1fr 220px 220px 200px', gap:12, alignItems:'end', padding:12, border:'1px solid #eee', borderRadius:12, background:'#fff' };
  const label = { fontSize:12, color:'#666', marginBottom:4 };
  const input = { width:'100%', padding:'10px 12px', border:'1px solid #ddd', borderRadius:10 };
  const select = input;
  const count = { fontSize:12, color:'#666', marginTop:6 };

  return (
    <div style={wrap}>
      <div>
        <div style={label}>Поиск</div>
        <input style={input} placeholder="Имя артиста или жанр…" value={query} onChange={e=>setQuery(e.target.value)} />
        <div style={count}>Найдено: {total}</div>
      </div>
      <div>
        <div style={label}>Жанр</div>
        <select style={select} value={genre} onChange={e=>setGenre(e.target.value)}>
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>
      <div>
        <div style={label}>Страна</div>
        <select style={select} value={country} onChange={e=>setCountry(e.target.value)}>
          {countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <div style={label}>Бюджет</div>
        <select style={select} value={budget} onChange={e=>setBudget(e.target.value)}>
          {budgets.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>
    </div>
  );
}

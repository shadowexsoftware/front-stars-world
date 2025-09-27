export default function ArtistCard({ artist, onAskPrice }) {
  const card = { border:'1px solid #eaeaea', borderRadius:12, overflow:'hidden', background:'#fff', display:'flex', flexDirection:'column' };
  const body = { padding:12 };
  const meta = { color:'#666', fontSize:14 };
  const price = { marginTop:6, fontWeight:600 };
  const actions = { display:'flex', gap:8, padding:12, paddingTop:0 };

  return (
    <article style={card}>
      <div style={{aspectRatio:'16/10', background:'#f3f4f6', overflow:'hidden'}}>
        <img src={artist.image} alt={artist.name} loading="lazy" style={{width:'100%', height:'100%', objectFit:'cover', display:'block'}} />
      </div>
      <div style={body}>
        <h3 style={{margin:'0 0 4px', fontSize:18}}>{artist.name}</h3>
        <div style={meta}>{artist.genre.join(' • ')} • {artist.countryShort}</div>
        <div style={price}>{artist.priceRange ?? 'Цена по запросу'}</div>
      </div>
      <div style={actions}>
        <button onClick={()=>onAskPrice(artist)} style={{padding:'8px 12px', borderRadius:10, border:'1px solid #0b75ff', background:'#0b75ff', color:'#fff', cursor:'pointer'}}>Запросить цену</button>
        <a href="#contact" style={{padding:'8px 12px', borderRadius:10, border:'1px solid #ddd', textDecoration:'none', color:'#111'}}>Общий запрос</a>
      </div>
    </article>
  );
}

import ArtistCard from './ArtistCard';

export default function ArtistGrid({ artists, onAskPrice }) {
  if (!artists.length) {
    return <p style={{marginTop:16, color:'#666'}}>По заданным фильтрам артистов не найдено. Измени условия или отправь общий запрос — подберем варианты.</p>;
  }
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:16, marginTop:16 }}>
      {artists.map(a => <ArtistCard key={a.id} artist={a} onAskPrice={onAskPrice} />)}
    </div>
  );
}

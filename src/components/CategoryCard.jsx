import { useState } from 'react';
import SafeImage from './SafeImage';

export default function CategoryCard({ item }){
  const [hover, setHover] = useState(false);

  const wrap = {display:'grid', gap:10};
  const imgWrap = {
    position:'relative',
    borderRadius:22,
    overflow:'hidden',
    background:'#eef1f6',
    boxShadow: hover ? '0 16px 32px rgba(24,40,120,.18)' : '0 8px 22px rgba(24,40,120,.10)',
    transform: hover ? 'translateY(-2px)' : 'translateY(0)',
    transition:'transform .15s ease, box-shadow .15s ease'
  };
  const img = { width:'100%', height:240, objectFit:'cover', display:'block',
    transform: hover ? 'scale(1.02)' : 'scale(1)', transition:'transform .25s ease' };
  const overlay = { position:'absolute', inset:'auto 0 0 0', height:80,
    background:'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.25) 100%)', pointerEvents:'none' };

  // Заголовок карточки — Montserrat
  const title = {
    fontFamily: 'Montserrat, Manrope, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    fontWeight: 700,
    color: '#101828',
    textDecoration: 'none'
  };

  return (
    <article style={wrap} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
      <a href="#contact" title="Узнать цену" style={{textDecoration:'none'}}>
        <div style={imgWrap}>
          <SafeImage src={item.image} alt={item.title} style={img} />
          <div style={overlay}/>
        </div>
      </a>
      <a href="#contact" style={title}>{item.title}</a>
    </article>
  );
}
ф
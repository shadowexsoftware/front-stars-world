import { useState } from 'react';

function fallbackDataUri(label) {
  const text = encodeURIComponent(label);
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#6d28d9'/>
          <stop offset='100%' stop-color='#0ea5e9'/>
        </linearGradient>
      </defs>
      <rect width='100%' height='100%' fill='url(#g)'/>
      <text x='50%' y='50%' font-family='system-ui, -apple-system, Segoe UI, Roboto, Arial' font-size='56'
            fill='white' opacity='0.9' text-anchor='middle' dominant-baseline='middle'>${text}</text>
    </svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
}

export default function SafeImage({ src, alt, style }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => setImgSrc(fallbackDataUri(alt || ''))}
      style={style}
    />
  );
}

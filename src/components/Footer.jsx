export default function Footer(){
  return (
    <footer style={{borderTop:'1px solid #e9ecf1', background:'#fff'}}>
      <div style={{maxWidth:1200, margin:'0 auto', padding:'16px 20px', display:'flex', justifyContent:'space-between', color:'#667085'}}>
        <div>© {new Date().getFullYear()} BigCity Artists</div>
        <div>Москва • Работаем по РФ и СНГ</div>
      </div>
    </footer>
  );
}

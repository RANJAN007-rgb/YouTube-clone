import React from "react";
export default function Header({ toggleSidebar }) {
  const current = JSON.parse(localStorage.getItem("user") || "null");

<div style={{display:'flex',alignItems:'center',gap:12}}>
  {current ? <img src={current.avatar} style={{width:36,height:36,borderRadius:18}} alt="avatar" /> : <button onClick={()=> navigate('/auth')}>Sign In</button>}
</div>

  return (
    
    <header style={{height:56, position:'fixed', top:0, left:0, right:0, display:'flex', alignItems:'center', padding:'0 16px', background:'#fff', borderBottom:'1px solid #e5e5e5', zIndex:1000}}>
      <div style={{display:'flex', alignItems:'center', gap:16}}>
        <button onClick={toggleSidebar} style={{background:'transparent', border:'none', cursor:'pointer', padding:8}}>
          <svg height="24" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" stroke="#000" strokeWidth="2" strokeLinecap="round"/></svg>
        </button>
        <div style={{display:'flex', alignItems:'center'}}>
          <svg height="22" viewBox="0 0 90 20" style={{marginRight:6}}>
            <path fill="#FF0000" d="M19.6 3.2c-.2-.8-.8-1.4-1.6-1.6C16.5 1.2 12 1 9 1S1.4 1.2.9 1.6C.1 1.8-.5 2.4-.7 3.2.1 4.8 0 10 0 10s.1 5.2.7 6.8c.2.8.8 1.4 1.6 1.6 1 .4 5.5.6 8.7.6 3.1 0 7.6-.2 8.7-.6.8-.2 1.4-.8 1.6-1.6C20 15.2 20 10 20 10s0-5.2-.4-6.8z"/>
            <polygon fill="#fff" points="8,6 14,10 8,14"/>
          </svg>
          <span style={{fontWeight:700, fontSize:18}}>YouTubeClone</span>
        </div>
      </div>
      <div style={{flex:1, display:'flex', justifyContent:'center'}}>
        <input placeholder="Search" style={{width:'60%', padding:'8px 15px', borderRadius:20, border:'1px solid #ccc'}} />
      </div>
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <button>Sign In</button>
      </div>
    </header>
  );
}

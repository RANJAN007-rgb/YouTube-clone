import React from "react";
const list = ["All","JavaScript","Data Structures","Smart","Music","Information Technology","Gaming","Live","Trending","Recently uploaded"];
export default function Categories({ category, setCategory }) {
  return (
    <div style={{ display:'flex', gap:10, overflowX:'auto', paddingBottom:8 }}>
      {list.map(c => (
        <button key={c} onClick={()=>setCategory(c)} style={{ padding:'8px 16px', borderRadius:20, background: category===c? '#000':'#f1f1f1', color: category===c? '#fff':'#000', border:'1px solid #ccc' }}>{c}</button>
      ))}
    </div>
  );
}

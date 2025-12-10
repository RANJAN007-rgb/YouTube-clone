import React from "react";
export default function VideoCard({ video }) {
  return (
    <div style={{ width:'100%' }}>
      <a href={`/watch?v=${video._id}`} style={{ textDecoration:'none', color:'inherit' }}>
        <img src={video.thumbnailUrl} alt={video.title} style={{ width:'100%', borderRadius:12, height:160, objectFit:'cover' }} />
        <h4 style={{ marginTop:8 }}>{video.title}</h4>
        <p style={{ fontSize:13, color:'#777' }}>{video.views} views</p>
      </a>
    </div>
  );
}

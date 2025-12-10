import React, { useState, useEffect } from "react";
import API from "../api/api";
import Categories from "../components/Categories";
import VideoCard from "../components/VideoCard";

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(()=> {
    const load = async () => {
      try {
        const res = category === "All" ? await API.get("/videos") : await API.get(`/videos?category=${encodeURIComponent(category)}`);
        setVideos(res.data);
      } catch(err) {
        console.error(err);
      }
    };
    load();
  }, [category]);

  return (
    <div>
      <Categories category={category} setCategory={setCategory} />
      <div style={{ marginTop:20, display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:20 }}>
        {videos.map(v => <VideoCard key={v._id} video={v} />)}
      </div>
    </div>
  );
}

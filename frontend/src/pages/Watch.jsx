// frontend/src/pages/Watch.jsx
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/api";

export default function Watch() {
  const [video, setVideo] = useState(null);
  const [params] = useSearchParams();
  const id = params.get("v");
  const [commentText, setCommentText] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const load = async () => {
      const res = await API.get(`/videos/${id}`);
      setVideo(res.data);
      // increment view once on mount
      await API.post(`/videos/${id}/view`).catch(()=>{});
    };
    if (id) load();
  }, [id]);

  const toggleWatchLater = async () => {
    try {
      if (!token) return alert("Login required");
      // check if video in watchLater
      const isSaved = (user?.watchLater || []).some(v => v === id || v === video._id);
      if (!isSaved) {
        const res = await API.post(`/videos/${id}/watchlater`);
        localStorage.setItem("user", JSON.stringify({ ...user, watchLater: res.data.watchLater }));
      } else {
        const res = await API.delete(`/videos/${id}/watchlater`);
        localStorage.setItem("user", JSON.stringify({ ...user, watchLater: res.data.watchLater }));
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const subscribeChannel = async () => {
    try {
      if (!token) return alert("Login required");
      const channelId = video.channel;
      // detect if subscribed locally
      const subscribed = (user?.subscriptions || []).some(c => c === channelId);
      if (!subscribed) {
        const res = await API.post(`/videos/${channelId}/subscribe`);
        localStorage.setItem("user", JSON.stringify({ ...user, subscriptions: res.data.subscriptions }));
      } else {
        const res = await API.post(`/videos/${channelId}/unsubscribe`);
        localStorage.setItem("user", JSON.stringify({ ...user, subscriptions: res.data.subscriptions }));
      }
    } catch (err) { alert(err.response?.data?.message || "Error"); }
  };

  const like = async () => { const res = await API.post(`/videos/${id}/like`); setVideo({...video, likes: res.data.likes}); };
  const dislike = async () => { const res = await API.post(`/videos/${id}/dislike`); setVideo({...video, dislikes: res.data.dislikes}); };
  const share = () => { navigator.clipboard.writeText(window.location.href); alert("Link copied"); };

  const addComment = async () => {
    if (!token) return alert("Login required");
    if (!commentText.trim()) return;
    const res = await API.post(`/videos/${id}/comment`, { user: user._id, text: commentText });
    setVideo({...video, comments: res.data});
    setCommentText("");
  };

  if (!video) return <div>Loading...</div>;
  const isSaved = (user?.watchLater || []).includes(video._id);
  const isSubscribed = (user?.subscriptions || []).includes(video.channel);

  return (
    <div style={{ padding: 16 }}>
      <video controls style={{ width:'100%', maxWidth:900 }} src={video.videoUrl} />
      <h2>{video.title}</h2>
      <div style={{ display:'flex', gap:10 }}>
        <button onClick={like}>👍 {video.likes}</button>
        <button onClick={dislike}>👎 {video.dislikes}</button>
        <button onClick={share}>🔗 Share</button>
        <button onClick={toggleWatchLater}>{isSaved ? "Saved" : "Watch Later"}</button>
        <button onClick={subscribeChannel}>{isSubscribed ? "Subscribed" : "Subscribe"}</button>
      </div>

      <section style={{ marginTop:24 }}>
        <h3>Comments ({video.comments?.length || 0})</h3>
        <div>
          <textarea value={commentText} onChange={(e)=>setCommentText(e.target.value)} placeholder="Add a comment" style={{width:'100%', minHeight:60}} />
          <button onClick={addComment}>Comment</button>
        </div>

        <div style={{ marginTop:12 }}>
          {video.comments?.map(c => (
            <div key={c._id} style={{ padding:12, background:'#f7f7f7', borderRadius:8, marginBottom:8 }}>
              <div style={{ fontWeight:600 }}>{c.user?.username || "User"}</div>
              <div>{c.text}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}



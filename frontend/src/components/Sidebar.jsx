import React from "react";
import { Home, PlaySquare, Film, User, Clock, ThumbsUp, Music, Gamepad2, Trophy, Newspaper, Radio, Flame, Settings, Flag, HelpCircle, MessageCircle, Youtube } from "lucide-react";

export default function Sidebar({ isOpen }) {
  return (
    <div style={{
      width: isOpen ? 240 : 72,
      background:'#fff',
      height:'100vh',
      position:'fixed',
      top:56,
      left:0,
      borderRight:'1px solid #e5e5e5',
      overflowY:'auto',
      transition:'0.25s ease',
      paddingTop:12
    }}>
      <MenuItem icon={<Home size={22} />} label="Home" isOpen={isOpen} active />
      <MenuItem icon={<PlaySquare size={22} />} label="Shorts" isOpen={isOpen} />
      <MenuItem icon={<Film size={22} />} label="Subscriptions" isOpen={isOpen} />
      <Divider />
      <MenuItem icon={<User size={22} />} label="Your Channel" isOpen={isOpen} />
      <MenuItem icon={<Clock size={22} />} label="Watch Later" isOpen={isOpen} />
      <MenuItem icon={<ThumbsUp size={22} />} label="Liked Videos" isOpen={isOpen} />
      <Divider />
      {isOpen && <SectionTitle text="Explore" />}
      <MenuItem icon={<Flame size={22} />} label="Trending" isOpen={isOpen} />
      <MenuItem icon={<Music size={22} />} label="Music" isOpen={isOpen} />
      <MenuItem icon={<Gamepad2 size={22} />} label="Gaming" isOpen={isOpen} />
      <MenuItem icon={<Trophy size={22} />} label="Sports" isOpen={isOpen} />
      <MenuItem icon={<Newspaper size={22} />} label="News" isOpen={isOpen} />
      <MenuItem icon={<Radio size={22} />} label="Live" isOpen={isOpen} />
      <Divider />
      {isOpen && <SectionTitle text="More From YouTube" />}
      <MenuItem icon={<Youtube size={22} color="red" />} label="YouTube Premium" isOpen={isOpen} />
      <MenuItem icon={<Youtube size={22} color="red" />} label="YouTube Studio" isOpen={isOpen} />
      <MenuItem icon={<Youtube size={22} color="red" />} label="YouTube Music" isOpen={isOpen} />
      <MenuItem icon={<Youtube size={22} color="red" />} label="YouTube Kids" isOpen={isOpen} />
      <Divider />
      <MenuItem icon={<Settings size={22} />} label="Settings" isOpen={isOpen} />
      <MenuItem icon={<Flag size={22} />} label="Report History" isOpen={isOpen} />
      <MenuItem icon={<HelpCircle size={22} />} label="Help" isOpen={isOpen} />
      <MenuItem icon={<MessageCircle size={22} />} label="Send Feedback" isOpen={isOpen} />
      <Divider />
    </div>
  );
}

function MenuItem({ icon, label, isOpen, active }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap:isOpen ? 20 : 0, padding:'10px 20px',
      cursor:'pointer', borderRadius:10, margin:'4px 8px', background: active ? '#f0f0f0' : 'transparent', transition:'0.25s'
    }} onMouseEnter={(e)=> e.currentTarget.style.background='#f2f2f2'} onMouseLeave={(e)=> e.currentTarget.style.background = active ? '#f0f0f0' : 'transparent'}>
      {icon}
      {isOpen && <span style={{fontSize:14, color:'#0f0f0f'}}>{label}</span>}
    </div>
  );
}

function Divider(){ return <div style={{borderTop:'1px solid #e5e5e5', margin:'10px 0'}} />; }
function SectionTitle({text}){ return <div style={{fontSize:13, fontWeight:600, color:'#606060', margin:'4px 15px', paddingBottom:4}}>{text}</div>; }

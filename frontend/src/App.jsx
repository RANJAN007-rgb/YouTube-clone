import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Auth from "./pages/Auth";

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/watch" element={<Watch />} />
  <Route path="/auth" element={<Auth />} />
</Routes>


export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div>
      <Header toggleSidebar={() => setSidebarOpen(prev => !prev)} />
      <Sidebar isOpen={sidebarOpen} />
      <main style={{ paddingLeft: sidebarOpen ? 260 : 90, paddingTop: 80 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch" element={<Watch />} />
        </Routes>
      </main>
    </div>
  );
}

import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import HeaderSitus from './components/HeaderSitus.jsx';
import SidebarSamping from './components/SidebarSamping.jsx';
import KursorSitus from './components/KursorSitus.jsx';
import TombolNaik from './components/TombolNaik.jsx';
import ChatBox from './components/ChatBox.jsx';
import FooterSitus from './components/FooterSitus.jsx';
import Home1Page from './pages/Home1Page.jsx';
import Home2Page from './pages/Home2Page.jsx';
import KapalPage from './pages/KapalPage.jsx';
import DestinasiPage from './pages/DestinasiPage.jsx';
import DetailDestinasiPage from './pages/DetailDestinasiPage.jsx';
import ArtikelPage from './pages/ArtikelPage.jsx';
import KontakPage from './pages/KontakPage.jsx';

export default function App() {
  const location = useLocation();
  return (
    <div className="wrapper" key={location.pathname}>
      <HeaderSitus />
      <SidebarSamping />
      <KursorSitus />
      <Routes>
        <Route path="/" element={<Home1Page />} />
        <Route path="/home-two" element={<Home2Page />} />
        <Route path="/our-yachts" element={<KapalPage />} />
        <Route path="/popular-destinations" element={<DestinasiPage />} />
        <Route path="/destinations-details" element={<DetailDestinasiPage />} />
        <Route path="/our-blog" element={<ArtikelPage />} />
        <Route path="/contact" element={<KontakPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FooterSitus />
      <TombolNaik />
      <ChatBox />
    </div>
  );
}

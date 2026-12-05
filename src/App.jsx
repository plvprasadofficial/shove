import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home/Home.jsx';
import Work from './pages/Work/Work.jsx';
import Services from './pages/Services/Services.jsx';
import About from './pages/About/About.jsx';
import Contact from './pages/Contact/Contact.jsx';

function PageFrame() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const titles = { '/': 'Vertical Media Production', '/work': 'Work', '/services': 'Services', '/about': 'About', '/contact': 'Contact' };
    document.title = `${titles[pathname] || 'Vertical Media Production'} — SHOVE`;
    const description = 'SHOVE is a vertical media production studio creating promotional reels, UGC, event content, and brand campaigns for brands and creators.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
  }, [pathname]);
  return <><Navbar /><main><Routes><Route path="/" element={<Home />} /><Route path="/work" element={<Work />} /><Route path="/services" element={<Services />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></main><Footer /></>;
}

export default function App() { return <BrowserRouter><PageFrame /></BrowserRouter>; }

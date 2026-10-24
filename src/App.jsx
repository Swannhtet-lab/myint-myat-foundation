import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './App.css';
import logoImg from './assets/logo.png';
import Footer from './components/footer/footer';

const Home = lazy(() => import('./components/home/home'));
const Tasks = lazy(() => import('./components/tasks/tasks'));
const Iniation = lazy(() => import('./components/initation/initation'));
const Goal = lazy(() => import('./components/goal/goal'));
const Graduates = lazy(() => import('./components/graduates/graduates'));
const Gallery = lazy(() => import('./components/gallery/gallery'));
const GalleryPage = lazy(() => import('./components/gallery/AllGalleryPage'));
const Library = lazy(() => import('./components/library/Library'));

function HomeLayout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="nav-container">
          <a className="nav-brand" href="#home" onClick={() => setMenuOpen(false)}>
            <span className="nav-logo-wrapper">
              <img className="nav-logo-img" src={logoImg} alt="Myanmar Myat Foundation logo" />
            </span>
            <span className="brand-text">
              <span className="brand-title">မြင့်မြတ်</span>
              <span className="brand-subtitle">ပညာရေးဖောင်ဒေးရှင်း</span>
            </span>
          </a>

          <button
            className="nav-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            type="button"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav className={`nav-links ${menuOpen ? 'nav-links-mobile-open' : ''}`}>
            <a href="#initation" onClick={() => setMenuOpen(false)}>ဖြစ်ပေါ်လာပုံ</a>
            <a href="#tasks" onClick={() => setMenuOpen(false)}>ဆောင်ရွက်ချက်များ</a>
            <a href="#goal" onClick={() => setMenuOpen(false)}>ရည်ရွယ်ချက်များ</a>
            <a href="#graduates" onClick={() => setMenuOpen(false)}>ဘွဲ့ရများ</a>
            <a href="#library" onClick={() => setMenuOpen(false)}>စာကြည့်တိုက်</a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>ဓာတ်ပုံများ</a>
          </nav>
        </div>
      </header>

      <main>
        <Suspense fallback={<div className="loading-screen">ခေတ္တစောင့်ဆိုင်းပါ...</div>}>
          <Home />
          <Iniation />
          <Tasks />
          <Goal />
          <Graduates />
          <Library />
          <Gallery />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeLayout />} />
      <Route path="/gallery" element={<GalleryPage />} />
    </Routes>
  );
}

export default App;

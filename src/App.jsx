import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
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
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['initation', 'tasks', 'goal', 'graduates', 'library', 'gallery', 'footer'];
      const activeLine = window.scrollY + 140;

      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= activeLine) {
          current = id;
        }
      }

      const isAtPageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (isAtPageBottom) {
        current = 'footer';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="nav-container">
          <a className="nav-brand" href="#home" onClick={() => { setActiveSection(''); setMenuOpen(false); }}>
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
            <a 
              href="#initation" 
              className={activeSection === 'initation' ? 'nav-link-active' : ''} 
              onClick={() => { setActiveSection('initation'); setMenuOpen(false); }}
            >
              ဖြစ်ပေါ်လာပုံ
            </a>
            <a 
              href="#tasks" 
              className={activeSection === 'tasks' ? 'nav-link-active' : ''} 
              onClick={() => { setActiveSection('tasks'); setMenuOpen(false); }}
            >
              ဆောင်ရွက်ချက်များ
            </a>
            <a 
              href="#goal" 
              className={activeSection === 'goal' ? 'nav-link-active' : ''} 
              onClick={() => { setActiveSection('goal'); setMenuOpen(false); }}
            >
              ရည်ရွယ်ချက်များ
            </a>
            <a 
              href="#graduates" 
              className={activeSection === 'graduates' ? 'nav-link-active' : ''} 
              onClick={() => { setActiveSection('graduates'); setMenuOpen(false); }}
            >
              ဘွဲ့ရများ
            </a>
            <a 
              href="#library" 
              className={activeSection === 'library' ? 'nav-link-active' : ''} 
              onClick={() => { setActiveSection('library'); setMenuOpen(false); }}
            >
              စာကြည့်တိုက်
            </a>
            <a 
              href="#gallery" 
              className={activeSection === 'gallery' ? 'nav-link-active' : ''} 
              onClick={() => { setActiveSection('gallery'); setMenuOpen(false); }}
            >
              ဓာတ်ပုံများ
            </a>
             <a 
              href="#footer" 
              className={activeSection === 'footer' ? 'nav-link-active' : ''} 
              onClick={() => { setActiveSection('footer'); setMenuOpen(false); }}
            >
              ဆက်သွယ်ရန်
            </a>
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

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomeLayout />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Routes>
    </>
  );
}

export default App;

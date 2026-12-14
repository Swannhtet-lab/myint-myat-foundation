import React from 'react';
import { Award, ChevronRight } from 'lucide-react';
import './home.css';
import logoImg from '../../assets/logo.png';
import leftHeroImg from '../../assets/Photos_Book_donation/2015 - 2016/IMG_4305 (8).jpg';
import rightHeroImg from '../../assets/Photos_Book_donation/2015 - 2016/IMG_4305 (4).jpg';
import { HeroSidePhoto, HeroCornerWaves, CherryPetalShower } from './HeroDecorations';

const Home = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="home-wrapper">
      <section className="hero-section">
        <div className="hero-bg">
          <svg className="hero-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon fill="currentColor" points="0,100 100,0 100,100" className="svg-dark" />
            <polygon fill="currentColor" points="0,0 50,0 0,50" className="svg-light" />
          </svg>
        </div>

        <HeroCornerWaves />
        <CherryPetalShower />

        <div className="hero-side-visual hero-side-left">
          <HeroSidePhoto
            side="left"
            imageSrc={leftHeroImg}
            alt="ဗလာစာအုပ်များ ထောက်ပံ့လှူဒါန်းမှု ကျောင်းသားကျောင်းသူများ"
          />
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <Award className="badge-icon" />
            နိုင်ငံဖွံ့ဖြိုးတိုးတက်ဖို့ - ပညာရေးကိုအားပေးစို့
          </div>

          <div className="central-logo-container">
            <img src={logoImg} alt="Myint Myat Logo" className="circular-hero-logo" />
          </div>

          <h1 className="hero-title">
            <span className="title-highlight">မြင့်မြတ်</span>
            <span className="title-main">ပညာရေးဖောင်ဒေးရှင်း</span>
          </h1>

          <p className="hero-description">
            <span className="motto-phrase">"ဖူးပုရစ်တိုင်းပွင့်ရမည်</span>
            {' - '}
            <span className="motto-phrase">ပွင့်သောပန်းတိုင်းမွှေးရမည်"</span>
          </p>

          <div className="hero-cta-container">
            <button onClick={() => scrollToSection('initation')} className="hero-btn">
              စတင်လေ့လာရန်
              <ChevronRight className="btn-icon" />
            </button>
          </div>
        </div>

        <div className="hero-side-visual hero-side-right">
          <HeroSidePhoto
            side="right"
            imageSrc={rightHeroImg}
            alt="ဗလာစာအုပ်များ ရရှိ၍ ပျော်ရွှင်နေသော ကျောင်းသားလေးများ"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;

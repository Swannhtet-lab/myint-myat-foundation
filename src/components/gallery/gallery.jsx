import React from 'react';
import { Link } from 'react-router-dom';
import './gallery.css';
import gallery1 from '../../assets/1761793956282752.jpg';
import gallery2 from '../../assets/စာကြည့်တိုက်ဖွင့်ပွဲအခမ်းအနား.jpg';
import gallery3 from '../../assets/စာအုပ်လှူဒါန်းခြင်း.jpg';
import gallery4 from '../../assets/နဝမအကြိမ်ပညာသင်ဆုပေးအပ်ပွဲ-၂၀၂၅.JPG';

const previewImages = [
  { img: gallery1, title: 'ဖောင်ဒေးရှင်း လှုပ်ရှားမှု' },
  { img: gallery2, title: 'စာကြည့်တိုက် ဖွင့်ပွဲ အခမ်းအနား' },
  { img: gallery3, title: 'စာအုပ်များ လှူဒါန်းခြင်း' },
  { img: gallery4, title: 'နဝမအကြိမ် ပညာသင်ဆု ပေးအပ်ပွဲ' },
];

const Gallery = () => {
  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-header">
        <h2>လှုပ်ရှားမှု မှတ်တမ်းဓာတ်ပုံများ</h2>
      </div>

      <div className="gallery-grid">
        {previewImages.map((item, index) => (
          <div className="gallery-card" key={index}>
            <img src={item.img} alt={item.title} />
          </div>
        ))}
      </div>

      <div className="gallery-actions">
        <Link
          to="/gallery"
          className="gallery-button"
          onClick={() => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }}
        >
          ဓာတ်ပုံမှတ်တမ်းများ အားလုံးကြည့်ရန်
        </Link>
      </div>
    </section>
  );
};

export default Gallery;

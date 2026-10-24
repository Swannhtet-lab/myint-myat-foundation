import React, { useMemo } from 'react';
import { GraduationCap, Award, Users, BookOpen } from 'lucide-react';
import galleryData from '../../data/data.json';
import { getAssetUrl } from '../../utils/imageLoader';
import './graduates.css';

const nameMap = {
  aunghtaymyint: 'အောင်ဌေးမြင့်',
  aungkyawkyaw: 'အောင်ကျော်ကျော်',
  ayemyamon: 'အေးမြမွန်',
  ayethinzarkhaing: 'အေးသဉ္ဇာခိုင်',
  htayhtayhlaing: 'ဌေးဌေးလှိုင်',
  mohmohmaung: 'မိုးမိုးမောင်',
  myatmyattun: 'မြတ်မြတ်ထွန်း',
  nanyawaikhin: 'နန်းယဝတီခင်',
  nilaraung: 'နီလာအောင်',
  soaksaingnan: 'စောဆိုင်းနန်',
  thihanaing: 'သီဟနိုင်',
  thuzartun: 'သူဇာထွန်း',
  tinzarlin: 'တင်ဇာလင်း',
  zinmarchue: 'ဇင်မာချို',
  zwehtet: 'ဇွဲထက်',
};

const Graduates = () => {
  // Parse all graduate entries from data.json
  const graduateList = useMemo(() => {
    return galleryData
      .filter((item) => item.category === 'grudates')
      .map((item) => {
        const filename = item.image.split('/').pop().replace(/\.[^/.]+$/, '');
        const parts = filename.split('-');
        const rawName = parts[0]?.toLowerCase() || '';
        const mmName = nameMap[rawName] || parts[0];
        const university = parts[1] || 'တက္ကသိုလ်';
        const batchYears = parts.slice(2).join('-') || `${item.year} ခုနှစ်`;

        return {
          ...item,
          mmName,
          university,
          batchYears,
        };
      });
  }, []);

  return (
    <section id="graduates" className="graduates-section">
      <div className="graduates-container">
        {/* Header */}
        <div className="graduates-header">
          <div className="graduates-badge">
            <GraduationCap className="badge-icon" size={18} />
            <span>ဂုဏ်ယူဖွယ် ဘွဲ့ရပညာသင်ဆုရှင်များ</span>
          </div>

          <h2 className="graduates-title">
            ဖောင်ဒေးရှင်းမှ မွေးထုတ်ပေးနိုင်ခဲ့သော ဘွဲ့ရများ
          </h2>

          <p className="graduates-subtitle">
            ၂၀၁၆ မှ ၂၀၂၅ အထိ တက္ကသိုလ် ကျောင်းသား/သူ (၉၈) ဦးကို ပညာသင်ဆုများ ထောက်ပံ့ပေးအပ်နိုင်ခဲ့ပြီး
            ဘွဲ့ရရှိသူ (၂၇) ဦး ပေါ်ထွန်းခဲ့သည့်အနက်မှ အချို့သော ဘွဲ့ရမောင်မယ်များ ဖြစ်ပါသည်။
          </p>
        </div>

        {/* Stats Row */}
        <div className="graduates-stats">
          <div className="stat-card">
            <Users className="stat-icon" size={24} />
            <div className="stat-value">၉၈ +</div>
            <div className="stat-label">ပညာသင်ဆုရရှိသူများ</div>
          </div>
          <div className="stat-card">
            <Award className="stat-icon" size={24} />
            <div className="stat-value">၂၇ +</div>
            <div className="stat-label">အောင်မြင်စွာ ဘွဲ့ရရှိသူများ</div>
          </div>
          <div className="stat-card">
            <BookOpen className="stat-icon" size={24} />
            <div className="stat-value">၁၅ +</div>
            <div className="stat-label">အထူးပြု တက္ကသိုလ်ကဏ္ဍများ</div>
          </div>
        </div>

        {/* Graduates Grid */}
        <div className="graduates-grid">
          {graduateList.map((student) => (
            <div className="graduate-card" key={student.id}>
              <div className="graduate-year-tag">{student.year}</div>
              <div className="graduate-image-wrapper">
                <img
                  src={getAssetUrl(student.image)}
                  alt={student.mmName}
                  className="graduate-img"
                  loading="lazy"
                />
              </div>

              <div className="graduate-info">
                <h3 className="graduate-name">{student.mmName}</h3>
                <p className="graduate-university">
                  <GraduationCap size={16} className="uni-icon" />
                  <span>{student.university}</span>
                </p>
                <span className="graduate-batch">{student.batchYears}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Graduates;

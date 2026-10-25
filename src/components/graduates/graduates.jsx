import React, { useMemo } from 'react';
import { GraduationCap } from 'lucide-react';
import galleryData from '../../data/data.json';
import { getAssetUrl } from '../../utils/imageLoader';
import './graduates.css';

const nameMap = {
  aunghtaymyint: 'မောင်အောင်ဌေးမြင့်',
  aungkyawkyaw: 'မောင်အောင်ကျော်ကျော်',
  ayemyamon: 'မအေးမြမွန်',
  ayethinzarkhaing: 'မအေးသဉ္ဇာခိုင်',
  htayhtayhlaing: 'မဌေးဌေးလှိုင်',
  mohmohmaung: 'မမိုးမိုးမောင်',
  myatmyattun: 'မမြတ်မြတ်ထွန်း',
  nanyawaikhin: 'မနန်းယဝတီခင်',
  nilaraung: 'မနီလာအောင်',
  soaksaingnan: 'မစောဆိုင်းနန်',
  thihanaing: 'မောင်သီဟနိုင်',
  thuzartun: 'မသူဇာထွန်း',
  tinzarlin: 'မတင်ဇာလင်း',
  zinmarchue: 'မဇင်မာချို',
  zwehtet: 'မောင်ဇွဲထက်',
  linhtetaung: 'မောင်လင်းထက်အောင်',
  nyeinmy: 'မငြိမ်းမူ',
  swanhtet: 'မောင်စွမ်းထက်',
  yumarhwe: 'မယူမာထွေး',
  naytoe: 'မောင်နေတိုး',

};

const toEnglishDigits = (str) =>
  str ? str.replace(/[၀-၉]/g, (d) => '၀၁၂၃၄၅၆၇၈၉'.indexOf(d)) : '';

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

        const match = filename.match(/([၀-၉]{4})\s*-\s*([၀-၉]{4})/);
        let academicYears = '';
        if (match) {
          academicYears = `${toEnglishDigits(match[1])}-${toEnglishDigits(match[2])}`;
        } else if (item.year) {
          academicYears = String(item.year);
        }

        return {
          ...item,
          mmName,
          university,
          academicYears,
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

        {/* Graduates Grid (Top 3 stats cards removed, Year removed from cards) */}
        <div className="graduates-grid">
          {graduateList.map((student) => (
            <div className="graduate-card" key={student.id}>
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
                {student.academicYears && (
                  <span className="graduate-years">{student.academicYears}</span>
                )}
                <p className="graduate-university">
                  <GraduationCap size={16} className="uni-icon" />
                  <span>{student.university}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Graduates;

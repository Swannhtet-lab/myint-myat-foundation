import React, { useMemo, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import graduatesData from '../../data/graduates.json';
import { getAssetUrl } from '../../utils/imageLoader';
import './graduates.css';

const Graduates = () => {
  const [selectedYear, setSelectedYear] = useState('all');

  // Format graduate data with academic years
  const graduateList = useMemo(() => {
    return graduatesData.map((student) => {
      const academicYears =
        student.start_year && student.finish_year
          ? `${student.start_year}-${student.finish_year}`
          : student.finish_year || student.start_year || '';

      return {
        ...student,
        academicYears,
      };
    });
  }, []);

  // Unique available graduation years, sorted descending
  const availableYears = useMemo(() => {
    const years = Array.from(
      new Set(graduatesData.map((s) => s.finish_year).filter(Boolean))
    );
    return years.sort((a, b) => b - a);
  }, []);

  // Count graduates per graduation year
  const yearCounts = useMemo(() => {
    const counts = { all: graduatesData.length };
    graduatesData.forEach((s) => {
      if (s.finish_year) {
        counts[s.finish_year] = (counts[s.finish_year] || 0) + 1;
      }
    });
    return counts;
  }, []);

  // Filtered list based on selected year
  const filteredGraduates = useMemo(() => {
    if (selectedYear === 'all') return graduateList;
    return graduateList.filter((s) => s.finish_year === selectedYear);
  }, [graduateList, selectedYear]);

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

        {/* Year Filter Pills */}
        <div className="graduates-filter-container">
          <button
            type="button"
            className={`graduate-filter-pill ${selectedYear === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedYear('all')}
            aria-pressed={selectedYear === 'all'}
          >
            <span>အားလုံး</span>
            <span className="pill-count">{yearCounts.all}</span>
          </button>

          {availableYears.map((yr) => (
            <button
              key={yr}
              type="button"
              className={`graduate-filter-pill ${selectedYear === yr ? 'active' : ''}`}
              onClick={() => setSelectedYear(yr)}
              aria-pressed={selectedYear === yr}
            >
              <span>{yr}</span>
              <span className="pill-count">{yearCounts[yr] || 0}</span>
            </button>
          ))}
        </div>

        {/* Filter Info Notice */}
        {selectedYear !== 'all' && (
          <div className="graduates-filter-info">
            <span>{selectedYear} ခုနှစ် ဘွဲ့ရရှိသူ ({filteredGraduates.length}) ဦး</span>
          </div>
        )}

        {/* Graduates Grid */}
        <div className="graduates-grid">
          {filteredGraduates.map((student) => (
            <div className="graduate-card" key={student.id}>
              <div className="graduate-image-wrapper">
                <img
                  src={getAssetUrl(student.image)}
                  alt={student.name}
                  className="graduate-img"
                  loading="lazy"
                />
              </div>

              <div className="graduate-info">
                <h3 className="graduate-name">{student.name}</h3>
                {student.academicYears && (
                  <span className="graduate-years">{student.academicYears}</span>
                )}
                <p className="graduate-university">
                  
                  <span>{student.university}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state fallback */}
        {filteredGraduates.length === 0 && (
          <div className="graduates-empty">
            <p>ဤခုနှစ်အတွက် ဘွဲ့ရမှတ်တမ်း မရှိသေးပါ။</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Graduates;

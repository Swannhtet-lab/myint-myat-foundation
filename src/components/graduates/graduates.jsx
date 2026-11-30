import React, { useMemo, useState } from 'react';
import {
  GraduationCap,
  ArrowUpDown,
  ArrowDownNarrowWide,
  ArrowUpWideNarrow,
} from 'lucide-react';
import graduatesData from '../../data/graduates.json';
import { getAssetUrl } from '../../utils/imageLoader';
import './graduates.css';

const Graduates = () => {
  const [selectedYear, setSelectedYear] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' | 'asc'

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

  // Filtered and sorted list based on selected year and sort order
  const displayedGraduates = useMemo(() => {
    const list =
      selectedYear === 'all'
        ? [...graduateList]
        : graduateList.filter((s) => s.finish_year === selectedYear);

    list.sort((a, b) => {
      const yearA = a.finish_year || 0;
      const yearB = b.finish_year || 0;
      if (yearA !== yearB) {
        return sortOrder === 'desc' ? yearB - yearA : yearA - yearB;
      }
      const startA = a.start_year || 0;
      const startB = b.start_year || 0;
      if (startA !== startB) {
        return sortOrder === 'desc' ? startB - startA : startA - startB;
      }
      return sortOrder === 'desc' ? b.id - a.id : a.id - b.id;
    });

    return list;
  }, [graduateList, selectedYear, sortOrder]);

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
            ၂၀၁၆ မှ ၂၀၂၆ အထိ တက္ကသိုလ် ကျောင်းသား/သူ (၁၀၉) ဦးကို ပညာသင်ဆုများ ထောက်ပံ့ပေးအပ်နိုင်ခဲ့ပြီး
            ဘွဲ့ရရှိသူ (၃၈) ဦး ပေါ်ထွန်းလာခဲ့ပါသည်။
          </p>
        </div>

        {/* Filter & Sort Controls Container */}
        <div className="graduates-controls-wrapper">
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

          {/* Sort Order Controls */}
          <div className="graduates-sort-bar">
            <span className="sort-bar-label">
              <ArrowUpDown size={15} />
              <span>ခုနှစ်အလိုက်:</span>
            </span>
            <div className="sort-btn-group">
              <button
                type="button"
                className={`sort-pill-btn ${sortOrder === 'desc' ? 'active' : ''}`}
                onClick={() => setSortOrder('desc')}
                title="အသစ်ဆုံး ဘွဲ့ရနှစ်မှ အဟောင်းဆုံးသို့"
              >
                <ArrowDownNarrowWide size={15} />
                <span>အသစ်မှ အဟောင်း (Desc)</span>
              </button>
              <button
                type="button"
                className={`sort-pill-btn ${sortOrder === 'asc' ? 'active' : ''}`}
                onClick={() => setSortOrder('asc')}
                title="အဟောင်းဆုံး ဘွဲ့ရနှစ်မှ အသစ်ဆုံးသို့"
              >
                <ArrowUpWideNarrow size={15} />
                <span>အဟောင်းမှ အသစ် (Asc)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Info Notice */}
        {selectedYear !== 'all' && (
          <div className="graduates-filter-info">
            <span>{selectedYear} ခုနှစ် ဘွဲ့ရရှိသူ ({displayedGraduates.length}) ဦး</span>
          </div>
        )}

        {/* Graduates Grid */}
        <div className="graduates-grid">
          {displayedGraduates.map((student) => (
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
                  <GraduationCap size={16} className="uni-icon" />
                  <span>{student.university}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state fallback */}
        {displayedGraduates.length === 0 && (
          <div className="graduates-empty">
            <p>ဤခုနှစ်အတွက် ဘွဲ့ရမှတ်တမ်း မရှိသေးပါ။</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Graduates;

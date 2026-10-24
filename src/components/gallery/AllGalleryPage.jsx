import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Layers,
  Heart,
  Award,
  BookOpen,
  Filter,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Image as ImageIcon,
  RotateCcw,
  Compass,
} from "lucide-react";
import galleryData from "../../data/data.json";
import { getAssetUrl } from "../../utils/imageLoader";
import {
  toBurmeseNumber,
  getItemDisplayDetails,
  CATEGORIES,
  ALLOWED_CATEGORIES,
  categoryLabels,
} from "../../utils/galleryHelpers";
import logoImg from "../../assets/logo.png";
import Footer from "../footer/footer";
import "./AllGalleryPage.css";

const CATEGORY_ICONS = {
  all: Layers,
  donations: Heart,
  schoolarship: Award,
  library: BookOpen,
};

function AllGalleryPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Derive current category from URL search params (graduates strictly excluded)
  const rawCategoryParam = searchParams.get("category");
  const category =
    rawCategoryParam && ALLOWED_CATEGORIES.includes(rawCategoryParam)
      ? rawCategoryParam
      : "all";

  // Timeline year state: "all" means full continuous timeline view
  const [selectedYear, setSelectedYear] = useState("all");
  const [activeSectionYear, setActiveSectionYear] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Touch gesture tracking for Lightbox swipe
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);

  // 1. Strictly filter out graduates from the entire gallery page
  const galleryItems = useMemo(() => {
    return galleryData.filter((item) => item.category !== "grudates");
  }, []);

  // Compute total photo counts per category
  const categoryCounts = useMemo(() => {
    const counts = { all: galleryItems.length };
    CATEGORIES.forEach((cat) => {
      if (cat.id !== "all") {
        counts[cat.id] = galleryItems.filter((item) => item.category === cat.id).length;
      }
    });
    return counts;
  }, [galleryItems]);

  // Dynamic overall stats for Hero Banner
  const heroStats = useMemo(() => {
    const allYears = galleryItems.map((item) => item.year).filter(Boolean);
    const minYear = allYears.length ? Math.min(...allYears) : 2023;
    const maxYear = allYears.length ? Math.max(...allYears) : 2025;
    const distinctCats = new Set(galleryItems.map((item) => item.category)).size;

    return {
      totalPhotos: galleryItems.length,
      yearSpan: `${toBurmeseNumber(minYear)} - ${toBurmeseNumber(maxYear)}`,
      categoriesCount: distinctCats,
    };
  }, [galleryItems]);

  // Filter items by category
  const categoryFilteredItems = useMemo(() => {
    if (category === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === category);
  }, [category, galleryItems]);

  // Available unique years for current category, sorted descending (e.g. 2025, 2024, 2023)
  const availableYears = useMemo(() => {
    const years = Array.from(
      new Set(categoryFilteredItems.map((item) => item.year))
    ).filter(Boolean);
    return years.sort((a, b) => b - a);
  }, [categoryFilteredItems]);

  // Derived effective year: if selectedYear is not available in current category, treat as "all"
  const effectiveSelectedYear = useMemo(() => {
    if (selectedYear === "all") return "all";
    if (availableYears.includes(Number(selectedYear))) return Number(selectedYear);
    return "all";
  }, [selectedYear, availableYears]);

  // Photo count and categories present per year
  const yearMetadata = useMemo(() => {
    const meta = {};
    categoryFilteredItems.forEach((item) => {
      const yr = item.year;
      if (!meta[yr]) {
        meta[yr] = { count: 0, categories: new Set() };
      }
      meta[yr].count += 1;
      meta[yr].categories.add(item.category);
    });
    return meta;
  }, [categoryFilteredItems]);

  // Final display items based on category and optional year filter
  const displayItems = useMemo(() => {
    if (effectiveSelectedYear === "all") return categoryFilteredItems;
    return categoryFilteredItems.filter((item) => item.year === effectiveSelectedYear);
  }, [categoryFilteredItems, effectiveSelectedYear]);

  // Group chronologically along timeline descending (2025 -> 2024 -> 2023)
  const timelineGroups = useMemo(() => {
    const groups = {};
    displayItems.forEach((item) => {
      const yr = item.year || 2025;
      if (!groups[yr]) groups[yr] = [];
      groups[yr].push(item);
    });

    return Object.keys(groups)
      .map(Number)
      .sort((a, b) => b - a)
      .map((yr) => ({
        year: yr,
        items: groups[yr],
        categories: Array.from(new Set(groups[yr].map((it) => it.category))),
      }));
  }, [displayItems]);

  // Handle category change: update URL query parameter, reset year filter, scroll to top
  const handleCategoryChange = (catId) => {
    if (selectedYear !== "all") {
      setSelectedYear("all");
    }
    const newParams = new URLSearchParams(searchParams);
    if (catId === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", catId);
    }
    setSearchParams(newParams);

    const feedEl = document.getElementById("gallery-feed-top");
    if (feedEl) {
      feedEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Scroll spy IntersectionObserver to update active year marker as user scrolls down the timeline
  useEffect(() => {
    if (timelineGroups.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const yr = entry.target.getAttribute("data-year");
            if (yr) {
              setActiveSectionYear(Number(yr));
            }
          }
        });
      },
      {
        rootMargin: "-80px 0px -45% 0px",
        threshold: 0.05,
      }
    );

    timelineGroups.forEach((group) => {
      const el = document.getElementById(`timeline-year-${group.year}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [timelineGroups]);

  // Handle click on a year in the left timeline bar (smooth scroll or filter switch)
  const handleTimelineYearClick = (yr) => {
    if (yr === "all") {
      setSelectedYear("all");
      const feedEl = document.getElementById("gallery-feed-top");
      if (feedEl) {
        feedEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (effectiveSelectedYear !== "all" && effectiveSelectedYear !== yr) {
      // Switching from one filtered year to another
      setSelectedYear(yr);
      setTimeout(() => {
        const el = document.getElementById(`timeline-year-${yr}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 50);
      return;
    }

    // Standard smooth scroll to year milestone on timeline
    const el = document.getElementById(`timeline-year-${yr}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSectionYear(yr);
    }
  };

  // Dedicated filter toggle for isolating one specific year
  const handleToggleFilterYear = (e, yr) => {
    e.stopPropagation();
    if (effectiveSelectedYear === yr) {
      setSelectedYear("all");
      setTimeout(() => {
        const feedEl = document.getElementById("gallery-feed-top");
        if (feedEl) feedEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } else {
      setSelectedYear(yr);
      setTimeout(() => {
        const feedEl = document.getElementById("gallery-feed-top");
        if (feedEl) feedEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  // Lightbox handlers
  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + displayItems.length) % displayItems.length
    );
  }, [displayItems.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % displayItems.length
    );
  }, [displayItems.length]);

  // Touch handlers for mobile swipe navigation inside Lightbox
  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      touchStartXRef.current = e.touches[0].clientX;
      touchStartYRef.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || !e.changedTouches || !e.changedTouches[0]) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    // Horizontal swipe threshold: 50px
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        nextLightbox();
      } else {
        prevLightbox();
      }
    } else if (deltaY > 80 && Math.abs(deltaY) > Math.abs(deltaX)) {
      // Swipe down to dismiss
      closeLightbox();
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  // Keyboard navigation & body scroll locking for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        prevLightbox();
      } else if (e.key === "ArrowRight") {
        nextLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightboxIndex, closeLightbox, prevLightbox, nextLightbox]);

  // Derived active lightbox item
  const currentLightboxItem =
    lightboxIndex !== null && displayItems[lightboxIndex]
      ? displayItems[lightboxIndex]
      : null;
  const currentLightboxDetails = currentLightboxItem
    ? getItemDisplayDetails(currentLightboxItem)
    : null;

  // Active year marker determination
  const highlightedYear =
    effectiveSelectedYear !== "all"
      ? effectiveSelectedYear
      : activeSectionYear || (availableYears.length ? availableYears[0] : null);

  return (
    <div className="gallery-page">
      {/* Top Navigation Bar */}
      <header className="gallery-navbar">
        <div className="gallery-navbar-inner">
          <button
            className="gallery-back-btn"
            type="button"
            onClick={() => navigate("/")}
            aria-label="Back to home page"
          >
            <ArrowLeft size={18} className="back-icon" />
            <span>ပင်မစာမျက်နှာသို့ (Home)</span>
          </button>

          <div className="gallery-nav-brand">
            <img src={logoImg} alt="Myint Myat Foundation logo" className="gallery-nav-logo" />
            <div className="gallery-nav-brand-text">
              <span className="brand-name">မြင့်မြတ်</span>
              <span className="brand-tag">ပညာရေးဖောင်ဒေးရှင်း</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Header */}
      <section className="gallery-hero-banner">
        <div className="gallery-hero-container">
          <div className="gallery-hero-badge">
            <Sparkles size={15} />
            <span>ဓာတ်ပုံမှတ်တမ်းပြခန်း (Photo Archives)</span>
          </div>

          <h1 className="gallery-hero-title">
            လူမှုအကျိုးပြု လှုပ်ရှားမှု ဓာတ်ပုံမှတ်တမ်းများ
          </h1>
          <p className="gallery-hero-desc">
            မြင့်မြတ်ပညာရေးဖောင်ဒေးရှင်း၏ စာသင်ကျောင်းများသို့ စာအုပ်လှူဒါန်းမှုများ၊
            ပညာသင်ဆု ချီးမြှင့်ပွဲများနှင့် စာကြည့်တိုက် ဖွင့်ပွဲ အခမ်းအနား မှတ်တမ်းဓာတ်ပုံများကို
            အချိန်မှတ်တမ်း timeline ဖြင့် စနစ်တကျ မှတ်တမ်းတင်ထားပါသည်
          </p>

          {/* Dynamic Quick Stats */}
          <div className="gallery-stats-row">
            <div className="gallery-stat-pill">
              <span className="stat-label">စုစုပေါင်း ဓာတ်ပုံ</span>
              <span className="stat-value">{toBurmeseNumber(heroStats.totalPhotos)} ပုံ</span>
            </div>
            <div className="gallery-stat-pill">
              <span className="stat-label">မှတ်တမ်းတင် ခုနှစ်များ</span>
              <span className="stat-value">{heroStats.yearSpan}</span>
            </div>
            <div className="gallery-stat-pill">
              <span className="stat-label">လှုပ်ရှားမှု ကဏ္ဍ</span>
              <span className="stat-value">{toBurmeseNumber(heroStats.categoriesCount)} ခု</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs Filter Area */}
      <div className="gallery-controls-bar">
        <div className="gallery-controls-inner">
          <div className="category-pill-group">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Layers;
              const count = categoryCounts[cat.id] || 0;
              const isActive = category === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-pill-btn ${isActive ? "active" : ""}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  <Icon size={16} className="category-pill-icon" />
                  <span className="category-pill-name">{cat.name}</span>
                  <span className="category-pill-count">{toBurmeseNumber(count)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Timeline Horizontal Navigation */}
      <div className="mobile-timeline-bar">
        <div className="mobile-timeline-scroll">
          <button
            type="button"
            className={`mobile-timeline-pill ${effectiveSelectedYear === "all" ? "active" : ""}`}
            onClick={() => handleTimelineYearClick("all")}
          >
            <Compass size={14} />
            <span>နှစ်အားလုံး ({toBurmeseNumber(categoryFilteredItems.length)})</span>
          </button>
          {availableYears.map((yr) => {
            const count = yearMetadata[yr]?.count || 0;
            const isActive = highlightedYear === yr;
            return (
              <button
                key={yr}
                type="button"
                className={`mobile-timeline-pill ${isActive ? "active" : ""}`}
                onClick={() => handleTimelineYearClick(yr)}
              >
                <span className="mobile-timeline-dot" />
                <span>
                  {toBurmeseNumber(yr)} ခုနှစ် ({toBurmeseNumber(count)})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Column Layout: Left Timeline Bar & Right Gallery Grid */}
      <main className="gallery-main-layout">
        <div className="gallery-layout-container" id="gallery-feed-top">
          {/* LEFT TIMELINE BAR (Sticky Navigation Anchor) */}
          <aside className="timeline-sidebar" aria-label="Year Timeline Navigation">
            <div className="timeline-sidebar-card">
              <div className="timeline-sidebar-header">
                <div className="timeline-header-icon-box">
                  <Clock size={19} />
                </div>
                <div>
                  <h2 className="timeline-sidebar-title">အချိန်မှတ်တမ်း</h2>
                  <p className="timeline-sidebar-sub">ခုနှစ်အလိုက် Timeline</p>
                </div>
              </div>

              {/* Overview / All Years Action Button */}
              <button
                type="button"
                className={`timeline-overview-btn ${effectiveSelectedYear === "all" ? "is-overview-active" : ""}`}
                onClick={() => handleTimelineYearClick("all")}
              >
                <div className="overview-btn-left">
                  <Layers size={16} className="overview-icon" />
                  <span className="overview-title">နှစ်အားလုံး ခြုံငုံကြည့်ရှုရန်</span>
                </div>
                <span className="overview-count-pill">
                  {toBurmeseNumber(categoryFilteredItems.length)} ပုံ
                </span>
              </button>

              <div className="timeline-spine-label">
                <Calendar size={13} />
                <span>မှတ်တမ်းတင် ခုနှစ်များ</span>
              </div>

              {/* Vertical Navigation Track connecting years */}
              <div className="timeline-track-list">
                {availableYears.map((yr, idx) => {
                  const meta = yearMetadata[yr] || { count: 0, categories: new Set() };
                  const isActive = highlightedYear === yr;
                  const isFiltered = effectiveSelectedYear === yr;
                  const isLast = idx === availableYears.length - 1;
                  const catList = Array.from(meta.categories);

                  return (
                    <div
                      key={yr}
                      className={`timeline-node-row ${isActive ? "active" : ""} ${
                        isFiltered ? "filtered" : ""
                      }`}
                      onClick={() => handleTimelineYearClick(yr)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleTimelineYearClick(yr);
                        }
                      }}
                      title={`${yr} ခုနှစ်သို့ သွားရန်`}
                    >
                      <div className="timeline-node-marker">
                        <span className="timeline-marker-circle">
                          <span className="timeline-marker-dot" />
                        </span>
                        {!isLast && <span className="timeline-spine-line" />}
                      </div>

                      <div className="timeline-node-content">
                        <div className="timeline-node-title-row">
                          <span className="timeline-year-text">
                            {toBurmeseNumber(yr)} ခုနှစ်
                          </span>
                          <span className="timeline-count-badge">
                            {toBurmeseNumber(meta.count)} ပုံ
                          </span>
                        </div>

                        {/* Year category pills preview */}
                        <div className="timeline-node-chips">
                          {catList.map((c) => (
                            <span key={c} className={`timeline-chip chip-${c}`}>
                              {categoryLabels[c] || c}
                            </span>
                          ))}
                        </div>

                        <div className="timeline-node-action-row">
                          <span className="timeline-year-sub">{yr} Records</span>
                          <button
                            type="button"
                            className={`timeline-filter-btn ${isFiltered ? "is-active" : ""}`}
                            onClick={(e) => handleToggleFilterYear(e, yr)}
                            title={isFiltered ? "နှစ်အားလုံး ပြန်ကြည့်ရန်" : `${yr} ခုနှစ်သာ သီးသန့်ကြည့်ရန်`}
                          >
                            <Filter size={11} />
                            <span>{isFiltered ? "ရွေးထားသည်" : "သီးသန့်"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {effectiveSelectedYear !== "all" && (
                <button
                  type="button"
                  className="timeline-reset-all-btn"
                  onClick={() => handleTimelineYearClick("all")}
                >
                  <RotateCcw size={14} />
                  <span>နှစ်အားလုံး ပြန်ပြရန်</span>
                </button>
              )}
            </div>
          </aside>

          {/* RIGHT CHRONOLOGICAL TIMELINE PHOTO FEED */}
          <div className="gallery-timeline-feed">
            {/* Filter Notice Banner if year is filtered */}
            {effectiveSelectedYear !== "all" && (
              <div className="timeline-filter-notice">
                <div className="notice-left">
                  <Calendar size={18} className="notice-icon" />
                  <span>
                    <strong>{toBurmeseNumber(effectiveSelectedYear)} ခုနှစ်</strong> မှတ်တမ်းဓာတ်ပုံများကိုသာ သီးသန့် ပြသထားပါသည်
                  </span>
                </div>
                <button
                  type="button"
                  className="notice-clear-btn"
                  onClick={() => setSelectedYear("all")}
                >
                  <RotateCcw size={14} />
                  <span>နှစ်အားလုံး ပြန်ကြည့်ရန်</span>
                </button>
              </div>
            )}

            {/* Timeline Year Groups */}
            {timelineGroups.length > 0 ? (
              timelineGroups.map((group, groupIdx) => {
                const isLastGroup = groupIdx === timelineGroups.length - 1;

                return (
                  <section
                    key={group.year}
                    id={`timeline-year-${group.year}`}
                    data-year={group.year}
                    className="timeline-year-section"
                  >
                    {/* Visual Timeline Spine Connector on Feed */}
                    <div className="feed-timeline-guide">
                      <div className="feed-milestone-marker">
                        <span className="feed-marker-dot" />
                      </div>
                      {!isLastGroup && <div className="feed-spine-connector" />}
                    </div>

                    <div className="feed-year-wrapper">
                      {/* Year Milestone Header */}
                      <div className="timeline-section-header">
                        <div className="year-milestone-pill">
                          <Calendar size={17} className="milestone-icon" />
                          <span className="milestone-year-text">
                            {toBurmeseNumber(group.year)} ခုနှစ်
                          </span>
                          <span className="milestone-year-en">({group.year})</span>
                        </div>

                        {/* Category Tags in this year */}
                        <div className="milestone-cat-tags">
                          {group.categories.map((c) => (
                            <span key={c} className={`milestone-tag tag-${c}`}>
                              {categoryLabels[c] || c}
                            </span>
                          ))}
                        </div>

                        <span className="year-photos-count">
                          {toBurmeseNumber(group.items.length)} ပုံ
                        </span>

                        <div className="milestone-line-rule" />
                      </div>

                      {/* Cards Grid */}
                      <div className="gallery-modern-grid">
                        {group.items.map((item) => {
                          const details = getItemDisplayDetails(item);
                          const globalIndex = displayItems.findIndex(
                            (it) => it.id === item.id
                          );

                          return (
                            <article
                              key={item.id}
                              className="gallery-modern-card"
                              onClick={() =>
                                openLightbox(globalIndex >= 0 ? globalIndex : 0)
                              }
                              tabIndex={0}
                              role="button"
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  openLightbox(
                                    globalIndex >= 0 ? globalIndex : 0
                                  );
                                }
                              }}
                              aria-label={`${details.title} - ${details.yearText}`}
                            >
                              <div className="card-image-box">
                                <img
                                  src={getAssetUrl(item.image)}
                                  alt={details.title}
                                  loading="lazy"
                                />

                                {/* Floating Badges on Top */}
                                <div className="card-floating-badges">
                                  <span
                                    className={`category-badge badge-${item.category}`}
                                  >
                                    {details.categoryLabel}
                                  </span>
                                  <span className="year-badge">
                                    {toBurmeseNumber(item.year)}
                                  </span>
                                </div>

                                {/* Hover Zoom Overlay */}
                                <div className="card-hover-overlay">
                                  <span className="hover-action-pill">
                                    <ZoomIn size={16} />
                                    <span>ပုံကြီးကြည့်ရန်</span>
                                  </span>
                                </div>
                              </div>

                              <div className="card-body">
                                <h3 className="card-title">{details.title}</h3>
                                <p className="card-subtitle">{details.subtitle}</p>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  </section>
                );
              })
            ) : (
              <div className="gallery-empty-state">
                <div className="empty-state-icon">
                  <ImageIcon size={44} />
                </div>
                <h3>ဓာတ်ပုံမှတ်တမ်းများ မရှိသေးပါ</h3>
                <p>
                  ရွေးချယ်ထားသော ကဏ္ဍ သို့မဟုတ် ခုနှစ်အတွက် ဓာတ်ပုံမှတ်တမ်းများ မရှိသေးပါ။
                </p>
                <button
                  type="button"
                  className="empty-state-reset-btn"
                  onClick={() => {
                    handleCategoryChange("all");
                    setSelectedYear("all");
                  }}
                >
                  <RotateCcw size={16} />
                  <span>မူလအတိုင်း အားလုံးပြန်ကြည့်ရန်</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Lightbox / Fullscreen Image Preview Modal */}
      {lightboxIndex !== null && currentLightboxItem && currentLightboxDetails && (
        <div
          className="gallery-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="gallery-lightbox-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="lightbox-top-bar">
              <div className="lightbox-counter-pill">
                <ImageIcon size={15} />
                <span>
                  {toBurmeseNumber(lightboxIndex + 1)} / {toBurmeseNumber(displayItems.length)} ပုံ
                </span>
              </div>

              <div className="lightbox-hint-pill">
                <span>ESC ဖြင့် ပိတ်နိုင်ပါသည်</span>
              </div>

              <button
                className="lightbox-close-btn"
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
              >
                <X size={22} />
              </button>
            </div>

            {/* Stage */}
            <div className="lightbox-stage" onClick={closeLightbox}>
              <button
                className="lightbox-nav-btn prev"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevLightbox();
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={30} />
              </button>

              <div
                className="lightbox-image-wrapper"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={getAssetUrl(currentLightboxItem.image)}
                  alt={currentLightboxDetails.title}
                  className="lightbox-main-img"
                />
              </div>

              <button
                className="lightbox-nav-btn next"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextLightbox();
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={30} />
              </button>
            </div>

            {/* Bottom Caption Bar */}
            <div className="lightbox-bottom-bar" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-caption-tags">
                <span
                  className={`category-badge badge-${currentLightboxItem.category}`}
                >
                  {currentLightboxDetails.categoryLabel}
                </span>
                <span className="year-badge">
                  <Calendar size={13} style={{ display: "inline", marginRight: 4 }} />
                  {currentLightboxDetails.yearText}
                </span>
              </div>
              <h2 className="lightbox-caption-title">
                {currentLightboxDetails.title}
              </h2>
              <p className="lightbox-caption-subtitle">
                {currentLightboxDetails.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Website Footer */}
      <Footer />
    </div>
  );
}

export default AllGalleryPage;

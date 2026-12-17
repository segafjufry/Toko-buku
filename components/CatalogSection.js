"use client";

import { useState } from "react";
import Link from "next/link";
import books from "@/data/books";

const filtersId = [
  { label: "Semua (12)", value: "all" },
  { label: "Dasar (1–4)", value: "dasar" },
  { label: "Menengah (5–8)", value: "menengah" },
  { label: "Lanjutan (9–12)", value: "lanjutan" },
];

const filtersAr = [
  { label: "الكل (١٢)", value: "all" },
  { label: "الأول (١–٤)", value: "dasar" },
  { label: "المتوسط (٥–٨)", value: "menengah" },
  { label: "المتقدم (٩–١٢)", value: "lanjutan" },
];

const strings = {
  id: {
    eyebrow: "Katalog Buku",
    title: "Katalog Lengkap 12 Jilid",
    subtitle: "Klik sampul buku untuk melihat detail tema setiap jilid.",
    searchPlaceholder: "Cari jilid atau tema...",
    searchLabel: "Cari jilid",
    emptyPrefix: "Tidak ditemukan jilid yang sesuai dengan pencarian",
    footnote: "Nama jilid/paket dan ketersediaan dapat dikonfirmasi lewat kontak/WhatsApp.",
    volLabel: (vol) => `Jilid ${vol}`,
    volTitle: (vol) => `Al Arabiyah Baina Yadai Auladina — Jilid ${vol}`,
  },
  ar: {
    eyebrow: "كتالوج الكتب",
    title: "الكتالوج الكامل – ١٢ جزءًا",
    subtitle: "انقر على غلاف الكتاب لعرض تفاصيل موضوع كل جزء.",
    searchPlaceholder: "ابحث عن جزء أو موضوع...",
    searchLabel: "البحث عن جزء",
    emptyPrefix: "لم يُعثر على جزء يطابق البحث",
    footnote: "يمكن تأكيد توفّر الأجزاء والطلبات عبر واتساب.",
    volLabel: (vol, arVol) => `الجزء ${arVol}`,
    volTitle: (vol, arVol) => `العربية بين يدي أولادنا — الجزء ${arVol}`,
  },
};

export default function CatalogSection({ lang = "id" }) {
  const [activeLevel, setActiveLevel] = useState("all");
  const [query, setQuery] = useState("");

  const isAr = lang === "ar";
  const t = strings[isAr ? "ar" : "id"];
  const filters = isAr ? filtersAr : filtersId;

  const filtered = books.filter((book) => {
    const matchLevel = activeLevel === "all" || book.level === activeLevel;
    const kw = query.trim().toLowerCase();
    const matchText =
      !kw ||
      `jilid ${book.vol}`.includes(kw) ||
      book.theme.toLowerCase().includes(kw) ||
      (book.themeAr && book.themeAr.includes(kw)) ||
      book.levelLabel.toLowerCase().includes(kw) ||
      (book.levelLabelAr && book.levelLabelAr.includes(kw));
    return matchLevel && matchText;
  });

  return (
    <div className="catalog-wrap" dir={isAr ? "rtl" : "ltr"}>
      <div className="catalog-bar">
        <div className="catalog-bar-title">
          <p className="eyebrow">
            <span className="eyebrow-line"></span>{t.eyebrow}
          </p>
          <h3>{t.title}</h3>
          <p>{t.subtitle}</p>
        </div>
        <div className="catalog-controls">
          <div className="filter-group" role="group" aria-label={isAr ? "تصفية حسب المستوى" : "Filter jenjang jilid"}>
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                className={`filter-btn${activeLevel === f.value ? " active" : ""}`}
                onClick={() => setActiveLevel(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="search-box">
            <span className="search-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="6.5" /><path d="m16.5 16.5 3.5 3.5" />
              </svg>
            </span>
            <input
              type="search"
              className="search-input"
              placeholder={t.searchPlaceholder}
              aria-label={t.searchLabel}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              dir={isAr ? "rtl" : "ltr"}
              style={isAr ? { paddingRight: "38px", paddingLeft: "14px" } : {}}
            />
          </div>
        </div>
      </div>

      <div className="catalog-grid" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="catalog-empty">
            {t.emptyPrefix} &ldquo;<strong>{query}</strong>&rdquo;.
          </div>
        ) : (
          filtered.map((book) => (
            <Link
              key={book.slug}
              href={isAr ? `/ar/buku/${book.slug}` : `/buku/${book.slug}`}
              className="volume-card"
              style={{ textDecoration: "none" }}
            >
              <div className="volume-stage">
                <span className="volume-ar-chip" lang="ar" dir="rtl">الجزء {book.arVol}</span>
                <span className="volume-badge">{t.volLabel(book.vol, book.arVol)}</span>
                <img
                  src={`/images/${book.file}`}
                  alt={`${isAr ? "غلاف العربية بين يدي أولادنا" : "Cover Al Arabiyah Baina Yadai Auladina"} ${isAr ? "الجزء" : "Jilid"} ${isAr ? book.arVol : book.vol}`}
                  loading="lazy"
                />
              </div>
              <div className="volume-body">
                <span className="volume-level">
                  {isAr ? book.levelLabelAr : book.levelLabel}
                </span>
                <h4 className="volume-title">
                  {t.volTitle(book.vol, book.arVol)}
                </h4>
                <p className="volume-theme">
                  {isAr ? book.themeAr : book.theme}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
      <p className="catalog-footnote">{t.footnote}</p>
    </div>
  );
}

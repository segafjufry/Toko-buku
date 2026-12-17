"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isArabic = pathname.startsWith("/ar");

  // Hitung href untuk language switcher — pertahankan halaman yang setara
  // /ar/blog/[slug] → /blog/[slug], /buku/jilid-1 → /ar/buku/jilid-1
  const switchHref = isArabic
    ? pathname.replace(/^\/ar/, "") || "/"
    : `/ar${pathname}`;

  // Tutup menu saat route berubah
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Tutup menu saat resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 720) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isActive = (href) => pathname === href;

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link className="brand" href={isArabic ? "/ar" : "/"} aria-label="CV. Atanah Graha Baru - beranda">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2L28 9v14l-12 7L4 23V9l12-7Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M16 7v18M7 11.5 16 16l9-4.5M7 20.5 16 16l9 4.5" stroke="currentColor" strokeWidth="1.2" opacity=".7" />
              <circle cx="16" cy="16" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-name">
            <strong>CV. Atanah Graha Baru</strong>
            <small>{isArabic ? "دار النشر التربوي" : "Penerbit Buku Pendidikan"}</small>
          </span>
        </Link>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav id="main-menu" className={`menu${menuOpen ? " open" : ""}`} aria-label="Menu utama">
          {isArabic ? (
            <>
              <Link href="/ar" className={isActive("/ar") ? "nav-active" : ""}>الرئيسية</Link>
              <Link href="/ar#حول">من نحن</Link>
              <Link href="/ar#الكتالوج">الكتالوج</Link>
              <Link href="/ar/blog" className={pathname.startsWith("/ar/blog") ? "nav-active" : ""}>المدونة</Link>
            </>
          ) : (
            <>
              <Link href="/" className={isActive("/") ? "nav-active" : ""}>Beranda</Link>
              <Link href="/tentang" className={isActive("/tentang") ? "nav-active" : ""}>Tentang</Link>
              <Link href="/#katalog" scroll={true}>Katalog</Link>
              <Link href="/blog" className={pathname.startsWith("/blog") ? "nav-active" : ""}>Blog</Link>
            </>
          )}

          {/* Language switcher */}
          <Link
            href={switchHref}
            className="lang-btn"
            aria-label={isArabic ? "Ganti ke Bahasa Indonesia" : "التبديل إلى العربية"}
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="10" cy="10" r="8"/>
              <path d="M10 2c-2 2.5-3 5-3 8s1 5.5 3 8M10 2c2 2.5 3 5 3 8s-1 5.5-3 8M2 10h16"/>
              <path d="M2.5 6.5h15M2.5 13.5h15"/>
            </svg>
            {isArabic ? "Indonesia" : "العربية"}
          </Link>

          <Link
            href={isArabic ? "/ar#اتصل" : "/#kontak"}
            className="btn btn-small"
            scroll={true}
          >
            {isArabic ? "تواصل معنا" : "Hubungi Kami"}
          </Link>
        </nav>
      </div>
    </header>
  );
}

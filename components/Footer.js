"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const year = new Date().getFullYear();

  if (isArabic) {
    return (
      <footer className="site-footer" dir="rtl" lang="ar">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <div className="brand brand-footer">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 2L28 9v14l-12 7L4 23V9l12-7Z" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M16 7v18M7 11.5 16 16l9-4.5M7 20.5 16 16l9 4.5" stroke="currentColor" strokeWidth="1.2" opacity=".7" />
                  <circle cx="16" cy="16" r="2" fill="currentColor" />
                </svg>
              </span>
              <span className="brand-name">
                <strong>CV. Atanah Graha Baru</strong>
                <small>دار النشر التربوي</small>
              </span>
            </div>
            <p>
              الناشر الرسمي في إندونيسيا لسلسلة كتب تعليم اللغة العربية{" "}
              <em>العربية بين يدي أولادنا</em>.
            </p>
          </div>

          <div className="footer-links">
            <p className="footer-head">القائمة</p>
            <Link href="/ar">الرئيسية</Link>
            <Link href="/ar#حول">من نحن</Link>
            <Link href="/ar#الكتالوج">الكتالوج</Link>
            <Link href="/ar/blog">المدونة</Link>
            <Link href="/ar#اتصل">تواصل معنا</Link>
          </div>

          <div className="footer-links">
            <p className="footer-head">الكتاب</p>
            <span className="footer-ar" lang="ar" dir="rtl">
              العربية بين يدي أولادنا
            </span>
            <a href="https://kids.arabicforall.net" target="_blank" rel="noopener noreferrer" style={{ fontSize: "14px", color: "#a9bbb5" }}>
              kids.arabicforall.net ↗
            </a>
          </div>
        </div>

        <div className="wrap footer-bottom">
          <p>&copy; {year} CV. Atanah Graha Baru. جميع الحقوق محفوظة.</p>
          <p className="footer-note">الناشر الرسمي في إندونيسيا.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2L28 9v14l-12 7L4 23V9l12-7Z" stroke="currentColor" strokeWidth="1.5" />
                <path d="M16 7v18M7 11.5 16 16l9-4.5M7 20.5 16 16l9 4.5" stroke="currentColor" strokeWidth="1.2" opacity=".7" />
                <circle cx="16" cy="16" r="2" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-name">
              <strong>CV. Atanah Graha Baru</strong>
              <small>Penerbit Buku Pendidikan</small>
            </span>
          </div>
          <p>
            Penerbit resmi di Indonesia untuk buku pelajaran bahasa Arab{" "}
            <em>Al Arabiyah Baina Yadai Auladina</em>.
          </p>
        </div>

        <div className="footer-links">
          <p className="footer-head">Menu</p>
          <Link href="/">Beranda</Link>
          <Link href="/tentang">Tentang</Link>
          <Link href="/#katalog">Katalog</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#kontak">Kontak</Link>
        </div>

        <div className="footer-links">
          <p className="footer-head">Buku</p>
          <span>Al Arabiyah Baina Yadai Auladina</span>
          <span className="footer-ar" lang="ar" dir="rtl">
            العربية بين يدي أولادنا
          </span>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>&copy; {year} CV. Atanah Graha Baru. Hak cipta dilindungi.</p>
        <p className="footer-note">Penerbit resmi Indonesia.</p>
      </div>
    </footer>
  );
}

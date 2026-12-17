import CatalogSection from "@/components/CatalogSection";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "CV. Atanah Graha Baru – Penerbit Resmi Al Arabiyah Baina Yadai Auladina",
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero" id="beranda">
        <div className="hero-pattern" aria-hidden="true"></div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>Penerbit Resmi di Indonesia</p>
            <h1>Belajar bahasa Arab dengan <span className="accent">pegangan yang tepat.</span></h1>
            <p className="lead">
              CV. Atanah Graha Baru menghadirkan <em>Al Arabiyah Baina Yadai Auladina</em> &mdash; buku
              pelajaran bahasa Arab yang membantu anak belajar langkah demi langkah, dari dasar sampai mahir.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#katalog">Lihat buku</a>
              <a className="btn btn-ghost" href="#kontak">Tanya pemesanan</a>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <span className="trust-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="m6.5 10 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>Penerbit resmi Indonesia</span>
              </div>
              <div className="trust-item">
                <span className="trust-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="m6.5 10 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>Fokus pendidikan bahasa Arab</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="book-card book-card-photo">
              <div className="book-cover-wrap">
                <img
                  src="/images/cover-buku-1-1.jpg"
                  alt="Cover buku Al Arabiyah Baina Yadai Auladina"
                  className="book-cover"
                  width={600}
                  height={850}
                />
              </div>
              <div className="book-bottom">
                <span className="book-publisher">CV. Atanah Graha Baru</span>
                <span className="book-badge">Edisi Resmi</span>
              </div>
            </div>
            <div className="floating-note" aria-hidden="true">
              <span className="floating-ar" lang="ar" dir="rtl">أ</span>
              <span>Mudah dipelajari</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang */}
      <section className="section" id="tentang">
        <div className="wrap about-grid">
          <div className="about-visual">
            <div className="about-frame">
              <div className="about-pattern" aria-hidden="true">
                <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" fill="none">
                  <defs>
                    <pattern id="g" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
                      <path d="M32 4 60 32 32 60 4 32Z" stroke="#1f6a5a" strokeWidth="0.8" opacity=".35"/>
                      <circle cx="32" cy="32" r="4" stroke="#c49a5a" strokeWidth="0.8" opacity=".5"/>
                    </pattern>
                  </defs>
                  <rect width="320" height="320" fill="url(#g)"/>
                  <circle cx="160" cy="160" r="90" stroke="#1f6a5a" strokeWidth="1" opacity=".25"/>
                  <circle cx="160" cy="160" r="60" stroke="#c49a5a" strokeWidth="1" opacity=".35"/>
                  <text x="160" y="172" textAnchor="middle" fontFamily="Amiri, serif" fontSize="72" fill="#1f6a5a" opacity=".18">&#1593;</text>
                </svg>
              </div>
              <div className="about-quote">
                <p className="about-quote-ar" lang="ar" dir="rtl">العربية بين يدي أولادنا</p>
                <p>Bahasa Arab, dekat di tangan anak-anak kita.</p>
              </div>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>Tentang Kami</p>
            <h2>Mitra terpercaya untuk pendidikan bahasa Arab.</h2>
            <p>
              CV. Atanah Graha Baru adalah perusahaan penerbit di Indonesia yang berfokus menghadirkan bahan
              ajar bahasa Arab berkualitas untuk sekolah, lembaga pendidikan, dan keluarga.
            </p>
            <p>
              Kami merupakan <strong>penerbit resmi di Indonesia</strong> untuk buku{" "}
              <em>Al Arabiyah Baina Yadai Auladina</em> &mdash; sebuah kurikulum bahasa Arab yang disusun
              secara bertahap agar mudah diikuti oleh pelajar.
            </p>
            <div className="about-points">
              <div className="point">
                <span className="point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3 20 7v5c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4Z"/><path d="m9 12 2 2 4-5"/></svg>
                </span>
                <div>
                  <strong>Resmi &amp; terpercaya</strong>
                  <span>Penerbit resmi untuk wilayah Indonesia.</span>
                </div>
              </div>
              <div className="point">
                <span className="point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>
                </span>
                <div>
                  <strong>Fokus pada pendidikan</strong>
                  <span>Buku ajar yang mendukung proses belajar yang terarah.</span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "28px" }}>
              <a className="btn btn-ghost" href="/tentang">Selengkapnya tentang kami</a>
            </div>
          </div>
        </div>
      </section>

      {/* Buku */}
      <section className="section section-soft" id="katalog">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line"></span>Buku Kami<span className="eyebrow-line"></span></p>
            <h2>Al Arabiyah Baina Yadai Auladina</h2>
            <p className="section-lead">
              Kurikulum bahasa Arab berjudul{" "}
              <span lang="ar" dir="rtl" className="ar-inline">العربية بين يدي أولادنا</span> &mdash; "Bahasa Arab di Tangan
              Anak-Anak Kita" &mdash; disusun untuk membantu pelajar mengenal, memahami, dan menggunakan bahasa Arab
              secara bertahap.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 6h6a3 3 0 0 1 3 3v10a2 2 0 0 0-2-2H4V6Z"/><path d="M20 6h-6a3 3 0 0 0-3 3v10a2 2 0 0 1 2-2h7V6Z"/></svg>
              </div>
              <h3>Belajar bertahap</h3>
              <p>Materi disusun dari dasar ke tingkat berikutnya, sehingga pelajar tidak melompat terlalu jauh.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="3.5"/><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/></svg>
              </div>
              <h3>Ramah untuk anak</h3>
              <p>Pendekatan yang sesuai untuk pelajar muda, dengan alur yang jelas dan mudah diikuti.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3 20 7v5c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4Z"/><path d="m9 12 2 2 4-5"/></svg>
              </div>
              <h3>Terjangkau di Indonesia</h3>
              <p>Tersedia melalui penerbit resmi di Indonesia, sehingga sekolah dan orang tua lebih mudah mendapatkannya.</p>
            </article>
          </div>

          {/* Catalog */}
          <CatalogSection />
        </div>
      </section>

      {/* Keunggulan */}
      <section className="section" id="keunggulan">
        <div className="wrap">
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line"></span>Mengapa Memilih Kami<span className="eyebrow-line"></span></p>
            <h2>Diterbitkan dengan niat baik untuk pendidikan.</h2>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <span className="why-num">01</span>
              <h3>Penerbit resmi</h3>
              <p>Kami adalah penerbit resmi <em>Al Arabiyah Baina Yadai Auladina</em> di Indonesia, sehingga Anda mendapatkan buku yang asli dan tepat.</p>
            </div>
            <div className="why-card">
              <span className="why-num">02</span>
              <h3>Mudah dihubungi</h3>
              <p>Kami melayani pertanyaan dari sekolah, lembaga, maupun perorangan dengan ramah dan jelas.</p>
            </div>
            <div className="why-card">
              <span className="why-num">03</span>
              <h3>Untuk generasi penerus</h3>
              <p>Kami percaya bahasa Arab membuka pintu ilmu dan nilai. Setiap buku kami hadir untuk mendukung itu.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kontak */}
      <section className="section section-contact" id="kontak">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>Hubungi Kami</p>
            <h2>Ingin memesan atau bertanya?</h2>
            <p>
              Hubungi kami untuk informasi ketersediaan, pemesanan untuk sekolah atau lembaga, maupun pertanyaan
              lain seputar buku <em>Al Arabiyah Baina Yadai Auladina</em>.
            </p>
            <div className="contact-cards">
              <div className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div><strong>Alamat</strong><span>[Isi alamat lengkap di sini]</span></div>
              </div>
              <div className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>
                </span>
                <div><strong>Telepon / WhatsApp</strong><span>[Isi nomor telepon di sini]</span></div>
              </div>
              <div className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>
                </span>
                <div><strong>Email</strong><span>[Isi email di sini]</span></div>
              </div>
            </div>
          </div>
          <div className="contact-form-wrap">
            <ContactForm lang="id" />
          </div>
        </div>
      </section>
    </>
  );
}

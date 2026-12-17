import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Tentang Kami",
  description:
    "CV. Atanah Graha Baru adalah penerbit resmi di Indonesia untuk buku pelajaran bahasa Arab Al Arabiyah Baina Yadai Auladina.",
};

export default function TentangPage() {
  return (
    <>
      {/* Hero */}
      <div className="tentang-hero">
        <div className="wrap" style={{ maxWidth: "720px" }}>
          <p className="eyebrow"><span className="eyebrow-line"></span>Tentang Kami</p>
          <h1
            style={{
              fontSize: "clamp(32px, 4.5vw, 52px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#182623",
              lineHeight: 1.15,
              marginBottom: "20px",
            }}
          >
            Mitra terpercaya untuk pendidikan bahasa Arab di Indonesia.
          </h1>
          <p style={{ fontSize: "18px", color: "var(--ink-muted)", lineHeight: 1.85 }}>
            CV. Atanah Graha Baru hadir untuk memastikan buku pelajaran bahasa Arab berkualitas dapat
            dijangkau oleh sekolah, lembaga, dan keluarga di seluruh Indonesia.
          </p>
        </div>
      </div>

      <div className="tentang-content">
        <div className="wrap tentang-grid">
          {/* Visual kiri */}
          <div>
            <div className="tentang-quote-box">
              <div className="about-pattern" aria-hidden="true">
                <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" fill="none">
                  <defs>
                    <pattern id="g2" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
                      <path d="M32 4 60 32 32 60 4 32Z" stroke="#1f6a5a" strokeWidth="0.8" opacity=".35" />
                      <circle cx="32" cy="32" r="4" stroke="#c49a5a" strokeWidth="0.8" opacity=".5" />
                    </pattern>
                  </defs>
                  <rect width="320" height="320" fill="url(#g2)" />
                  <circle cx="160" cy="160" r="90" stroke="#1f6a5a" strokeWidth="1" opacity=".25" />
                  <circle cx="160" cy="160" r="60" stroke="#c49a5a" strokeWidth="1" opacity=".35" />
                  <text x="160" y="172" textAnchor="middle" fontFamily="Amiri, serif" fontSize="72" fill="#1f6a5a" opacity=".18">&#1593;</text>
                </svg>
              </div>
              <div className="about-quote">
                <p className="about-quote-ar" lang="ar" dir="rtl">العربية بين يدي أولادنا</p>
                <p>Bahasa Arab, dekat di tangan anak-anak kita.</p>
              </div>
            </div>
          </div>

          {/* Konten kanan */}
          <div>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 700, color: "#182623", letterSpacing: "-0.02em", marginBottom: "20px" }}>
              Siapa Kami?
            </h2>
            <p style={{ fontSize: "17px", color: "var(--ink-muted)", lineHeight: 1.9, marginBottom: "16px" }}>
              CV. Atanah Graha Baru adalah perusahaan penerbit buku pendidikan yang berbasis di Indonesia.
              Kami berfokus pada pengadaan dan distribusi bahan ajar bahasa Arab untuk berbagai tingkat
              pendidikan.
            </p>
            <p style={{ fontSize: "17px", color: "var(--ink-muted)", lineHeight: 1.9, marginBottom: "16px" }}>
              Kami merupakan <strong style={{ color: "var(--ink)" }}>penerbit resmi di Indonesia</strong> untuk
              buku <em>Al Arabiyah Baina Yadai Auladina</em> (العربية بين يدي أولادنا) &mdash; kurikulum bahasa
              Arab yang disusun oleh Dr. Abdurrahman bin Ibrahim Al-Fauzan dan Dr. Muhammad bin Abdurrahman
              Alu Syaikh.
            </p>
            <p style={{ fontSize: "17px", color: "var(--ink-muted)", lineHeight: 1.9, marginBottom: "32px" }}>
              Sejak berdiri, kami berkomitmen memastikan buku ini tersedia dan mudah dijangkau oleh sekolah
              Islam, madrasah, pesantren, dan keluarga di seluruh Indonesia.
            </p>

            <h2 style={{ fontSize: "clamp(22px, 2.8vw, 30px)", fontWeight: 700, color: "#182623", letterSpacing: "-0.02em", marginBottom: "20px" }}>
              Nilai yang Kami Pegang
            </h2>
            <div className="tentang-values">
              <div className="tentang-value-card">
                <h3>Amanah</h3>
                <p>Kami bertanggung jawab memastikan setiap buku yang sampai ke tangan pelajar adalah produk asli dan berkualitas.</p>
              </div>
              <div className="tentang-value-card">
                <h3>Ilmu</h3>
                <p>Kami percaya bahasa Arab adalah pintu menuju ilmu yang luas. Setiap buku yang kami hadirkan mendukung perjalanan belajar itu.</p>
              </div>
              <div className="tentang-value-card">
                <h3>Keterjangkauan</h3>
                <p>Kami berupaya memastikan harga dan ketersediaan buku ini terjangkau untuk semua kalangan di Indonesia.</p>
              </div>
              <div className="tentang-value-card">
                <h3>Pelayanan</h3>
                <p>Kami melayani sekolah, lembaga, maupun perorangan dengan komunikasi yang ramah dan transparan.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tentang buku */}
        <div className="wrap" style={{ marginTop: "72px" }}>
          <div
            style={{
              background: "var(--white)",
              border: "1px solid var(--line)",
              borderRadius: "20px",
              padding: "44px",
              boxShadow: "var(--shadow)",
            }}
          >
            <div style={{ maxWidth: "680px", marginBottom: "32px" }}>
              <p className="eyebrow"><span className="eyebrow-line"></span>Buku yang Kami Terbitkan</p>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700, color: "#182623", letterSpacing: "-0.02em", margin: "12px 0 16px" }}>
                Al Arabiyah Baina Yadai Auladina
              </h2>
              <p style={{ fontSize: "17px", color: "var(--ink-muted)", lineHeight: 1.85 }}>
                Kurikulum 12 jilid ini dirancang untuk membangun kemampuan bahasa Arab secara menyeluruh —
                membaca, menulis, mendengar, dan berbicara — dengan susunan yang rapi dari jilid ke jilid.
              </p>
            </div>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <a className="btn" href="/#katalog">Lihat Katalog 12 Jilid</a>
              <a className="btn btn-ghost" href="https://kids.arabicforall.net" target="_blank" rel="noopener noreferrer">
                Audio Pendukung
              </a>
            </div>
          </div>
        </div>

        {/* Kontak */}
        <div className="wrap tentang-contact" id="kontak">
          <div className="contact-grid">
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-line"></span>Hubungi Kami</p>
              <h2>Ada pertanyaan?</h2>
              <p>
                Hubungi kami untuk informasi lebih lanjut tentang perusahaan, kemitraan, atau pemesanan buku.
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
              </div>
            </div>
            <div className="contact-form-wrap">
              <ContactForm lang="id" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

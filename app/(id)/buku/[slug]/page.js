import { notFound } from "next/navigation";
import Link from "next/link";
import books from "@/data/books";
import ContactForm from "@/components/ContactForm";

export async function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug);
  if (!book) return {};
  return {
    title: `Al Arabiyah Baina Yadai Auladina — Jilid ${book.vol}`,
    description: book.theme,
  };
}

export default async function BookDetailPage({ params }) {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug);
  if (!book) notFound();

  const idx = books.indexOf(book);
  const prev = idx > 0 ? books[idx - 1] : null;
  const next = idx < books.length - 1 ? books[idx + 1] : null;

  const prefill = `Saya ingin menanyakan ketersediaan dan pemesanan buku Al Arabiyah Baina Yadai Auladina — Jilid ${book.vol} (${book.levelLabel}).`;

  return (
    <>
      <div className="book-detail-hero">
        <div className="wrap">
          <Link href="/#katalog" className="post-back">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Kembali ke Katalog
          </Link>

          <div className="book-detail-grid">
            <div className="book-detail-cover-wrap">
              <div className="book-detail-cover-frame">
                <img
                  src={`/images/${book.file}`}
                  alt={`Cover Al Arabiyah Baina Yadai Auladina Jilid ${book.vol}`}
                  className="book-detail-cover"
                  width={500}
                  height={700}
                />
              </div>
              <div className="book-detail-badge">
                <span className="book-badge">Edisi Resmi</span>
              </div>
            </div>

            <div className="book-detail-info">
              <div className="book-detail-nav">
                <span className="book-detail-level">{book.levelLabel}</span>
                <span className="book-detail-vol" lang="ar" dir="rtl">الجزء {book.arVol}</span>
                <span style={{ fontSize: "13px", color: "#8a9690" }}>Jilid {book.vol} dari 12</span>
              </div>

              <h1 className="book-detail-title">
                Al Arabiyah Baina Yadai Auladina — Jilid {book.vol}
              </h1>
              <span className="book-detail-ar" lang="ar" dir="rtl">العربية بين يدي أولادنا</span>

              <p className="book-detail-theme">{book.theme}</p>
              <p className="book-detail-desc">{book.description}</p>

              <div className="book-detail-topics">
                <h3>Topik yang dipelajari</h3>
                <ul>
                  {book.topics.map((topic, i) => (
                    <li key={i}>
                      <span className="book-detail-topic-dot">&#10003;</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="book-detail-meta">
                <strong>Penerbit Resmi:</strong> CV. Atanah Graha Baru<br />
                <strong>Penyusun:</strong> Dr. Abdurrahman bin Ibrahim Al-Fauzan &amp; Dr. Muhammad bin
                Abdurrahman Alu Syaikh<br />
                <strong>Audio Pendukung:</strong>{" "}
                <a href={book.audioUrl} target="_blank" rel="noopener noreferrer">
                  kids.arabicforall.net
                </a>
              </div>

              <div className="book-detail-actions">
                <a className="btn" href="#tanya-jilid">Tanya ketersediaan jilid ini</a>
                <Link href="/#katalog" className="btn btn-ghost">Lihat jilid lain</Link>
              </div>
            </div>
          </div>

          <div className="book-detail-pagination">
            {prev ? (
              <Link href={`/buku/${prev.slug}`}>
                <span className="pag-label">← Jilid sebelumnya</span>
                <span className="pag-title">Jilid {prev.vol} — {prev.levelLabel}</span>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/buku/${next.slug}`} style={{ textAlign: "right", marginLeft: "auto" }}>
                <span className="pag-label">Jilid berikutnya →</span>
                <span className="pag-title">Jilid {next.vol} — {next.levelLabel}</span>
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>

      <section className="section section-contact" id="tanya-jilid">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>Hubungi Kami</p>
            <h2>Tanya ketersediaan Jilid {book.vol}</h2>
            <p>
              Isi formulir ini dan kami akan membantu Anda mendapatkan{" "}
              <em>Al Arabiyah Baina Yadai Auladina</em> Jilid {book.vol}.
            </p>
          </div>
          <div className="contact-form-wrap">
            <ContactForm prefillPesan={prefill} lang="id" />
          </div>
        </div>
      </section>
    </>
  );
}

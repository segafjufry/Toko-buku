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
    title: `العربية بين يدي أولادنا — الجزء ${book.arVol}`,
    description: book.themeAr,
  };
}

export default async function BookDetailPageAr({ params }) {
  const { slug } = await params;
  const book = books.find((b) => b.slug === slug);
  if (!book) notFound();

  const idx = books.indexOf(book);
  // في العربية (RTL): "السابق" = jilid bernomor lebih kecil (idx-1), "التالي" = lebih besar (idx+1)
  const prevBook = idx > 0 ? books[idx - 1] : null;
  const nextBook = idx < books.length - 1 ? books[idx + 1] : null;

  const prefill = `السلام عليكم، أود الاستفسار عن توفّر وطلب كتاب العربية بين يدي أولادنا — الجزء ${book.arVol} (${book.levelLabelAr}).`;

  return (
    <div dir="rtl" lang="ar">
      <div className="book-detail-hero">
        <div className="wrap">
          <Link href="/ar#الكتالوج" className="post-back">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: "scaleX(-1)" }}>
              <path d="m15 18-6-6 6-6" />
            </svg>
            العودة إلى الكتالوج
          </Link>

          <div className="book-detail-grid">
            <div className="book-detail-cover-wrap">
              <div className="book-detail-cover-frame">
                <img
                  src={`/images/${book.file}`}
                  alt={`غلاف العربية بين يدي أولادنا الجزء ${book.arVol}`}
                  className="book-detail-cover"
                  width={500}
                  height={700}
                />
              </div>
              <div className="book-detail-badge">
                <span className="book-badge">الطبعة الرسمية</span>
              </div>
            </div>

            <div className="book-detail-info">
              <div className="book-detail-nav">
                <span className="book-detail-level">{book.levelLabelAr}</span>
                <span className="book-detail-vol" lang="ar" dir="rtl">الجزء {book.arVol}</span>
                <span style={{ fontSize: "13px", color: "#8a9690" }}>الجزء {book.arVol} من ١٢</span>
              </div>

              <h1 className="book-detail-title" style={{ fontFamily: '"Amiri", serif' }}>
                العربية بين يدي أولادنا — الجزء {book.arVol}
              </h1>
              <span className="book-detail-ar" lang="ar" dir="rtl">العربية بين يدي أولادنا</span>

              <p className="book-detail-theme">{book.themeAr}</p>
              <p className="book-detail-desc">{book.descriptionAr}</p>

              <div className="book-detail-topics">
                <h3>الموضوعات التي ستتعلمها</h3>
                <ul>
                  {book.topicsAr.map((topic, i) => (
                    <li key={i}>
                      <span className="book-detail-topic-dot">&#10003;</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="book-detail-meta">
                <strong>الناشر الرسمي:</strong> CV. Atanah Graha Baru<br />
                <strong>المؤلفان:</strong> د. عبد الرحمن بن إبراهيم الفوزان و د. محمد بن عبد الرحمن آل الشيخ<br />
                <strong>الملفات الصوتية:</strong>{" "}
                <a href={book.audioUrl} target="_blank" rel="noopener noreferrer">
                  kids.arabicforall.net
                </a>
              </div>

              <div className="book-detail-actions">
                <a className="btn" href="#استفسار-الجزء">استفسر عن هذا الجزء</a>
                <Link href="/ar#الكتالوج" className="btn btn-ghost">عرض الأجزاء الأخرى</Link>
              </div>
            </div>
          </div>

          {/* التنقل بين الأجزاء — في RTL: السابق على اليمين، التالي على اليسار */}
          <div className="book-detail-pagination">
            {prevBook ? (
              <Link href={`/ar/buku/${prevBook.slug}`}>
                <span className="pag-label">← الجزء السابق</span>
                <span className="pag-title">الجزء {prevBook.arVol} — {prevBook.levelLabelAr}</span>
              </Link>
            ) : <div />}
            {nextBook ? (
              <Link href={`/ar/buku/${nextBook.slug}`} style={{ textAlign: "left", marginRight: "auto" }}>
                <span className="pag-label">الجزء التالي →</span>
                <span className="pag-title">الجزء {nextBook.arVol} — {nextBook.levelLabelAr}</span>
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>

      {/* نموذج الاستفسار */}
      <section className="section section-contact" id="استفسار-الجزء">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>تواصل معنا</p>
            <h2>استفسر عن الجزء {book.arVol}</h2>
            <p>
              أكمل النموذج وسنساعدك في الحصول على{" "}
              <em>العربية بين يدي أولادنا</em> الجزء {book.arVol}.
            </p>
          </div>
          <div className="contact-form-wrap">
            <ContactForm prefillPesan={prefill} lang="ar" />
          </div>
        </div>
      </section>
    </div>
  );
}

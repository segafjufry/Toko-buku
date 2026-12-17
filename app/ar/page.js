import CatalogSection from "@/components/CatalogSection";
import ContactForm from "@/components/ContactForm";

export default function HomePageAr() {
  return (
    <div dir="rtl" lang="ar">
      {/* Hero */}
      <section className="hero" id="الرئيسية">
        <div className="hero-pattern" aria-hidden="true"></div>
        <div className="wrap hero-grid" style={{ direction: "rtl" }}>
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>الناشر الرسمي في إندونيسيا</p>
            <h1 style={{ fontFamily: '"Amiri", serif', lineHeight: 1.4 }}>
              تعلّم العربية بـ<span className="accent">المنهج الصحيح.</span>
            </h1>
            <p className="lead">
              تُقدّم <strong>CV. Atanah Graha Baru</strong> سلسلة{" "}
              <em>العربية بين يدي أولادنا</em> — منهجًا متكاملًا لتعليم اللغة العربية
              يُرافق الطفل خطوةً بخطوة من المستوى الأول حتى الإتقان.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#الكتالوج">عرض الكتب</a>
              <a className="btn btn-ghost" href="#اتصل">استفسر عن الطلب</a>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <span className="trust-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="m6.5 10 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>الناشر الرسمي في إندونيسيا</span>
              </div>
              <div className="trust-item">
                <span className="trust-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="m6.5 10 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>متخصصون في تعليم اللغة العربية</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="book-card book-card-photo">
              <div className="book-cover-wrap">
                <img
                  src="/images/cover-buku-1-1.jpg"
                  alt="غلاف كتاب العربية بين يدي أولادنا"
                  className="book-cover"
                  width={600}
                  height={850}
                />
              </div>
              <div className="book-bottom">
                <span className="book-publisher">CV. Atanah Graha Baru</span>
                <span className="book-badge">الطبعة الرسمية</span>
              </div>
            </div>
            <div className="floating-note" aria-hidden="true">
              <span className="floating-ar" lang="ar" dir="rtl">أ</span>
              <span>سهل التعلّم</span>
            </div>
          </div>
        </div>
      </section>

      {/* عن الشركة */}
      <section className="section" id="حول">
        <div className="wrap about-grid" style={{ direction: "rtl" }}>
          <div className="about-visual">
            <div className="about-frame">
              <div className="about-pattern" aria-hidden="true">
                <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" fill="none">
                  <defs>
                    <pattern id="g-ar" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
                      <path d="M32 4 60 32 32 60 4 32Z" stroke="#1f6a5a" strokeWidth="0.8" opacity=".35"/>
                      <circle cx="32" cy="32" r="4" stroke="#c49a5a" strokeWidth="0.8" opacity=".5"/>
                    </pattern>
                  </defs>
                  <rect width="320" height="320" fill="url(#g-ar)"/>
                  <circle cx="160" cy="160" r="90" stroke="#1f6a5a" strokeWidth="1" opacity=".25"/>
                  <circle cx="160" cy="160" r="60" stroke="#c49a5a" strokeWidth="1" opacity=".35"/>
                  <text x="160" y="172" textAnchor="middle" fontFamily="Amiri, serif" fontSize="72" fill="#1f6a5a" opacity=".18">ع</text>
                </svg>
              </div>
              <div className="about-quote">
                <p className="about-quote-ar" lang="ar" dir="rtl">العربية بين يدي أولادنا</p>
                <p>اللغة العربية، قريبةٌ في أيدي أطفالنا.</p>
              </div>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>من نحن</p>
            <h2>شريككم الموثوق في تعليم اللغة العربية.</h2>
            <p>
              <strong>CV. Atanah Graha Baru</strong> شركة نشر إندونيسية متخصصة في توفير مواد تعليمية
              عربية عالية الجودة للمدارس والمؤسسات التعليمية والأسر.
            </p>
            <p>
              نحن <strong>الناشر الرسمي في إندونيسيا</strong> لسلسلة{" "}
              <em>العربية بين يدي أولادنا</em> — المنهج العربي المتدرّج المُصمَّم
              لمساعدة المتعلمين على اكتساب اللغة بأسلوب ممنهج وميسّر.
            </p>
            <div className="about-points">
              <div className="point">
                <span className="point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3 20 7v5c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4Z"/><path d="m9 12 2 2 4-5"/></svg>
                </span>
                <div>
                  <strong>رسمي وموثوق</strong>
                  <span>الناشر الرسمي المعتمد لإندونيسيا.</span>
                </div>
              </div>
              <div className="point">
                <span className="point-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>
                </span>
                <div>
                  <strong>تعليم متخصص</strong>
                  <span>كتب مدرسية تدعم مسار التعلم المنظّم.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* الكتب */}
      <section className="section section-soft" id="الكتالوج">
        <div className="wrap" style={{ direction: "rtl" }}>
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line"></span>كتبنا<span className="eyebrow-line"></span></p>
            <h2 style={{ fontFamily: '"Amiri", serif' }}>العربية بين يدي أولادنا</h2>
            <p className="section-lead">
              سلسلة <span lang="ar" dir="rtl" className="ar-inline">العربية بين يدي أولادنا</span> — منهجٌ
              عربي شامل مُرتَّب ترتيبًا تدريجيًا ليُعين المتعلمين على معرفة اللغة العربية وفهمها
              واستخدامها بشكل صحيح.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 6h6a3 3 0 0 1 3 3v10a2 2 0 0 0-2-2H4V6Z"/><path d="M20 6h-6a3 3 0 0 0-3 3v10a2 2 0 0 1 2-2h7V6Z"/></svg>
              </div>
              <h3>تعلّم تدريجي</h3>
              <p>المحتوى مُرتَّب من الأساس إلى المتقدم بحيث لا يقفز المتعلم بعيدًا.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="3.5"/><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/></svg>
              </div>
              <h3>مناسب للأطفال</h3>
              <p>أسلوب ملائم للمتعلمين الصغار بتسلسل واضح وسهل الاتباع.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3 20 7v5c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4Z"/><path d="m9 12 2 2 4-5"/></svg>
              </div>
              <h3>متاح في إندونيسيا</h3>
              <p>متوفر عبر الناشر الرسمي في إندونيسيا ليسهل على المدارس والأسر الحصول عليه.</p>
            </article>
          </div>

          {/* Catalog */}
          <CatalogSection lang="ar" />
        </div>
      </section>

      {/* لماذا نحن */}
      <section className="section" id="لماذا">
        <div className="wrap" style={{ direction: "rtl" }}>
          <div className="section-head section-head-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line"></span>لماذا تختارنا<span className="eyebrow-line"></span></p>
            <h2>نشرٌ بنيّة صادقة لخدمة التعليم.</h2>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <span className="why-num">٠١</span>
              <h3>الناشر الرسمي</h3>
              <p>نحن الناشر الرسمي لـ<em>العربية بين يدي أولادنا</em> في إندونيسيا، فتحصل على الكتاب الأصيل الصحيح.</p>
            </div>
            <div className="why-card">
              <span className="why-num">٠٢</span>
              <h3>سهولة التواصل</h3>
              <p>نُرحّب باستفسارات المدارس والمؤسسات والأفراد بأسلوب واضح وودّي.</p>
            </div>
            <div className="why-card">
              <span className="why-num">٠٣</span>
              <h3>للأجيال القادمة</h3>
              <p>نؤمن أن اللغة العربية تفتح أبواب العلم والقيم. كل كتاب نُصدره يدعم هذه الرسالة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* اتصل بنا */}
      <section className="section section-contact" id="اتصل">
        <div className="wrap contact-grid" style={{ direction: "rtl" }}>
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>تواصل معنا</p>
            <h2>هل تريد الطلب أو الاستفسار؟</h2>
            <p>
              تواصل معنا للاستفسار عن توفّر الكتب وطلبياتها للمدارس والمؤسسات،
              أو لأي سؤال يخص سلسلة <em>العربية بين يدي أولادنا</em>.
            </p>
            <div className="contact-cards">
              <div className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div><strong>العنوان</strong><span>[أدخل العنوان الكامل هنا]</span></div>
              </div>
              <div className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>
                </span>
                <div><strong>هاتف / واتساب</strong><span>[أدخل رقم الهاتف هنا]</span></div>
              </div>
              <div className="contact-card">
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>
                </span>
                <div><strong>البريد الإلكتروني</strong><span>[أدخل البريد الإلكتروني هنا]</span></div>
              </div>
            </div>
          </div>
          <div className="contact-form-wrap">
            <ContactForm lang="ar" />
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata = {
  title: "Blog",
  description: "Artikel, panduan, dan tips seputar pembelajaran bahasa Arab dari CV. Atanah Graha Baru.",
};

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <div className="blog-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="eyebrow-line"></span>Blog</p>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#182623", marginBottom: "12px" }}>
            Artikel &amp; Panduan
          </h1>
          <p style={{ fontSize: "17px", color: "var(--ink-muted)", maxWidth: "560px", lineHeight: 1.8 }}>
            Tips belajar bahasa Arab, panduan penggunaan buku, dan wawasan seputar pendidikan bahasa Arab untuk anak.
          </p>
        </div>
      </div>

      <div className="wrap" style={{ paddingTop: "52px", paddingBottom: "80px" }}>
        {posts.length === 0 ? (
          <p style={{ color: "var(--ink-muted)", textAlign: "center", padding: "40px 0" }}>
            Belum ada artikel. Tambahkan file <code>.mdx</code> di folder <code>data/blog/</code>.
          </p>
        ) : (
          <div className="blog-grid">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card" style={{ textDecoration: "none" }}>
                {post.cover && (
                  <div className="blog-card-cover">
                    <img src={post.cover} alt={post.title} />
                  </div>
                )}
                <div className="blog-card-body">
                  {post.category && <span className="blog-category">{post.category}</span>}
                  <h2 className="blog-title">{post.title}</h2>
                  {post.excerpt && <p className="blog-excerpt">{post.excerpt}</p>}
                  <span className="blog-read-more">
                    Baca selengkapnya
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                  <span className="blog-date">{formatDate(post.date)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

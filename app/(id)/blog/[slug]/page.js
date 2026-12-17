import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <div className="post-hero">
        <div className="wrap" style={{ maxWidth: "760px" }}>
          <Link href="/blog" className="post-back">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Kembali ke Blog
          </Link>
          <div className="post-meta">
            {post.category && <span className="post-category">{post.category}</span>}
            <span className="post-date">{formatDate(post.date)}</span>
          </div>
          <h1 className="post-title">{post.title}</h1>
          {post.excerpt && <p className="post-excerpt">{post.excerpt}</p>}
        </div>
      </div>

      <div className="post-wrap">
        {post.cover && (
          <img
            src={post.cover}
            alt={post.title}
            className="post-cover"
            width={760}
            height={400}
            style={{ aspectRatio: "19/10", objectFit: "cover" }}
          />
        )}
        <article className="post-content">
          <MDXRemote source={post.content} />
        </article>

        <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <Link href="/blog" className="btn btn-ghost" style={{ fontSize: "14px", padding: "12px 20px" }}>
            ← Semua artikel
          </Link>
          <Link href="/#kontak" className="btn" style={{ fontSize: "14px", padding: "12px 20px" }}>
            Tanya pemesanan buku
          </Link>
        </div>
      </div>
    </>
  );
}

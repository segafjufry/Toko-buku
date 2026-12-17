import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostsAr, getPostBySlugAr } from "@/lib/blog";

export async function generateStaticParams() {
  const posts = getAllPostsAr();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlugAr(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPageAr({ params }) {
  const { slug } = await params;
  const post = getPostBySlugAr(slug);
  if (!post) notFound();

  return (
    <div dir="rtl" lang="ar">
      <div className="post-hero">
        <div className="wrap" style={{ maxWidth: "760px" }}>
          <Link href="/ar/blog" className="post-back">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: "scaleX(-1)" }}>
              <path d="m15 18-6-6 6-6" />
            </svg>
            العودة إلى المدونة
          </Link>
          <div className="post-meta">
            {post.category && <span className="post-category">{post.category}</span>}
            <span className="post-date">{formatDate(post.date)}</span>
          </div>
          <h1 className="post-title" style={{ fontFamily: '"Amiri", serif' }}>{post.title}</h1>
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
        <article className="post-content" style={{ fontFamily: '"Amiri", serif', fontSize: "19px" }}>
          <MDXRemote source={post.content} />
        </article>

        <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <Link href="/ar/blog" className="btn btn-ghost" style={{ fontSize: "14px", padding: "12px 20px" }}>
            جميع المقالات ←
          </Link>
          <Link href="/ar#اتصل" className="btn" style={{ fontSize: "14px", padding: "12px 20px" }}>
            استفسر عن طلب الكتاب
          </Link>
        </div>
      </div>
    </div>
  );
}

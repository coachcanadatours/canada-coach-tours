import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, User, CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog & Travel Guides", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildArticleSchema({
      title: post.title,
      description: post.metaDescription,
      urlPath: `/blog/${post.slug}`,
      image: post.image,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      authorName: post.author.name,
    }),
  ];

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={schemas} />

      <article>
        {/* Header */}
        <header className="bg-navy-950 text-white py-12 sm:py-18">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} light />
            <span className="inline-block px-3 py-1 rounded-full bg-maple-600/20 border border-maple-500/40 text-maple-300 text-xs font-bold uppercase tracking-wider mb-4">
              {post.category}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
              {post.title}
            </h1>
            <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-maple-500" />
                <strong className="text-white">{post.author.name}</strong> — {post.author.role}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-sky-400" />
                {post.readingTime}
              </span>
              <span>Updated {post.updatedAt}</span>
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 sm:h-96 object-cover"
                />
              </div>

              {/* Key Takeaways Box */}
              <div className="rounded-2xl bg-sand-50 border border-slate-200 p-6 sm:p-7">
                <h2 className="font-display font-bold text-lg text-navy-900 mb-3">
                  Key Takeaways for Canadian Planners
                </h2>
                <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
                  {post.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-maple-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Sections */}
              <div className="space-y-8">
                {post.sections.map((section) => (
                  <section key={section.heading} className="space-y-3.5">
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-slate-700 leading-relaxed text-base">
                        {p}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 pt-1 pl-1">
                        {section.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-maple-600 mt-2.5 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Internal Silo Links */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display font-bold text-lg text-navy-900 mb-4">
                  Explore Related Coach Canada Tours Pages
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {post.relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sand-50 hover:bg-maple-50 border border-slate-200 text-sm font-semibold text-navy-900 hover:text-maple-600 transition-colors"
                    >
                      {link.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Conversion Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-2xl bg-navy-900 text-white p-6 sm:p-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-maple-500">
                    Free CAD Charter Estimate
                  </span>
                  <h3 className="font-display font-bold text-2xl leading-snug">
                    Planning This Trip for Your Group?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Get an all-inclusive Canadian dollar quote tailored to your exact dates,
                    headcount, and pickup hub—with bilingual drivers available.
                  </p>
                  <Link
                    href="/quote"
                    className="w-full py-3.5 px-5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    Get a Free CAD Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="w-full py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-maple-500" />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-sand-50 p-6">
                  <h3 className="font-display font-bold text-base text-navy-900 mb-3">
                    More Canadian Travel Guides
                  </h3>
                  <ul className="space-y-3 text-sm">
                    {relatedPosts.map((rp) => (
                      <li key={rp.slug}>
                        <Link
                          href={`/blog/${rp.slug}`}
                          className="font-semibold text-navy-900 hover:text-maple-600 transition-colors block leading-snug"
                        >
                          {rp.title}
                        </Link>
                        <span className="text-xs text-slate-500">{rp.readingTime}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}

import Link from "next/link";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Canadian Charter Bus Blog & Travel Guides (2026 CAD Pricing & Itineraries)",
  description:
    "In-depth Canadian group travel guides: 2026 charter bus CAD price guide, wedding shuttle timelines, hockey team charters, winter safety standards & YYZ arrival checklists.",
  path: "/blog",
  keywords: [
    "charter bus cost Canada 2026",
    "Toronto to Niagara group guide",
    "Canadian winter coach bus safety",
    "hockey team charter bus Canada",
  ],
});

export default function BlogIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog & Travel Guides", path: "/blog" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Canadian Charter Bus Blog &amp; Group Travel Guides
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl">
            Expert 2026 CAD pricing breakdowns, winter motorcoach safety standards, school field
            trip checklists, and curated Canadian group itineraries.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {BLOG_CATEGORIES.map((category) => {
            const posts = BLOG_POSTS.filter((p) => p.category === category);
            return (
              <div key={category}>
                <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-slate-300/80">
                  <BookOpen className="w-6 h-6 text-maple-600" />
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
                    {category}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {posts.map((post) => (
                    <article
                      key={post.slug}
                      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
                    >
                      <div className="h-48 overflow-hidden relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy-950/85 text-white text-[11px] font-semibold">
                          {post.category}
                        </span>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="font-display font-bold text-lg text-navy-900 group-hover:text-maple-600 transition-colors leading-snug">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p className="text-sm text-slate-600 mt-3 line-clamp-3 flex-1">
                          {post.excerpt}
                        </p>
                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readingTime}
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="font-bold text-navy-900 group-hover:text-maple-600 inline-flex items-center gap-1"
                          >
                            Read Guide <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

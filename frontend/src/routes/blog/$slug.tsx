// @ts-nocheck
import React, { useMemo } from 'react';
import { createFileRoute, Link, notFound, redirect } from '@tanstack/react-router';
import { generateSEO, generateHreflangLinks } from '@/backend/features/seo';
import { blogPosts, blogAuthors } from '@/frontend/shared/data/blogs';
import { Navbar } from '@/frontend/core/Navbar';
import { FooterSection as Footer } from '@/frontend/core/Footer';
import { translations } from '@/frontend/core/i18n';
import { useLanguage } from '@/routes/__root';
import {
  Calendar,
  Clock,
  ChevronRight,
  User,
  Share2,
  Facebook,
  Instagram,
  Youtube,
  ArrowRight,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { AuthorProfile } from '@/frontend/shared/components/AuthorProfile';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
} from '@/backend/shared/blog-schema';
import { getCustomBlogBySlugFn } from '@/backend/features/custom-blogs';
import { LazyImage } from '@/frontend/shared/ui/lazy-image';

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    if (!params.slug || params.slug === '$slug' || params.slug === 'undefined' || params.slug === 'null') {
      throw redirect({ to: '/blog', statusCode: 301 });
    }
    if (params.slug === 'pune-to-ashtavinayak-tour-guide-route-map-itinerary') {
      throw redirect({ to: '/blog/ashtavinayak-darshan-from-pune', statusCode: 301 });
    }
    let customBlog = null;

    // 1. Check live custom blogs from database first so admin changes take immediate effect
    try {
      customBlog = await getCustomBlogBySlugFn({ data: { slug: params.slug } });
    } catch (err) {
      console.error("Failed to fetch custom blog by slug:", err);
    }

    // 2. Resolve static snapshot in blogs.ts
    const staticPost = blogPosts.find((p) => p.slug === params.slug);

    let post = null;
    if (customBlog && staticPost) {
      post = {
        ...staticPost,
        ...customBlog,
        // Ensure optimized meta if customBlog in database has older unoptimized long titles
        metaTitle:
          customBlog.metaTitle && customBlog.metaTitle.length <= 60
            ? customBlog.metaTitle
            : (staticPost.metaTitle || customBlog.metaTitle),
        metaDescription:
          customBlog.metaDescription && customBlog.metaDescription.length <= 160
            ? customBlog.metaDescription
            : (staticPost.metaDescription || customBlog.metaDescription),
        keywords:
          customBlog.keywords && customBlog.keywords.length > 0
            ? customBlog.keywords
            : staticPost.keywords,
        ogImageAlt: customBlog.ogImageAlt || staticPost.ogImageAlt,
      };
    } else if (customBlog) {
      post = customBlog;
    } else if (staticPost) {
      post = staticPost;
    }

    if (!post || post.isHidden) throw notFound();
    return { post };
  },
  pendingComponent: BlogPostSkeleton,
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const author = post.authorId ? blogAuthors[post.authorId] : undefined;

    return {
      meta: generateSEO({
        title: post.metaTitle || post.title,
        description: post.metaDescription || post.excerpt || post.title,
        canonicalUrl: `https://www.shailrajtravels.com/blog/${post.slug}`,
        type: "article",
        ogImage: post.ogImage || post.featuredImage,
        ogImageAlt: post.ogImageAlt || post.metaTitle || post.title,
        keywords: post.keywords && post.keywords.length > 0
          ? post.keywords
          : (post.tags && post.tags.length > 0 ? [post.focusKeyword, ...post.tags].filter(Boolean) as string[] : undefined),
      }),
      links: [
        { rel: "canonical", href: `https://www.shailrajtravels.com/blog/${post.slug}` },
        ...generateHreflangLinks(`https://www.shailrajtravels.com/blog/${post.slug}`),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            generateArticleSchema(
              {
                ...post,
                metaTitle: post.metaTitle || post.title,
                metaDescription: post.metaDescription || post.excerpt || post.title,
              },
              author?.name || post.authorName || "Shailraj Travels"
            )
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            generateBreadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Blog", url: "/blog" },
              { name: post.title, url: `/blog/${post.slug}` },
            ], post.slug),
          ),
        },
        post.faqs && post.faqs.length > 0
          ? {
              type: "application/ld+json",
              children: JSON.stringify(generateFAQSchema(post.faqs, post.slug)),
            }
          : undefined,
      ].filter(Boolean) as any[],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const { lang } = useLanguage();
  const t = translations[lang] || translations.en;
  const author = post.authorId ? blogAuthors[post.authorId] : undefined;
  const reviewer = post.reviewerId ? blogAuthors[post.reviewerId] : undefined;

  // Resolve related content
  const relatedArticles = useMemo(() => {
    return blogPosts.filter((p) => post.relatedArticleSlugs?.includes(p.slug)).slice(0, 3);
  }, [post.relatedArticleSlugs]);

  // Resolve dynamic or custom Table of Contents
  const tocList = useMemo(() => {
    if (post.tableOfContents && post.tableOfContents.length > 0) return post.tableOfContents;
    if (!post.content) return [];
    const headingRegex = /<h2[^>]*id=["']([^"']+)["'][^>]*>(.*?)<\/h2>|<h2[^>]*>(.*?)<\/h2>/gi;
    const toc: { id: string; title: string; level: number }[] = [];
    let match;
    let index = 0;
    while ((match = headingRegex.exec(post.content)) !== null) {
      const rawTitle = match[2] || match[3] || "";
      const title = rawTitle.replace(/<[^>]+>/g, "").trim();
      const id = match[1] || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `sec-${index++}`;
      if (title) {
        toc.push({ id, title, level: 2 });
      }
    }
    return toc;
  }, [post.tableOfContents, post.content]);

  // Handle sharing
  const shareUrl = `https://www.shailrajtravels.com/blog/${post.slug}`;
  const shareTitle = encodeURIComponent(post.title);

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen selection:bg-brand-green/20 selection:text-brand-blue-deep flex flex-col">
      <Navbar t={t} />

      <main className="flex-1 w-full pt-28 pb-20">
        {/* Article Hero */}
        <div className="bg-white border-b border-slate-200 py-12 md:py-20 px-4 md:px-8">
          <div className="max-w-[800px] mx-auto text-center animate-reveal">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-slate-500 mb-8 flex-wrap">
              <Link to="/" className="hover:text-brand-blue transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/blog" className="hover:text-brand-blue transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link
                to={`/blog/category/$categorySlug`}
                params={{ categorySlug: post.category.toLowerCase().replace(/\s+/g, "-") }}
                className="text-brand-blue font-medium hover:underline"
              >
                {post.category}
              </Link>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-brand-blue-deep mb-8 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-y-4 gap-x-8 text-slate-500 font-medium text-sm md:text-base">
              {(author || post.authorName) && (
                <div className="flex items-center gap-3">
                  {author?.avatarUrl ? (
                    <img
                      src={author.avatarUrl}
                      alt={post.authorName || author.name}
                      className="w-10 h-10 rounded-full border border-slate-200"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-slate-400" />
                    </div>
                  )}
                  <span className="text-slate-800 font-bold">{post.authorName || author?.name || "Editorial Team"}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-green" />
                <span>
                  {new Date(post.publishedAt || post.createdAt || Date.now()).toLocaleDateString("en-IN", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-green" />
                <span>{post.readingTimeMinutes} min read</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Content Area */}
          <article className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-12 shadow-sm border border-slate-100">
            {/* Featured Image */}
            {post.featuredImage && (
              <div className="rounded-2xl overflow-hidden mb-12 aspect-[16/9] shadow-inner bg-slate-100">
                <LazyImage
                  src={post.featuredImage}
                  alt={post.title}
                  width={800}
                  height={450}
                  optimizedWidth={900}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            )}

            {/* Prose Content Container */}
            <div
              className="prose prose-slate prose-lg md:prose-xl max-w-none 
                prose-headings:font-display prose-headings:font-bold prose-headings:text-brand-blue-deep
                prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-2 prose-h2:border-b prose-h2:border-slate-100
                prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-6
                prose-a:text-brand-blue prose-a:no-underline hover:prose-a:underline
                prose-strong:text-slate-800 prose-strong:font-bold
                prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-6 prose-li:text-slate-600 prose-li:mb-2
                prose-ol:list-decimal prose-ol:pl-6 prose-ol:mb-6
                prose-img:rounded-2xl prose-img:shadow-md
                prose-blockquote:border-l-4 prose-blockquote:border-brand-green prose-blockquote:bg-slate-50 prose-blockquote:p-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-slate-700
              "
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* FAQs */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-16 pt-12 border-t border-slate-100">
                <h2 className="text-3xl font-display font-bold text-brand-blue-deep mb-8">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {post.faqs.map((faq, index) => (
                    <div key={index} className="bg-slate-50 rounded-2xl p-6">
                      <h3 className="text-lg font-bold text-slate-800 mb-3">{faq.question}</h3>
                      <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Share and Tags */}
            <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-wider mr-2">
                  Tags:
                </span>
                {(post.tags || []).map((tag: string) => (
                  <Link
                    key={tag}
                    to={`/blog/tag/$tagSlug`}
                    params={{ tagSlug: tag.toLowerCase().replace(/\s+/g, "-") }}
                    className="px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg hover:bg-brand-blue hover:text-white transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-wider mr-2">
                  Follow Us:
                </span>
                <a
                  href="https://www.instagram.com/wings_of_mayur_9999/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-[#E1306C]/10 flex items-center justify-center text-[#E1306C] hover:bg-[#E1306C] hover:text-white transition-all duration-300 shadow-sm hover:scale-110"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/share/1E2RUhpSAf/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full bg-[#3B5998]/10 flex items-center justify-center text-[#3B5998] hover:bg-[#3B5998] hover:text-white transition-all duration-300 shadow-sm hover:scale-110"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@ShailrajTravels"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full bg-[#FF0000]/10 flex items-center justify-center text-[#FF0000] hover:bg-[#FF0000] hover:text-white transition-all duration-300 shadow-sm hover:scale-110"
                >
                  <Youtube className="w-4 h-4 fill-current" />
                </a>
              </div>
            </div>

            {/* Author Box */}
            {author && (
              <div className="mt-12">
                <AuthorProfile
                  author={author}
                  reviewer={reviewer}
                  lastReviewedAt={post.lastReviewedAt}
                  publishedAt={post.publishedAt}
                />
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8 sticky top-32">
            {/* Table of Contents */}
            {tocList && tocList.length > 0 && (
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hidden lg:block">
                <h3 className="text-lg font-bold text-brand-blue-deep mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-brand-green rounded-full"></div>
                  Table of Contents
                </h3>
                <nav className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {tocList.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block text-sm transition-colors hover:text-brand-blue ${item.level === 2 ? "text-slate-700 font-medium" : "text-slate-500 pl-4"}`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* CTA Box */}
            <div className="bg-brand-blue-deep rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-brand-blue-deep/20">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-brand-blue rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-brand-green rounded-full opacity-20 blur-2xl"></div>

              <h3 className="text-2xl font-bold mb-4 relative z-10">Plan Your Sacred Journey</h3>
              <p className="text-brand-blue-light/80 text-sm mb-6 relative z-10">
                Let Shailraj Travels guide you on a hassle-free, comfortable, and spiritually
                fulfilling pilgrimage.
              </p>

              {post.relatedTourSlugs && post.relatedTourSlugs.length > 0 ? (
                <div className="space-y-3 relative z-10">
                  {post.relatedTourSlugs.slice(0, 2).map((tourSlug, idx) => (
                    <Link
                      key={idx}
                      to={`/tours/$tourSlug`}
                      params={{ tourSlug }}
                      className="flex flex-col items-start justify-between w-full p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-colors backdrop-blur-sm group"
                    >
                      <span className="font-bold text-sm text-brand-green mb-1 flex items-center justify-between w-full">
                        Book Now
                        <ArrowRight className="w-4 h-4 text-brand-green group-hover:translate-x-1 transition-transform" />
                      </span>
                      <span className="font-medium text-[15px] truncate pr-4 text-white">
                        {tourSlug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <a
                  href="/#tours"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-brand-green hover:bg-brand-green-dark text-brand-blue-deep font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 relative z-10"
                >
                  Explore All Tours <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Related Articles */}
            {relatedArticles && relatedArticles.length > 0 && (
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-brand-blue-deep mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-brand-blue rounded-full"></div>
                  Related Articles
                </h3>
                <div className="space-y-6">
                  {relatedArticles.map((article) => (
                    <Link
                      key={article.slug}
                      to={`/blog/$slug`}
                      params={{ slug: article.slug }}
                      className="group block"
                    >
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0">
                          {article.featuredImage && (
                            <img
                              src={article.featuredImage}
                              alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          )}
                        </div>
                        <div className="flex flex-col justify-center">
                          <h4 className="text-sm font-bold text-slate-800 group-hover:text-brand-blue transition-colors line-clamp-2 mb-1">
                            {article.title}
                          </h4>
                          <p className="text-xs text-slate-500">
                            {new Date(article.publishedAt || article.createdAt || Date.now()).toLocaleDateString("en-IN", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>

      {/* Mobile Sticky Booking Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="text-[11px] text-slate-500 font-medium truncate">Plan Yatra with Experts</div>
          <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">Shailraj Travels</div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:+919764413556"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors border border-slate-200"
          >
            <Phone className="w-3.5 h-3.5 text-brand-green" /> Call
          </a>
          <a
            href={`https://wa.me/919764413556?text=${encodeURIComponent(
              `Hello Shailraj Travels, I am reading your "${post.title}" guide. Please share cab package rates and vehicle options.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </a>
        </div>
      </div>

      <Footer t={t} lang={lang} />
    </div>
  );
}

function BlogPostSkeleton() {
  const { lang } = useLanguage();
  const t = translations[lang] || translations.en;
  return (
    <div className="w-full bg-[#FAFCFB] min-h-screen">
      <Navbar t={t} />
      <main className="pt-28 pb-20">
        <div className="max-w-[900px] mx-auto px-4 md:px-8 text-center animate-pulse">
          <div className="h-6 w-28 bg-slate-200 rounded-full mx-auto mb-6" />
          <div className="h-10 md:h-14 w-4/5 bg-slate-300 rounded-2xl mx-auto mb-6" />
          <div className="flex items-center justify-center gap-6 mb-12">
            <div className="h-4 w-28 bg-slate-200 rounded" />
            <div className="h-4 w-24 bg-slate-200 rounded" />
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-12 border border-slate-100 animate-pulse space-y-6">
            <div className="w-full aspect-[16/9] rounded-2xl bg-slate-200 mb-8" />
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-4 w-3/4 bg-slate-100 rounded" />
            <div className="h-6 w-1/2 bg-slate-200 rounded mt-6" />
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-4 w-5/6 bg-slate-100 rounded" />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="h-64 rounded-3xl bg-white border border-slate-100 p-6 animate-pulse" />
          </div>
        </div>
      </main>
      <Footer t={t} lang={lang} />
    </div>
  );
}

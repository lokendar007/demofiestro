"use client";
import PageJsonLd from "@/components/seo/PageJsonLd";

import { useState, useEffect, useMemo, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  fetchPublicBlogs,
  fetchTrendingBlogs,
  fetchBlogCategories,
  BlogPostItem,
  BlogCategory,
  getBlogImageUrl,
  getBlogAuthorName,
  getBlogCategoryName,
  formatBlogDate,
} from "@/services/blogService";
import { trackPageView } from "@/services/analyticsService";


const blogListingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": "https://www.fiestroevents.com/blog#blog",
      "name": "Wedding Planning Blogs & Ideas | Fiestro Events",
      "url": "https://www.fiestroevents.com/blog",
      "description": "Explore Fiestro Events' wedding blogs for expert tips, destination wedding ideas, venue inspiration, décor trends and practical planning advice.",
      "publisher": {
        "@type": "Organization",
        "name": "Fiestro Events",
        "url": "https://www.fiestroevents.com"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.fiestroevents.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blogs",
          "item": "https://www.fiestroevents.com/blog"
        }
      ]
    }
  ]
};

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [trendingBlogs, setTrendingBlogs] = useState<BlogPostItem[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  // Mobile limits for each section (3 blogs initially)
  const [favoritesLimit, setFavoritesLimit] = useState(3);
  const [lovedLimit, setLovedLimit] = useState(3);
  const [destinationsLimit, setDestinationsLimit] = useState(3);

  // Reset mobile limits when filters or page changes
  useEffect(() => {
    setFavoritesLimit(3);
    setLovedLimit(3);
    setDestinationsLimit(3);
  }, [currentPage, activeSearch, selectedCategory]);

  // Track initial page view & check URL search param
  useEffect(() => {
    trackPageView({
      page_title: "Wedding Planning Blogs & Ideas | Fiestro Events",
    });

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("search");
      if (q) {
        setSearchQuery(q);
        setActiveSearch(q);
      }
    }
  }, []);

  // Fetch Categories and Trending Blogs once
  useEffect(() => {
    async function loadMeta() {
      try {
        const [cats, trending] = await Promise.all([
          fetchBlogCategories(),
          fetchTrendingBlogs(6),
        ]);
        setCategories(cats);
        setTrendingBlogs(trending);
      } catch (err) {
        console.warn("Failed to load blog categories or trending list:", err);
      }
    }
    loadMeta();
  }, []);

  // Fetch Public Blogs when category, search, or page changes
  useEffect(() => {
    async function loadBlogs() {
      setIsLoading(true);
      try {
        const res = await fetchPublicBlogs({
          page: currentPage,
          limit: 12,
          search: activeSearch || undefined,
          category: selectedCategory !== "All" ? selectedCategory : undefined,
        });

        setBlogs(res.items);
        setTotalPages(res.totalPages || 1);
      } catch (err) {
        console.warn("Failed to load public blogs:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadBlogs();
  }, [currentPage, selectedCategory, activeSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(() => {
      setCurrentPage(1);
      setActiveSearch(searchQuery.trim());
    });
  };

  const handleCategorySelect = (catName: string) => {
    startTransition(() => {
      setSelectedCategory(catName);
      setCurrentPage(1);
    });
  };

  // Top Pick Blog: Featured blog from list or first trending blog or first blog item
  const topPickBlog = useMemo(() => {
    return (
      blogs.find((b) => b.is_featured) ||
      trendingBlogs[0] ||
      blogs[0] ||
      null
    );
  }, [blogs, trendingBlogs]);

  // Our Favorites (Next 4 blogs)
  const favoritesBlogs = useMemo(() => {
    const remaining = blogs.filter((b) => !topPickBlog || b.id !== topPickBlog.id);
    return remaining.slice(0, 4);
  }, [blogs, topPickBlog]);

  // Loved by Couples - Big Card on Left (1 blog)
  const lovedByCouplesBig = useMemo(() => {
    const usedIds = new Set([
      topPickBlog?.id,
      ...favoritesBlogs.map((b) => b.id),
    ]);
    const remaining = blogs.filter((b) => !usedIds.has(b.id));
    return remaining[0] || trendingBlogs[1] || blogs[0] || null;
  }, [blogs, topPickBlog, favoritesBlogs, trendingBlogs]);

  // Loved by Couples - 3 Horizontal Cards on Right (3 blogs)
  const lovedByCouplesList = useMemo(() => {
    const usedIds = new Set([
      topPickBlog?.id,
      ...favoritesBlogs.map((b) => b.id),
      lovedByCouplesBig?.id,
    ]);
    const remaining = blogs.filter((b) => !usedIds.has(b.id));
    if (remaining.length >= 3) return remaining.slice(0, 3);
    const trendingRemaining = trendingBlogs.filter((b) => !usedIds.has(b.id));
    return [...remaining, ...trendingRemaining].slice(0, 3);
  }, [blogs, topPickBlog, favoritesBlogs, lovedByCouplesBig, trendingBlogs]);

  // Destinations / More Blogs (4 blogs)
  const destinationBlogs = useMemo(() => {
    const usedIds = new Set([
      topPickBlog?.id,
      ...favoritesBlogs.map((b) => b.id),
      lovedByCouplesBig?.id,
      ...lovedByCouplesList.map((b) => b.id),
    ]);
    const remaining = blogs.filter((b) => !usedIds.has(b.id));
    if (remaining.length > 0) return remaining.slice(0, 4);
    const destBlogs = blogs.filter((b) => {
      const cat = getBlogCategoryName(b).toLowerCase();
      return cat.includes("destination");
    });
    return destBlogs.slice(0, 4);
  }, [blogs, topPickBlog, favoritesBlogs, lovedByCouplesBig, lovedByCouplesList]);

  // Mobile Category Lists
  const mobileFavoritesBlogs = useMemo(() => {
    const list = blogs.filter((b) => !topPickBlog || b.id !== topPickBlog.id);
    const combined = [...list, ...trendingBlogs];
    const seen = new Set<number>();
    return combined.filter((b) => {
      if (!b || !b.id) return false;
      if (seen.has(b.id)) return false;
      seen.add(b.id);
      return true;
    });
  }, [blogs, topPickBlog, trendingBlogs]);

  const mobileLovedBlogs = useMemo(() => {
    const usedIds = new Set([topPickBlog?.id, ...favoritesBlogs.map((b) => b.id)]);
    const list = [...blogs.filter((b) => !usedIds.has(b.id)), ...trendingBlogs];
    const seen = new Set<number>();
    return list.filter((b) => {
      if (!b || !b.id) return false;
      if (seen.has(b.id)) return false;
      seen.add(b.id);
      return true;
    });
  }, [blogs, topPickBlog, favoritesBlogs, trendingBlogs]);

  const mobileDestinationsBlogs = useMemo(() => {
    const destCategoryBlogs = blogs.filter((b) => {
      const catName = getBlogCategoryName(b).toLowerCase();
      const title = b.title.toLowerCase();
      return catName.includes("destination") || title.includes("destination");
    });

    const list: BlogPostItem[] = [
      ...destCategoryBlogs,
      ...destinationBlogs,
      ...blogs,
      ...trendingBlogs,
    ];

    const seen = new Set<number>();
    return list.filter((b) => {
      if (!b || !b.id) return false;
      if (seen.has(b.id)) return false;
      seen.add(b.id);
      return true;
    });
  }, [blogs, destinationBlogs, trendingBlogs]);

  return (
    <div className="min-vh-100 d-flex flex-column bg-white py-5 blog-page">
      <PageJsonLd schema={blogListingSchema} />
      <main className="flex-grow-1">
        <div className="container-width">
          {/* Desktop View (>= 992px) */}
          <div className="d-none d-lg-block">
            {/* Header Section */}
            <div className="text-center mb-4 mb-lg-5">
              <h1 className="blog-page-title mb-3">Our Blogs</h1>
              <p className="blog-page-subtitle mx-auto mb-4">
                Explore destination wedding guides, learn about the latest décor trends and get wedding planning and budget tips from industry experts
              </p>

              {/* Blog Search Input Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="d-flex align-items-center justify-content-center gap-3 mb-4"
              >
                <div className="blog-search-input-box d-flex align-items-center px-3">
                  <i className="bi bi-search me-2" style={{ fontSize: "14px", color: "#8E8E93" }}></i>
                  <input
                    type="text"
                    className="form-control border-0 shadow-none bg-transparent p-0"
                    placeholder="Search Blog On Destination Wedding, Venue, Decor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ fontSize: "13px", color: "#333", fontFamily: "Jost, sans-serif" }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setActiveSearch("");
                      }}
                      className="btn btn-sm text-muted p-0 ms-2"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <button className="btn btn-blog-search-submit" type="submit">
                  Search
                </button>
              </form>


            </div>

            {isLoading ? (
              <div className="text-center py-5">
                <div className="spinner-border" style={{ color: "#F26633" }} role="status">
                  <span className="visually-hidden">Loading blogs...</span>
                </div>
              </div>
            ) : blogs.length === 0 ? (
              <div className="text-center py-5 bg-light rounded-4 my-4">
                <h3 className="fs-5 text-dark mb-2">No blogs found</h3>
                <p className="text-muted small mb-3">
                  {activeSearch
                    ? `No blog posts matching "${activeSearch}". Try another keyword or clear search.`
                    : "No published blogs in this category yet. Check back soon!"}
                </p>
                {(activeSearch || selectedCategory !== "All") && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveSearch("");
                      setSelectedCategory("All");
                    }}
                    className="btn btn-sm rounded-pill px-4"
                    style={{ border: "1.5px solid #F26633", color: "#F26633" }}
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Section 1: Top Pick (Featured Hero Blog matching Image 2 & 3) */}
                {topPickBlog && (
                  <section className="mb-5 pb-lg-3">
                    <h2 className="blog-section-title mb-4">Top Pick</h2>
                    <Link href={`/blog/${topPickBlog.slug}`} className="top-pick-card">
                      <div className="row align-items-center gy-4 gx-lg-5">
                        <div className="col-12 col-lg-6">
                          <div className="top-pick-img-wrapper">
                            <Image
                              src={getBlogImageUrl(topPickBlog)}
                              alt={topPickBlog.cover_image_alt || topPickBlog.title}
                              fill
                              className="top-pick-img"
                              priority
                            />
                          </div>
                        </div>
                        <div className="col-12 col-lg-6">
                          <span className="badge-featured mb-3 d-inline-block">FEATURED</span>
                          <h3 className="top-pick-title mb-3">
                            {topPickBlog.title}
                          </h3>
                          <p className="top-pick-desc mb-3">
                            {topPickBlog.excerpt || "Plan your dream celebration with expert guidance and insider tips."}
                          </p>
                          <div className="top-pick-divider" />
                          <div className="blog-meta-text">
                            <span>{formatBlogDate(topPickBlog.published_at || topPickBlog.created_at)}</span>
                            <span className="mx-2">·</span>
                            <span>{getBlogCategoryName(topPickBlog)}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </section>
                )}

                {/* Section 2: Our Favorites (matching Image 2, 4, 5) */}
                {favoritesBlogs.length > 0 && (
                  <section className="mb-5 pb-lg-3">
                    <h2 className="blog-section-title mb-2">Our Favorites</h2>
                    <p className="blog-section-subtitle mb-4">
                      Welcome to the inspiration stage of your wedding planning journey. Here, we're bringing you the latest advice and trendiest ideas to help you plan the best day ever.
                    </p>
                    <div className="row g-4 gx-lg-4">
                      {favoritesBlogs.map((blog) => (
                        <div key={blog.id} className="col-12 col-sm-6 col-lg-3">
                          <Link href={`/blog/${blog.slug}`} className="blog-card">
                            <div className="blog-card-img-wrapper mb-2">
                              <Image
                                src={getBlogImageUrl(blog)}
                                alt={blog.cover_image_alt || blog.title}
                                fill
                                className="blog-card-img"
                              />
                            </div>
                            <h4 className="blog-card-title">
                              {blog.title}
                            </h4>
                            <div className="blog-card-divider" />
                            <div className="blog-meta-text">
                              <span>{formatBlogDate(blog.published_at || blog.created_at)}</span>
                              <span className="mx-1.5">·</span>
                              <span>{getBlogCategoryName(blog)}</span>
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Section 3: Loved by Couples (matching user uploaded screenshot) */}
                {lovedByCouplesBig && (
                  <section className="mb-5 pb-lg-3">
                    <h2 className="blog-section-title mb-2">Loved by Couples</h2>
                    <p className="blog-section-subtitle mb-4">
                      Welcome to the inspiration stage of your wedding planning journey. Here, we're bringing you the latest advice and trendiest ideas to help you plan the best day ever.
                    </p>
                    <div className="row gy-4 gx-lg-5">
                      {/* Left Column Big Card */}
                      <div className="col-12 col-lg-6">
                        <Link href={`/blog/${lovedByCouplesBig.slug}`} className="loved-big-card">
                          <div className="loved-big-img-wrapper mb-3">
                            <Image
                              src={getBlogImageUrl(lovedByCouplesBig)}
                              alt={lovedByCouplesBig.cover_image_alt || lovedByCouplesBig.title}
                              fill
                              className="loved-big-img"
                            />
                          </div>
                          <h3 className="loved-big-title mb-2">
                            {lovedByCouplesBig.title}
                          </h3>
                          <div className="blog-card-divider my-3" />
                          <div className="blog-meta-text">
                            <span>{formatBlogDate(lovedByCouplesBig.published_at || lovedByCouplesBig.created_at)}</span>
                            <span className="mx-1.5">·</span>
                            <span>{getBlogCategoryName(lovedByCouplesBig)}</span>
                          </div>
                        </Link>
                      </div>

                      {/* Right Column 3 Horizontal Rows */}
                      <div className="col-12 col-lg-6 d-flex flex-column justify-content-between gap-3">
                        {lovedByCouplesList.map((item) => (
                          <Link key={item.id} href={`/blog/${item.slug}`} className="loved-row-item">
                            <div className="loved-thumb-wrapper">
                              <Image
                                src={getBlogImageUrl(item)}
                                alt={item.cover_image_alt || item.title}
                                fill
                                className="loved-thumb-img"
                              />
                            </div>
                            <div className="loved-row-content flex-grow-1">
                              <h4 className="loved-row-title mb-2">
                                {item.title}
                              </h4>
                              <div className="blog-card-divider my-2" />
                              <div className="blog-meta-text">
                                <span>{formatBlogDate(item.published_at || item.created_at)}</span>
                                <span className="mx-1.5">·</span>
                                <span>{getBlogCategoryName(item)}</span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* Section 4: Destinations (matching user uploaded screenshot) */}
                {destinationBlogs.length > 0 && (
                  <section className="mb-5 pb-lg-3">
                    <h2 className="blog-section-title mb-2">Destinations</h2>
                    <p className="blog-section-subtitle mb-4">
                      Welcome to the inspiration stage of your wedding planning journey. Here, we're bringing you the latest advice and trendiest ideas to help you plan the best day ever.
                    </p>
                    <div className="row g-4 gx-lg-4">
                      {destinationBlogs.map((blog) => (
                        <div key={blog.id} className="col-12 col-sm-6 col-lg-3">
                          <Link href={`/blog/${blog.slug}`} className="blog-card">
                            <div className="blog-card-img-wrapper mb-2">
                              <Image
                                src={getBlogImageUrl(blog)}
                                alt={blog.cover_image_alt || blog.title}
                                fill
                                className="blog-card-img"
                              />
                            </div>
                            <h4 className="blog-card-title">
                              {blog.title}
                            </h4>
                            <div className="blog-card-divider" />
                            <div className="blog-meta-text">
                              <span>{formatBlogDate(blog.published_at || blog.created_at)}</span>
                              <span className="mx-1.5">·</span>
                              <span>{getBlogCategoryName(blog)}</span>
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>

          {/* Mobile View (< 992px) Matching Reference Screenshot */}
          <div className="d-block d-lg-none">
            {/* Header Section */}
            <div className="text-center mb-4">
              <h1 className="blog-page-title mb-2">Our Blogs</h1>
              <p className="blog-page-subtitle mx-auto mb-4">
                Explore destination wedding guides, learn about the latest décor trends and get wedding planning and budget tips from industry experts
              </p>

              {/* Mobile Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="d-flex align-items-center gap-2 mb-4 w-100"
              >
                <div className="blog-mobile-search-box d-flex align-items-center px-3 flex-grow-1">
                  <i className="bi bi-search me-2 text-muted" style={{ fontSize: "14px", color: "#818181" }}></i>
                  <input
                    type="text"
                    className="form-control border-0 shadow-none bg-transparent p-0"
                    placeholder="Search Blog"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ fontSize: "13px", color: "#333", fontFamily: "Jost, sans-serif" }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setActiveSearch("");
                      }}
                      className="btn btn-sm text-muted p-0 ms-2"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <button className="btn btn-blog-mobile-search" type="submit">
                  Search
                </button>
              </form>


            </div>

            {isLoading ? (
              <div className="text-center py-5">
                <div className="spinner-border" style={{ color: "#F26633" }} role="status">
                  <span className="visually-hidden">Loading blogs...</span>
                </div>
              </div>
            ) : blogs.length === 0 ? (
              <div className="text-center py-5 bg-light rounded-4 my-4">
                <h3 className="fs-5 text-dark mb-2">No blogs found</h3>
                <p className="text-muted small mb-3">
                  {activeSearch
                    ? `No blog posts matching "${activeSearch}". Try another keyword or clear search.`
                    : "No published blogs in this category yet. Check back soon!"}
                </p>
                {(activeSearch || selectedCategory !== "All") && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveSearch("");
                      setSelectedCategory("All");
                    }}
                    className="btn btn-sm rounded-pill px-4"
                    style={{ border: "1.5px solid #F26633", color: "#F26633" }}
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Top Pick / Featured Hero Blog */}
                {topPickBlog && (
                  <div className="blog-mobile-featured-card mb-4 pb-2">
                    <Link href={`/blog/${topPickBlog.slug}`} className="text-decoration-none text-dark">
                      <div
                        className="blog-mobile-card-img-wrapper mb-3 position-relative overflow-hidden"
                        style={{ height: "220px", borderRadius: "18px" }}
                      >
                        <Image
                          src={getBlogImageUrl(topPickBlog)}
                          alt={topPickBlog.cover_image_alt || topPickBlog.title}
                          fill
                          className="object-fit-cover"
                          style={{ borderRadius: "18px" }}
                          priority
                        />
                      </div>
                      <span className="blog-mobile-featured-badge mb-2">FEATURED</span>
                      <h3 className="blog-mobile-featured-title mb-2">{topPickBlog.title}</h3>
                      <p className="blog-mobile-desc mb-2">
                        {topPickBlog.excerpt || "Plan your dream wedding with expert tips on choosing the perfect destination, setting a realistic budget, selecting venues, managing guests, and creating a seamless celebration from start to finish."}
                      </p>
                      <div className="blog-mobile-meta">
                        {formatBlogDate(topPickBlog.published_at || topPickBlog.created_at)} · {getBlogCategoryName(topPickBlog)}
                      </div>
                    </Link>
                  </div>
                )}

                {/* Section 1: Our Favorites */}
                {mobileFavoritesBlogs.length > 0 && (
                  <div className="mb-5 pt-2">
                    <h2 className="blog-mobile-section-title mb-2">Our Favorites</h2>
                    <p className="blog-mobile-subtitle mb-4">
                      Welcome to the inspiration stage of your wedding planning journey. Here, we're bringing you the latest advice and trendiest ideas to help you plan the best day ever.
                    </p>

                    <div className="blog-mobile-list d-flex flex-column gap-4">
                      {mobileFavoritesBlogs.slice(0, favoritesLimit).map((blog) => (
                        <Link key={blog.id} href={`/blog/${blog.slug}`} className="text-decoration-none text-dark">
                          <div className="blog-mobile-card">
                            <div
                              className="blog-mobile-card-img-wrapper mb-2 position-relative overflow-hidden"
                              style={{ height: "195px", borderRadius: "18px" }}
                            >
                              <Image
                                src={getBlogImageUrl(blog)}
                                alt={blog.cover_image_alt || blog.title}
                                fill
                                className="object-fit-cover"
                                style={{ borderRadius: "18px" }}
                              />
                            </div>
                            <h4 className="blog-mobile-card-title mb-1">{blog.title}</h4>
                            <hr className="blog-mobile-card-divider" />
                            <div className="blog-mobile-meta">
                              {formatBlogDate(blog.published_at || blog.created_at)} · {getBlogCategoryName(blog)}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {mobileFavoritesBlogs.length > favoritesLimit && (
                      <div className="d-flex justify-content-center mt-4">
                        <button
                          type="button"
                          className="btn btn-blog-load-more"
                          onClick={() => setFavoritesLimit((prev) => prev + 3)}
                        >
                          Load More
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Section 2: Loved by Couples */}
                {mobileLovedBlogs.length > 0 && (
                  <div className="mb-5 pt-2">
                    <h2 className="blog-mobile-section-title mb-2">Loved by Couples</h2>
                    <p className="blog-mobile-subtitle mb-4">
                      Welcome to the inspiration stage of your wedding planning journey. Here, we're bringing you the latest advice and trendiest ideas to help you plan the best day ever.
                    </p>

                    <div className="blog-mobile-list d-flex flex-column gap-4">
                      {mobileLovedBlogs.slice(0, lovedLimit).map((blog) => (
                        <Link key={blog.id} href={`/blog/${blog.slug}`} className="text-decoration-none text-dark">
                          <div className="blog-mobile-card">
                            <div
                              className="blog-mobile-card-img-wrapper mb-2 position-relative overflow-hidden"
                              style={{ height: "195px", borderRadius: "18px" }}
                            >
                              <Image
                                src={getBlogImageUrl(blog)}
                                alt={blog.cover_image_alt || blog.title}
                                fill
                                className="object-fit-cover"
                                style={{ borderRadius: "18px" }}
                              />
                            </div>
                            <h4 className="blog-mobile-card-title mb-1">{blog.title}</h4>
                            <hr className="blog-mobile-card-divider" />
                            <div className="blog-mobile-meta">
                              {formatBlogDate(blog.published_at || blog.created_at)} · {getBlogCategoryName(blog)}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {mobileLovedBlogs.length > lovedLimit && (
                      <div className="d-flex justify-content-center mt-4">
                        <button
                          type="button"
                          className="btn btn-blog-load-more"
                          onClick={() => setLovedLimit((prev) => prev + 3)}
                        >
                          Load More
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Section 3: Destinations */}
                {mobileDestinationsBlogs.length > 0 && (
                  <div className="mb-5 pt-2">
                    <h2 className="blog-mobile-section-title mb-2">Destinations</h2>
                    <p className="blog-mobile-subtitle mb-4">
                      Welcome to the inspiration stage of your wedding planning journey. Here, we're bringing you the latest advice and trendiest ideas to help you plan the best day ever.
                    </p>

                    <div className="blog-mobile-list d-flex flex-column gap-4">
                      {mobileDestinationsBlogs.slice(0, destinationsLimit).map((blog) => (
                        <Link key={blog.id} href={`/blog/${blog.slug}`} className="text-decoration-none text-dark">
                          <div className="blog-mobile-card">
                            <div
                              className="blog-mobile-card-img-wrapper mb-2 position-relative overflow-hidden"
                              style={{ height: "195px", borderRadius: "18px" }}
                            >
                              <Image
                                src={getBlogImageUrl(blog)}
                                alt={blog.cover_image_alt || blog.title}
                                fill
                                className="object-fit-cover"
                                style={{ borderRadius: "18px" }}
                              />
                            </div>
                            <h4 className="blog-mobile-card-title mb-1">{blog.title}</h4>
                            <hr className="blog-mobile-card-divider" />
                            <div className="blog-mobile-meta">
                              {formatBlogDate(blog.published_at || blog.created_at)} · {getBlogCategoryName(blog)}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {mobileDestinationsBlogs.length > destinationsLimit && (
                      <div className="d-flex justify-content-center mt-4">
                        <button
                          type="button"
                          className="btn btn-blog-load-more"
                          onClick={() => setDestinationsLimit((prev) => prev + 3)}
                        >
                          Load More
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

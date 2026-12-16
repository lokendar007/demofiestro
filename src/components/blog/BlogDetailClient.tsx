"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BlogDetail,
  BlogPostItem,
  BlogTOCItem,
  ReactionType,
  SharePlatform,
  getBlogImageUrl,
  getBlogAuthorName,
  getBlogCategoryName,
  formatBlogDate,
  extractHtmlFromContent,
  injectHeadingIds,
  parseTOCFromHtml,
  reactToBlog,
  trackBlogShare,
  trackReadingSession,
  extractBlogFaqs,
} from "@/services/blogService";
import { trackPageView, trackEvent } from "@/services/analyticsService";
import { getOrCreateSessionId } from "@/services/sessionUtils";
import FaqSection from "@/components/FaqSection";

interface BlogDetailClientProps {
  blog: BlogDetail;
  relatedBlogs: BlogPostItem[];
}

export default function BlogDetailClient({ blog, relatedBlogs }: BlogDetailClientProps) {
  const [activeTocId, setActiveTocId] = useState<string>("");
  const [reactions, setReactions] = useState(
    blog.reactions || { LIKE: 0, LOVE: 0, INSIGHTFUL: 0, FUNNY: 0 }
  );
  const [currentReaction, setCurrentReaction] = useState<ReactionType | null>(
    (blog.visitor_reaction?.type as ReactionType) || null
  );
  const [isReacting, setIsReacting] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Lead Form state
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNo: "",
    email: "",
    venue: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // TOC scroll ref & controller
  const tocScrollRef = useRef<HTMLDivElement>(null);
  const mobileTocScrollRef = useRef<HTMLDivElement>(null);
  const scrollToc = (direction: "up" | "down", isMobile: boolean = false) => {
    const ref = isMobile ? mobileTocScrollRef : tocScrollRef;
    if (ref.current) {
      ref.current.scrollBy({
        top: direction === "up" ? -60 : 60,
        behavior: "smooth",
      });
    }
  };

  // Up Next Slider state & controllers
  const [activeUpNextIndex, setActiveUpNextIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(4);
  const upNextScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateVisibleCards = () => {
      if (typeof window === "undefined") return;
      if (window.innerWidth < 576) {
        setVisibleCards(1);
      } else if (window.innerWidth < 992) {
        setVisibleCards(2);
      } else {
        setVisibleCards(4);
      }
    };
    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  const maxScrollIndex = Math.max(0, relatedBlogs.length - visibleCards);
  const totalDots = maxScrollIndex + 1;

  // Mouse drag-to-scroll refs
  const upNextIsDownRef = useRef(false);
  const upNextStartXRef = useRef(0);
  const upNextScrollLeftRef = useRef(0);
  const upNextIsDraggingRef = useRef(false);

  const getUpNextStep = () => {
    if (!upNextScrollRef.current) return 300;
    const firstCard = upNextScrollRef.current.firstElementChild as HTMLElement;
    if (!firstCard) return 300;
    const gap = 20;
    return firstCard.offsetWidth + gap;
  };

  const handleUpNextScroll = () => {
    if (upNextScrollRef.current) {
      const step = getUpNextStep();
      if (step > 0) {
        const newIdx = Math.round(upNextScrollRef.current.scrollLeft / step);
        setActiveUpNextIndex(Math.min(maxScrollIndex, Math.max(0, newIdx)));
      }
    }
  };

  const scrollUpNextTo = (index: number) => {
    if (upNextScrollRef.current) {
      const step = getUpNextStep();
      const targetScroll = Math.min(
        index * step,
        upNextScrollRef.current.scrollWidth - upNextScrollRef.current.clientWidth
      );
      upNextScrollRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
      setActiveUpNextIndex(index);
    }
  };

  const handleUpNextMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0 || !upNextScrollRef.current) return;
    upNextIsDownRef.current = true;
    upNextIsDraggingRef.current = false;
    upNextStartXRef.current = e.pageX - upNextScrollRef.current.offsetLeft;
    upNextScrollLeftRef.current = upNextScrollRef.current.scrollLeft;
    upNextScrollRef.current.style.scrollBehavior = "auto";
    upNextScrollRef.current.style.cursor = "grabbing";
    upNextScrollRef.current.style.userSelect = "none";
  };

  const handleUpNextMouseMove = (e: React.MouseEvent) => {
    if (!upNextIsDownRef.current || !upNextScrollRef.current) return;
    const x = e.pageX - upNextScrollRef.current.offsetLeft;
    const walk = (x - upNextStartXRef.current) * 1.2;
    if (Math.abs(walk) > 5) {
      upNextIsDraggingRef.current = true;
    }
    upNextScrollRef.current.scrollLeft = upNextScrollLeftRef.current - walk;
  };

  const endUpNextDrag = () => {
    if (!upNextIsDownRef.current || !upNextScrollRef.current) return;
    upNextIsDownRef.current = false;
    const container = upNextScrollRef.current;
    container.style.scrollBehavior = "smooth";
    container.style.cursor = "grab";
    container.style.removeProperty("user-select");

    const step = getUpNextStep();
    if (step > 0) {
      const targetIdx = Math.min(maxScrollIndex, Math.round(container.scrollLeft / step));
      container.scrollTo({ left: targetIdx * step, behavior: "smooth" });
      setActiveUpNextIndex(targetIdx);
    }

    setTimeout(() => {
      upNextIsDraggingRef.current = false;
    }, 50);
  };

  // Reading Session metrics
  const sessionStartTimeRef = useRef<number>(Date.now());
  const maxScrollPercentRef = useRef<number>(0);
  const isManualScrollingRef = useRef<boolean>(false);
  const manualScrollTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Prepare safe HTML with injected IDs
  const rawHtml = useMemo(() => {
    const html = extractHtmlFromContent(blog.content);
    if (!html) return "";
    return html.replace(/font-family\s*:\s*[^;"]+;?/gi, "");
  }, [blog.content]);

  // Extract FAQs dynamically from CMS schema, blog.faqs, and blog content HTML
  const { cleanedHtml, allFaqs } = useMemo(() => {
    return extractBlogFaqs(blog, rawHtml);
  }, [blog, rawHtml]);

  const finalHtml = useMemo(() => {
    return injectHeadingIds(cleanedHtml);
  }, [cleanedHtml]);

  // Dynamic Table of Contents
  const tocItems: BlogTOCItem[] = useMemo(() => {
    if (blog.toc && blog.toc.length > 0) return blog.toc;
    const baseToc = parseTOCFromHtml(finalHtml);
    if (
      allFaqs.length > 0 &&
      !baseToc.some((t) => t.id === "frequently-asked-questions")
    ) {
      return [
        ...baseToc,
        {
          id: "frequently-asked-questions",
          text: "Frequently Asked Questions",
          level: 2,
        },
      ];
    }
    return baseToc;
  }, [blog.toc, finalHtml, allFaqs.length]);

  // Author & Related Searches (Figma Design Specs)
  const authorName = getBlogAuthorName(blog.author, "Rohit Jangid");
  const authorBio =
    blog.author?.bio ||
    "At Fiestro, our vision is to transform weddings and celebrations into extraordinary experiences that are deeply personal, beautifully designed, and unforgettable. We aim to be a trusted partner for couples who seek more than just an event—they seek a celebration that truly reflects their story, traditions, dreams, and individuality. From intimate ceremonies to grand destination weddings, we bring together creativity, thoughtful planning, refined aesthetics, and seamless execution. Our goal is to set new standards in wedding experiences by combining innovative ideas with timeless elegance, ensuring every detail feels intentional and every moment becomes a cherished memory for couples, families, and guests.";
  const authorAvatar =
    blog.author?.avatar_url ||
    (authorName.toLowerCase().includes("sajjan") ? "/img/creators-2.png" : "/img/rohit-jangid.jpg");

  const relatedSearches = useMemo(() => {
    if (blog.tags && blog.tags.length > 0) {
      const fromTags = blog.tags
        .map((t) => t.tag?.name)
        .filter((name): name is string => Boolean(name));
      if (fromTags.length > 0) return fromTags;
    }
    return [
      "Wedding Cost",
      "Factors That Impact The Wedding Cost",
      "How Fiestro Plan Your Wedding",
    ];
  }, [blog.tags]);

  // Track initial page view (TOC has no active item by default)
  useEffect(() => {
    trackPageView({
      page_title: `${blog.title} | Fiestro Events Blog`,
    });
  }, [blog.title]);

  // Track Scroll Depth for telemetry
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const percent = Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100));
        if (percent > maxScrollPercentRef.current) {
          maxScrollPercentRef.current = percent;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ensure all dynamic images in blog content have 100% width
  useEffect(() => {
    const article = document.querySelector(".blog-detail-article-text");
    if (article) {
      const images = article.querySelectorAll("img");
      images.forEach((img) => {
        img.style.setProperty("width", "100%", "important");
        img.style.setProperty("max-width", "100%", "important");
        img.style.setProperty("height", "auto", "important");
        img.style.setProperty("display", "block", "important");
        img.style.setProperty("border-radius", "16px", "important");

        const parent = img.parentElement;
        if (parent && parent !== article) {
          if (
            parent.tagName === "FIGURE" ||
            parent.tagName === "P" ||
            parent.tagName === "DIV" ||
            parent.tagName === "SPAN" ||
            parent.tagName === "A"
          ) {
            parent.style.setProperty("width", "100%", "important");
            parent.style.setProperty("max-width", "100%", "important");
            parent.style.setProperty("display", "block", "important");
          }
        }
      });
    }
  }, [finalHtml]);

  // Track Reading Session on unmount / visibilitychange
  useEffect(() => {
    const submitSessionTelemetry = () => {
      const elapsedSeconds = (Date.now() - sessionStartTimeRef.current) / 1000;
      if (elapsedSeconds >= 5 && blog.id) {
        trackReadingSession(blog.id, {
          read_seconds: elapsedSeconds,
          scroll_percent: maxScrollPercentRef.current,
        });
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        submitSessionTelemetry();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", submitSessionTelemetry);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", submitSessionTelemetry);
      submitSessionTelemetry();
    };
  }, [blog.id]);

  // Handle TOC jump
  const handleTocClick = (id: string) => {
    setActiveTocId(id);
    isManualScrollingRef.current = true;
    if (manualScrollTimerRef.current) clearTimeout(manualScrollTimerRef.current);
    manualScrollTimerRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 850);

    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Handle Reactions
  const handleReactionClick = async (type: ReactionType) => {
    if (isReacting || !blog.id) return;
    setIsReacting(true);

    const prevReaction = currentReaction;
    const isTogglingOff = prevReaction === type;
    const newReaction = isTogglingOff ? null : type;

    // Optimistic UI update
    setCurrentReaction(newReaction);
    setReactions((prev) => {
      const updated = { ...prev };
      if (prevReaction) {
        updated[prevReaction] = Math.max(0, (updated[prevReaction] || 0) - 1);
      }
      if (!isTogglingOff) {
        updated[type] = (updated[type] || 0) + 1;
      }
      return updated;
    });

    try {
      const res = await reactToBlog(blog.id, type, getOrCreateSessionId());
      if (res.data?.stats) {
        const counts: any = { LIKE: 0, LOVE: 0, INSIGHTFUL: 0, FUNNY: 0 };
        res.data.stats.forEach((s: any) => {
          if (s.type in counts) counts[s.type] = s._count.id;
        });
        setReactions(counts);
      }
      trackEvent({
        event_name: "blog_reaction",
        properties: {
          blogId: blog.id,
          title: blog.title,
          action: isTogglingOff ? "unreact" : "react",
          reactionType: type,
        },
      });
    } catch (err) {
      console.warn("Reaction failed:", err);
    } finally {
      setIsReacting(false);
    }
  };

  // Handle Social Sharing
  const handleShare = (platform: SharePlatform) => {
    if (typeof window === "undefined" || !blog.id) return;

    const url = window.location.href;
    const title = blog.title;
    const text = encodeURIComponent(`${title}\n${url}`);
    const encodedUrl = encodeURIComponent(url);

    trackBlogShare(blog.id, platform);
    trackEvent({
      event_name: "blog_share",
      properties: {
        blogId: blog.id,
        title: blog.title,
        platform,
      },
    });

    switch (platform) {
      case "WHATSAPP":
        window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
        break;
      case "TWITTER":
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodedUrl}`, "_blank");
        break;
      case "LINKEDIN":
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, "_blank");
        break;
      case "FACEBOOK":
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, "_blank");
        break;
      case "EMAIL":
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${text}`;
        break;
      case "COPY_LINK":
        navigator.clipboard.writeText(url).then(() => {
          setCopySuccess(true);
          setTimeout(() => setCopySuccess(false), 2500);
        });
        break;
    }
  };

  // Handle Lead Form Submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNo) {
      alert("Please enter your name and contact number.");
      return;
    }
    setFormSubmitted(true);
    trackEvent({
      event_name: "lead_inquiry_submitted",
      properties: {
        blogId: blog.id,
        title: blog.title,
        name: formData.fullName,
        phone: formData.phoneNo,
        venue: formData.venue,
      },
    });
  };

  const renderTocWidget = (isMobile: boolean = false) => {
    if (tocItems.length === 0) return null;
    return (
      <div
        className="on-this-page-widget bg-white position-relative"
        style={{
          borderRadius: "24px",
          padding: "24px 16px 16px 20px",
          boxShadow: "0px 4px 24px rgba(0, 0, 0, 0.05)",
          border: "1px solid #ECEFF2",
          width: "100%",
        }}
      >
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-3 pe-2">
          <div className="d-flex align-items-center gap-2">
            {/* 3 orange bars with dots list icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <line x1="8" y1="6" x2="22" y2="6" stroke="#FD6F3B" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="8" y1="12" x2="22" y2="12" stroke="#FD6F3B" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="8" y1="18" x2="22" y2="18" stroke="#FD6F3B" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="3" cy="6" r="2" fill="#FD6F3B" />
              <circle cx="3" cy="12" r="2" fill="#FD6F3B" />
              <circle cx="3" cy="18" r="2" fill="#FD6F3B" />
            </svg>
            <h4
              className="m-0"
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontWeight: 400,
                fontSize: "22px",
                color: "#232323",
                lineHeight: "1",
              }}
            >
              On This Page
            </h4>
          </div>

          {/* Caret Up Button */}
          <button
            type="button"
            onClick={() => scrollToc("up", isMobile)}
            className="btn p-0 border-0 bg-transparent text-secondary d-flex align-items-center justify-content-center"
            style={{ width: "20px", height: "20px", cursor: "pointer" }}
            title="Scroll up"
          >
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M5 0.5L9.33013 7.25H0.669873L5 0.5Z" fill="#52525B" />
            </svg>
          </button>
        </div>

        {/* Scroll Container */}
        <div
          ref={isMobile ? mobileTocScrollRef : tocScrollRef}
          className="on-this-page-scroll-container pe-2"
          style={{
            maxHeight: "330px",
            overflowY: "auto",
          }}
        >
          {tocItems.map((heading, index) => {
            const isActive = Boolean(activeTocId) && activeTocId === heading.id;
            let plStyle: React.CSSProperties = {};
            if (heading.level === 3) plStyle = { paddingLeft: "28px" };
            if (heading.level === 4) plStyle = { paddingLeft: "36px" };

            return (
              <div
                key={index}
                onClick={() => handleTocClick(heading.id)}
                className={`on-this-page-item-v2 mb-2 ${isActive ? "active-toc-item-v2" : ""
                  }`}
                style={plStyle}
              >
                {heading.text}
              </div>
            );
          })}
        </div>

        {/* Caret Down Button */}
        <div className="d-flex justify-content-end pe-2 pt-2">
          <button
            type="button"
            onClick={() => scrollToc("down", isMobile)}
            className="btn p-0 border-0 bg-transparent text-secondary d-flex align-items-center justify-content-center"
            style={{ width: "20px", height: "20px", cursor: "pointer" }}
            title="Scroll down"
          >
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M5 7.5L0.669873 0.75L9.33013 0.75L5 7.5Z" fill="#52525B" />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  const renderShareButtons = (isDesktop: boolean = false) => {
    return (
      <div className={isDesktop ? "text-lg-end" : ""}>
        <span className="share-blog-label d-block mb-2 text-muted small fw-semibold">
          Share This Blog
        </span>
        <div className={`d-flex align-items-center ${isDesktop ? "justify-content-lg-start" : "justify-content-start"} gap-2`}>
          <button
            type="button"
            onClick={() => handleShare("WHATSAPP")}
            className="share-icon-btn border-0 shadow-sm whatsapp"
            title="Share on WhatsApp"
          >
            <i className="bi bi-whatsapp"></i>
          </button>
          <button
            type="button"
            onClick={() => handleShare("TWITTER")}
            className="share-icon-btn border-0 shadow-sm"
            title="Share on X (Twitter)"
          >
            <i className="bi bi-twitter-x"></i>
          </button>
          <button
            type="button"
            onClick={() => handleShare("LINKEDIN")}
            className="share-icon-btn border-0 shadow-sm"
            title="Share on LinkedIn"
          >
            <i className="bi bi-linkedin"></i>
          </button>
          <button
            type="button"
            onClick={() => handleShare("EMAIL")}
            className="share-icon-btn border-0 shadow-sm"
            title="Share via Email"
          >
            <i className="bi bi-envelope"></i>
          </button>
          <button
            type="button"
            onClick={() => handleShare("COPY_LINK")}
            className="share-icon-btn border-0 shadow-sm position-relative"
            title="Copy Blog Link"
          >
            <i className="bi bi-link-45deg"></i>
            {copySuccess && (
              <span
                className="position-absolute top-100 start-50 translate-middle-x badge bg-dark text-white shadow mt-1"
                style={{ fontSize: "10px", zIndex: 10 }}
              >
                Copied!
              </span>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-white py-5 blog-detail-page">
      <main className="flex-grow-1">
        <div className="container-width">
          {/* Breadcrumb Navigation */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb small text-muted">
              <li className="breadcrumb-item">
                <Link href="/" className="text-decoration-none text-muted">
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/blog" className="text-decoration-none text-muted">
                  Blog
                </Link>
              </li>
              <li className="breadcrumb-item active text-dark fw-medium text-truncate" style={{ maxWidth: "320px" }}>
                {blog.title}
              </li>
            </ol>
          </nav>

          {/* Header Section: Title & Social Share */}
          <div className="row align-items-start mb-4">
            <div className="col-12 col-lg-8">
              <h1 className="blog-detail-main-title mb-3 text-dark" style={{ lineHeight: "1.3" }}>
                {blog.title}
              </h1>
              <div className="blog-meta-text d-flex flex-wrap align-items-center gap-2 text-muted small">
                <span>{formatBlogDate(blog.published_at || blog.created_at)}</span>
                <span>·</span>
                <span className="fw-medium text-dark">{getBlogCategoryName(blog)}</span>
                {blog.view_count !== undefined && blog.view_count > 0 && (
                  <>
                    <span>·</span>
                    <span>
                      <i className="bi bi-eye me-1"></i>
                      {blog.view_count} views
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Share This Blog Social Icons (Desktop only) */}
            <div className="col-12 col-lg-4 mt-3 mt-lg-0 text-lg-end d-none d-lg-block">
              {renderShareButtons(true)}
            </div>
          </div>

          {/* 2-Column Content Layout */}
          <div className="row gy-5 gx-lg-5 mb-5">
            {/* Left Column: Hero Image & Main Article Content */}
            <div className="col-12 col-lg-8">
              {/* Hero Banner Image */}
              <div
                className="blog-detail-hero-wrapper mb-4 position-relative overflow-hidden rounded-4 shadow-sm"
                style={{ height: "550px" }}
              >
                <Image
                  src={getBlogImageUrl(blog)}
                  alt={blog.cover_image_alt || blog.title}
                  fill
                  priority
                  fetchPriority="high"
                />
              </div>

              {/* Share This Blog Social Icons - Mobile only (after thumbnail) */}
              <div className="d-block d-lg-none mb-4">
                {renderShareButtons(false)}
              </div>

              {/* On This Page TOC - Mobile only (shown above article as in Figma) */}
              <div className="d-block d-lg-none mb-4">
                {renderTocWidget(true)}
              </div>

              <style>{`
                .blog-detail-article-text img {
                  width: 100% !important;
                  max-width: 100% !important;
                  min-width: 100% !important;
                  height: auto !important;
                  display: block !important;
                  border-radius: 16px !important;
                  margin: 24px auto !important;
                  object-fit: cover !important;
                }
                .blog-detail-article-text figure {
                  width: 100% !important;
                  max-width: 100% !important;
                  min-width: 100% !important;
                  margin: 24px auto !important;
                  display: block !important;
                }
                .blog-detail-article-text figure img {
                  width: 100% !important;
                  max-width: 100% !important;
                  min-width: 100% !important;
                  height: auto !important;
                }
                .blog-detail-article-text p:has(img),
                .blog-detail-article-text div:has(img),
                .blog-detail-article-text span:has(img),
                .blog-detail-article-text a:has(img) {
                  width: 100% !important;
                  max-width: 100% !important;
                  display: block !important;
                }
                .blog-detail-article-text a,
                .blog-detail-article-text a * {
                  color: #000000 !important;
                  text-decoration: none !important;
                  font-weight: 700 !important;
                }
                .blog-detail-article-text a:hover,
                .blog-detail-article-text a:hover * {
                  color: #000000 !important;
                  text-decoration: none !important;
                  font-weight: 700 !important;
                }
              `}</style>

              {/* Main Article Content */}
              <article
                className="blog-detail-article-text"
                dangerouslySetInnerHTML={{ __html: finalHtml }}
              />
            </div>

            {/* Right Column Sidebar */}
            <div className="col-12 col-lg-4 on-mob-margin">
              <div className="d-flex flex-column gap-4 sticky-lg-top" style={{ top: "100px" }}>
                {/* Widget 1: On This Page (Desktop only) */}
                <div className="d-none d-lg-block">
                  {renderTocWidget(false)}
                </div>

                {/* Widget 2: Plan Your Wedding With Us Form (Figma Frame 1074) */}
                <div
                  className="plan-wedding-form-widget"
                  style={{
                    backgroundColor: "#E6EDF1",
                    borderRadius: "24px",
                    padding: "26px 18px 22px 18px",
                    width: "100%",
                  }}
                >
                  {/* Title (Figma: Jost, 500 Medium, 24px, Line height 32px, #232323) */}
                  <h3
                    className="plan-form-title text-center"
                    style={{
                      fontFamily: "var(--font-jost), Jost, sans-serif",
                      fontWeight: 500,
                      fontSize: "24px",
                      lineHeight: "32px",
                      color: "#232323",
                      marginTop: "0",
                      marginBottom: "18px",
                    }}
                  >
                    Plan Your Wedding With Us
                  </h3>

                  {/* Inner White Box */}
                  <div
                    className="bg-white"
                    style={{
                      borderRadius: "20px",
                      padding: "24px 20px 24px 20px",
                      boxShadow: "0 2px 14px rgba(0, 0, 0, 0.04)",
                    }}
                  >
                    {formSubmitted ? (
                      <div className="alert alert-success text-center py-4 mb-0 rounded-3">
                        <i className="bi bi-check-circle-fill fs-2 d-block mb-2 text-success"></i>
                        <h5 className="fs-6 fw-bold mb-1">Inquiry Received!</h5>
                        <p className="small mb-0">Our wedding planner will contact you shortly.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleFormSubmit} className="plan-wedding-form-figma">
                        <style>{`
                          .plan-wedding-form-figma input.figma-wedding-input {
                            width: 100% !important;
                            border-top: none !important;
                            border-left: none !important;
                            border-right: none !important;
                            border-bottom: 1px solid #D5D9DC !important;
                            border-radius: 0 !important;
                            background: transparent !important;
                            background-color: transparent !important;
                            box-shadow: none !important;
                            outline: none !important;
                            padding: 4px 0 8px 0 !important;
                            font-family: var(--font-jost), 'Jost', sans-serif !important;
                            font-size: 16px !important;
                            font-weight: 400 !important;
                            line-height: 22px !important;
                            color: #232323 !important;
                            transition: border-color 0.2s ease !important;
                          }
                          .plan-wedding-form-figma input.figma-wedding-input:focus {
                            border-bottom: 1.5px solid #FF672F !important;
                            outline: none !important;
                            box-shadow: none !important;
                          }
                          .plan-wedding-form-figma button.figma-wedding-submit-btn {
                            height: 46px !important;
                            width: 100% !important;
                            border-radius: 50px !important;
                            background: linear-gradient(180deg, #FF875C 0%, #EB531C 100%) !important;
                            border: 2px solid #FF672F !important;
                            box-shadow: 0px 2px 36px rgba(0, 0, 0, 0.12) !important;
                            font-family: var(--font-jost), 'Jost', sans-serif !important;
                            font-size: 16px !important;
                            font-weight: 500 !important;
                            color: #FFFFFF !important;
                            cursor: pointer !important;
                            transition: transform 0.2s ease, opacity 0.2s ease !important;
                          }
                          .plan-wedding-form-figma button.figma-wedding-submit-btn:hover {
                            opacity: 0.95 !important;
                            transform: translateY(-1px) !important;
                          }
                        `}</style>

                        {/* Row 1: Full Name & Phone No. (Jost 12px #818181 label, Jost 16px underline input) */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            columnGap: "16px",
                            marginBottom: "20px",
                          }}
                        >
                          <div>
                            <label
                              style={{
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontWeight: 400,
                                fontSize: "12px",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                color: "#818181",
                                display: "block",
                                marginBottom: "8px",
                              }}
                            >
                              Full Name
                            </label>
                            <input
                              type="text"
                              required
                              placeholder=""
                              className="figma-wedding-input"
                              value={formData.fullName}
                              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                              onFocus={(e) => (e.currentTarget.style.borderBottom = "1.5px solid #FF672F")}
                              onBlur={(e) => (e.currentTarget.style.borderBottom = "1px solid #D5D9DC")}
                              style={{
                                width: "100%",
                                borderTop: "none",
                                borderLeft: "none",
                                borderRight: "none",
                                borderBottom: "1px solid #D5D9DC",
                                borderRadius: 0,
                                background: "transparent",
                                backgroundColor: "transparent",
                                outline: "none",
                                boxShadow: "none",
                                padding: "4px 0 8px 0",
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontSize: "16px",
                                fontWeight: 400,
                                lineHeight: "22px",
                                color: "#232323",
                                display: "block",
                              }}
                            />
                          </div>

                          <div>
                            <label
                              style={{
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontWeight: 400,
                                fontSize: "12px",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                color: "#818181",
                                display: "block",
                                marginBottom: "8px",
                              }}
                            >
                              Phone No.
                            </label>
                            <input
                              type="tel"
                              required
                              placeholder=""
                              className="figma-wedding-input"
                              value={formData.phoneNo}
                              onChange={(e) => setFormData({ ...formData, phoneNo: e.target.value })}
                              onFocus={(e) => (e.currentTarget.style.borderBottom = "1.5px solid #FF672F")}
                              onBlur={(e) => (e.currentTarget.style.borderBottom = "1px solid #D5D9DC")}
                              style={{
                                width: "100%",
                                borderTop: "none",
                                borderLeft: "none",
                                borderRight: "none",
                                borderBottom: "1px solid #D5D9DC",
                                borderRadius: 0,
                                background: "transparent",
                                backgroundColor: "transparent",
                                outline: "none",
                                boxShadow: "none",
                                padding: "4px 0 8px 0",
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontSize: "16px",
                                fontWeight: 400,
                                lineHeight: "22px",
                                color: "#232323",
                                display: "block",
                              }}
                            />
                          </div>
                        </div>

                        {/* Row 2: Email & Venue (Jost 12px #818181 label, Jost 16px underline input) */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            columnGap: "16px",
                            marginBottom: "20px",
                          }}
                        >
                          <div>
                            <label
                              style={{
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontWeight: 400,
                                fontSize: "12px",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                color: "#818181",
                                display: "block",
                                marginBottom: "8px",
                              }}
                            >
                              Email
                            </label>
                            <input
                              type="email"
                              placeholder=""
                              className="figma-wedding-input"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              onFocus={(e) => (e.currentTarget.style.borderBottom = "1.5px solid #FF672F")}
                              onBlur={(e) => (e.currentTarget.style.borderBottom = "1px solid #D5D9DC")}
                              style={{
                                width: "100%",
                                borderTop: "none",
                                borderLeft: "none",
                                borderRight: "none",
                                borderBottom: "1px solid #D5D9DC",
                                borderRadius: 0,
                                background: "transparent",
                                backgroundColor: "transparent",
                                outline: "none",
                                boxShadow: "none",
                                padding: "4px 0 8px 0",
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontSize: "16px",
                                fontWeight: 400,
                                lineHeight: "22px",
                                color: "#232323",
                                display: "block",
                              }}
                            />
                          </div>

                          <div>
                            <label
                              style={{
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontWeight: 400,
                                fontSize: "12px",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                color: "#818181",
                                display: "block",
                                marginBottom: "8px",
                              }}
                            >
                              Venue
                            </label>
                            <input
                              type="text"
                              placeholder=""
                              className="figma-wedding-input"
                              value={formData.venue}
                              onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                              onFocus={(e) => (e.currentTarget.style.borderBottom = "1.5px solid #FF672F")}
                              onBlur={(e) => (e.currentTarget.style.borderBottom = "1px solid #D5D9DC")}
                              style={{
                                width: "100%",
                                borderTop: "none",
                                borderLeft: "none",
                                borderRight: "none",
                                borderBottom: "1px solid #D5D9DC",
                                borderRadius: 0,
                                background: "transparent",
                                backgroundColor: "transparent",
                                outline: "none",
                                boxShadow: "none",
                                padding: "4px 0 8px 0",
                                fontFamily: "var(--font-jost), Jost, sans-serif",
                                fontSize: "16px",
                                fontWeight: 400,
                                lineHeight: "22px",
                                color: "#232323",
                                display: "block",
                              }}
                            />
                          </div>
                        </div>

                        {/* Row 3: Tell us Something About Your Wedding Plan (Jost 12px #818181 label, Jost 16px underline input) */}
                        <div style={{ marginBottom: "24px" }}>
                          <label
                            style={{
                              fontFamily: "var(--font-jost), Jost, sans-serif",
                              fontWeight: 400,
                              fontSize: "12px",
                              lineHeight: "100%",
                              letterSpacing: "0%",
                              color: "#818181",
                              display: "block",
                              marginBottom: "8px",
                            }}
                          >
                            Tell us Something About Your Wedding Plan
                          </label>
                          <input
                            type="text"
                            placeholder=""
                            className="figma-wedding-input"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            onFocus={(e) => (e.currentTarget.style.borderBottom = "1.5px solid #FF672F")}
                            onBlur={(e) => (e.currentTarget.style.borderBottom = "1px solid #D5D9DC")}
                            style={{
                              width: "100%",
                              borderTop: "none",
                              borderLeft: "none",
                              borderRight: "none",
                              borderBottom: "1px solid #D5D9DC",
                              borderRadius: 0,
                              background: "transparent",
                              backgroundColor: "transparent",
                              outline: "none",
                              boxShadow: "none",
                              padding: "4px 0 8px 0",
                              fontFamily: "var(--font-jost), Jost, sans-serif",
                              fontSize: "16px",
                              fontWeight: 400,
                              lineHeight: "22px",
                              color: "#232323",
                              display: "block",
                            }}
                          />
                        </div>

                        {/* Submit Button (Figma: Radius 50px pill, 2px border #FF672F, bg gradient #FF875C-#EB531C, shadow 0 2px 36px rgba(0,0,0,0.12)) */}
                        <div className="d-flex justify-content-center">
                          <button
                            type="submit"
                            className="figma-wedding-submit-btn w-100 d-flex align-items-center justify-content-center"
                            style={{
                              height: "46px",
                              width: "100%",
                              borderRadius: "50px",
                              background: "linear-gradient(180deg, #FF875C 0%, #EB531C 100%)",
                              border: "2px solid #FF672F",
                              boxShadow: "0px 2px 36px rgba(0, 0, 0, 0.12)",
                              fontFamily: "var(--font-jost), Jost, sans-serif",
                              fontSize: "16px",
                              fontWeight: 500,
                              color: "#FFFFFF",
                              cursor: "pointer",
                              transition: "transform 0.2s ease, opacity 0.2s ease",
                            }}
                          >
                            Submit
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Accordion FAQ Section (Home Page Style) */}
        {allFaqs.length > 0 && (
          <FaqSection
            id="frequently-asked-questions"
            title="Frequently Asked Questions"
            items={allFaqs}
          />
        )}

        {/* Full-Width Related Searches Section (comes after FAQ section) */}
        {relatedSearches.length > 0 && (
          <div className="container-width">
            <div className="blog-related-searches-section">
              <h3 className="blog-related-searches-title">Related Searches</h3>
              <div className="blog-related-searches-list">
                {relatedSearches.map((item, idx) => (
                  <Link
                    key={idx}
                    href={`/blog?search=${encodeURIComponent(item)}`}
                    className="blog-related-search-pill"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Full-Width Author Section (Figma: 1440 x 312, Background #F6F6F6) */}
        <section className="blog-author-fullwidth-section">
          <div className="blog-author-container container-width d-flex gap-4">
            <div className="blog-author-avatar-wrap">
              <Image
                src={authorAvatar}
                alt={authorName}
                width={96}
                height={96}
                className="blog-author-avatar-img"
                priority
              />
            </div>
            <div className="blog-author-info">
              {/* Header Row: Written By & Name on Left, LinkedIn on Far Right */}
              <div className="blog-author-header-row">
                <div className="blog-author-titles">
                  <div className="blog-author-written-by mb-3">Written By</div>
                  <h4 className="blog-author-name">{authorName}</h4>
                </div>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="blog-author-linkedin-link"
                  aria-label={`${authorName} LinkedIn`}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#474747">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
              <p className="blog-author-bio">{authorBio}</p>
            </div>
          </div>
        </section>

        <div className="container-width">
          {/* Up Next Section (Exact User Specs: 4 visible on desktop, infinite auto-scroll, bottom dots) */}
          {relatedBlogs.length > 0 && (
            <section className="pt-5 pb-5">
              <style>{`
                .up-next-slide-item {
                  flex: 0 0 calc((100% - 60px) / 4);
                  width: calc((100% - 60px) / 4);
                  min-width: calc((100% - 60px) / 4);
                  max-width: calc((100% - 60px) / 4);
                }
                @media (max-width: 991px) {
                  .up-next-slide-item {
                    flex: 0 0 calc((100% - 20px) / 2);
                    width: calc((100% - 20px) / 2);
                    min-width: calc((100% - 20px) / 2);
                    max-width: calc((100% - 20px) / 2);
                  }
                }
                @media (max-width: 575px) {
                  .up-next-slide-item {
                    flex: 0 0 85%;
                    width: 85%;
                    min-width: 85%;
                    max-width: 85%;
                  }
                }
                .up-next-track::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              <h2
                className="up-next-title mb-4"
                style={{
                  fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                  fontWeight: 400,
                  fontSize: "32px",
                  lineHeight: "100%",
                  color: "#232323",
                }}
              >
                Up Next
              </h2>

              {/* Slider Track */}
              <div
                ref={upNextScrollRef}
                onScroll={handleUpNextScroll}
                onMouseLeave={endUpNextDrag}
                onMouseDown={handleUpNextMouseDown}
                onMouseMove={handleUpNextMouseMove}
                onMouseUp={endUpNextDrag}
                className="up-next-track d-flex overflow-x-auto pb-2 flex-nowrap"
                style={{
                  scrollBehavior: "smooth",
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  gap: "20px",
                  WebkitOverflowScrolling: "touch",
                  padding: "4px 2px 8px 2px",
                  cursor: "grab",
                }}
              >
                {relatedBlogs.map((relBlog) => (
                  <div key={relBlog.id} className="up-next-slide-item flex-shrink-0">
                    <Link
                      href={`/blog/${relBlog.slug}`}
                      onClick={(e) => {
                        if (upNextIsDraggingRef.current) {
                          e.preventDefault();
                        }
                      }}
                      className="text-decoration-none d-block h-100"
                    >
                      <div className="up-next-card d-flex flex-column h-100">
                        {/* Image: 16px radius, overflow hidden */}
                        <div
                          className="position-relative overflow-hidden w-100"
                          style={{
                            height: "205px",
                            borderRadius: "16px",
                            marginBottom: "16px",
                            backgroundColor: "#F3F4F6",
                          }}
                        >
                          <Image
                            src={getBlogImageUrl(relBlog)}
                            alt={relBlog.cover_image_alt || relBlog.title}
                            fill
                            sizes="(max-width: 576px) 85vw, (max-width: 992px) 45vw, 25vw"
                            style={{ objectFit: "cover" }}
                            className="up-next-img transition-all"
                          />
                        </div>

                        {/* Title: Futura LT, 23px, Weight 400, Color #232323 */}
                        <h3
                          className="m-0 mb-3"
                          style={{
                            fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                            fontWeight: 400,
                            fontSize: "23px",
                            lineHeight: "1.2",
                            color: "#232323",
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            minHeight: "82px",
                          }}
                        >
                          {relBlog.title}
                        </h3>

                        {/* Divider Line */}
                        <div
                          style={{
                            borderTop: "1px solid #ECECEC",
                            width: "100%",
                            marginBottom: "12px",
                          }}
                        />

                        {/* Meta: Jost, 12px, Weight 400, Color #232323 */}
                        <div
                          style={{
                            fontFamily: "var(--font-jost), Jost, sans-serif",
                            fontWeight: 400,
                            fontSize: "12px",
                            lineHeight: "100%",
                            color: "#232323",
                          }}
                        >
                          <span>{formatBlogDate(relBlog.published_at || relBlog.created_at)}</span>
                          <span className="mx-1">•</span>
                          <span>{getBlogCategoryName(relBlog)}</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Bottom Pagination Dots */}
              {totalDots > 1 && (
                <div
                  className="d-flex justify-content-center align-items-center gap-2 mt-4"
                  role="tablist"
                  aria-label="Up Next slide navigation"
                >
                  {Array.from({ length: totalDots }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollUpNextTo(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      style={{
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        width: activeUpNextIndex === idx ? "32px" : "10px",
                        height: "10px",
                        borderRadius: "50px",
                        backgroundColor: activeUpNextIndex === idx ? "#FD6F3B" : "#EDEDED",
                        transition: "all 0.3s ease",
                      }}
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

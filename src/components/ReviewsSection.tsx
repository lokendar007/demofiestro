"use client";

import { useRef, useState, useEffect } from "react";
import { HomeReviewsSection } from "@/services/pagesService";

interface ReviewsSectionProps {
  data?: HomeReviewsSection;
}

interface ReviewItem {
  text: string;
  rating: number;
  name: string;
  subtitle: string;
  avatar: string;
}

function ReviewCard({ review }: { review: ReviewItem }) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const checkOverflow = () => {
      if (!isExpanded) {
        // When clamped, scrollHeight > clientHeight indicates content exceeds 5 lines
        const overflows = el.scrollHeight > el.clientHeight + 1;
        setHasMore(overflows);
      } else {
        // When expanded, calculate 5-line height based on computed line-height
        const style = window.getComputedStyle(el);
        const lineHeight = parseFloat(style.lineHeight) || 25;
        const fiveLinesHeight = lineHeight * 5 + 3;
        setHasMore(el.scrollHeight > fiveLinesHeight);
      }
    };

    checkOverflow();

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(checkOverflow);
    }

    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [review.text, isExpanded]);

  const ratingNum =
    typeof review.rating === "number"
      ? review.rating
      : Number(review.rating) || 5;

  return (
    <div className="review-card-item">
      <div className="review-bubble">
        <div className="review-body">
          <p
            ref={textRef}
            className={`review-text ${!isExpanded ? "review-text-clamped" : ""}`}
          >
            {review.text}
          </p>
          {hasMore && (
            <button
              type="button"
              className="review-read-more-btn"
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}
        </div>
        <div className="review-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`review-star${
                star <= Math.floor(ratingNum) ? " filled" : ""
              }`}
            >
              ★
            </span>
          ))}
          <span className="review-rating-value">{ratingNum.toFixed(1)}</span>
        </div>
      </div>
      <div className="review-author">
        <div className="review-avatar-wrapper">
          <img
            src={review.avatar}
            alt={review.name}
            className="review-avatar"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/img/fiestro-destination-3.png";
            }}
          />
        </div>
        <div className="review-author-info">
          <span className="review-author-name">{review.name}</span>
          <span className="review-author-subtitle">{review.subtitle}</span>
        </div>
      </div>
    </div>
  );
}

export default function ReviewsSection({ data }: ReviewsSectionProps) {
  const reviewsScrollRef = useRef<HTMLDivElement>(null);

  const sectionTitle = data?.title || "Reviews That Speak Our Work";

  const defaultReviewsData = [
    {
      text: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
      rating: 4.0,
      name: "Rohit & Bhavya",
      subtitle: "Destination Wedding • Jaipur",
      avatar: "/img/fiestro-destination-3.png",
    },
    {
      text: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
      rating: 4.0,
      name: "Rohit & Bhavya",
      subtitle: "Destination Wedding • Jaipur",
      avatar: "/img/fiestro-destination-4.png",
    },
    {
      text: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
      rating: 4.0,
      name: "Rohit & Bhavya",
      subtitle: "Destination Wedding • Jaipur",
      avatar: "/img/fiestro-destination-5.png",
    },
    {
      text: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
      rating: 4.0,
      name: "Rohit & Bhavya",
      subtitle: "Destination Wedding • Jaipur",
      avatar: "/img/fiestro-destination-3.png",
    },
    {
      text: "The Fiestro team exceeded all our expectations. Every detail was meticulously planned and executed. Our guests are still talking about how beautiful and seamless everything was. Truly a dream wedding come true!",
      rating: 4.0,
      name: "Amit & Priya",
      subtitle: "Destination Wedding • Udaipur",
      avatar: "/img/fiestro-destination-3.png",
    },
    {
      text: "We couldn't have asked for a better wedding planning experience. The team went above and beyond to make our special day absolutely perfect. From decor to coordination, everything was flawless.",
      rating: 4.0,
      name: "Karan & Siya",
      subtitle: "Destination Wedding • Goa",
      avatar: "/img/fiestro-destination-3.png",
    },
    {
      text: "Choosing Fiestro was the best decision we made for our wedding. They transformed our vision into reality with such elegance and precision. Every moment was picture-perfect and unforgettable.",
      rating: 4.0,
      name: "Vikram & Neha",
      subtitle: "Destination Wedding • Jodhpur",
      avatar: "/img/fiestro-destination-4.png",
    },
    {
      text: "An incredible experience from start to finish. The team handled every challenge with grace and made sure we had the most memorable day of our lives. We are forever grateful for their dedication.",
      rating: 4.0,
      name: "Arjun & Meera",
      subtitle: "Destination Wedding • Jaisalmer",
      avatar: "/img/fiestro-destination-5.png",
    },
  ];

  const reviewsData = data?.reviews && data.reviews.length > 0
    ? data.reviews.map((r, idx) => {
      const parsedRating =
        typeof r.rating === "number"
          ? r.rating
          : parseFloat(String(r.rating || "")) || 4.0;
      return {
        text: r.description,
        rating: parsedRating,
        name: (r as any).author || r.title,
        subtitle: r.subtitle || r.linkUrl || "Destination Wedding • Jaipur",
        avatar: r.image || defaultReviewsData[idx % defaultReviewsData.length].avatar,
      };
    })
    : defaultReviewsData;

  const scrollReviews = (direction: "left" | "right") => {
    if (reviewsScrollRef.current) {
      const scrollAmount = reviewsScrollRef.current.clientWidth;
      const currentScroll = reviewsScrollRef.current.scrollLeft;
      reviewsScrollRef.current.scrollTo({
        left: direction === "left" ? currentScroll - scrollAmount : currentScroll + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="reviews-section top-bottom-space">
      <div className="container-width">
        <h2 className="reviews-title">{sectionTitle}</h2>
        <div className="reviews-slider-wrapper pb-0">
          <div className="reviews-slider" ref={reviewsScrollRef}>
            {reviewsData.map((review, idx) => (
              <ReviewCard key={idx} review={review} />
            ))}
          </div>
        </div>
        <div className="reviews-nav">
          <button
            className="reviews-nav-btn"
            onClick={() => scrollReviews("left")}
            aria-label="Previous reviews"
          >
            <img src="/img/left-arrow.svg" alt="Previous" width={24} height={24} />
          </button>
          <button
            className="reviews-nav-btn"
            onClick={() => scrollReviews("right")}
            aria-label="Next reviews"
          >
            <img src="/img/right-arrow.svg" alt="Next" width={24} height={24} />
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";

interface VenueWorkVideoSectionProps {
  venueName?: string;
  cityName?: string;
  youtubeUrl?: string;
  videoUrl?: string;
  coverImage?: string;
  title?: string;
  description?: string;
}

function getYouTubeVideoId(url?: string): string {
  if (!url || !url.trim()) return "rAlf-OqRcgs";
  try {
    const trimmed = url.trim();
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|shorts\/|&v=)([^#&?]*).*/;
    const match = trimmed.match(regExp);
    if (match && match[2] && match[2].length === 11) {
      return match[2];
    }
    return "rAlf-OqRcgs";
  } catch {
    return "rAlf-OqRcgs";
  }
}

function isYouTube(url?: string): boolean {
  if (!url) return false;
  return /youtu\.?be|youtube\.com/i.test(url);
}

function getYouTubeEmbedUrl(url?: string): string {
  if (!url || !url.trim()) {
    return "https://www.youtube.com/embed/rAlf-OqRcgs";
  }
  try {
    const trimmed = url.trim();
    if (trimmed.includes("/embed/")) return trimmed;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|shorts\/|&v=)([^#&?]*).*/;
    const match = trimmed.match(regExp);
    if (match && match[2] && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    return trimmed;
  } catch {
    return url;
  }
}

function isDirectVideoUrl(url?: string): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url) || url.includes(".s3.") || url.includes("/media/");
}

export default function VenueWorkVideoSection({
  venueName = "Anantara Jewel Bagh",
  cityName = "Jaipur",
  youtubeUrl,
  videoUrl,
  coverImage,
  title,
  description,
}: VenueWorkVideoSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const displayName = venueName || "Anantara Jewel Bagh";
  const displayCity = cityName || "Jaipur";
  const finalVideoUrl = (videoUrl || youtubeUrl || "https://youtu.be/rAlf-OqRcgs?si=-HkfWoPLHkVHUpwF").trim();
  const isDirect = isDirectVideoUrl(finalVideoUrl);
  const isYt = isYouTube(finalVideoUrl);
  const embedUrl = isYt ? getYouTubeEmbedUrl(finalVideoUrl) : finalVideoUrl;
  const videoId = isYt ? getYouTubeVideoId(finalVideoUrl) : "rAlf-OqRcgs";

  // Dynamic heading & subtitle from CMS with elegant fallbacks
  const headingText = title && title.trim() ? title.trim() : `Explore Our Work at ${displayName}`;
  const subtitleText =
    description && description.trim()
      ? description.trim()
      : `Explore our beautifully crafted celebrations and unforgettable moments at ${displayName}, ${displayCity}.`;

  // Cover image: prefer CMS video_thumbnail or YouTube thumbnail
  const ytMaxRes = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const ytHqRes = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const initialThumb = coverImage || (isYt ? ytMaxRes : "/img/wedding-gallery-1.png");
  const [thumbSrc, setThumbSrc] = useState(initialThumb);

  useEffect(() => {
    setThumbSrc(coverImage || (isYt ? ytMaxRes : "/img/wedding-gallery-1.png"));
  }, [coverImage, isYt, ytMaxRes]);

  return (
    <section className="venue-work-section py-4 py-lg-5">
      <div className="container-width">
        {/* Section Heading & Subtitle */}
        <div className="text-center mb-4 mb-lg-5">
          <h2
            className="venue-work-title mb-2"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontWeight: 400,
              fontSize: "36px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#232323",
            }}
          >
            {headingText}
          </h2>
          <p
            className="venue-work-subtitle mb-0"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#4E5152",
            }}
          >
            {subtitleText}
          </p>
        </div>

        {/* Video Player Card */}
        <div className="venue-work-video-card">
          {!isPlaying ? (
            <div
              className="venue-work-cover-wrapper"
              onClick={() => setIsPlaying(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setIsPlaying(true);
                }
              }}
              aria-label={`Play video: ${headingText}`}
            >
              <img
                src={thumbSrc}
                alt={headingText}
                className="venue-work-cover-img"
                onError={() => {
                  if (thumbSrc !== ytHqRes && thumbSrc.includes("maxresdefault.jpg")) {
                    setThumbSrc(ytHqRes);
                  } else if (thumbSrc !== "/img/wedding-gallery-1.png") {
                    setThumbSrc("/img/wedding-gallery-1.png");
                  }
                }}
              />

              {/* Subtle Ambient Vignette Overlay */}
              <div className="venue-work-vignette" />

              {/* Pulse Play Button */}
              <div className="venue-work-play-button" aria-hidden="true">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="#FFFFFF"
                  style={{ marginLeft: "4px" }}
                >
                  <polygon points="6 3 20 12 6 21 6 3" />
                </svg>
              </div>
            </div>
          ) : isDirect ? (
            <video
              src={finalVideoUrl}
              controls
              autoPlay
              playsInline
              className="venue-work-iframe"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <iframe
              src={`${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1&rel=0`}
              title={headingText}
              className="venue-work-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </section>
  );
}

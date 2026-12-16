"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";

interface CustomScrollDropdownProps {
  children: React.ReactNode;
  headerContent?: React.ReactNode;
  className?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  maxHeight?: number;
}

export default function CustomScrollDropdown({
  children,
  headerContent,
  className = "",
  onMouseEnter,
  onMouseLeave,
  maxHeight = 275,
}: CustomScrollDropdownProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [thumbHeight, setThumbHeight] = useState<number>(48);
  const [thumbTop, setThumbTop] = useState<number>(0);
  const [showScrollbar, setShowScrollbar] = useState<boolean>(true);
  const isDraggingRef = useRef<boolean>(false);
  const startYRef = useRef<number>(0);
  const startScrollTopRef = useRef<number>(0);

  const updateScrollbar = useCallback(() => {
    const scrollEl = scrollRef.current;
    const trackEl = trackRef.current;
    if (!scrollEl) return;

    const scrollHeight = scrollEl.scrollHeight;
    const clientHeight = scrollEl.clientHeight;
    const trackHeight = trackEl?.clientHeight || (clientHeight > 36 ? clientHeight - 36 : 240);

    if (scrollHeight <= clientHeight + 4 || clientHeight === 0) {
      setShowScrollbar(false);
      return;
    }

    setShowScrollbar(true);
    const visibleRatio = clientHeight / scrollHeight;
    // Calculate proportional thumb height (min 42px, max 64px to match Figma Frame 1149 & Frame 1150)
    const calculatedThumbHeight = Math.max(42, Math.min(64, trackHeight * visibleRatio));
    setThumbHeight(calculatedThumbHeight);

    const maxScroll = scrollHeight - clientHeight;
    const maxThumbTravel = Math.max(1, trackHeight - calculatedThumbHeight);
    const currentTop = (scrollEl.scrollTop / maxScroll) * maxThumbTravel;
    setThumbTop(Math.max(0, Math.min(maxThumbTravel, currentTop)));
  }, []);

  useEffect(() => {
    updateScrollbar();
    const timer = setTimeout(updateScrollbar, 50);

    const scrollEl = scrollRef.current;
    if (!scrollEl) return () => clearTimeout(timer);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        updateScrollbar();
      });
      ro.observe(scrollEl);
    }

    return () => {
      clearTimeout(timer);
      if (ro) ro.disconnect();
    };
  }, [children, updateScrollbar]);

  // Handle native scroll event from mousewheel, touchpad, keyboard
  const handleScroll = () => {
    if (isDraggingRef.current) return;
    const scrollEl = scrollRef.current;
    const trackEl = trackRef.current;
    if (!scrollEl || !trackEl) return;

    const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
    if (maxScroll <= 0) return;

    const trackHeight = trackEl.clientHeight;
    const maxThumbTravel = Math.max(1, trackHeight - thumbHeight);
    const currentTop = (scrollEl.scrollTop / maxScroll) * maxThumbTravel;
    setThumbTop(Math.max(0, Math.min(maxThumbTravel, currentTop)));
  };

  // Mouse drag handler for custom thumb
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    isDraggingRef.current = true;
    startYRef.current = e.clientY;
    startScrollTopRef.current = scrollRef.current ? scrollRef.current.scrollTop : 0;
    document.body.style.userSelect = "none";

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current || !scrollRef.current || !trackRef.current) return;
      const deltaY = moveEvent.clientY - startYRef.current;
      const scrollEl = scrollRef.current;
      const trackEl = trackRef.current;
      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
      const maxThumbTravel = trackEl.clientHeight - thumbHeight;
      if (maxThumbTravel <= 0) return;

      const scrollDelta = (deltaY / maxThumbTravel) * maxScroll;
      scrollEl.scrollTop = startScrollTopRef.current + scrollDelta;

      const newThumbTop = (scrollEl.scrollTop / maxScroll) * maxThumbTravel;
      setThumbTop(Math.max(0, Math.min(maxThumbTravel, newThumbTop)));
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  // Touch drag handler for mobile/touch devices
  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    isDraggingRef.current = true;
    startYRef.current = e.touches[0].clientY;
    startScrollTopRef.current = scrollRef.current ? scrollRef.current.scrollTop : 0;

    const onTouchMove = (moveEvent: TouchEvent) => {
      if (!isDraggingRef.current || !scrollRef.current || !trackRef.current) return;
      const deltaY = moveEvent.touches[0].clientY - startYRef.current;
      const scrollEl = scrollRef.current;
      const trackEl = trackRef.current;
      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
      const maxThumbTravel = trackEl.clientHeight - thumbHeight;
      if (maxThumbTravel <= 0) return;

      const scrollDelta = (deltaY / maxThumbTravel) * maxScroll;
      scrollEl.scrollTop = startScrollTopRef.current + scrollDelta;

      const newThumbTop = (scrollEl.scrollTop / maxScroll) * maxThumbTravel;
      setThumbTop(Math.max(0, Math.min(maxThumbTravel, newThumbTop)));
    };

    const onTouchEnd = () => {
      isDraggingRef.current = false;
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };

    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
  };

  // Track click handler: scroll directly to clicked position
  const handleTrackClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!scrollRef.current || !trackRef.current) return;
    const trackRect = trackRef.current.getBoundingClientRect();
    const clickY = e.clientY - trackRect.top;
    const trackHeight = trackRef.current.clientHeight;
    const targetThumbCenter = clickY - thumbHeight / 2;
    const maxThumbTravel = trackHeight - thumbHeight;
    const scrollEl = scrollRef.current;
    const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
    if (maxThumbTravel <= 0 || maxScroll <= 0) return;

    const targetScroll = Math.max(0, Math.min(maxScroll, (targetThumbCenter / maxThumbTravel) * maxScroll));
    scrollEl.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  return (
    <div
      className={`filter-dropdown-menu ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={(e) => e.stopPropagation()}
    >
      {headerContent}
      <div className="position-relative">
        <div
          ref={scrollRef}
          className="filter-dropdown-inner-scroll"
          style={{ maxHeight: `${maxHeight}px` }}
          onScroll={handleScroll}
        >
          {children}
        </div>

        <div
          ref={trackRef}
          className="filter-dropdown-custom-track"
          onClick={handleTrackClick}
          aria-hidden="true"
          style={{ opacity: showScrollbar ? 1 : 0, pointerEvents: showScrollbar ? "auto" : "none" }}
        >
          <div
            className="filter-dropdown-custom-thumb"
            style={{
              height: `${thumbHeight}px`,
              transform: `translateY(${thumbTop}px)`,
            }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          />
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface MobileVenueSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Filter States
  selectedType: string;
  setSelectedType: (val: string) => void;
  selectedWhere: string;
  setSelectedWhere: (val: string) => void;
  selectedWhen: string;
  setSelectedWhen: (val: string) => void;
  selectedCapacity: string;
  setSelectedCapacity: (val: string) => void;
  selectedBudget: string;
  setSelectedBudget: (val: string) => void;
  budgetValue?: number;
  setBudgetValue?: (val: number) => void;
  // Options
  types: Array<{ title: string; value: string; subtitle: string; icon: any }>;
  whereOptions: Array<{ city: string; state: string; count: string }>;
  // Date Picker States
  selectedDay: number;
  setSelectedDay: (d: number) => void;
  selectedMonth: string;
  setSelectedMonth: (m: string) => void;
  selectedYear: number;
  setSelectedYear: (y: number) => void;
  daysList: number[];
  monthsList: string[];
  yearsList: number[];
  // Stepper State
  guestCount: number;
  setGuestCount: (count: number) => void;
}

type TabKey = "type" | "where" | "when" | "capacity" | "budget";

export default function MobileVenueSearchModal({
  isOpen,
  onClose,
  selectedType,
  setSelectedType,
  selectedWhere,
  setSelectedWhere,
  selectedWhen,
  setSelectedWhen,
  selectedCapacity,
  setSelectedCapacity,
  selectedBudget,
  setSelectedBudget,
  budgetValue,
  setBudgetValue,
  types,
  whereOptions,
  selectedDay,
  setSelectedDay,
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
  daysList,
  monthsList,
  yearsList,
  guestCount,
  setGuestCount,
}: MobileVenueSearchModalProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("type");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [thumbTop, setThumbTop] = useState<number>(0);
  const [thumbHeight, setThumbHeight] = useState<number>(54);

  const [currentBudgetValue, setCurrentBudgetValue] = useState<number>(
    budgetValue ?? 200000
  );

  useEffect(() => {
    if (budgetValue !== undefined) {
      setCurrentBudgetValue(budgetValue);
    }
  }, [budgetValue]);

  const getSliderPercent = (val: number) => {
    if (val <= 50000) return 0;
    if (val >= 10000000) return 100;
    return Math.min(
      100,
      Math.max(0, Math.pow((val - 50000) / (10000000 - 50000), 0.35) * 100)
    );
  };

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Set default selection matching Figma design when modal opens if nothing selected yet
  useEffect(() => {
    if (isOpen) {
      if (!selectedType || selectedType === "All Venue Types") {
        setSelectedType("Hotel");
      }
      if (!selectedWhere || selectedWhere === "All Destinations") {
        setSelectedWhere("Jaipur");
      }
      if (!selectedWhen || selectedWhen === "All Availability") {
        setSelectedWhen(`${selectedDay} ${selectedMonth} ${selectedYear}`);
      }
      if (!selectedBudget || selectedBudget === "Any Budget") {
        setSelectedBudget("₹2,00,000");
      }
      if (!selectedCapacity || selectedCapacity === "Any Capacity") {
        setSelectedCapacity("500+");
      }
    }
  }, [isOpen]);

  // Scroll active tab into view when it changes
  useEffect(() => {
    const activeBtn = document.querySelector(".mobile-search-tab-btn.active");
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        inline: "nearest",
        block: "nearest",
      });
    }
  }, [activeTab]);

  // Center selected date cells when When tab is active
  useEffect(() => {
    if (activeTab === "when") {
      const timer = setTimeout(() => {
        const selectedCells = document.querySelectorAll(".mobile-when-cell.selected");
        selectedCells.forEach((cell) => {
          (cell as HTMLElement).scrollIntoView({ block: "center", behavior: "smooth" });
        });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);

  // Custom scrollbar position calculator
  const handleListScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setThumbTop(0);
      return;
    }
    const trackHeight = 270; // available track travel height
    const maxTravel = Math.max(1, trackHeight - thumbHeight);
    const top = (el.scrollTop / maxScroll) * maxTravel;
    setThumbTop(Math.max(0, Math.min(maxTravel, top)));
  };

  if (!isOpen) return null;

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: "type", label: "Looking For?" },
    { key: "where", label: "Where?" },
    { key: "when", label: "When?" },
    { key: "capacity", label: "Capacity" },
    { key: "budget", label: "Budget?" },
  ];

  const handleNext = () => {
    if (activeTab === "type") setActiveTab("where");
    else if (activeTab === "where") setActiveTab("when");
    else if (activeTab === "when") setActiveTab("capacity");
    else if (activeTab === "capacity") setActiveTab("budget");
    else {
      // Final tab: apply and close
      onClose();
    }
  };

  const handleDateSelect = (
    d?: number,
    m?: string,
    y?: number,
    e?: React.MouseEvent
  ) => {
    const day = d ?? selectedDay;
    const month = m ?? selectedMonth;
    const year = y ?? selectedYear;

    if (d !== undefined) setSelectedDay(d);
    if (m !== undefined) setSelectedMonth(m);
    if (y !== undefined) setSelectedYear(y);

    setSelectedWhen(`${day} ${month} ${year}`);

    if (e?.currentTarget) {
      (e.currentTarget as HTMLElement).scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
    }
  };

  // Helper to determine clean display name for selected type
  const getSelectedTypeLabel = () => {
    if (selectedType === "All Venue Types") return "";
    const matched = types.find((t) => t.value === selectedType || t.title === selectedType);
    return matched ? matched.title : selectedType;
  };

  const hasAnyFilter =
    selectedType !== "All Venue Types" ||
    selectedWhere !== "All Destinations" ||
    selectedWhen !== "All Availability" ||
    selectedCapacity !== "Any Capacity" ||
    selectedBudget !== "Any Budget";

  return (
    <div className="mobile-search-modal-backdrop" role="dialog" aria-modal="true">
      <div className="mobile-search-modal-container">
        {/* 1. Header Bar: Logo & 4-Square Grid Icon (Matching Frame 1204 & 1205) */}
        <div className="mobile-search-modal-header">
          <div className="mobile-search-logo-wrap">
            <Image
              src="/img/fiestro-logo.svg"
              alt="Fiestro Events"
              width={125}
              height={30}
              priority
              className="img-fluid"
            />
          </div>
          <button
            type="button"
            className="mobile-search-grid-icon-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#232323"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
            </svg>
          </button>
        </div>

        {/* 2. Horizontal Tabs Bar with continuous orange underline */}
        <div className="mobile-search-tabs-bar">
          <div className="mobile-search-tabs-track">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  className={`mobile-search-tab-btn ${isActive ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Main Content Card with Orange Scrollbar */}
        <div className="mobile-search-card">
          {/* Custom Visible Scrollbar Track & Thumb (matching Frame 1204 & 1205) */}
          {(activeTab === "type" || activeTab === "where") && (
            <div className="mobile-search-custom-track" aria-hidden="true">
              <div
                className="mobile-search-custom-thumb"
                style={{
                  height: `${thumbHeight}px`,
                  transform: `translateY(${thumbTop}px)`,
                }}
              />
            </div>
          )}

          {/* TAB 1: Looking For? (Image 4 / Frame 1204) */}
          {activeTab === "type" && (
            <div
              ref={scrollRef}
              className="mobile-search-list-scroll"
              onScroll={handleListScroll}
            >
              {types.map((opt, i) => {
                const isSelected =
                  (selectedType === opt.title && (i === 0 || opt.title !== "Hotel")) ||
                  selectedType === opt.value;
                return (
                  <div
                    key={i}
                    className={`mobile-search-option-row ${isSelected ? "selected" : ""}`}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedType("All Venue Types");
                      } else {
                        setSelectedType(opt.title);
                      }
                    }}
                  >
                    <div className={`mobile-search-icon-box ${isSelected ? "selected" : ""}`}>
                      {opt.icon}
                    </div>
                    <div className="mobile-search-option-info text-start">
                      <h4 className="mobile-search-option-title">{opt.title}</h4>
                      <p className="mobile-search-option-subtitle">{opt.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: Where? (Image 5 / Frame 1205) */}
          {activeTab === "where" && (
            <div
              ref={scrollRef}
              className="mobile-search-list-scroll"
              onScroll={handleListScroll}
            >
              {whereOptions.map((opt, i) => {
                const isSelected = selectedWhere === opt.city;
                return (
                  <div
                    key={i}
                    className={`mobile-search-option-row ${isSelected ? "selected" : ""}`}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedWhere("All Destinations");
                      } else {
                        setSelectedWhere(opt.city);
                      }
                    }}
                  >
                    <div className={`mobile-search-icon-box ${isSelected ? "selected" : ""}`}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={isSelected ? "#ffffff" : "#232323"}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div className="mobile-search-option-info text-start">
                      <h4 className="mobile-search-option-title d-flex align-items-center">
                        {opt.city}
                        <span className="where-venue-count">{opt.count}</span>
                      </h4>
                      <p className="where-state-subtitle">{opt.state}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: When? (Date Wheel Card matching Image 3) */}
          {activeTab === "when" && (
            <div className="mobile-when-card-content">
              <div className="mobile-when-header-title">
                {selectedDay} {selectedMonth} {selectedYear}
              </div>
              <div className="mobile-when-divider"></div>

              <div className="mobile-when-columns-wrapper">
                {/* Horizontal peach highlight band across the center row */}
                <div className="mobile-when-highlight-bar" aria-hidden="true" />

                {/* Column 1: Days */}
                <div className="mobile-when-col">
                  {daysList.map((d) => {
                    const isSelected = selectedDay === d;
                    const now = new Date();
                    const isToday =
                      d === now.getDate() &&
                      selectedMonth === monthsList[now.getMonth()] &&
                      selectedYear === now.getFullYear();
                    return (
                      <div
                        key={d}
                        className={`mobile-when-cell ${isSelected ? "selected" : ""} ${isToday ? "is-present-date" : ""}`}
                        onClick={(e) => handleDateSelect(d, undefined, undefined, e)}
                      >
                        {d} {isToday && <span className="date-picker-today-pill">Today</span>}
                      </div>
                    );
                  })}
                </div>

                {/* Column 2: Months */}
                <div className="mobile-when-col">
                  {monthsList.map((m) => {
                    const isSelected = selectedMonth === m;
                    const now = new Date();
                    const isCurrentMonth =
                      m === monthsList[now.getMonth()] && selectedYear === now.getFullYear();
                    return (
                      <div
                        key={m}
                        className={`mobile-when-cell ${isSelected ? "selected" : ""} ${isCurrentMonth ? "is-present-date" : ""}`}
                        onClick={(e) => handleDateSelect(undefined, m, undefined, e)}
                      >
                        {m}
                      </div>
                    );
                  })}
                </div>

                {/* Column 3: Years */}
                <div className="mobile-when-col">
                  {yearsList.map((y) => {
                    const isSelected = selectedYear === y;
                    const now = new Date();
                    const isCurrentYear = y === now.getFullYear();
                    return (
                      <div
                        key={y}
                        className={`mobile-when-cell ${isSelected ? "selected" : ""} ${isCurrentYear ? "is-present-date" : ""}`}
                        onClick={(e) => handleDateSelect(undefined, undefined, y, e)}
                      >
                        {y}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Capacity (Matching Figma Screenshots 4 & 5) */}
          {activeTab === "capacity" && (
            <div className="mobile-capacity-content">
              <div className="mobile-capacity-header-row">
                <div className="mobile-capacity-label">Guest Capacity</div>
                <div className="capacity-stepper">
                  <button
                    type="button"
                    className="capacity-stepper-btn"
                    aria-label="Decrease capacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      const nextVal = Math.max(1, (guestCount || 1) - 1);
                      setGuestCount(nextVal);
                      setSelectedCapacity(`${nextVal} Guests`);
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line
                        x1="3"
                        y1="8"
                        x2="13"
                        y2="8"
                        stroke="#232323"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={99999}
                    className="capacity-stepper-input"
                    value={guestCount || ""}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (raw === "") {
                        setGuestCount(0);
                        setSelectedCapacity("Any Capacity");
                        return;
                      }
                      const val = parseInt(raw, 10);
                      if (!isNaN(val) && val >= 0) {
                        setGuestCount(val);
                        setSelectedCapacity(`${val} Guests`);
                      }
                    }}
                    onBlur={() => {
                      if (!guestCount || guestCount < 1) {
                        setGuestCount(1);
                        setSelectedCapacity("1 Guests");
                      }
                    }}
                    onClick={(e) => e.stopPropagation()}
                    aria-label="Number of guests"
                  />
                  <button
                    type="button"
                    className="capacity-stepper-btn"
                    aria-label="Increase capacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      const nextVal = (guestCount || 0) + 1;
                      setGuestCount(nextVal);
                      setSelectedCapacity(`${nextVal} Guests`);
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line
                        x1="8"
                        y1="3"
                        x2="8"
                        y2="13"
                        stroke="#232323"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <line
                        x1="3"
                        y1="8"
                        x2="13"
                        y2="8"
                        stroke="#232323"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="mobile-capacity-divider"></div>

              <div className="mobile-common-capacity-title">Common Capacity</div>
              <div className="mobile-common-pills-grid">
                {[
                  "100-200",
                  "200-300",
                  "300-400",
                  "400-500",
                  "500-600",
                  "600-700",
                  "700-800",
                  "800-900",
                  "900-1000",
                ].map((range, i) => {
                  const isPillActive =
                    selectedCapacity === range ||
                    selectedCapacity === `${range} Guests`;
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`mobile-common-pill-btn ${isPillActive ? "active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCapacity(range);
                      }}
                    >
                      {range}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: Budget? (Matching Figma Screenshots 1 - 5) */}
          {activeTab === "budget" && (
            <div className="mobile-budget-content">
              <h3 className="mobile-budget-val-display">
                ₹{currentBudgetValue.toLocaleString("en-IN")}
              </h3>
              <p className="mobile-budget-sublabel">Preferred Budget</p>

              <div className="mobile-budget-slider-box">
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={getSliderPercent(currentBudgetValue)}
                  className="mobile-budget-range-input"
                  style={{
                    background: `linear-gradient(to right, #F26633 0%, #F26633 ${getSliderPercent(
                      currentBudgetValue
                    )}%, #EEEEEE ${getSliderPercent(currentBudgetValue)}%, #EEEEEE 100%)`,
                  }}
                  onChange={(e) => {
                    const p = Number(e.target.value);
                    const fraction = Math.pow(p / 100, 1 / 0.35);
                    let val =
                      Math.round(
                        (50000 + fraction * (10000000 - 50000)) / 50000
                      ) * 50000;
                    val = Math.max(50000, Math.min(10000000, val));
                    setCurrentBudgetValue(val);
                    if (setBudgetValue) setBudgetValue(val);
                    setSelectedBudget(`₹${val.toLocaleString("en-IN")}`);
                  }}
                />
              </div>

              <div className="mobile-common-budget-title">Common Budget</div>
              <div className="mobile-common-budget-grid">
                {[
                  "50L to 1cr",
                  "1cr to 3cr",
                  "3cr to 5cr",
                  "5cr+",
                ].map((amt, i) => {
                  const isSelected = selectedBudget.toLowerCase().replace(/\s+/g, "") === amt.toLowerCase().replace(/\s+/g, "");
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`mobile-budget-pill-btn ${isSelected ? "active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isSelected) {
                          setSelectedBudget("Any Budget");
                        } else {
                          setSelectedBudget(amt);
                        }
                      }}
                    >
                      {amt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 4. Selected Filter Chips (Matching Frame 1204 & 1205) */}
        {hasAnyFilter && (
          <div className="mobile-search-chips-container">
            {selectedType !== "All Venue Types" && (
              <button
                type="button"
                className="mobile-search-filter-chip"
                onClick={() => setSelectedType("All Venue Types")}
              >
                <span className="chip-x">✕</span> {getSelectedTypeLabel()}
              </button>
            )}

            {selectedWhere !== "All Destinations" && (
              <button
                type="button"
                className="mobile-search-filter-chip"
                onClick={() => setSelectedWhere("All Destinations")}
              >
                <span className="chip-x">✕</span> {selectedWhere}
              </button>
            )}

            {selectedWhen !== "All Availability" && (
              <button
                type="button"
                className="mobile-search-filter-chip"
                onClick={() => setSelectedWhen("All Availability")}
              >
                <span className="chip-x">✕</span> {selectedWhen}
              </button>
            )}

            {selectedCapacity !== "Any Capacity" && (
              <button
                type="button"
                className="mobile-search-filter-chip"
                onClick={() => setSelectedCapacity("Any Capacity")}
              >
                <span className="chip-x">✕</span> {selectedCapacity}
              </button>
            )}

            {selectedBudget !== "Any Budget" && (
              <button
                type="button"
                className="mobile-search-filter-chip"
                onClick={() => setSelectedBudget("Any Budget")}
              >
                <span className="chip-x">✕</span> {selectedBudget}
              </button>
            )}
          </div>
        )}

        {/* 5. Bottom Action Button ("Next") */}
        <div className="mobile-search-modal-footer">
          <button
            type="button"
            className="mobile-search-next-btn"
            onClick={handleNext}
          >
            {activeTab === "budget" ? "Search Venues" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

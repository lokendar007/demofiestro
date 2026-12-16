"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface PlanMyEventModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function openPlanEventModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-plan-event-modal"));
  }
}

const EVENT_TYPES = ["Wedding Planning", "Corporate Events"];
const BUDGET_OPTIONS = ["50L to 1cr", "1cr to 3cr", "3cr to 5cr", "5cr+"];

export default function PlanMyEventModal({
  isOpen: propIsOpen,
  onClose: propOnClose,
}: PlanMyEventModalProps) {
  const pathname = usePathname();
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    venue: "",
    eventType: "",
    budget: "",
  });

  const [isEventTypeOpen, setIsEventTypeOpen] = useState(false);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);
  const eventTypeRef = useRef<HTMLDivElement>(null);
  const budgetRef = useRef<HTMLDivElement>(null);

  // Auto-open modal 4 seconds after landing on the home page
  useEffect(() => {
    if (pathname === "/") {
      const timer = setTimeout(() => {
        setInternalIsOpen(true);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Listen to global open event & button clicks
  useEffect(() => {
    const handleOpen = () => setInternalIsOpen(true);
    window.addEventListener("open-plan-event-modal", handleOpen);

    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.(
        '[data-open-plan-modal="true"], .btn-fiestro, a[href="#inquiry-form"], a[href="#inquiry"], a[href="#contact-form"], a[href="#"]'
      );
      if (target) {
        e.preventDefault();
        setInternalIsOpen(true);
      }
    };
    document.addEventListener("click", handleGlobalClick);

    return () => {
      window.removeEventListener("open-plan-event-modal", handleOpen);
      document.removeEventListener("click", handleGlobalClick);
    };
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        eventTypeRef.current &&
        !eventTypeRef.current.contains(e.target as Node)
      ) {
        setIsEventTypeOpen(false);
      }
      if (
        budgetRef.current &&
        !budgetRef.current.contains(e.target as Node)
      ) {
        setIsBudgetOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const isVisible = propIsOpen !== undefined ? propIsOpen : internalIsOpen;

  const handleClose = () => {
    setInternalIsOpen(false);
    setIsEventTypeOpen(false);
    setIsBudgetOpen(false);
    if (propOnClose) propOnClose();
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isVisible) {
        handleClose();
      }
    };
    if (isVisible) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVisible]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "https://cmsapi.fiestroevents.com/api/v1";
      await fetch(`${apiUrl}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          venue: formData.venue,
          event_type: formData.eventType,
          budget: formData.budget,
          source: "Plan My Event Modal",
        }),
      }).catch(() => {});

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        handleClose();
        setFormData({
          name: "",
          phone: "",
          venue: "",
          eventType: "",
          budget: "",
        });
      }, 3000);
    } catch {
      // Fallback
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className="plan-event-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.65)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 99999,
        padding: "16px",
        overflowY: "auto",
      }}
    >
      <div
        className="plan-event-modal-card position-relative"
        style={{
          background: "linear-gradient(135deg, #FA583B 0%, #FF6F52 50%, #D53113 100%)",
          borderRadius: "24px",
          width: "100%",
          maxWidth: "880px",
          boxShadow: "0 25px 60px -10px rgba(0, 0, 0, 0.4), 0 0 40px rgba(213, 49, 19, 0.3)",
          overflow: "visible",
          padding: "36px 32px",
          color: "#ffffff",
          animation: "planModalIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          margin: "auto",
        }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="plan-event-close-btn"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.22)",
            border: "none",
            color: "#ffffff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <line x1="1" y1="1" x2="13" y2="13" />
            <line x1="13" y1="1" x2="1" y2="13" />
          </svg>
        </button>

        {/* Mobile Header Title (From Figma Frame 1353: Jost 20px 400 #FFFFFF) */}
        <h3
          className="d-block d-md-none text-center"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 400,
            fontSize: "20px",
            lineHeight: "100%",
            color: "#FFFFFF",
            marginBottom: "14px",
            marginTop: "2px",
          }}
        >
          Enquiry Form
        </h3>

        {/* 2-Column Responsive Layout */}
        <div className="row g-0 g-md-4 align-items-center">
          {/* LEFT COLUMN: White Enquiry Form Card */}
          <div className="col-12 col-md-6 order-2 order-md-1">
            <div
              className="bg-white text-dark shadow-sm position-relative plan-event-white-card"
              style={{
                borderRadius: "22px",
                padding: "30px 24px 26px 24px",
              }}
            >
              <style>{`
                .enquiry-form-input::placeholder {
                  font-family: 'Jost', sans-serif !important;
                  font-size: 12px !important;
                  font-weight: 400 !important;
                  line-height: 100% !important;
                  letter-spacing: 0% !important;
                  color: #818181 !important;
                  opacity: 1 !important;
                }
                .enquiry-form-input:focus {
                  outline: none !important;
                  border-color: #FF7340 !important;
                  box-shadow: 0 0 0 2px rgba(255, 115, 64, 0.15) !important;
                }
                @keyframes planDropdownIn {
                  from {
                    opacity: 0;
                    transform: translateY(-4px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
                @media (max-width: 767.98px) {
                  .plan-event-modal-card {
                    max-width: 328px !important;
                    padding: 16px 14px 16px 14px !important;
                    border-radius: 24px !important;
                  }
                  .plan-event-white-card {
                    border-radius: 18px !important;
                    padding: 16px 14px 14px 14px !important;
                  }
                  .plan-event-form-grid {
                    gap: 8px !important;
                  }
                  .plan-event-form-rows {
                    gap: 10px !important;
                  }
                  .enquiry-form-input,
                  .plan-event-select-btn {
                    height: 40px !important;
                    padding: 0 12px !important;
                    font-size: 12px !important;
                    border-radius: 12px !important;
                  }
                  .plan-event-submit-btn {
                    height: 40px !important;
                    font-size: 15px !important;
                  }
                  .plan-event-close-btn {
                    top: 14px !important;
                    right: 14px !important;
                    width: 28px !important;
                    height: 28px !important;
                  }
                }
              `}</style>

              <h3
                className="text-center d-none d-md-block"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 400,
                  fontSize: "24px",
                  lineHeight: "100%",
                  color: "#232323",
                  marginBottom: "22px",
                }}
              >
                Enquiry Form
              </h3>

              {isSubmitted ? (
                <div
                  className="text-center py-4"
                  style={{
                    backgroundColor: "rgba(16, 185, 129, 0.08)",
                    borderRadius: "16px",
                    border: "1px solid rgba(16, 185, 129, 0.2)",
                    padding: "24px 16px",
                  }}
                >
                  <div
                    className="mx-auto mb-2 d-flex align-items-center justify-content-center"
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      backgroundColor: "#10B981",
                      color: "#fff",
                      fontSize: "24px",
                    }}
                  >
                    ✓
                  </div>
                  <h4
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 600,
                      fontSize: "18px",
                      color: "#10B981",
                      marginBottom: "6px",
                    }}
                  >
                    Enquiry Received!
                  </h4>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#475569",
                      margin: 0,
                      lineHeight: 1.4,
                    }}
                  >
                    Thank you! Our wedding specialist will connect with you within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="plan-event-form-rows"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {/* Row 1: Name & Phone */}
                  <div
                    className="plan-event-form-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "14px",
                    }}
                  >
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Name"
                      className="enquiry-form-input"
                      style={{
                        borderRadius: "12px",
                        border: "1px solid #D5D9DC",
                        height: "46px",
                        padding: "0 16px",
                        fontSize: "12px",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 400,
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "#474747",
                        backgroundColor: "#ffffff",
                        boxSizing: "border-box",
                        width: "100%",
                      }}
                    />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone"
                      className="enquiry-form-input"
                      style={{
                        borderRadius: "12px",
                        border: "1px solid #D5D9DC",
                        height: "46px",
                        padding: "0 16px",
                        fontSize: "12px",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 400,
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "#474747",
                        backgroundColor: "#ffffff",
                        boxSizing: "border-box",
                        width: "100%",
                      }}
                    />
                  </div>

                  {/* Row 2: Venue & Event Type */}
                  <div
                    className="plan-event-form-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "14px",
                    }}
                  >
                    <input
                      type="text"
                      name="venue"
                      value={formData.venue}
                      onChange={handleChange}
                      placeholder="Venue"
                      className="enquiry-form-input"
                      style={{
                        borderRadius: "12px",
                        border: "1px solid #D5D9DC",
                        height: "46px",
                        padding: "0 16px",
                        fontSize: "12px",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 400,
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "#474747",
                        backgroundColor: "#ffffff",
                        boxSizing: "border-box",
                        width: "100%",
                      }}
                    />

                    {/* Custom Event Type Dropdown */}
                    <div ref={eventTypeRef} className="position-relative" style={{ width: "100%" }}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEventTypeOpen((prev) => !prev);
                          setIsBudgetOpen(false);
                        }}
                        className="plan-event-select-btn"
                        style={{
                          borderRadius: "12px",
                          border: isEventTypeOpen ? "1px solid #FF7340" : "1px solid #D5D9DC",
                          height: "46px",
                          padding: "0 16px",
                          fontSize: "12px",
                          fontFamily: "'Jost', sans-serif",
                          fontWeight: 400,
                          lineHeight: "100%",
                          letterSpacing: "0%",
                          color: formData.eventType ? "#474747" : "#818181",
                          backgroundColor: "#ffffff",
                          boxSizing: "border-box",
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          cursor: "pointer",
                          boxShadow: isEventTypeOpen ? "0 0 0 2px rgba(255, 115, 64, 0.15)" : "none",
                          transition: "all 0.15s ease",
                        }}
                      >
                        <span className="text-truncate">{formData.eventType || "Event Type"}</span>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transform: isEventTypeOpen ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease",
                            color: "#474747",
                            marginLeft: "8px",
                            flexShrink: 0,
                          }}
                        >
                          <svg width="8" height="4" viewBox="0 0 8 4" fill="none">
                            <path d="M4 4L0 0H8L4 4Z" fill="#474747" />
                          </svg>
                        </span>
                      </button>

                      {isEventTypeOpen && (
                        <div
                          style={{
                            position: "absolute",
                            top: "calc(100% + 6px)",
                            left: 0,
                            right: 0,
                            backgroundColor: "#ffffff",
                            borderRadius: "12px",
                            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05)",
                            border: "1px solid #EAECEF",
                            zIndex: 1000,
                            overflow: "hidden",
                            animation: "planDropdownIn 0.18s ease-out forwards",
                          }}
                        >
                          {EVENT_TYPES.map((type, idx) => (
                            <div
                              key={type}
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, eventType: type }));
                                setIsEventTypeOpen(false);
                              }}
                              style={{
                                padding: "11px 16px",
                                fontFamily: "'Jost', sans-serif",
                                fontSize: "13px",
                                fontWeight: 400,
                                color: formData.eventType === type ? "#FF6636" : "#232323",
                                backgroundColor: formData.eventType === type ? "#FFF5F2" : "transparent",
                                cursor: "pointer",
                                borderBottom: idx === EVENT_TYPES.length - 1 ? "none" : "1px solid #F1F3F5",
                                transition: "all 0.15s ease",
                              }}
                              onMouseEnter={(e) => {
                                if (formData.eventType !== type) {
                                  e.currentTarget.style.backgroundColor = "#F8FAFC";
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (formData.eventType !== type) {
                                  e.currentTarget.style.backgroundColor = "transparent";
                                }
                              }}
                            >
                              {type}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Select Budget Custom Dropdown */}
                  <div ref={budgetRef} className="position-relative" style={{ width: "100%" }}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsBudgetOpen((prev) => !prev);
                        setIsEventTypeOpen(false);
                      }}
                      className="plan-event-select-btn"
                      style={{
                        borderRadius: "12px",
                        border: isBudgetOpen ? "1px solid #FF7340" : "1px solid #D5D9DC",
                        height: "46px",
                        padding: "0 16px",
                        fontSize: "12px",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 400,
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: formData.budget ? "#474747" : "#818181",
                        backgroundColor: "#ffffff",
                        boxSizing: "border-box",
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        boxShadow: isBudgetOpen ? "0 0 0 2px rgba(255, 115, 64, 0.15)" : "none",
                        transition: "all 0.15s ease",
                      }}
                    >
                      <span className="text-truncate">{formData.budget || "Budget"}</span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transform: isBudgetOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                          color: "#474747",
                          marginLeft: "8px",
                          flexShrink: 0,
                        }}
                      >
                        <svg width="8" height="4" viewBox="0 0 8 4" fill="none">
                          <path d="M4 4L0 0H8L4 4Z" fill="#474747" />
                        </svg>
                      </span>
                    </button>

                    {isBudgetOpen && (
                      <div
                        style={{
                          position: "absolute",
                          top: "calc(100% + 6px)",
                          left: 0,
                          right: 0,
                          backgroundColor: "#ffffff",
                          borderRadius: "12px",
                          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.14), 0 2px 8px rgba(0, 0, 0, 0.06)",
                          border: "1px solid #EAECEF",
                          zIndex: 1000,
                          overflow: "hidden",
                          animation: "planDropdownIn 0.18s ease-out forwards",
                        }}
                      >
                        {BUDGET_OPTIONS.map((b, idx) => (
                          <div
                            key={b}
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, budget: b }));
                              setIsBudgetOpen(false);
                            }}
                            style={{
                              padding: "12px 18px",
                              fontFamily: "'Jost', sans-serif",
                              fontSize: "13px",
                              fontWeight: 400,
                              color: formData.budget === b ? "#FF6636" : "#232323",
                              backgroundColor: formData.budget === b ? "#FFF5F2" : "transparent",
                              cursor: "pointer",
                              borderBottom: idx === BUDGET_OPTIONS.length - 1 ? "none" : "1px solid #F1F3F5",
                              transition: "all 0.15s ease",
                            }}
                            onMouseEnter={(e) => {
                              if (formData.budget !== b) {
                                e.currentTarget.style.backgroundColor = "#F8FAFC";
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (formData.budget !== b) {
                                e.currentTarget.style.backgroundColor = "transparent";
                              }
                            }}
                          >
                            {b}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Row 4: Submit Button (Full width matching Select Budget, height 46px, pill 50px) */}
                  <div style={{ paddingTop: "8px" }}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="plan-event-submit-btn"
                      style={{
                        width: "100%",
                        height: "46px",
                        borderRadius: "50px",
                        background: "linear-gradient(180deg, #FF7340 0%, #E04A14 100%)",
                        boxShadow: "0px 4px 32px rgba(0, 0, 0, 0.09)",
                        border: "none",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 400,
                        fontSize: "16px",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) {
                          e.currentTarget.style.opacity = "0.95";
                          e.currentTarget.style.transform = "translateY(-1px)";
                          e.currentTarget.style.boxShadow = "0px 6px 34px rgba(0, 0, 0, 0.12)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSubmitting) {
                          e.currentTarget.style.opacity = "1";
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "0px 4px 32px rgba(0, 0, 0, 0.09)";
                        }
                      }}
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Orange Banner Content with Features & Ratings (Desktop only) */}
          <div className="d-none d-md-block col-12 col-md-6 order-1 order-md-2 text-start">
            {/* Title (Jost, 24px, 400, #FFFFFF) */}
            <h2
              className="mb-2"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 400,
                fontSize: "24px",
                lineHeight: "1.25",
                color: "#FFFFFF",
              }}
            >
              Start Your Dream Wedding Planning With Us
            </h2>

            {/* Subtitle */}
            <p
              className="mb-3"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "14px",
                color: "rgba(255, 255, 255, 0.95)",
                lineHeight: "1.4",
              }}
            >
              Contact us today, and get reply with in{" "}
              <strong style={{ fontWeight: 700, color: "#ffffff" }}>24 hours!</strong>
            </p>

            {/* Dashed Separator */}
            <div
              style={{
                borderBottom: "1px dashed rgba(255, 255, 255, 0.45)",
                marginBottom: "18px",
              }}
            />

            {/* 3 Feature Bullets (Jost, 12-13px, SemiBold 600, #FFFFFF) */}
            <div className="d-flex flex-column gap-2 mb-4">
              {/* Feature 1 */}
              <div className="d-flex align-items-center gap-2">
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "20px",
                    height: "20px",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  <img
                    src="/filter_vintage.svg"
                    alt="Personalized Wedding Décor Design"
                    width={18}
                    height={18}
                    style={{ display: "block" }}
                  />
                </span>
                <span
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                    fontSize: "12px",
                    lineHeight: "100%",
                    color: "#FFFFFF",
                  }}
                >
                  Personalized Wedding Décor Design
                </span>
              </div>

              {/* Feature 2 */}
              <div className="d-flex align-items-center gap-2">
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "20px",
                    height: "20px",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  <img
                    src="/globe_location_pin.svg"
                    alt="Venue Selection And Booking"
                    width={18}
                    height={18}
                    style={{ display: "block" }}
                  />
                </span>
                <span
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                    fontSize: "12px",
                    lineHeight: "100%",
                    color: "#FFFFFF",
                  }}
                >
                  Venue Selection And Booking
                </span>
              </div>

              {/* Feature 3 */}
              <div className="d-flex align-items-center gap-2">
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "20px",
                    height: "20px",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  <img
                    src="/partner_heart.svg"
                    alt="Complete Wedding Coordination"
                    width={18}
                    height={18}
                    style={{ display: "block" }}
                  />
                </span>
                <span
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                    fontSize: "12px",
                    lineHeight: "100%",
                    color: "#FFFFFF",
                  }}
                >
                  Complete Wedding Coordination
                </span>
              </div>
            </div>

            {/* Bottom Review Ratings Box (Full width, radius 12px, Linear Gradient #FA7257 to #E84628) */}
            <div
              style={{
                background: "linear-gradient(180deg, #FA7257 0%, #E84628 100%)",
                borderRadius: "12px",
                width: "100%",
                minHeight: "73px",
                padding: "12px 14px",
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                alignItems: "center",
                textAlign: "center",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.08)",
              }}
            >
              {/* Rating 1 */}
              <div>
                <div
                  className="d-flex align-items-center justify-content-center gap-1"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                    fontSize: "20px",
                    color: "#FFFFFF",
                    lineHeight: 1,
                    marginBottom: "4px",
                  }}
                >
                  <span>4.8</span>
                  <span style={{ color: "#FFE600", fontSize: "16px" }}>★</span>
                </div>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  WedMeGood
                </div>
              </div>

              {/* Rating 2 */}
              <div>
                <div
                  className="d-flex align-items-center justify-content-center gap-1"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                    fontSize: "20px",
                    color: "#FFFFFF",
                    lineHeight: 1,
                    marginBottom: "4px",
                  }}
                >
                  <span>5</span>
                  <span style={{ color: "#FFE600", fontSize: "16px" }}>★</span>
                </div>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  WeddingWire
                </div>
              </div>

              {/* Rating 3 */}
              <div>
                <div
                  className="d-flex align-items-center justify-content-center gap-1"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                    fontSize: "20px",
                    color: "#FFFFFF",
                    lineHeight: 1,
                    marginBottom: "4px",
                  }}
                >
                  <span>5</span>
                  <span style={{ color: "#FFE600", fontSize: "16px" }}>★</span>
                </div>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  WeddingSutra
                </div>
              </div>

              {/* Rating 4 */}
              <div>
                <div
                  className="d-flex align-items-center justify-content-center gap-1"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 400,
                    fontSize: "20px",
                    color: "#FFFFFF",
                    lineHeight: 1,
                    marginBottom: "4px",
                  }}
                >
                  <span>4.8</span>
                  <span style={{ color: "#FFE600", fontSize: "16px" }}>★</span>
                </div>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  WedAbout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

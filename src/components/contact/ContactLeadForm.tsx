"use client";

import { useState } from "react";

interface ContactLeadFormProps {
  disclaimer?: string;
}

export default function ContactLeadForm({
  disclaimer = "Your Data is 100% Confidential or encrypted in our Non-Disclosure Agreement",
}: ContactLeadFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    venue: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepared for backend leads import endpoint
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://cms.fiestroevents.com/api/v1";
      await fetch(`${apiUrl}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }).catch(() => {
        // Graceful fallback if backend leads endpoint is not yet connected
      });

      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch {
      // Fallback
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-100 h-100 d-flex flex-column" style={{ background: "transparent" }}>
      {isSubmitted && (
        <div className="alert alert-success rounded-3 mb-4 py-2 px-3 small" role="alert">
          <i className="bi bi-check-circle-fill me-2"></i>
          Thank you! We have received your inquiry and our team will connect with you shortly.
        </div>
      )}

      <div className="w-100 flex-grow-1 position-relative" style={{ height: "440px", minHeight: "440px" }}>
        <iframe
          src="https://crm.fiestroevents.com/forms/wtl/613f52520b4b55de46026ce6a8f6ea34"
          width="100%"
          height="100%"
          title="Fiestro Events Enquiry Form"
          style={{
            border: "none",
            width: "100%",
            height: "100%",
            minHeight: "440px",
            display: "block",
            overflow: "hidden",
            background: "transparent",
          }}
          loading="lazy"
          allowFullScreen
          scrolling="no"
        />
      </div>

      {/* Confidentiality Disclaimer */}
      <div className="d-flex align-items-center justify-content-center gap-2 mt-3 text-center">
        <svg
          width="16"
          height="18"
          viewBox="0 0 16 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M8 0L0 3.2V7.2C0 12.16 3.42 16.78 8 18C12.58 16.78 16 12.16 16 7.2V3.2L8 0Z"
            fill="#10B981"
          />
          <circle cx="8" cy="7" r="1.8" fill="white" />
          <path d="M7.1 7.2H8.9L9.3 11.5H6.7L7.1 7.2Z" fill="white" />
        </svg>
        <span
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "13px",
            color: "#333333",
            lineHeight: "1.4",
          }}
        >
          {disclaimer}
        </span>
      </div>
    </div>
  );
}

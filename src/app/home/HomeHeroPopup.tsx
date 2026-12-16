"use client";

import React, { useState } from "react";
import styles from "./home.module.css";

export default function HomeHeroPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    celebrationType: "Destination Wedding",
    destination: "",
    guests: "Grand (120 – 300 Guests)",
    season: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
    }, 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={styles.heroBtnPrimary}
      >
        Plan My Event <span>&rarr;</span>
      </button>

      {isOpen && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={styles.modalContainer}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalCloseBtn}
              onClick={() => setIsOpen(false)}
              aria-label="Close popup"
            >
              &times;
            </button>

            <div className={styles.modalRight}>
              <div className={styles.modalEyebrow}>PRIVATE CONCIERGE</div>
              <h3 className={styles.modalRightTitle}>Plan Your Celebration</h3>
              <p className={styles.modalRightSubtitle}>
                Share a few details and our senior wedding architect will curate
                a tailored venue &amp; budget proposal within 24 hours.
              </p>

              {submitted ? (
                <div className={styles.modalSuccess}>
                  Thank you! Our concierge team will reach out within 24 hours.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.modalForm}>
                  <div className={styles.modalFormGrid}>
                    <div className={styles.modalField}>
                      <label className={styles.modalLabel}>YOUR NAME *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Ananya Sharma"
                        className={styles.modalInput}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                    <div className={styles.modalField}>
                      <label className={styles.modalLabel}>
                        PHONE / WHATSAPP *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        className={styles.modalInput}
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                    <div className={styles.modalField}>
                      <label className={styles.modalLabel}>
                        CELEBRATION TYPE
                      </label>
                      <select
                        className={styles.modalInput}
                        value={formData.celebrationType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            celebrationType: e.target.value,
                          })
                        }
                      >
                        <option value="Destination Wedding">
                          Destination Wedding
                        </option>
                        <option value="Royal Palace Wedding">
                          Royal Palace Wedding
                        </option>
                        <option value="Corporate Gala">Corporate Gala</option>
                        <option value="Private Celebration">
                          Private Celebration
                        </option>
                      </select>
                    </div>
                    <div className={styles.modalField}>
                      <label className={styles.modalLabel}>
                        PREFERRED DESTINATION
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Udaipur, Jaipur, Lake Como"
                        className={styles.modalInput}
                        value={formData.destination}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            destination: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className={styles.modalField}>
                      <label className={styles.modalLabel}>
                        ESTIMATED GUESTS
                      </label>
                      <select
                        className={styles.modalInput}
                        value={formData.guests}
                        onChange={(e) =>
                          setFormData({ ...formData, guests: e.target.value })
                        }
                      >
                        <option value="Intimate (Under 120 Guests)">
                          Intimate (Under 120 Guests)
                        </option>
                        <option value="Grand (120 – 300 Guests)">
                          Grand (120 – 300 Guests)
                        </option>
                        <option value="Royal (300+ Guests)">
                          Royal (300+ Guests)
                        </option>
                      </select>
                    </div>
                    <div className={styles.modalField}>
                      <label className={styles.modalLabel}>
                        TARGET MONTH / SEASON
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Winter 2026 / Feb 2027"
                        className={styles.modalInput}
                        value={formData.season}
                        onChange={(e) =>
                          setFormData({ ...formData, season: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className={styles.modalField}>
                    <label className={styles.modalLabel}>
                      VISION &amp; NOTES
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your dream palace, vibe, or special requests..."
                      className={styles.modalTextarea}
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                    />
                  </div>

                  <button type="submit" className={styles.modalSubmitBtn}>
                    Submit
                  </button>
                  <div className={styles.modalFooterNote}>
                    Your information is securely encrypted and safe with us.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

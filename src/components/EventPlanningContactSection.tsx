"use client";

export default function EventPlanningContactSection() {
  return (
    <section id="inquiry-form" className="top-bottom-space bg-white event-planning-contact-section">
      <div className="container-width">
        <div className="row g-5 align-items-center">
          {/* Left Column: Heading & Contact Info */}
          <div className="col-12 col-lg-5">
            {/* Title (Futura LT, 36px, Weight 400, Line-height 48px, #232323) */}
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontWeight: 400,
                fontSize: "36px",
                lineHeight: "48px",
                color: "#232323",
              }}
            >
              Ready to Plan Your Next Event?
            </h2>

            {/* Sub-heading (Jost, 20px, Weight 400, Line-height 28px, #4E5152) */}
            <p
              className="mb-4"
              style={{
                fontWeight: 400,
                fontSize: "20px",
                lineHeight: "28px",
                color: "#4E5152",
              }}
            >
              Fill out the form, and our team will get back to you within 24 hours.
            </p>

            {/* Contact Items List */}
            <div className="d-flex flex-column gap-4 pt-2">
              {/* Item 1: Our Office */}
              <div className="d-flex align-items-start gap-3">
                <div
                  className="rounded-circle bg-light d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: "44px", height: "44px" }}
                >
                  <i className="bi bi-geo-alt fs-5 text-dark"></i>
                </div>
                <div>
                  <h4
                    className="m-0 mb-1"
                    style={{
                      fontWeight: 600,
                      fontSize: "16px",
                      lineHeight: "100%",
                      color: "#232323",
                    }}
                  >
                    Our Office
                  </h4>
                  <p
                    className="m-0"
                    style={{
                      fontWeight: 400,
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "#4E5152",
                      maxWidth: "310px",
                    }}
                  >
                    Fiestro Events Plot N-121,01st Floor, Chitrakoot Marg, Vaishali Nagar Jaipur, Rajasthan , India( 302021)
                  </p>
                </div>
              </div>

              {/* Item 2: Call Us */}
              <div className="d-flex align-items-start gap-3">
                <div
                  className="rounded-circle bg-light d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: "44px", height: "44px" }}
                >
                  <i className="bi bi-telephone fs-5 text-dark"></i>
                </div>
                <div>
                  <h4
                    className="m-0 mb-1"
                    style={{
                      fontWeight: 600,
                      fontSize: "16px",
                      lineHeight: "100%",
                      color: "#232323",
                    }}
                  >
                    Call Us
                  </h4>
                  <p
                    className="m-0"
                    style={{
                      fontWeight: 400,
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "#4E5152",
                    }}
                  >
                    +91-7838426565
                  </p>
                </div>
              </div>

              {/* Item 3: Mail Us */}
              <div className="d-flex align-items-start gap-3">
                <div
                  className="rounded-circle bg-light d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: "44px", height: "44px" }}
                >
                  <i className="bi bi-envelope fs-5 text-dark"></i>
                </div>
                <div>
                  <h4
                    className="m-0 mb-1"
                    style={{
                      fontWeight: 600,
                      fontSize: "16px",
                      lineHeight: "100%",
                      color: "#232323",
                    }}
                  >
                    Mail Us
                  </h4>
                  <p
                    className="m-0"
                    style={{
                      fontWeight: 400,
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "#4E5152",
                    }}
                  >
                    info@fiestroevents.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: CRM Web-to-Lead Form Iframe Card */}
          <div className="col-12 col-lg-7">
            <div
              className=""
            >
              <iframe
                src="https://crm.fiestroevents.com/forms/wtl/613f52520b4b55de46026ce6a8f6ea34"
                width="100%"
                height="500"
                title="Fiestro Events Enquiry Form"
                style={{
                  border: "none",
                  width: "100%",
                  maxWidth: "100%",
                  display: "block",
                }}
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section >
  );
}

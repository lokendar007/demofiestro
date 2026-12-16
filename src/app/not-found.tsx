import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Fiestro Events",
  description: "The venue or page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-white py-5">
      <div className="container text-center py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <span
              className="d-inline-block fw-bold mb-3"
              style={{
                fontSize: "96px",
                lineHeight: "1",
                background: "linear-gradient(135deg, #FF703D, #F26633)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              }}
            >
              404
            </span>
            <h1
              className="mb-3"
              style={{
                fontSize: "28px",
                fontWeight: 600,
                color: "#232323",
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              }}
            >
              Venue or Page Not Found
            </h1>
            <p
              className="text-muted mb-4"
              style={{
                fontSize: "15px",
                lineHeight: "1.6",
                maxWidth: "460px",
                margin: "0 auto 24px",
              }}
            >
              The venue details or page you are looking for does not exist, has been removed, or no hotel details were configured.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <Link
                href="/venues"
                className="btn btn-fiestro text-decoration-none d-inline-flex align-items-center justify-content-center"
                style={{ minWidth: "180px", height: "46px", borderRadius: "24px" }}
              >
                Explore Venues
              </Link>
              <Link
                href="/"
                className="btn btn-outline-dark d-inline-flex align-items-center justify-content-center"
                style={{ minWidth: "160px", height: "46px", borderRadius: "24px" }}
              >
                Go to Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

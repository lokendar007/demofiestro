"use client";

interface FeaturedVenuesSectionProps {
  showHeading?: boolean;
}

export default function FeaturedVenuesSection({ showHeading = false }: FeaturedVenuesSectionProps) {
  return (
    <section className="py-4 featured-section pt-0 mb-3">
      <div className="container py-2">
        {showHeading && <h2 className="featured-title mb-4 text-center">Featured On</h2>}
        <div className="featured-logos-row d-flex align-items-center justify-content-between flex-wrap gap-4">
          <div className="featured-logo-wrapper text-center">
            <img src="/img/featured-1.png" alt="WedMeGood" className="featured-logo-img" style={{ maxHeight: "36px", width: "auto" }} />
          </div>
          <div className="featured-logo-wrapper text-center">
            <img src="/img/featured-2.png" alt="WeddingSutra" className="featured-logo-img" style={{ maxHeight: "36px", width: "auto" }} />
          </div>
          <div className="featured-logo-wrapper text-center">
            <img src="/img/featured-3.png" alt="WeddingWire" className="featured-logo-img" style={{ maxHeight: "36px", width: "auto" }} />
          </div>
          <div className="featured-logo-wrapper text-center">
            <img src="/img/featured-4.png" alt="TripAdvisor" className="featured-logo-img" style={{ maxHeight: "36px", width: "auto" }} />
          </div>
          <div className="featured-logo-wrapper text-center">
            <img src="/img/featured-5.png" alt="ShaadiSaga" className="featured-logo-img" style={{ maxHeight: "36px", width: "auto" }} />
          </div>
        </div>
      </div>
    </section>
  );
}


"use client";

import { useState } from "react";

export default function GallerySection() {
  const [galleryPage, setGalleryPage] = useState<number>(0);
  const [galleryFade, setGalleryFade] = useState<boolean>(false);

  const gallerySlides = [
    [
      { img: "/img/wedding-gallery-1.png", title: "Rohit and Bhavya", location: "Rambagh palace, Jaipur" },
      { img: "/img/wedding-gallery-2.png", title: "Amit and Priya", location: "Taj Falaknuma, Hyderabad" },
      { img: "/img/wedding-gallery-3.png", title: "Vikram and Neha", location: "Umaid Bhawan, Jodhpur" },
    ],
    [
      { img: "/img/wedding-gallery-1.png", title: "Arjun and Meera", location: "Leela Palace, Udaipur" },
      { img: "/img/wedding-gallery-2.png", title: "Karan and Siya", location: "ITC Grand Bharat, Gurgaon" },
      { img: "/img/wedding-gallery-3.png", title: "Sahil and Isha", location: "Oberoi Amarvilas, Agra" },
    ],
    [
      { img: "/img/wedding-gallery-2.png", title: "Raj and Ananya", location: "Suryagarh, Jaisalmer" },
      { img: "/img/wedding-gallery-3.png", title: "Manish and Ritu", location: "Chunda Palace, Udaipur" },
      { img: "/img/wedding-gallery-1.png", title: "Dev and Pooja", location: "Samode Palace, Jaipur" },
    ],
    [
      { img: "/img/wedding-gallery-3.png", title: "Nikhil and Kavya", location: "Taj Lake Palace, Udaipur" },
      { img: "/img/wedding-gallery-1.png", title: "Rohan and Simran", location: "Fairmont, Jaipur" },
      { img: "/img/wedding-gallery-2.png", title: "Aditya and Tanya", location: "Alila Fort, Bishangarh" },
    ],
  ];

  const handleGalleryDotClick = (pageIndex: number) => {
    if (pageIndex === galleryPage) return;
    setGalleryFade(true);
    setTimeout(() => {
      setGalleryPage(pageIndex);
      setGalleryFade(false);
    }, 300);
  };

  return (
    <section className="py-5 gallery-section pt-3">
      <div className="container py-4">
        <h2 className="gallery-title">Our Wedding Gallery</h2>
        <div
          className="row g-4 justify-content-center"
          style={{
            opacity: galleryFade ? 0 : 1,
            transition: "opacity 0.3s ease",
          }}
        >
          {gallerySlides[galleryPage].map((item, idx) => (
            <div key={`${galleryPage}-${idx}`} className="col-12 col-md-4">
              <div className="gallery-card-wrapper">
                <div className="gallery-card">
                  <div className="gallery-card-img-wrapper">
                    <img src={item.img} alt={item.title} className="gallery-card-img" />
                  </div>
                  <div className="gallery-card-footer">
                    <h3 className="gallery-card-title">{item.title}</h3>
                    <div className="gallery-location">
                      <i className="bi bi-geo-alt-fill"></i>
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>
                <button className="gallery-card-btn" aria-label="View wedding detail">
                  <i className="bi bi-arrow-up-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="gallery-pagination">
          {gallerySlides.map((_, dotIdx) => (
            <span
              key={dotIdx}
              className={`gallery-dot${dotIdx === galleryPage ? " active" : ""}`}
              onClick={() => handleGalleryDotClick(dotIdx)}
              style={{ cursor: "pointer" }}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}

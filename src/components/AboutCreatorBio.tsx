"use client";

import React, { useState } from "react";

interface AboutCreatorBioProps {
  bio: string;
}

export default function AboutCreatorBio({ bio }: AboutCreatorBioProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <p
        className={`creator-bio mb-2 mb-md-0 ${
          expanded ? "" : "creator-bio-mobile-clamp"
        }`}
      >
        {bio}
      </p>
      <button
        type="button"
        className="d-inline-block d-md-none"
        onClick={() => setExpanded((prev) => !prev)}
        style={{
          background: "none",
          border: "none",
          padding: 0,
          color: "#f2612d",
          fontWeight: 600,
          fontSize: "0.95rem",
          cursor: "pointer",
        }}
      >
        {expanded ? "Read Less" : "Read More"}
      </button>
    </>
  );
}

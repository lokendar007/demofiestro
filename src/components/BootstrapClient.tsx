"use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    // Dynamically import Bootstrap JS on the client side
    // @ts-expect-error bootstrap bundle doesn't have direct type declarations
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}

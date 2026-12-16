import React from "react";

export interface PageJsonLdProps {
  schema?: any;
}

/**
 * Universal JSON-LD Schema Renderer
 * Safely handles strings, objects, arrays, and JSON parsing errors.
 * Compatible with both Server Components and Client Components in Next.js App Router.
 */
export default function PageJsonLd({ schema }: PageJsonLdProps) {
  if (!schema) return null;

  let jsonContent: string | null = null;

  if (typeof schema === "string") {
    const trimmed = schema.trim();
    if (!trimmed) return null;
    try {
      const parsed = JSON.parse(trimmed);
      jsonContent = JSON.stringify(parsed);
    } catch {
      // If it's already a string representation that might fail JSON.parse due to unescaped control chars,
      // verify basic json-like structure before embedding
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        jsonContent = trimmed;
      }
    }
  } else if (typeof schema === "object") {
    try {
      jsonContent = JSON.stringify(schema);
    } catch {
      return null;
    }
  }

  if (!jsonContent) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonContent }}
    />
  );
}


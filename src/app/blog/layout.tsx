import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Planning Blogs & Ideas | Fiestro Events",
  description:
    "Explore Fiestro Events' wedding blogs for expert tips, destination wedding ideas, venue inspiration, décor trends and practical planning advice.",
  alternates: {
    canonical: "https://www.fiestroevents.com/blog",
  },
  openGraph: {
    title: "Wedding Planning Blogs & Ideas | Fiestro Events",
    description:
      "Explore Fiestro Events' wedding blogs for expert tips, destination wedding ideas, venue inspiration, décor trends and practical planning advice.",
    url: "https://www.fiestroevents.com/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

"use client";

import React, { useState } from "react";
import styles from "./home.module.css";

interface FaqItem {
  question?: string;
  q?: string;
  answer?: string;
  a?: string;
}

interface HomeFaqSectionProps {
  data?: {
    title?: string;
    faqs?: FaqItem[];
    items?: FaqItem[];
  };
}

const FALLBACK_FAQS: FaqItem[] = [
  {
    question: "What services does Fiestro Events offer as an event planner in India?",
    answer:
      "Fiestro Events offers comprehensive wedding and event management solutions including venue selection, wedding décor & design, entertainment & hospitality, pre-wedding photography, and curated destination wedding experiences.",
  },
  {
    question: "Does Fiestro Events plan destination weddings across India?",
    answer:
      "Yes, we plan and execute luxury destination weddings across Jaipur, Udaipur, Jodhpur, Jaisalmer, Goa, Kerala, Rishikesh, and international destinations.",
  },
  {
    question: "How much does a wedding planner in India cost?",
    answer:
      "Our packages are tailored to your guest count, destination, venue selection, and décor requirements. Reach out for a bespoke proposal.",
  },
  {
    question: "Why should I hire a professional wedding planner in India?",
    answer:
      "A professional planner manages vendor negotiations, logistics, timelines, hospitality, and on-site production so you and your family can enjoy every moment stress-free.",
  },
  {
    question: "Can Fiestro Events plan luxury and royal weddings?",
    answer:
      "Yes, we specialize in royal palace buyouts, heritage fort celebrations, and bespoke 5-star resort weddings.",
  },
  {
    question: "How can I book Fiestro Events for my wedding or corporate event?",
    answer:
      "Simply click 'Plan My Event' or reach out via our Contact Us page, and our senior wedding architect will connect with you within 24 hours.",
  },
];

export default function HomeFaqSection({ data }: HomeFaqSectionProps) {
  const rawFaqs = data?.faqs || data?.items || [];
  const items = (rawFaqs.length >= 6 ? rawFaqs : [...rawFaqs, ...FALLBACK_FAQS]).slice(0, 6);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const leftItems = items.slice(0, 3);
  const rightItems = items.slice(3, 6);

  const renderCard = (item: FaqItem, idx: number) => {
    const isOpen = openIdx === idx;
    return (
      <div
        key={idx}
        className={`${styles.faqCard} ${isOpen ? styles.faqCardOpen : ""}`}
      >
        <button
          type="button"
          onClick={() => setOpenIdx(isOpen ? null : idx)}
          className={styles.faqBtn}
          aria-expanded={isOpen}
        >
          <span className={styles.faqQuestion}>{item.question || item.q}</span>
          <span className={styles.faqChevron}>{isOpen ? "−" : "+"}</span>
        </button>
        {isOpen && (
          <div className={styles.faqAnswer}>{item.answer || item.a}</div>
        )}
      </div>
    );
  };

  return (
    <section className={styles.faqWrapper}>
      <div className={styles.faqContainer}>
        <h2 className={styles.faqTitle}>
          {data?.title || "Frequently Asked Questions"}
        </h2>

        <div className={styles.faqColumns}>
          <div className={styles.faqCol}>
            {leftItems.map((item, i) => renderCard(item, i))}
          </div>
          <div className={styles.faqCol}>
            {rightItems.map((item, i) => renderCard(item, i + 3))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { DestinationWeddingPageData } from "@/services/pagesService";

// Indian Destination Templates
import JaipurWeddingPlannerClient from "@/app/destination-wedding-planner-in-jaipur/JaipurWeddingPlannerClient";
import UdaipurWeddingPlannerClient from "@/app/destination-wedding-planner-in-udaipur/UdaipurWeddingPlannerClient";
import JodhpurWeddingPlannerClient from "@/app/destination-wedding-planner-in-jodhpur/JodhpurWeddingPlannerClient";
import JaisalmerWeddingPlannerClient from "@/app/destination-wedding-planner-in-jaisalmer/JaisalmerWeddingPlannerClient";
import RanthamboreWeddingPlannerClient from "@/app/destination-wedding-planner-in-ranthambore/RanthamboreWeddingPlannerClient";
import DelhiWeddingPlannerClient from "@/app/destination-wedding-planner-in-delhi/DelhiWeddingPlannerClient";
import GoaWeddingPlannerClient from "@/app/destination-wedding-planner-in-goa/GoaWeddingPlannerClient";
import JimCorbettWeddingPlannerClient from "@/app/destination-wedding-planner-in-jim-corbett/JimCorbettWeddingPlannerClient";
import MussoorieWeddingPlannerClient from "@/app/destination-wedding-planner-in-mussoorie/MussoorieWeddingPlannerClient";
import RishikeshWeddingPlannerClient from "@/app/destination-wedding-planner-in-rishikesh/RishikeshWeddingPlannerClient";
import NainitalWeddingPlannerClient from "@/app/destination-wedding-planner-in-nainital/NainitalWeddingPlannerClient";
import AgraWeddingPlannerClient from "@/app/destination-wedding-planner-in-agra/AgraWeddingPlannerClient";
import ChandigarhWeddingPlannerClient from "@/app/destination-wedding-planner-in-chandigarh/ChandigarhWeddingPlannerClient";
// International Destination Templates
import MaldivesWeddingPlannerClient from "@/app/destination-wedding-in-maldives/MaldivesWeddingPlannerClient";
import IndonesiaWeddingPlannerClient from "@/app/destination-wedding-in-indonesia/IndonesiaWeddingPlannerClient";
import VietnamWeddingPlannerClient from "@/app/destination-wedding-in-vietnam/VietnamWeddingPlannerClient";
import UAEWeddingPlannerClient from "@/app/destination-wedding-in-uae/UAEWeddingPlannerClient";
import ThailandWeddingPlannerClient from "@/app/destination-wedding-in-thailand/ThailandWeddingPlannerClient";
import BrazilWeddingPlannerClient from "@/app/destination-wedding-in-brazil/BrazilWeddingPlannerClient";
import AlgeriaWeddingPlannerClient from "@/app/destination-wedding-planner-in-algeria/AlgeriaWeddingPlannerClient";
import AfghanistanWeddingPlannerClient from "@/app/destination-wedding-planner-in-afghanistan/AfghanistanWeddingPlannerClient";

export interface DestinationTemplateDispatcherProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

/**
 * Resolves the destination template identifier from either CRM page_reference_type
 * or slug fallback. Supports all 13 Indian + 8 International destination templates.
 */
export function resolveDestinationTemplate(
  pageReferenceType?: string,
  slug: string = ""
): string {
  const ref = (pageReferenceType || "").trim().toLowerCase();
  const s = slug.trim().toLowerCase();

  // 1. Direct match on page_reference_type (from CRM)
  if (ref) {
    if (ref.includes("jaipur")) return "jaipur-template";
    if (ref.includes("udaipur")) return "udaipur-template";
    if (ref.includes("jodhpur")) return "jodhpur-template";
    if (ref.includes("jaisalmer")) return "jaisalmer-template";
    if (ref.includes("ranthambor")) return "ranthambore-template";
    if (ref.includes("delhi")) return "delhi-template";
    if (ref.includes("goa")) return "goa-template";
    if (ref.includes("corbett") || ref.includes("jim")) return "jimcorbett-template";
    if (ref.includes("mussoorie") || ref.includes("mussorie")) return "mussoorie-template";
    if (ref.includes("rishikesh")) return "rishikesh-template";
    if (ref.includes("nainital")) return "nainital-template";
    if (ref.includes("agra")) return "agra-template";
    if (ref.includes("chandigarh")) return "chandigarh-template";

    if (ref.includes("maldives")) return "maldives-template";
    if (ref.includes("indonesia") || ref.includes("bali")) return "indonesia-template";
    if (ref.includes("vietnam")) return "vietnam-template";
    if (ref.includes("uae") || ref.includes("dubai")) return "uae-template";
    if (ref.includes("thailand")) return "thailand-template";
    if (ref.includes("brazil")) return "brazil-template";
    if (ref.includes("algeria")) return "algeria-template";
    if (ref.includes("afghanistan")) return "afghanistan-template";
  }

  // 2. Safe fallback from slug when page_reference_type is not configured
  if (s.includes("jaipur")) return "jaipur-template";
  if (s.includes("udaipur")) return "udaipur-template";
  if (s.includes("jodhpur")) return "jodhpur-template";
  if (s.includes("jaisalmer")) return "jaisalmer-template";
  if (s.includes("ranthambor")) return "ranthambore-template";
  if (s.includes("delhi")) return "delhi-template";
  if (s.includes("goa")) return "goa-template";
  if (s.includes("corbett") || s.includes("jim")) return "jimcorbett-template";
  if (s.includes("mussoorie") || s.includes("mussorie")) return "mussoorie-template";
  if (s.includes("rishikesh")) return "rishikesh-template";
  if (s.includes("nainital")) return "nainital-template";
  if (s.includes("agra")) return "agra-template";
  if (s.includes("chandigarh")) return "chandigarh-template";

  if (s.includes("maldives")) return "maldives-template";
  if (s.includes("indonesia") || s.includes("bali")) return "indonesia-template";
  if (s.includes("vietnam")) return "vietnam-template";
  if (s.includes("uae") || s.includes("dubai")) return "uae-template";
  if (s.includes("thailand")) return "thailand-template";
  if (s.includes("brazil")) return "brazil-template";
  if (s.includes("algeria")) return "algeria-template";
  if (s.includes("afghanistan")) return "afghanistan-template";

  return "jaipur-template";
}

/**
 * Universal destination template dispatcher: renders the designated destination template
 * design based on page_reference_type with the dynamic content of the page.
 */
export default function DestinationTemplateDispatcher({
  initialData,
  slug,
}: DestinationTemplateDispatcherProps) {
  const refType =
    initialData?.page_reference_type ||
    initialData?.hero?.page_reference_type ||
    "";

  const targetSlug = slug || initialData?.slug || "";
  const resolvedTemplate = resolveDestinationTemplate(refType, targetSlug);

  const renderContent = () => {
    switch (resolvedTemplate) {
      case "jaipur-template":
        return <JaipurWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "udaipur-template":
        return <UdaipurWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "jodhpur-template":
        return <JodhpurWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "jaisalmer-template":
        return <JaisalmerWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "ranthambore-template":
        return <RanthamboreWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "delhi-template":
        return <DelhiWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "goa-template":
        return <GoaWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "jimcorbett-template":
        return <JimCorbettWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "mussoorie-template":
        return <MussoorieWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "rishikesh-template":
        return <RishikeshWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "nainital-template":
        return <NainitalWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "agra-template":
        return <AgraWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "chandigarh-template":
        return <ChandigarhWeddingPlannerClient initialData={initialData} slug={targetSlug} />;

      case "maldives-template":
        return <MaldivesWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "indonesia-template":
        return <IndonesiaWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "vietnam-template":
        return <VietnamWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "uae-template":
        return <UAEWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "thailand-template":
        return <ThailandWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "brazil-template":
        return <BrazilWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "algeria-template":
        return <AlgeriaWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
      case "afghanistan-template":
        return <AfghanistanWeddingPlannerClient initialData={initialData} slug={targetSlug} />;

      default:
        return <JaipurWeddingPlannerClient initialData={initialData} slug={targetSlug} />;
    }
  };

  return (
    <>
      <PageJsonLd schema={initialData?.custom_schema} />
      {renderContent()}
    </>
  );
}

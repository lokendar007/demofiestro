import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get("url");

  if (!url) {
    return new NextResponse("Missing url parameter", { status: 400 });
  }

  try {
    const parsedUrl = new URL(url);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return new NextResponse("Invalid protocol", { status: 400 });
    }

    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: {
        Accept: "image/*, */*",
        "User-Agent": "Mozilla/5.0 (compatible; FiestroEventsProxy/1.0)",
      },
    });

    if (!res.ok) {
      return new NextResponse(`Failed to fetch image: ${res.statusText}`, {
        status: res.status,
      });
    }

    const contentType = res.headers.get("content-type") || "";
    const isSvg =
      url.toLowerCase().includes(".svg") ||
      contentType.toLowerCase().includes("svg") ||
      contentType.toLowerCase().includes("xml");

    if (isSvg) {
      let svgText = await res.text();

      // Ensure SVG has proper viewBox so browsers can scale it inside <img>
      if (!svgText.includes("viewBox")) {
        const widthMatch = svgText.match(/width=["']([0-9.]+)["']/i);
        const heightMatch = svgText.match(/height=["']([0-9.]+)["']/i);
        const w = widthMatch ? widthMatch[1] : "1646";
        const h = heightMatch ? heightMatch[1] : "485";

        svgText = svgText.replace(
          /<svg\b([^>]*)>/i,
          `<svg $1 viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">`
        );
      } else if (!svgText.includes("preserveAspectRatio")) {
        svgText = svgText.replace(
          /<svg\b([^>]*)>/i,
          `<svg $1 preserveAspectRatio="xMidYMid meet">`
        );
      }

      return new NextResponse(svgText, {
        status: 200,
        headers: {
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    // Binary image (png, jpg, webp, gif)
    const arrayBuffer = await res.arrayBuffer();
    return new NextResponse(arrayBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType || "image/png",
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error: any) {
    console.error("[ImageProxy] Error proxying image:", error);
    return new NextResponse(error?.message || "Internal Server Error", {
      status: 500,
    });
  }
}

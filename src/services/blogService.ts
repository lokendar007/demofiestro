import { getOrCreateSessionId, getVisitorId } from "./sessionUtils";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://cms.fiestroevents.com/api/v1";

export type ReactionType = "LIKE" | "LOVE" | "INSIGHTFUL" | "FUNNY";
export type SharePlatform =
  | "WHATSAPP"
  | "FACEBOOK"
  | "TWITTER"
  | "LINKEDIN"
  | "TELEGRAM"
  | "EMAIL"
  | "COPY_LINK";

export interface BlogAuthor {
  id?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  avatar_url?: string;
  bio?: string;
}


export interface BlogMedia {
  url?: string;
  mime_type?: string;
  size?: number;
  variants?: any;
}

export interface BlogCoverImage {
  media_id?: number;
  media?: BlogMedia;
  url?: string;
}

export interface BlogCategoryRelation {
  category_id: number;
  category?: {
    id: number;
    name: string;
    slug: string;
    description?: string;
    icon_url?: string;
  };
}

export interface BlogTagRelation {
  tag_id: number;
  tag?: {
    id: number;
    name: string;
    slug: string;
  };
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  icon_url?: string;
  _count?: {
    blogs?: number;
  };
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
}

export interface BlogSeo {
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  focus_keyword?: string;
  canonical_url?: string;
  robots?: string;
  robots_index?: boolean;
  robots_follow?: boolean;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  og_type?: string;
  og_url?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_card_type?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  schema_article?: boolean;
  schema_faq?: boolean;
  schema_breadcrumb?: boolean;
  custom_schema?: any;
  seo_score?: number;
}

export interface BlogFAQ {
  id?: number;
  question: string;
  answer: string;
  sort_order?: number;
}

export interface BlogTOCItem {
  text: string;
  level: number;
  id: string;
}

export interface BlogReactionCounts {
  LIKE: number;
  LOVE: number;
  INSIGHTFUL: number;
  FUNNY: number;
}

export interface BlogPostItem {
  id: number;
  uuid?: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: any;
  cover_image?: BlogCoverImage | null;
  cover_image_alt?: string;
  author?: BlogAuthor;
  categories?: BlogCategoryRelation[];
  tags?: BlogTagRelation[];
  view_count?: number;
  created_at?: string;
  published_at?: string;
  is_featured?: boolean;
}

export interface BlogDetail extends BlogPostItem {
  seo?: BlogSeo;
  faqs?: BlogFAQ[];
  toc?: BlogTOCItem[];
  reactions?: BlogReactionCounts;
  visitor_reaction?: {
    type?: ReactionType;
    id?: number;
  } | null;
  analytics?: {
    view_count?: number;
    reaction_count?: number;
    share_count?: number;
    avg_read_time?: number;
  };
}

export interface PaginatedBlogsResponse {
  items: BlogPostItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Helper to convert JSON Editor blocks or raw HTML into valid safe HTML
 */
export function extractHtmlFromContent(content: any): string {
  if (!content) return "";
  if (typeof content === "string") {
    try {
      const parsed = JSON.parse(content);
      if (parsed.blocks && Array.isArray(parsed.blocks)) {
        return convertBlocksToHtml(parsed.blocks);
      }
      return content;
    } catch {
      return content;
    }
  }
  if (typeof content === "object") {
    if (content.blocks && Array.isArray(content.blocks)) {
      return convertBlocksToHtml(content.blocks);
    }
    if (content.html) return content.html;
    if (content.text) return `<p>${content.text}</p>`;
  }
  return String(content);
}

function convertBlocksToHtml(blocks: any[]): string {
  return blocks
    .map((block) => {
      const type = block.type;
      const data = block.data || {};
      switch (type) {
        case "header": {
          const level = data.level || 2;
          const text = data.text || "";
          const id = text
            .toLowerCase()
            .replace(/<[^>]*>/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
          return `<h${level} id="${id}">${text}</h${level}>`;
        }
        case "paragraph":
          return `<p>${data.text || ""}</p>`;
        case "list": {
          const tag = data.style === "ordered" ? "ol" : "ul";
          const items = Array.isArray(data.items)
            ? data.items
              .map(
                (item: any) =>
                  `<li>${typeof item === "string" ? item : item.content || ""}</li>`
              )
              .join("")
            : "";
          return `<${tag}>${items}</${tag}>`;
        }
        case "image": {
          const url = data.file?.url || data.url || "";
          const caption = data.caption || "";
          return `<figure class="my-4"><img src="${url}" alt="${caption}" class="img-fluid rounded-4 w-100 shadow-sm" />${caption ? `<figcaption class="text-muted small text-center mt-2">${caption}</figcaption>` : ""
            }</figure>`;
        }
        case "quote":
          return `<blockquote class="blockquote my-4 p-3 bg-light rounded-3 border-start border-4 border-danger"><p class="mb-1">${data.text || ""}</p>${data.caption ? `<footer class="blockquote-footer mt-2">${data.caption}</footer>` : ""
            }</blockquote>`;
        case "raw":
          return data.html || "";
        default:
          return data.text ? `<p>${data.text}</p>` : "";
      }
    })
    .join("\n");
}

/**
 * Ensure all h2, h3, h4 headings have unique id attributes for TOC navigation
 */
export function injectHeadingIds(html: string): string {
  if (!html) return "";
  return html.replace(/<h([2-4])\b([^>]*?)>(.*?)<\/h\1>/gi, (match, level, attrs, textHtml) => {
    if (/\bid\s*=/i.test(attrs)) return match;
    const text = textHtml.replace(/<[^>]*>/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return `<h${level} id="${id}" ${attrs}>${textHtml}</h${level}>`;
  });
}

/**
 * Extract Table of Contents from HTML
 */
export function parseTOCFromHtml(html: string): BlogTOCItem[] {
  const headings: BlogTOCItem[] = [];
  if (!html) return headings;

  const regex = /<h([2-4])\b([^>]*?)>(.*?)<\/h\1>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1], 10);
    const attrs = match[2] || "";
    const textHtml = match[3] || "";
    const rawText = textHtml.replace(/<[^>]*>/g, "").trim();
    const text = rawText
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&rsquo;/gi, "'")
      .replace(/&lsquo;/gi, "'")
      .replace(/&rdquo;/gi, '"')
      .replace(/&ldquo;/gi, '"')
      .replace(/&nbsp;/gi, " ")
      .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(dec))
      .trim();

    const idMatch = /\bid\s*=\s*['"]([^'"]+)['"]/i.exec(attrs);
    const id = idMatch
      ? idMatch[1]
      : text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    if (text) {
      headings.push({ text, level, id });
    }
  }
  return headings;
}

/**
 * Get Image URL from blog cover
 */
export function getBlogImageUrl(blog: BlogPostItem, fallback: string = "/img/blog-thumbnail.png"): string {
  if (blog.cover_image?.media?.url) return blog.cover_image.media.url;
  if (blog.cover_image?.url) return blog.cover_image.url;
  return fallback;
}

/**
 * Format blog author name
 */
export function getBlogAuthorName(author?: BlogAuthor, fallback: string = "Fiestro Team"): string {
  if (!author) return fallback;
  const fullName = `${author.first_name || ""} ${author.last_name || ""}`.trim();
  return fullName || author.email || fallback;
}

/**
 * Format blog primary category name
 */
export function getBlogCategoryName(blog: BlogPostItem, fallback: string = "Destination Wedding"): string {
  const cat = blog.categories?.[0]?.category?.name;
  return cat || fallback;
}

/**
 * Format blog published date
 */
export function formatBlogDate(dateStr?: string): string {
  if (!dateStr) return "04 Aug 2026";
  try {
    return new Date(dateStr).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

// ----------------------------------------------------
// Public Fetch APIs
// ----------------------------------------------------

export async function fetchPublicBlogs(params: {
  page?: number;
  limit?: number;
  search?: string;
  tag?: string;
  category?: string;
} = {}): Promise<PaginatedBlogsResponse> {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.append("page", params.page.toString());
  if (params.limit) searchParams.append("limit", params.limit.toString());
  if (params.search) searchParams.append("search", params.search);
  if (params.tag) searchParams.append("tag", params.tag);
  if (params.category && params.category !== "All") searchParams.append("category", params.category);

  try {
    const res = await fetch(`${API_BASE_URL}/blogs/public?${searchParams.toString()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      console.warn(`[BlogService] fetchPublicBlogs HTTP ${res.status}`);
      return { items: [], total: 0, page: 1, limit: params.limit || 10, totalPages: 0 };
    }

    const data = await res.json();
    return {
      items: data.items || [],
      total: data.total || 0,
      page: data.page || 1,
      limit: data.limit || 10,
      totalPages: data.totalPages || 1,
    };
  } catch (err) {
    console.warn("[BlogService] fetchPublicBlogs error:", err);
    return { items: [], total: 0, page: 1, limit: params.limit || 10, totalPages: 0 };
  }
}

export async function fetchBlogBySlug(slug: string): Promise<BlogDetail | null> {
  try {
    const cleanSlug = slug.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
    const res = await fetch(`${API_BASE_URL}/blogs/slug/${cleanSlug}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      console.warn(`[BlogService] fetchBlogBySlug '${slug}' HTTP ${res.status}`);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.warn(`[BlogService] fetchBlogBySlug '${slug}' error:`, err);
    return null;
  }
}

export async function fetchRelatedBlogs(options: {
  id?: number;
  slug?: string;
  limit?: number;
}): Promise<BlogPostItem[]> {
  const searchParams = new URLSearchParams();
  if (options.id) searchParams.append("id", options.id.toString());
  if (options.slug) searchParams.append("slug", options.slug);
  if (options.limit) searchParams.append("limit", options.limit.toString());

  try {
    const res = await fetch(`${API_BASE_URL}/blogs/public/related?${searchParams.toString()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.warn("[BlogService] fetchRelatedBlogs error:", err);
    return [];
  }
}

export async function fetchTrendingBlogs(limit: number = 5): Promise<BlogPostItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/public/trending?limit=${limit}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.warn("[BlogService] fetchTrendingBlogs error:", err);
    return [];
  }
}

export async function fetchBlogCategories(): Promise<BlogCategory[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories/public`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.items || [];
  } catch (err) {
    console.warn("[BlogService] fetchBlogCategories error:", err);
    return [];
  }
}

export async function fetchBlogTags(): Promise<BlogTag[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/tags`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.items || [];
  } catch (err) {
    console.warn("[BlogService] fetchBlogTags error:", err);
    return [];
  }
}

// ----------------------------------------------------
// Reaction, Share, and Reading Session Telemetry APIs
// ----------------------------------------------------

export async function reactToBlog(
  blogId: number,
  reactionType: ReactionType,
  sessionId?: string
): Promise<{ success: boolean; data?: any }> {
  try {
    const session = sessionId || getOrCreateSessionId();
    const res = await fetch(`${API_BASE_URL}/blogs/${blogId}/reactions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: reactionType,
        session_id: session,
      }),
    });

    if (!res.ok) return { success: false };
    const data = await res.json();
    return { success: true, data };
  } catch (err) {
    console.warn("[BlogService] reactToBlog error:", err);
    return { success: false };
  }
}

export async function trackBlogShare(
  blogId: number,
  platform: SharePlatform,
  visitorId?: string
): Promise<{ success: boolean }> {
  try {
    const visitor = visitorId || getVisitorId();
    const res = await fetch(`${API_BASE_URL}/blogs/${blogId}/share`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        platform,
        visitor_id: visitor,
      }),
      keepalive: true,
    });

    return { success: res.ok };
  } catch (err) {
    console.warn("[BlogService] trackBlogShare error:", err);
    return { success: false };
  }
}

export async function trackReadingSession(
  blogId: number,
  data: {
    read_seconds: number;
    scroll_percent: number;
    session_id?: string;
    visitor_id?: string;
  }
): Promise<{ success: boolean }> {
  try {
    const session = data.session_id || getOrCreateSessionId();
    const visitor = data.visitor_id || getVisitorId();
    const res = await fetch(`${API_BASE_URL}/blogs/${blogId}/reading-session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_id: session,
        visitor_id: visitor,
        read_seconds: Math.round(data.read_seconds),
        scroll_percent: Math.min(100, Math.max(0, Math.round(data.scroll_percent))),
      }),
      keepalive: true,
    });

    return { success: res.ok };
  } catch (err) {
    console.warn("[BlogService] trackReadingSession error:", err);
    return { success: false };
  }
}

export function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

export function parseFaqsFromHtml(html: string): {
  cleanedHtml: string;
  extractedFaqs: Array<{ question: string; answer: string }>;
} {
  if (!html) return { cleanedHtml: "", extractedFaqs: [] };

  // 1. Match FAQ heading across all blogs:
  const hMatch = html.match(
    /<h([1-4])\b[^>]*>(?:(?!<\/?h\1>).)*?\b(?:frequently\s+asked|faqs?)\b(?:(?!<\/?h\1>).)*?<\/h\1>/i
  );
  let pMatch = null;
  if (!hMatch) {
    pMatch = html.match(
      /<(p|div)\b[^>]*>(?:<[^>]+>)*\s*(?:frequently\s+asked[\s\S]*?|faqs?[\s\S]*?)(?:<[^>]+>)*\s*<\/\1>/i
    );
    if (pMatch && stripHtmlTags(pMatch[0]).length > 120) {
      pMatch = null;
    }
  }

  const match = hMatch || pMatch;
  if (!match || match.index === undefined) {
    return { cleanedHtml: html, extractedFaqs: [] };
  }

  const startIndex = match.index;
  const beforeFaq = html.substring(0, startIndex);
  const faqHtml = html.substring(startIndex + match[0].length);

  const nextHeadingMatch = faqHtml.match(/<h[1-2]\b[^>]*>/i);
  let faqBlockHtml = faqHtml;
  let afterFaq = "";
  if (nextHeadingMatch && nextHeadingMatch.index !== undefined) {
    faqBlockHtml = faqHtml.substring(0, nextHeadingMatch.index);
    afterFaq = faqHtml.substring(nextHeadingMatch.index);
  }

  const blockRegex = /<(p|h3|h4|div)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  const blocks: Array<{ inner: string; text: string }> = [];
  let bm: RegExpExecArray | null;
  while ((bm = blockRegex.exec(faqBlockHtml)) !== null) {
    const inner = bm[2];
    const text = stripHtmlTags(inner);
    if (text.length > 0) {
      blocks.push({ inner, text });
    }
  }

  const faqs: Array<{ question: string; answer: string }> = [];
  let currentQ: string | null = null;
  let currentAns: string[] = [];

  function isQuestion(item: { inner: string; text: string }): boolean {
    const text = item.text.trim();
    if (!text) return false;
    const isNumberedQ = /^(?:Q\d*[\.:\-]|Q\.\d+[\.:\-]?|\d+[\.:\-])\s+/i.test(text);
    if (isNumberedQ) return true;

    const isBold = /<strong>|<b>|font-weight\s*:\s*(?:700|bold|600)/i.test(item.inner);
    const hasQMark = text.includes("?");
    if (isBold && (hasQMark || text.length < 180)) return true;

    const startsWithQWord = /^(?:What|Which|How|Why|Can|Is|Are|Do|Does|Where|When|Who)\b/i.test(text);
    if (startsWithQWord && hasQMark && text.length < 200) return true;

    if (hasQMark && text.length < 160 && !text.includes(".")) return true;

    return false;
  }

  function cleanQuestionText(text: string): string {
    return text
      .replace(/^(?:Q\d*[\.:\-]|Q\.\d+[\.:\-]?|\d+[\.:\-])\s*/i, "")
      .trim();
  }

  function cleanAnswerText(text: string): string {
    return text
      .replace(/^(?:Answer|Ans|A)[\.:\-\s]\s*/i, "")
      .trim();
  }

  for (let i = 0; i < blocks.length; i++) {
    const item = blocks[i];
    if (isQuestion(item)) {
      if (currentQ && currentAns.length > 0) {
        faqs.push({ question: currentQ, answer: currentAns.join("\n\n") });
      }
      currentQ = cleanQuestionText(item.text);
      currentAns = [];
    } else if (currentQ) {
      const cleanA = cleanAnswerText(item.text);
      if (cleanA) currentAns.push(cleanA);
    }
  }
  if (currentQ && currentAns.length > 0) {
    faqs.push({ question: currentQ, answer: currentAns.join("\n\n") });
  }

  if (faqs.length === 0) {
    return { cleanedHtml: html, extractedFaqs: [] };
  }

  return { cleanedHtml: (beforeFaq + "\n" + afterFaq).trim(), extractedFaqs: faqs };
}

export function extractAdminFaqs(
  blog: BlogDetail
): Array<{ question: string; answer: string }> {
  const faqs: Array<{ question: string; answer: string }> = [];
  const seen = new Set<string>();

  const addFaq = (question: string, answer: string) => {
    const q = (question || "").trim();
    const a = (answer || "").trim();
    const key = q.toLowerCase();
    if (q && a && !seen.has(key)) {
      seen.add(key);
      faqs.push({ question: q, answer: a });
    }
  };

  // 1. Check if blog.faqs provided directly by CMS API
  if (Array.isArray(blog.faqs)) {
    for (const f of blog.faqs) {
      if (f && f.question && f.answer) {
        addFaq(f.question, f.answer);
      }
    }
  }

  // 2. Check if custom_schema in SEO contains mainEntity questions (added via CMS Schema editor)
  let customSchema: any = blog.seo?.custom_schema;
  if (typeof customSchema === "string") {
    try {
      customSchema = JSON.parse(customSchema);
    } catch {
      customSchema = null;
    }
  }

  if (customSchema) {
    const schemas = Array.isArray(customSchema) ? customSchema : [customSchema];
    for (const s of schemas) {
      if (!s) continue;
      const entities = Array.isArray(s.mainEntity)
        ? s.mainEntity
        : s["@type"] === "FAQPage" && Array.isArray(s.entities)
        ? s.entities
        : null;

      if (entities) {
        for (const item of entities) {
          if (item && (item["@type"] === "Question" || item.name || item.question)) {
            const q = item.name || item.question || "";
            const a =
              typeof item.acceptedAnswer === "object"
                ? item.acceptedAnswer?.text || ""
                : typeof item.acceptedAnswer === "string"
                ? item.acceptedAnswer
                : item.answer || "";
            if (q && a) {
              addFaq(q, a);
            }
          }
        }
      }
    }
  }

  return faqs;
}

export function extractBlogFaqs(
  blog: BlogDetail,
  rawHtml?: string
): {
  cleanedHtml: string;
  allFaqs: Array<{ question: string; answer: string }>;
  adminFaqs: Array<{ question: string; answer: string }>;
} {
  const html = rawHtml ?? (extractHtmlFromContent(blog.content) || "");
  const { cleanedHtml, extractedFaqs } = parseFaqsFromHtml(html);
  const adminFaqs = extractAdminFaqs(blog);

  // If admin explicitly provided FAQs, prioritize admin FAQs; otherwise fallback to extracted content FAQs
  const allFaqs = adminFaqs.length > 0 ? adminFaqs : extractedFaqs;

  return { cleanedHtml, allFaqs, adminFaqs };
}

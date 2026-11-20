---
description: MANDATORY BLOG SEO CHECKLIST. Must be used for every new blog post to ensure maximum rich snippet coverage, E-E-A-T signals, and internal linking.
---

# Blog Post SEO Optimization Workflow

> **Updated Nov 20, 2026:** where this file disagrees with `page-checklist.md` (same folder), page-checklist.md wins. Reasons: `.agent-memory/rules-review-2026-11-20.md`.

## 1. Schema Markup (Article required; FAQ optional; HowTo not added)
Every blog post MUST render ArticleSchema at the top of the component. FAQ and HowTo below are not required:

### A. ArticleSchema
- `title`: Post headline (matches H1)
- `description`: Post summary (matches meta description). ⚠️ MUST NOT be identical to the `title` — write a unique 1-2 sentence summary, 155 characters or fewer, not a restatement of the title.
- `slug`: URL slug
- `datePublished`: ISO date (YYYY-MM-DD)
- `dateModified`: ISO date (YYYY-MM-DD) — change ONLY when the content really changed
- `authorName`: "Art Machekin" (or new author)
- `authorType`: "Person" (NOT "Organization" — Person gives E-E-A-T signals)
- `authorJobTitle`: "Founder" (or appropriate title)

### B. HowToSchema (RETIRED: Google removed HowTo rich results in 2023; do not add to new pages, leave existing ones alone)
- `name`: "How to [action] in [location]"
- `description`: Brief overview
- `totalTime`: ISO 8601 duration (e.g., "PT6H")
- `steps`: Array of {name, text} — minimum 4 steps
- `supply`: Array of supply names (NO brand names — use "Professional-grade vacuums" not "Dyson")
- `tool`: Array of tool names
- ⚠️ Follows content-accuracy.md constraints (no HEPA, no chemical promises)

### C. FAQSchema (OPTIONAL: FAQ rich results ended May 7, 2026; existing markup stays; a visible FAQ for readers is fine)
- `faqs`: if used, {question, answer} matching the visible FAQ
- Questions must be real queries people search for
- Answers must be direct and factual (AI SEO snippable)
- ⚠️ Follows content-accuracy.md constraints (no guarantees)

## 2. Author Attribution (E-E-A-T)
- `<AuthorBio name="Art Machekin" role="Founder" bio="..." />` at bottom
- ArticleSchema `authorType="Person"` links to `/about`
- Author entry in `data/blog-posts.ts` with DEFAULT_AUTHOR

## 3. Content Freshness Signals
- Hero section MUST display BOTH:
  - "Published [date]"
  - "Updated [date]" (if different from published)
- ⚠️ The label MUST say "Published" (not "Updated" for the published date). Common mistake: displaying "Updated December 15, 2024" when it should say "Published December 15, 2024"
- ⚠️ The displayed date MUST match the `datePublished` value in the ArticleSchema component on that same page (NOT a generic date). Common mistake: all pages showing the same date (e.g., "December 15, 2024") instead of each page's actual datePublished. Cross-check the ArticleSchema `datePublished` prop against the `<span>Published ...</span>` text.
- `datePublished` and `dateModified` in blog-posts.ts metadata
- These flow to OG `article:published_time` and `article:modified_time` automatically

## 4. Quick Answer Box (for readers)
- First content section after hero
- Keep CSS class `quick-answer` for styling. Speakable markup is not required.
- First sentence must be a **direct, factual answer** to the page's primary query
- Format: `<div className="quick-answer bg-teal-50 border-l-4 border-teal-500 p-6 rounded-r-lg">`

## 5. Heading Hierarchy
- **H1**: One per page (in hero), includes the page's own search phrase
- **H2**: Section headers, each starts with direct answer sentence
- **H3**: Sub-sections within H2s
- Never skip levels (H1 → H3 is wrong, must go H1 → H2 → H3)

## 6. Internal Linking (3+ out: up to the hub, sideways, /booking — page-checklist B2)
Every blog post must link to:
1. **Up**: `/locations` or `/` (city hub)
2. **Service**: Relevant service page (e.g., `/service/deep-cleaning`)
3. **Location**: Relevant location page (e.g., `/location/scripps-ranch`)
4. **Related blog**: At least 1 inline link to another blog post
5. **Conversion**: `/booking` (CTA button)

⚠️ Location links MUST use Next.js `<Link>` components (not `<span>` or `<a>`). Only link to locations that exist in `constants.ts` LOCATIONS array.

Plus: `<RelatedArticles currentSlug="..." />` component (adds 3 more links automatically)

### 6b. Inbound Links (Orphan Page Detection — 2 minimum)
Every blog post must be linked TO from at least 2 other content pages (blog posts, service pages, location pages, or homepage). Posts with fewer than 2 inbound links are "orphan pages" — Google struggles to discover and index them.

**How to check:** Search all `.tsx` files in `content/blog/`, `app/service/`, `app/location/`, and `components/` for `href="/blog/[slug]"`. Count unique files linking to each blog slug.

**Minimum threshold:** 2 inbound links from other content pages (excluding RelatedArticles auto-links, which are client-side rendered and less reliable for crawl discovery).

**If below threshold:** Add natural inline links from topically related, already-indexed pages. Prefer pages that are already indexed in Google for faster crawl path discovery.

## 7. Image Optimization
- All images: `loading="lazy"`, `decoding="async"`, explicit `width`/`height`
- Alt text: Descriptive of the specific subject (per blog-images.md)
- Featured image: our own whole-room after-photo from the photo door (page-checklist F). No stock or generated images.
- In-content images: our own photos only

## 8. Registration (4 files to update)
1. `data/blog-posts.ts` — Add metadata entry
2. `app/blog/[slug]/BlogPostContent.tsx` — Add dynamic import
3. `utils/internalLinks.ts` — Add to RELATED_POSTS_MAP + update SERVICE_BLOG_MAP and/or LOCATION_TYPE_BLOG_MAP
4. `content/blog/[Component].tsx` — The actual blog post component

## 9. Auto-Generated SEO (no manual work needed)
These are handled automatically by the infrastructure:
- ✅ OG tags (title, description, image, type=article) — from `page.tsx`
- ✅ Twitter card (summary_large_image) — from `page.tsx`
- ✅ Canonical URL — from `page.tsx`
- ✅ Breadcrumbs with schema.org markup — from `layout.tsx`
- ✅ Font optimization (Inter + Playfair) — from `layout.tsx`
- ✅ Resource hints (preconnect) — from `layout.tsx`
- ✅ CollectionPage schema on blog listing — from `app/blog/page.tsx`

## 10. Word Count Floor (page-checklist C)
- Floor: 800 words for a blog post — a thin-page check, not a target
- No ideal length: stop when the question is answered; never pad
- Never pad with fluff — every sentence must add value

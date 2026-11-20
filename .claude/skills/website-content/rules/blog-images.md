---
description: MANDATORY IMAGE PROTOCOL. Prevents irrelevant or repeated images. All images are our own photos from the photo door. No stock (Unsplash) or generated images on new or refreshed pages (page-checklist F).
---

# Blog Post Image Strategy

> **Updated Nov 20, 2026:** where this file disagrees with `page-checklist.md` (same folder), page-checklist.md wins. Reasons: `.agent-memory/rules-review-2026-11-20.md`.

## 1. The "No Guessing" Rule (CRITICAL)
* **Rule:** NEVER output an image path that has not been verified to return HTTP 200.

## 2. Our photos only (page-checklist F)
* Whole-room after-photos from the photo door. Never a sink close-up.
* Re-saved without hidden GPS/time data before they enter `public/`.
* Served with explicit width and height, lazy below the first screen, under 200 KB as served.
* Existing Unsplash images on older posts are replaced only when an on-disk real photo of the same room type exists.

## 3. Uniqueness Enforcement
* **Diversity:** Never use the same photo for two different blog posts.
* **Relevance:** Each photo should match the blog post topic.

## 4. Alt Text Requirement
* Every image MUST have alt text that describes the *specific* subject, not just "cleaning."
    * *Bad:* "Cleaning service"
    * *Good:* "Clean kitchen after a deep clean in Pacific Beach" (area only when the job record names it).

## 5. Image Tag Attributes
All blog `<img>` tags must include:
* `loading="lazy"` (below-fold images). Note: `loading="eager"` is acceptable for above-the-fold hero/featured images — this is a web performance best practice, NOT a violation.
* `decoding="async"`
* `width={800}` and `height={533}` (prevents CLS)

## 6. Broken Image Detection (AUDIT STEP)
During every audit, verify ALL image URLs are live:
* **Thumbnail images** in `data/blog-posts.ts`: extract every `image:` URL, curl each, flag any non-200.
* **In-post images** in `content/blog/*.tsx`: extract every `<img src=` URL, curl each, flag any non-200.
* **Severity:** Broken images are **LEGAL RISK** — they show as broken thumbnails to users and Google, hurting trust and SEO.
* **Fix:** Replace with one of our own photos that matches the post and is not used by another post.

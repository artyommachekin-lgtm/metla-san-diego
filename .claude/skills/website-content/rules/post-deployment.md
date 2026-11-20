---
description: MANDATORY post-deployment checklist. Run after every git push that adds or modifies content pages.
---

# Post-Deployment Workflow

> **Updated Nov 20, 2026:** where this file disagrees with `page-checklist.md` (same folder), page-checklist.md wins. Reasons: `.agent-memory/rules-review-2026-11-20.md`.

## 1. Build Verification
- Run `next build` locally before pushing
- Verify no TypeScript errors, no missing imports, no broken links

## 2. GSC Indexing (REQUIRED after every push with new/modified pages)

**IMPORTANT:** GSC is under the owner's PERSONAL Google account (not metlacleanteam@gmail.com). Switch accounts before accessing.

After every git push that adds or changes content:
1. Wait for Vercel deployment to complete (~2 minutes)
2. Open Google Search Console → select **non-www property** for URL inspection
3. For each NEW page: Enter full URL (e.g., `metlahousecleaningsandiego.com/blog/slug`) → "Request Indexing"
4. For each MODIFIED page: Enter full URL → "Request Indexing" (forces recrawl)
5. Daily quota is **variable (2-11 submissions/day)** — prioritize new pages over modifications
6. Log all submissions to MEMORY.md with date, URL, status, and result
7. If quota is hit, note remaining URLs for next day

## 3. Schema Validation
For new blog posts, verify schemas at https://validator.schema.org:
- ArticleSchema renders correctly
- FAQSchema renders correctly (only if present; it is optional)
- (HowTo is not added to new pages; Google's test tool no longer covers FAQ or HowTo results)

## 4. Live Page Check
- Visit the deployed page on Vercel
- Verify OG tags via social media debugger
- Verify meta description matches intent
- Live HTML (page-checklist H): status 200, title ≤60, description ≤155, one H1, canonical, the part-B links present in the source; "Updated" date honest

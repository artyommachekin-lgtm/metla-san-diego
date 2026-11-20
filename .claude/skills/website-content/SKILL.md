---
name: website-content
description: Deep-read audit of all website content for accuracy, SEO, brand voice, and legal compliance. Reads every file fully — no shortcuts.
metadata:
  tags: audit, seo, content, website, cleaning, san-diego
---

## What this skill does

When invoked, deep-read EVERY content file and audit against ALL rules. No grep shortcuts, no sampling — read every file fully and report every violation. Just run `/website-content`.

## Audit scope

Determine scope based on context:

- **If content was just written or edited in this conversation**: Audit only the changed files
- **If no recent changes (periodic check)**: Full-site audit — every content file
- **If the user specifies files or pages**: Audit only those

## Execution protocol

### Step 1: Load all rules

Read every rule file completely before scanning any content. **Start with the consolidated guide — it summarizes and prioritizes everything below, plus the house voice:**

**TIE-BREAKER: [rules/page-checklist.md](rules/page-checklist.md) (Nov 20, 2026; master copy `.agent/workflows/page-checklist.md`). Where any rule file below disagrees with it, page-checklist.md wins. Read it first.**

0. **[../../../.agent-memory/copywriter.md](../../../.agent-memory/copywriter.md) — the single source of truth for voice (incl. §2.5 house style), per-service scope (turnover ≠ deep clean), and claim rules. Read it first.**
1. [rules/content-accuracy.md](rules/content-accuracy.md) — Legal/truth: service inclusions, forbidden guarantees, team size, surface care, equipment claims, scope of work
2. [rules/brand-voice.md](rules/brand-voice.md) — Tone: forbidden AI words, active voice, key differentiators
3. [rules/blog-seo.md](rules/blog-seo.md) — Blog SEO: Article schema, E-E-A-T, internal links (3+ out, 2+ in), headings, quick-answer box, word floor (page-checklist C)
4. [rules/blog-images.md](rules/blog-images.md) — Images: our own photos only, alt text, lazy loading, uniqueness
5. [rules/keyword-optimization.md](rules/keyword-optimization.md) — Keywords: each page's own phrase, anti-stuffing, cannibalization check
6. [rules/location-logic.md](rules/location-logic.md) — Zone alignment: correct service focus per neighborhood
7. [rules/seo-rules.md](rules/seo-rules.md) — GEO/AI SEO: real local facts, direct answers, swap test

### Step 2: Deep-read every content file

Use parallel subagents (per `rules/multi-agent.md`) to read files. Each agent gets the full rules context and a batch of files to deep-read.

**Recommended agent split for full-site audit:**
- Agent 1: Blog posts 1-12 (`content/blog/*.tsx`)
- Agent 2: Blog posts 13-24
- Agent 3: Blog posts 25-35
- Agent 4: All location pages (`app/location/`) + service pages (`app/service/`) + homepage + other pages

Each agent MUST read each file completely (not grep, not skim) and check against ALL of the following:

### Step 3: Check every file against every rule

**For blog posts** (`content/blog/*.tsx`):

Content accuracy (content-accuracy.md):
- Forbidden guarantee language: "get your deposit back", "ensure your deposit", "guarantee", "100% guaranteed", "will eliminate"
- Equipment claims: "HEPA", "Dyson", specific chemical names as standard
- Team size: any mention of 3+ cleaners
- Grout/tile: presented as standard (must be add-on)
- Inside appliances: inside oven/fridge presented as standard deep clean (must be add-on or move-in/out)
- Surface care: specialized treatments (pH-neutral, marble care, hardwood conditioning) presented as standard
- Scope: ladder work above 2 steps, moving furniture >25lbs

Brand voice (brand-voice.md):
- Forbidden words: "delve", "elevate", "unlock", "tapestry", "landscape", "game-changer", "revolutionize", "hidden gem", "look no further", "in today's fast-paced world", "top-notch"
- Passive voice where active is better
- Robotic/AI-sounding phrasing

SEO structure (blog-seo.md):
- ArticleSchema present with authorType="Person"
- FAQ markup optional; if present it matches a visible FAQ (do not flag absence)
- HowTo markup: not added to new pages; existing markup left alone (do not flag)
- Quick-answer box on first content section (for readers; Speakable not required)
- 3+ outbound links (up to hub, sideways to a related page, /booking), real <a href> in the server HTML
- 2+ inbound links from other content pages (orphan page detection — blog-seo.md §6b)
- H1→H2→H3 hierarchy (no skipped levels)
- Word count at or above the page-type floor (page-checklist C) — a thin-page check, never a target
- Published/Updated dates displayed; Updated changes only when content changed
- Title 60 characters or fewer incl. brand; meta description 155 or fewer and not a restatement of the title
- AuthorBio component at bottom

Images (blog-images.md):
- loading="lazy" on below-fold images (loading="eager" acceptable on above-fold hero images)
- decoding="async" on all images
- Explicit width and height attributes
- Descriptive alt text (not generic "cleaning service")
- Our own photo (photo door), whole room; no stock or generated images on new or refreshed pages
- No duplicate photos across posts
- **Broken image check**: curl every image URL in `data/blog-posts.ts` and every `<img src=` in blog post components — must return HTTP 200. Flag any non-200 as LEGAL RISK (broken thumbnails visible to users and Google).

Keywords (keyword-optimization.md):
- The page's own search phrase in title, H1 and first paragraph
- No keyword-density arithmetic; write naturally
- No same keyword phrase in consecutive sentences
- No more than 1 keyword per sentence

**For location pages** (`app/location/`):
- Zone alignment (location-logic.md): service focus matches zone (coastal=vacation rental, suburban=deep clean, urban=standard)
- GEO signals (seo-rules.md): real jobs and facts for the area; landmarks only where true; nearby neighborhoods; local vernacular where true
- Duplicate prevention: swap test (replace the area name; if the text still reads true, it is not about that area)
- Content accuracy: all rules from above
- Brand voice: all rules from above

**For service pages** (`app/service/`):
- Service inclusions match `constants.ts` SERVICES array exactly
- Add-ons clearly labeled as additional cost
- Content accuracy: all rules
- Brand voice: all rules

**For homepage & other pages** (`app/page.tsx`, `components/HomeContent.tsx`, etc.):
- Content accuracy: all rules
- Brand voice: all rules

## Output format

Present findings as tables grouped by severity:

```
## LEGAL RISK (fix immediately)
| File | Line | Issue | Rule |
|------|------|-------|------|
| content/blog/Example.tsx | 45 | "get your deposit back" — forbidden guarantee | content-accuracy.md |

## SEO (fix before next deployment)
| File | Line | Issue | Rule |
|------|------|-------|------|
| content/blog/Example.tsx | — | Title over 60 characters | page-checklist.md D1 |
| content/blog/Example.tsx | — | Only 2 links out (need 3) | page-checklist.md B2 |

## STYLE (fix when convenient)
| File | Line | Issue | Rule |
|------|------|-------|------|
| content/blog/Example.tsx | 12 | Uses "delve" — forbidden AI word | brand-voice.md |

## PASSED
- Content accuracy: 33/35 blog posts clean
- Brand voice: 35/35 clean
- SEO structure: 30/35 fully compliant
- Location zone alignment: 30/30 correct
- Total violations: 7 (2 legal, 3 SEO, 2 style)
```

## After the audit

- If violations are found, ask: "Want me to fix these now?"
- If yes: fix all issues, then **re-run the full deep-read audit** to confirm zero violations
- Never mark the audit as complete until a clean re-run confirms 0 violations
- This is the autoresearch loop: audit → fix → re-audit → repeat until metric = 0

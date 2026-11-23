---
description: METLA PAGE CHECKLIST. Run before any new or changed page is shown to the owner, and again on the live page after the push. Where an older rule file disagrees with this one, this one wins.
---

# METLA page checklist (written Nov 20, 2026)

Master copy: `metla San Diego/.agent/workflows/page-checklist.md`. A copy lives in the Miami folder's `.agent/workflows/`. Change the master, then copy. The older rule set in `metla San Diego/.claude/skills/website-content/rules/` was synced to this file on Nov 20, 2026 (a copy of this file sits there as `page-checklist.md`); where any rule file disagrees, this file wins.

Built from: the owner's own rules (2025–2026), Google's current documentation (checked Nov 20, 2026), and two GitHub checklists read the same day: garrettjsmith/localseoskills (local landing pages, service-area SEO) and AgriciDaniel/claude-seo (page checks, quality gates, schema). Nothing from those repos is installed; this is our own version.

A page passes when every line in parts A–F is true. Part G is the owner's gate.

---

## A. Why the page exists
1. **One search, one page.** Name the one search this page answers. Check `data/blog-posts.ts`, the location list and the service list: if another page already answers it, improve that page instead.
2. **A real person is better off for landing here.** Google's test for doorway and scaled-content spam is whether pages exist to help people or only to rank. A page built to fill a slot fails.
3. **Swap test (location pages and jobs).** Replace the area name with another area. If the text still reads true, it is not about that area. Fix it with real jobs done there, not with landmarks.
4. **No new location pages for now.** San Diego has 30 and Miami 18 (counted live Nov 20, 2026). Practitioners treat 30+ as the level where every page must carry mostly unique content. First make the existing ones real.

## B. Connected — no orphans
1. **Links in, at least 3, from 3 different kinds of page** (for example: footer or navigation, the /locations hub, a location or service page). A blog post needs at least 2 from other content pages.
2. **Links out, at least 3:** up to its hub, sideways to a related service, location or post, and to `/booking`.
3. **Real links only.** Every link is an `<a href>` (Next.js `<Link>`) that is present in the HTML the server sends. A link that only appears after a script runs does not count. Check by fetching the page source, not by looking at the screen.
4. **Link text says what the target is** ("house cleaning in La Jolla"), never "click here" or "learn more" inside page content.
5. **Within 3 clicks of the homepage.**
6. **In `app/sitemap.ts`.** The sitemap helps discovery but does not replace links. Known gaps on Nov 20, 2026: San Diego's sitemap does not list `/specials`; both sitemaps stamp every page with today's date as "last modified" — fix when the jobs build touches the sitemap, so the date is the real one.
7. **Breadcrumb** on the page, matching its place in the site.
8. **The orphan check, run every time a page is added:** for the new address, search the code for links to it and list the files; then, after the push, fetch the live HTML of each linking page and confirm the address is in it. Record the count in the report.

## C. Words
Google has no preferred word count and says so in its own guidance. Length does not rank a page. So these are **floors that tell us a page is probably too thin to be useful — never targets, never a reason to pad.**

| Page | Floor | What must be unique to the page |
|---|---|---|
| Location page | 500 words | at least 60% (its jobs, its area facts) |
| Service page | 800 words | all of it |
| Blog post | 800 words | all of it; stop when the question is answered |
| Recent-cleans page (all jobs) | 150-word intro + every job entry | every entry |
| One job entry | 40–80 words | all of it |
| Homepage | 500 words | all of it |

Under the floor: ask whether the page answers its search. If it does, it passes and the report says why. Over the floor with filler: cut.

## D. On the page
1. **Title:** 60 characters or fewer including the brand (Google cuts by width at about that length), unique on the site, names the service and the place.
2. **Meta description:** 155 characters or fewer, unique, not a restatement of the title, not ending on a stock call to action.
3. **One H1.** H2 then H3, no skipped levels.
4. **The answer first.** The first sentence under a heading answers the heading. This is for readers; Google's own guide (May 2026) says nothing special is needed for its AI answers — no "chunking", no llms.txt, no rewriting for AI.
5. **Keywords:** the page's own search phrase in the title, the H1 and the first paragraph, then write naturally. No density arithmetic. The old rule "house cleaning san diego in every piece of content" is retired: it makes pages compete with each other.
6. **Dates are honest.** "Updated" and `dateModified` change only when the content changed.
7. **Voice and truth:** `brand_voice.md` / `copywriter.md` and `content-accuracy.md` stay the authority. No promises, no how-long-it-took, nothing the website checklists do not include.

## E. Structured data
1. **Keep:** LocalBusiness (with the areas served), Service, Article with a real person as author, BreadcrumbList. It must match what is visible on the page.
2. **FAQ markup:** Google stopped showing FAQ rich results for all sites on May 7, 2026. Existing FAQ markup can stay and does no harm; it is no longer required on new pages. A visible FAQ for readers is still fine.
3. **HowTo markup:** rich results removed in 2023. Do not add to new pages.
4. **Speakable markup:** still a beta for voice news on Google Assistant. Not required.
5. **Do not chase schema.** Google: structured data is not required for its AI features and there is no special markup for them.

## F. Photos
1. **Ours only.** After-photos from the photo door. No stock, no generated images on new or refreshed pages.
2. **Whole rooms.** Never a sink close-up.
3. **Strip the hidden data.** Phone photos carry the GPS position and time inside the file. Every photo is re-saved without that data before it goes on the site. Check one file after the build.
4. **Technical:** served through `next/image` (modern format), explicit width and height, lazy loading below the first screen, under 200 KB as served.
5. **Alt text** describes what is in the photo and the area when the record names it ("clean kitchen after a deep clean in Pacific Beach"). No keyword lists.
6. **File names** are descriptive and carry no client, cleaner or street name.

## G. The owner's gate (set by the owner Nov 20, 2026)
1. **Every job entry is approved by the owner before it is published** — photo, words and area label together — until he says the gate can be lifted. The company policy allows using job photos; the gate is there so nothing sensitive slips through.
2. **What makes a photo sensitive — any one of these and it is not proposed:** a person or a reflection of one; family photos, names, certificates or children's artwork on a wall; mail, documents, screens, calendars; a house number, a street sign, or a view from the window that places the building; a licence plate; medicine or anything medical; anything religious or political; valuables, safes, alarm panels or keys; a room that is unmistakably one particular home.
3. **Words:** month and year only, never the day. Area only when the job record names it; otherwise the city. Never the client, the cleaner, the building, the street, the price paid.
4. **In the data file each entry carries `approved: true` and the approval date. The site shows only approved entries**, so an unapproved entry cannot go live by accident.
5. **Nothing is pushed until the owner has seen the page running locally.**

## H. After the push
1. Fetch the live page: status 200, title, H1, canonical, and the links from part B present in the source.
2. Search Console (account 1): inspect the address, request indexing; note the date.
3. Mark the photos used in the door (`--where web`).
4. In 2–4 weeks: Search Console Links report shows the page with internal links; note impressions and clicks at 30 and 60 days.
5. Never judge a ranking change while a Google core update is rolling out (the November 2026 one began Nov 10 and runs about two weeks).

## I. AI search (ChatGPT, Perplexity, Google's AI answers) — added Nov 20, 2026
Checked against Google's own AI guide (May 2026), the AI-search sections of localseoskills and claude-seo, and Auriti-Labs/geo-optimizer-skill (the most used open GEO audit; read, not installed).

1. **Same foundation.** Google's AI answers use the same index and ranking as normal search. Everything in parts A–H counts here too.
2. **Let the right crawlers in.** `robots.txt` must not block `OAI-SearchBot` (ChatGPT search), `PerplexityBot`, `Claude-SearchBot` or `Googlebot`. Both sites allow all crawlers today. Never add a block without the owner's yes.
3. **Text in the server's HTML.** Many AI crawlers do not run scripts. Anything that matters (prices, services, areas, phone) must be in the page source. Both sites pass.
4. **Concrete facts, stated plainly — the owner's rule of 11/20.** Price ranges, how long a visit usually takes, what each service includes, the areas served, years in business, licensed / bonded / insured. AI answers quote specifics, not adjectives. Keep the price-and-duration table on /house-cleaning and keep it current. (This is the website. In captions and post text the rule stays: never say how long a job took.)
5. **A number needs a source.** Research on AI answers finds that sourced statistics and quotations get cited more; an unsourced health number is a liability. Either name the source next to it or remove it.
6. **Direct question, direct answer.** Visible FAQ with the answer in the first sentence. The FAQ markup can stay; it is no longer required.
7. **Structured data must be true and current.** The review count and rating in the LocalBusiness data must match the real, current figure and its source. On 11/20: San Diego's data said 248 reviews (real: 282); Miami's said 4.9 from 150 — source to confirm with the owner. `sameAs` should list every real profile (Google Maps, Facebook, Instagram, Thumbtack, BBB, Bing when it exists).
8. **Fresh, honest dates.** Pages whose facts changed get updated and say so; nothing claims a date it did not earn.
9. **Off the website** (most of AI visibility for a local business lives here): complete Google profiles with services and regular posts; a steady flow of recent reviews that mention the service and the area; Bing Places and Bing Webmaster (ChatGPT search leans on Bing's index); the same name, address and phone everywhere; real mentions on local sites.
10. **Do not chase.** `llms.txt` (both sites have one; Google ignores it and no major AI provider has confirmed using it), "chunking", special AI markup, bought or planted mentions. No points are owed to any tool's score.

## Insurance wording (owner rule, 11/23/2026)
"Licensed, bonded and insured" is true for both cities (San Diego and Miami) and stays on the sites. When a sentence that mentioned insurance is reworded, the insurance part is replaced with that exact wording, never dropped. Every service meta description ends with "Licensed, bonded and insured." and stays at 155 characters or fewer.

## No training claims (owner rule, 11/23/2026)
Metla works with 1099 contractors, so the sites never say cleaners or teams are trained, receive training, or that Metla trains anyone — on any page, blog posts included, and in titles, descriptions, structured data and llms.txt. The standard wording is "follows our tested cleaning checklists", fitted to the sentence; where the sentence does not need a replacement, delete the claim. Do not touch "Licensed, bonded and insured" while doing this. Check: zero matches for "trained" or "training" about cleaners on any page.

# Public offering profiles

The public website presents one of **three curated content profiles**, chosen by the RehabSync
platform's SaMD posture rather than by anything in this repository. This document covers what each
profile says, how the active one is resolved, and how preview and publication work.

> Nothing in any profile claims RehabSync is MHRA approved, certified, registered, or outside
> medical-device regulation. The content audit enforces that in every profile, including `full`.

---

## 1. The three profiles

| Profile | Display name | Positioning |
|---|---|---|
| `off` | Off — Practice management | Practice-management and patient-engagement software for physiotherapy clinics. |
| `partial` | Partial — Scaled-back professional tools | Structured workflows, clinician-controlled tools and restricted AI productivity features. |
| `on` | Full — Clinical intelligence enabled | Clinician-reviewed clinical decision support alongside the practice-management tools. |

The platform calls the third mode `on`; it is displayed as **Full** everywhere a human reads it.

There is no publishable "mixed" profile. When the platform's per-feature global configuration diverges
from its posture, the Admin Centre raises an unavoidable warning and the site still serves one of these
three.

Manifests: `src/lib/profiles/off.ts`, `partial.ts`, `full.ts`. Registry: `src/lib/profiles/index.ts`.

## 2. Content model

Content is **data, not scattered conditionals**. One shared layout and one set of components render
whichever manifest is active, so a profile switch changes the hero, features, solutions, pricing
presentation, FAQs, metadata, structured data and notices together — never a headline from one offering
above features from another.

Every gated item declares the minimum profile it may appear in:

```ts
{ minProfile: 'partial', claimId: 'transcription', title: 'Dictation and transcription', … }
```

`minProfile` is checked two ways:

- **Structurally**, at validation time: an item declaring a stricter profile than the manifest it sits
  in is a hard failure. A full-only claim cannot be *present* in the `off` manifest, not merely hidden.
- **At render time**, by `visibleIn(items, profile)`, for items shared across profiles.

`claimId` links a claim to the platform's canonical `WEBSITE_CLAIM_MAPPINGS`, which maps it to the SaMD
features that must be enabled for the claim to be true.

### Required profile fields

`profile`, `displayName`, `positioning`, `hero`, `primaryCTA`, `secondaryCTA`, `audiences`, `solutions`,
`features`, `featureComparison`, `pricingPresentation`, `screenshots`, `testimonials`, `metrics`, `faqs`,
`regulatoryNotice`, `footerNotice`, `seo`, `structuredData`, `routes`, `contentRevision`.

Missing any of them fails `validateProfile`, which the test suite runs — so an incomplete manifest fails
the build rather than rendering a half-built page.

## 3. Pricing

Monetary values live in **`src/lib/pricing.ts` and nowhere else**. Profiles change plan wording, feature
bullets, comparison rows, audience lines, CTAs and the roadmap note. They never change a price.

This keeps a profile switch from silently altering what a customer is charged, and keeps Stripe products
and billing entitlements untouched by marketing configuration. A test asserts that no manifest contains
a `£`-prefixed amount, and that the one advertised entry price ("GBP 29") matches `entryPrice()`.

## 4. Content audit

`validateProfile` in `src/lib/profiles/index.ts` enforces:

1. **Structural completeness** — every required field, every required route, metadata for every route,
   feature bullets and an audience line for every plan, and availability for every plan in every
   comparison row.
2. **`minProfile` consistency** — as above.
3. **Evidence requirements** — every metric and testimonial needs an `evidenceSource`; an
   `aggregateRating` needs one too. This is why no testimonials are published in any profile and why
   the previous `4.9 / 128` rating is gone.
4. **Prohibited clinical phrases** in `off` and `partial` — `diagnos*`, `triage`, `predictive recovery`,
   `injury risk`, `risk band`, `return-to-play`, `readiness`, `clearance`, `red flag`, `urgency`,
   `movement scoring`, `clinical decision support` and others. Permitted only as an explicit denial or
   an attribution to a clinician.
5. **Prohibited regulatory phrases in every profile** — `mhra approved`, `mhra compliant`, `ce marked`,
   `ukca marked`, `not a medical device`, `exempt from regulation`, `guaranteed recovery`,
   `prevents injury`, `replaces a physiotherapist`, `nhs approved` and others.

`pnpm test` runs 19 audit tests over the registry. Two of them deliberately feed the validator broken
content to prove it bites.

The negation detection is a **heuristic, not sentence understanding**. It scans the whole sentence
(a negation or attribution may follow the phrase, as in "return-to-play conclusions are written by the
clinician"), treats a question as non-assertive, and treats a bare "No." in the preceding sentence as
governing what follows. A positive claim sitting near an unrelated negation could slip through — the
structural gating and human review are the real controls.

## 5. Claims removed from the full profile

The `full` profile started from the site's existing copy and was reviewed claim by claim. Removed
because nothing supported them:

| Removed | Where it was | Why |
|---|---|---|
| "4.5hrs saved weekly" | homepage, pricing, testimonials | Unevidenced performance statistic stated as fact. |
| "73% better adherence" | homepage, pricing, testimonials | As above. |
| "2.3x faster notes" | homepage | As above. |
| "8+ extra billable slots protected monthly" | pricing | As above. |
| "92% practitioner satisfaction" | testimonials | As above. |
| `aggregateRating` 4.9 / 128 reviews | JSON-LD | No attributable review dataset exists; a machine-readable claim is still a claim. |
| "92% form quality, ready for note draft" | hero mock panel | Fabricated clinical score presented as product output. |
| "Is RehabSync GDPR compliant? Yes." | FAQ | Compliance is an organisational determination, not a product property. Restated as what the product actually provides. |
| "GDPR compliant" badge | demo page | As above — now "UK GDPR data handling". |
| Six named testimonials | `/testimonials` | Fabricated attributed customer quotes. The page was removed entirely. |
| "MedGemma 4B / 27B" | pricing bullets | Internal implementation detail that also implied a clinical performance level. |
| "AI physiotherapist", "predictive recovery" as a headline promise, "Risk signals" | various | Reworded to clinician-reviewed decision support. |

## 5a. Design goals — reframing the removed statistics

Some of the removed figures **can** honestly return, reframed as goals. Others cannot. The
`ImpactGoal` type exists to hold the ones that can, and to make the framing structural rather than a
matter of whoever writes the copy.

Three things separate an honest goal from a disguised claim, and all three are enforced:

1. **Framing travels with the number.** Goals render in their own section under "What we are working
   towards", each card carrying a "Goal — not a measured result" chip and a dashed border distinct
   from the solid panels used for factual content. A card screenshotted on its own still reads as a
   goal.
2. **`basis` is mandatory and rendered.** Every target states what it is derived from, on the page.
   A figure whose derivation is invisible is indistinguishable from one that was invented.
3. **Goals never reach structured data.** JSON-LD has no way to express aspiration, so a goal placed
   there would be read by search and AI answer engines as a factual claim. The validator asserts no
   goal target appears in `structuredData.featureList`.

The validator also rejects a goal phrased in past or perfect tense ("saved", "achieved", "delivered",
"proven", "reduced by", "increased by", "resulted in"), because that reads as a result regardless of
where it sits on the page.

### What happened to each removed figure

| Original | Outcome |
|---|---|
| "4.5hrs saved weekly" | **Returned as a goal** in the full profile — "Clinician time returned: around four hours a week", basis stated as an internal design target from time-and-motion estimates, explicitly not an independently measured outcome. |
| "2.3x faster notes" | **Returned as a goal**, reworded away from a multiplier to something checkable: "Notes finished before the clinician leaves the room". A ratio implies a measured baseline that does not exist. |
| "8+ extra billable slots" | **Returned as a goal**, restated as recovered capacity rather than revenue, because the value of a slot varies by clinic. |
| "73% better adherence" | **Returned as a goal, full profile only, without the number.** Adherence is a clinical outcome, gated to the profile whose capabilities could plausibly influence it, and its basis states plainly that adherence depends principally on the clinical relationship — the software is a contributing factor, not the cause. A precise percentage would imply a measurement nobody took. |
| "92% practitioner satisfaction" | **Not returned.** A satisfaction figure is a survey result. There is no meaningful goal form of it, and inventing a target implies a survey exists. |
| `aggregateRating` 4.9 / 128 | **Cannot return in any form.** Structured data has no aspirational mode; a rating asserts reviews that do not exist, and search engines treat it as a factual claim. |
| Six named testimonials | **Cannot return.** Attributed quotes from named people are fabricated, not aspirational. They can only come back when real, attributable ones exist. |
| "92% form quality" (hero mock) | **Not returned.** Sample data in a UI mock is normally fine, but a fabricated clinical score is the one kind that is not — a reader cannot tell it from a real reading. |
| "GDPR compliant" badge and FAQ | **Cannot be a goal.** Compliance is an organisational determination, not a product property or a target. The accurate statement — "UK GDPR data handling", and an FAQ describing what the product actually provides — stands. |
| Named model tiers in pricing | **Not returned.** Internal implementation detail that also implied a clinical performance level. It can return as capability wording if that wording is accurate. |

Goals are gated by `minProfile` like everything else: the `off` profile carries only operational
targets, because software that performs no clinical function cannot target a clinical outcome. The
`partial` profile adds a documentation-speed goal (transcription is a real capability there) but no
adherence, recovery or risk target, because it does not interpret patient data.

## 6. Route coverage by profile

| Route | off | partial | full |
|---|---|---|---|
| `/` | ✓ | ✓ | ✓ |
| `/features` | ✓ | ✓ | ✓ |
| `/solutions` | ✓ | ✓ | ✓ |
| `/pricing` | ✓ | ✓ | ✓ |
| `/faq` | ✓ | ✓ | ✓ |
| `/about` | ✓ | ✓ | ✓ |
| `/security` | ✓ | ✓ | ✓ |
| `/demo` | ✓ | ✓ | ✓ |
| `/blog` (Resources) | — | — | ✓ |
| `/accessibility`, `/privacy`, `/terms`, `/cookies`, `/eula` | ✓ | ✓ | ✓ |
| `/testimonials` | removed | removed | removed |

`/blog` is full-only because its current articles describe clinical AI capabilities the other offerings
do not include. A route a profile does not publish returns **404** via `requirePublishedRoute` and is
excluded from the sitemap, so a stale link behaves as if the page does not exist.

## 7. Resolving the active profile

```
GET {REHABSYNC_API_URL}/api/v1/public/website-config   (server-side, ISR-cached, tagged)
        │
        ├─ ok + valid   → offeringProfile(profile)
        └─ any failure  → offConfig(reason)  →  the `off` manifest
```

`getWebsiteConfig` is wrapped in React `cache()`, so the layout, page, footer and regulatory notice all
share **one** resolution per request and cannot disagree about which offering is live.

Failure paths that resolve to `off`: `REHABSYNC_API_URL` unset, non-2xx response, unparsable body, a
payload missing `profile` or `contentRevision`, an unknown profile value, a network error, a timeout
(4s). **Full-mode copy is never rendered by default.**

The active profile is **never** taken from a query string, cookie or localStorage value. A visitor
cannot select which offering the site describes.

## 8. Signed preview

`/website-preview` is the only way to see an unpublished profile and the only frameable route on the
site.

- Requires a short-lived HMAC-SHA256 token minted by the platform API, pinning audience, profile,
  revision, route, expiry, nonce and the allowed embedding origin.
- Verified in constant time. A missing, malformed, tampered, expired, wrong-audience or unknown-profile
  token renders a refusal — never published content, and never a fallback profile that could read as
  real.
- When the request arrives inside a frame (`sec-fetch-dest: iframe`), the referring origin must match
  the token's `origin` claim or a configured Admin Centre origin. This holds even if CSP were
  misconfigured.
- `noindex, nofollow, noarchive`, `Cache-Control: no-store`, and disallowed in `robots.txt`.
- **No analytics.** Vercel Analytics and Speed Insights are mounted in `(marketing)/layout.tsx`; the
  preview route deliberately sits outside that layout group, so neither loads.
- An unmistakable amber band names the profile and revision, so a screenshot of a preview cannot be
  mistaken for the live site.

Crypto verification lives in `src/lib/preview-token.ts`, marked `server-only` and split out from
`website-config.ts` so no client bundle can reach it.

## 9. Security headers

| Route | `X-Frame-Options` | CSP `frame-ancestors` |
|---|---|---|
| Every ordinary public route | `DENY` | `'none'` |
| `/website-preview` | *(omitted — superseded by CSP)* | configured Admin Centre origins, or `'none'` when unset |

`X-Frame-Options` has no allow-list form beyond a single origin and is superseded by `frame-ancestors`
in every browser that supports CSP, so the preview route omits it and relies on an explicit origin
allow-list instead. **Nothing about the preview capability relaxes the headers on any other route.**

With `REHABSYNC_ADMIN_ORIGINS` unset, framing is denied outright — the safe default.

## 10. Revalidation

`POST /api/revalidate` is called by the platform API after a publish, rollback or strategy change.

- HMAC-SHA256 over `trigger.timestamp`, plus a 5-minute freshness window (replay protection).
- Without a valid signature it returns **404**, not 401, so the endpoint's existence is not advertised.
- Invalidates the `website-config` fetch tag first, then every route in every profile, plus
  `/sitemap.xml`, `/robots.txt` and `/llms.txt`.

Revalidating every profile's routes — not just the new profile's — is what stops a route present in one
offering and absent from another from serving cached content from the previous one.

## 11. llms.txt

`/llms.txt` is generated from the active profile. This matters more here than anywhere else on the site:
an AI answer engine will repeat a capability list for a long time. It lists only the active profile's
features, carries both controlled notices, and explicitly tells assistants not to infer additional
clinical capabilities from older articles or previous versions of the page.

## 12. Environment variables

| Variable | Purpose |
|---|---|
| `REHABSYNC_SITE_URL` | Canonical marketing domain, for metadata and SEO surfaces. |
| `NEXT_PUBLIC_REHABSYNC_APP_URL` | The authenticated product. Login, signup, trial and dashboard links resolve against it in every profile. |
| `REHABSYNC_API_URL` | Platform API origin for the public config endpoint. Unset ⇒ the `off` profile. |
| `REHABSYNC_WEBSITE_PREVIEW_SECRET` | HMAC secret for preview tokens. Unset ⇒ no preview can render. |
| `REHABSYNC_WEBSITE_REVALIDATE_SECRET` | HMAC secret for the revalidation webhook. Unset ⇒ the endpoint 404s. |
| `REHABSYNC_ADMIN_ORIGINS` | Comma-separated origins permitted to frame the preview. Unset ⇒ none. |

## 13. Operating procedures

**Publish a profile.** Admin Centre → Website → select the profile → Preview each page at each viewport
→ Publish, supplying reason, approval reference, content revision and the typed phrase. The API records
the outgoing profile and revision in the same transaction and triggers revalidation.

**Roll back.** Website → "Roll back to `<revision>`". Only the immediately previous revision is a valid
target. The rolled-back-from state becomes the new previous, so a rollback is itself reversible.

**Emergency manual override.** Website → Manual override, supplying manual profile, reason, mandatory
approval reference, a future review/expiry date, and `PUBLISH MISMATCHED WEBSITE` when the profile
diverges from the global offering. A persistent red banner remains until `follow_global` is restored.
Once `review_at` passes, the override stops being honoured and the site reverts to the global posture
rather than continuing to publish copy nobody has re-approved.

**Mismatch.** A `mixed` global configuration or tenant overrides differing from the published profile
both raise warnings that cannot be dismissed while the condition holds. Reconcile on the platform's
SaMD settings page; for tenants, use each tenant's capability summary in contracts and onboarding rather
than this website.

## 14. Known limitations

1. **The content audit is a heuristic.** See §4. Structural gating and human review are the real
   controls.
2. **Imagery is an illustration, not the product.** Stock photography has been removed.
   `ProductIllustration` renders a schematic drawn from the active manifest's own feature list, so it
   can only depict capabilities the published offering includes, and it shows no clinical values — no
   scores, percentages, risk bands or predicted dates. It is captioned as an illustration.

   The `screenshots` arrays are deliberately empty, and the validator now requires any future entry to
   be either a reviewed real capture or captioned as an illustration. Real per-profile captures still
   need taking; a capture containing a disabled clinical feature is not publishable in a profile that
   excludes it, whatever its caption says.
3. **No testimonials are published in any profile.** None currently carry an attributable, approved
   evidence source. The type and validator support them; the content does not exist yet.
4. **`/blog` content is not profile-aware.** The route is gated to the full profile, but the articles
   themselves are a single fixed set. If the full profile's capability list narrows, individual articles
   may still describe more than the offering includes.
5. **Static legal pages are not profile-aware.** `/privacy`, `/terms`, `/cookies`, `/eula`,
   `/accessibility` and `/security` render the same copy in all three profiles. That is correct for the
   legal documents, but `/security` and `/about` may need per-profile review if their claims about
   clinical processing ever become specific.

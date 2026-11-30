# ACOSA editor guide: claims and their sources

Every statement in ACOSA-Editor-Guide.pdf about how the editor or website behaves, with where it was verified.
Sources: **Screen** = seen in the live Keystatic editor (screenshots folder). **KS config** = keystatic.config.ts. **KS code** = node_modules/@keystatic/core. **Schema** = src/content.config.ts. **Astro** = node_modules/astro/dist/content. File paths below are under src/ unless stated.

## Not verified (flagged)
| Claim | Status |
|---|---|
| Changes go live "a few minutes" after Save | From CONTENT_GUIDE.txt only. Not timed. |
| Website rebuilds on save and a failed rebuild keeps the last working version live | Inferred: Keystatic commits to GitHub, site deploys on Vercel (astro.config.mjs adapter, .vercel dir). Vercel keeping the previous production deployment on a failed build is from Vercel community reports, not your project's logs. |
| "15 minutes" wait before assuming the site is stuck | My threshold, not measured. |
| Resize photos to about 2000 px wide | My advice. No limit exists in code. |
| Delete confirmation box wording | KS code (keystatic-core-ui.js, AlertDialog "Delete entry"). Not clicked on screen. |
| "Entry created", "Entry pasted" + Undo, "Save and duplicate" | KS code. Not seen on screen. |
| Link / Unlink in the toolbar | KS code. Not clicked on screen. |
| "Reset" label on pages | Seen on Site Settings only (DOM labels). Assumed same on the five pages. |
| Tables / images inside descriptions display correctly | @astrojs/markdoc renders them; styling never checked on the live site. |
| Add button on a list opens a box | Gallery and tag lists seen on screen. Text-only lists (e.g. Assessment Factors) not opened. |
| Search box filters lists | Box seen; never typed in. |

## Verified against code
| Guide claim | Source |
|---|---|
| Empty text boxes are removed from the saved file | KS code index-e205248e.js, text() serialize: `value === '' ? undefined` |
| Missing required field breaks the build | Schema (z.string() without optional/default on headings, bodies, CTA label/link, list items, names, settings); Astro utils.js throws InvalidContentEntryDataError |
| Property Business node must be chosen | KS config relationship has no isRequired; Schema `businessNode: reference("businessNodes")` required |
| Deleting a tag still used breaks the build | Astro runtime.js getEntry returns undefined for missing entries; lib/content.ts and pages/properties/[slug].astro read `tag.data.name` |
| Deleted node: property loses node name and map pin, no crash | pages/properties/[slug].astro `businessNode?.data.name ?? ""`; lib/content.ts falls back to node id |
| Deleted property: its testimonials stop showing | lib/content.ts getTestimonialsForProperty filters by property id |
| Testimonials only on the linked property's page; unlinked ones shown nowhere | Only pages/properties/[slug].astro uses testimonials; getGeneralTestimonials unused |
| Rating 0 hides stars | components/custom/property-detail.tsx `testimonial.rating > 0` |
| Review Type not shown | Field unused in all templates |
| Hidden properties/nodes have no page | [slug].astro and [node].astro getStaticPaths use published-only lists |
| Feature on homepage needs published; section hidden when none | lib/content.ts getFeaturedProperties; pages/index.astro `featuredItems.length > 0` |
| Approval score not shown | property-detail.tsx and [slug].astro comments; no score rendered |
| ACOSA Approved badge on cards and page, links to Why ACOSA | property-card.tsx, property-detail.tsx ApprovedBadge href /why-acosa#acosa-approved; why-acosa id="acosa-approved" |
| Province shown on cards/page; province filter appears with 2+ provinces | property-card.tsx, property-search.tsx `showProvince = provinceOptions.length > 1` |
| Search covers name, type, province, node, address; filters are province, node, type; tags are not filters | lib/property-search.ts, components/custom/property-search.tsx |
| Cards show first three essentials | property-card.tsx `slice(0, isFeature ? 6 : 3)` |
| Short summary: property page, single-card list, Google fallback | property-detail.tsx, property-card.tsx (PropertyGrid feature layout when 1 item), [slug].astro description fallback |
| Hero image is first gallery slide; alt falls back to name | [slug].astro slideSources |
| Email/Phone/WhatsApp/Website/Address/Map link on property page; Contact Person unused | property-detail.tsx; contactName unused |
| Website and map links must be full addresses | Schema validUrlString |
| Page title fallback "Name \| ACOSA" for properties and nodes | [slug].astro, [node].astro |
| Map pins only for 7 nodes | lib/content.ts NODE_MAP_COORDINATES |
| Node page: description, highlights, map link fallback search, city | [node].astro, node-detail.tsx |
| Popular Business Node unused | getPopularNodes never called |
| Home lists every published node | pages/index.astro getNodes() |
| Home shows 5 fixed essentials by slug | pages/index.astro ESSENTIAL_IDS |
| Founder trust strip, Why ACOSA Preview unused; Property owner CTA is fallback | pages/index.astro (no reference; `propertyOwnersSection.heading \|\| ownerCta.heading`) |
| Tag icons: 29 names, others show a tick | lib/tag-icons.ts TAG_ICONS, tagIcon() fallback Check |
| No forms on the website; apply buttons open an email requesting the form | No `<form>` except property search; lib/content.ts PROPERTY_APPLICATION_EMAIL_* |
| Application Form Intro unused | formIntro not referenced |
| Contact routes: Number = order only; icon from title words; route CTAs unused; "help" underlined | pages/contact/index.astro routeIcon(), --reveal-index, helpHeadingIndex |
| Contact Page Footer group unused; footer from Site Settings | footer.* not referenced; layouts/Layout.astro passes settings to Footer |
| Footer built-in links when no columns; copyright line automatic | components/custom/footer.tsx defaultColumns, getCurrentYear |
| Menu: Business Nodes auto dropdown; built-in menu when empty | layouts/Layout.astro navItems |
| Light logo in top menu, dark logo in footer | header.tsx, mobile-menu.tsx logo.light; footer.tsx logo.dark |
| Default WhatsApp powers WhatsApp buttons incl. floating; email/whatsapp link values | Layout.astro, floating-actions.tsx, lib/content.ts resolveCtaLink |
| Main Phone Number unused | settings phone never read |
| LinkedIn button on Contact uses Social links | pages/contact/index.astro |
| Social icon chosen by platform name | footer.tsx resolveSocialSlug |
| Search nav / Network nav unused | uiCopy.properties.* never read |
| Terms and Privacy not editable | pages/terms, pages/privacy are hard-coded .astro |
| Fixed headings on node and property pages | node-detail.tsx, property-detail.tsx |
| Every field name and help text | KS config and Screen |
| Top bar buttons, Delete entry…, Unsaved label, Reset disabled when no changes | Screen (tooltips, DOM labels) + KS code |
| List drag dots, bin removes without asking | Screen + KS code (onRemoveKey, no dialog) |
| Contact details shown in screenshots | Screen, unblurred as requested |

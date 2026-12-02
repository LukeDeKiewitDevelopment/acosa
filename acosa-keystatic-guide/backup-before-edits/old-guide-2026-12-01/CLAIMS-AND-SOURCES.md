# ACOSA editor guide: claims and their sources

Every statement in ACOSA-Editor-Guide.pdf about how the editor or website behaves, with where it was verified.
Updated 1 Dec 2026 (evening). Live editor tests on 30 Nov and 1 Dec 2026; page-photo tests in a local copy of the editor on 1 Dec.

Sources: **Live** = done in the live editor and checked on GitHub and the live website. **Code** = this project's source (src/, keystatic.config.ts). **KS code** = node_modules/@keystatic/core 0.5.50. **Build** = local `astro build` of this project.

## Not verified (flagged)
| Claim | Status |
|---|---|
| A failed rebuild keeps the last working version live | Not observed: no build failed during testing. Vercel behaviour, not seen in this project's logs. |
| Typing a password at sign-in | Not tested on purpose (no passwords typed). |
| Clipboard steps for Chrome and Edge | From Google and Microsoft support pages, not clicked in her browser. |
| Shrinking a photo with Squoosh (squoosh.app): Resize, Width 2400, blue download button bottom right, saves a .jpg | Tested in the browser on 1 Dec 2026 with Squoosh's own sample photos (a .jpg and a .png): Height follows Width, the right-hand button saves a .jpg, defaults MozJPEG quality 75. Not tried on her computer. Squoosh says images never leave the device. |
| Logos: Choose file and save | Choose file and Reset tested in the editor; never saved live. |
| Keep photos under 2 MB | Advice. GitHub warns above 50 MiB and blocks above 100 MiB; no limit in this project's code. |

## Tested live (30 Nov 2026)
| Guide claim | Result |
|---|---|
| Visitors see a change about three minutes after Save | Live: timed on seven saves, 1 to 4 minutes, most about 3 |
| Restored draft message after leaving without saving | Live: "Restored draft from N seconds ago", Unsaved label shown |
| Reset changes / Reset clears everything without asking | Live: property, Home Page, Site Settings, Terms, Privacy, For Companies |
| Paste entry copies everything incl. name and Published; Undo works | Live |
| Duplicate entry: copy keeps name and Published; slug becomes "-copy" | Live |
| Save and duplicate does not save the unsaved changes | Live: tested twice, no commit, change stayed as a local draft |
| Slug does not follow the name on a copy; Regenerate fixes it | Live |
| URL slug must be unique blocks a duplicate slug | Live |
| Delete entry box: "Are you sure? This action cannot be undone." | Live: property, node, testimonial, tag |
| Hide: untick Published, page gone from website | Live: property page returned 404, removed from list |
| Main photo and gallery: Choose file, Alt text, Add, Remove, Done | Live, checked on GitHub |
| Gallery rows show Alt text, or "Image" | Live |
| Drag by the six dots reorders; a quick drag can stop short | Live, order checked on GitHub |
| Bin removes a list item at once, no question | Live |
| Edit item box: changes apply at once, no Cancel, Escape does not undo | Live (Site Settings menu item) |
| Add item box: Cancel / Add; nested Dropdown items work | Live |
| Tags: search matches dashed short names; "… is required" if not picked; duplicates allowed and shown twice | Live + Code (property-detail.tsx has no de-duplication) |
| Deleting a tag in use is safe on the website; short name stays on the property in the editor | Live: The Wild Olive page kept working; Code: lib/content.ts existingEntries |
| Tag icon from lucide.dev shows on the website | Live (bike icon) |
| SEO title, meta description, share image used on the page | Live |
| Business node: highlights, description, map pin on the Business Nodes map | Live |
| Unreadable map pin: no pin, no error | Code: lib/content.ts nodeCoordinates returns undefined |
| Show Nearby Convenience shows/hides nearby labels on the node page | Live (Centurion, reverted) |
| Testimonial rating above 5: "Rating must be at most 5" | Live |
| Empty required box blocks Save: "Label must not be empty" | Live (For Companies) |
| Long text: typing, bold, bullet list, Ctrl+Z | Live (Terms, Privacy) |
| Empty Website wording box: website uses the built-in wording; box shows empty | Live (back-to-top label, restored) |
| Log out returns to "Log in with Keystatic Cloud"; clicking it signed straight back in | Live |

## Verified against code and build
| Guide claim | Source |
|---|---|
| Link without https:// still works; a link that cannot be opened is left out instead of breaking the build | Code: src/content.config.ts validUrlString; Build with bad social and Website links passed, footer showed no empty link |
| Keystatic accepts such links | KS code: isValidURL only runs sanitizeUrl |
| Empty text boxes are removed from the saved file | KS code: text() serialize `value === '' ? undefined` |
| Deleted node: property loses node name and map pin, no crash | Code: pages/properties/[slug].astro, lib/content.ts |
| Deleted property: its testimonials stop showing | Code: lib/content.ts getTestimonialsForProperty |
| Testimonials only on the linked property's page | Code: pages/properties/[slug].astro |
| Rating 0 hides stars; Review Type not shown | Code: property-detail.tsx |
| Hidden properties and nodes have no page | Code: getStaticPaths use published-only lists; Live 404 |
| Popular Business Node and Main Phone Number not used | Code: getPopularNodes never called; settings phone never read |
| Home essentials come from Home Page > Essentials shown | Code: pages/index.astro; Live list add/remove (reset) |
| Terms and Privacy text editable in PAGES | Code: pages/terms and pages/privacy read termsPage/privacyPage |
| Light logo in top menu, dark logo in footer | Code: header.tsx, mobile-menu.tsx, footer.tsx |
| Social icon chosen by platform name | Code: footer.tsx resolveSocialSlug |
| Every field name and help text | keystatic.config.ts and Live |

## Tested live (1 Dec 2026)
| Guide claim | Result |
|---|---|
| Long text: link box (Text fills from the selected words), photo with Image details (File name, Alt text), table with heading row | Live: all showed on the property page |
| Table: Tab does not move between cells; cell menu has Delete row, Delete column, Insert row below, Insert column right | Live |
| List Search finds one word of the web-address ending, not the full name with spaces | Live: "pitzer" found, "Pitzer Suites" found nothing |
| A slow save is lost if you leave before Unsaved disappears; the draft comes back | Live (For Companies) |
| Feature on homepage, ACOSA Approved badge, published review with stars, tag icon, tag rename | Live |
| Footer link, social link, directory wording, page button label, Pricing item, Contact route note save correctly | Live (GitHub commits checked). Saving pages broke the build because of the shared photo folder; undone by commit 10c6a57 |
| Route buttons have Label, Link, WhatsApp Message and Email Subject | Live (Contact page) |

## Verified in code and in a local copy (1 Dec 2026)
| Claim | Source |
|---|---|
| Each page keeps its own photos; saving a page moves or overwrites no photo | keystatic.config.ts per-page folders; local editor saves of all six pages changed no photo file; full build passed |
| A link typed without https:// inside long text still works | markdoc.config.mjs link transform; build output checked (www, /path, #anchor, mailto, https) |
| Saving a page goes live with no preview | Keystatic has no preview step; observed on every save |

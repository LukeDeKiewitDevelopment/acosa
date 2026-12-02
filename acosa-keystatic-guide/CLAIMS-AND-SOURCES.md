# ACOSA editor guide: claims and their sources

Statements in ACOSA-Editor-Guide.pdf (new guide, built from scratch 2 Dec 2026) about how the editor or website behaves, with where each was checked.

Sources: **Live** = seen in the live editor at www.acosa.co.za/keystatic. **Live save** = saved in the live editor, checked on GitHub and the live website. **Local** = saved in a local copy of the editor (origin/main), then `astro build`. **Code** = this project's source (keystatic.config.ts, src/). **Web** = vendor help page.

## Live saves made for this guide (2 Dec 2026, all reverted)
| Test | Result |
|---|---|
| Contact page Footer Tagline: added " TEST", saved, reverted | Commits bc3922f and a8e7f62 touched only src/content/pages/contact.yaml. Only difference left: empty `cta: {}` style normalisation in contactRoutes. Live contact page checked after deploy: no "TEST", no broken images. |
| Site Settings Main Phone Number: added "9", saved, reverted | Commits c65203f and b920813 touched only src/content/settings/site.yaml; image paths unchanged; no difference left. Home and pitzer-suites pages checked live: no broken images. |

## Editor (Live, 1 and 2 Dec 2026)
| Guide claim | Source |
|---|---|
| Menu groups Content, Tags, Pages, Settings and their items | Live 2 Dec; keystatic.config.ts |
| Entry buttons: Reset changes, Delete entry…, Copy entry, Paste entry, Duplicate entry…, … (View on GitHub), Save; new entry: Create | Live 2 Dec (testimonial ayesha-k, new property) |
| Page buttons: Reset, Copy, Paste, GitHub link, Save | Live 2 Dec (Home, Terms, Site Settings, Website wording) |
| Unsaved label; "Restored draft from … ago"; draft only in that browser | Live 30 Nov and 1 Dec |
| Change on website after about 1 to 4 minutes, usually 3 | Live save, 7 saves timed 30 Nov |
| No preview or second publish step | Every live save |
| Paste entry copies name and Published; Undo in message | Live 30 Nov |
| Save and duplicate does not save the changes; copy's slug needs Regenerate | Live 30 Nov |
| Delete box text, Cancel and Yes, delete | Live 2 Dec (opened and cancelled) |
| Main box must say main; … offers New branch… and Github repo; Dashboard has New branch… | Live 2 Dec |
| Theme button: Light, Dark, System (System is the default) | Live 2 Dec |
| Properties list shows only the web-address ending; Search finds one word | Live 1 and 2 Dec |
| Starting values of new property, node, testimonial | keystatic.config.ts; Live (new property and new node screens) |
| Required boxes | keystatic.config.ts (validation) |
| Add item / Edit item boxes, Done, changes count at once, six dots, bin removes at once | Live 30 Nov, 2 Dec (Pricing item, menu item, footer column and link, social link) |
| Tag picker shows short names; arrow lists all; required if none; same tag can be added twice | Live 1 Dec |
| Long-text toolbar order; table cell menu; link greyed until words are selected | Live 1 Dec |
| Logos: Choose file replaces the logo; website uses the new one | Local 2 Dec: test PNG uploaded to Light Logo and saved (file replaced in place, site.yaml unchanged), `astro build` completed and the home page used the new 600 × 200 logo. Not saved live. |
| Directory pages in Site Settings, with Business nodes hero image, Assistance section image, Network section image | Live 2 Dec; keystatic.config.ts |

## Checked in the local copy of the editor, 2 Dec 2026 (nothing saved live; all reverted)
| Guide claim | Result |
|---|---|
| A purple Unsaved label appears at the top, next to the buttons | Local: typed in Property name; label at the top left of the buttons. Gone after Reset changes. |
| An empty required box blocks Save; the box turns red with a message | Local: emptied Property name, clicked Save: red box, "Property name must not be empty", nothing written (git clean). |
| After Create, the new entry opens with "Entry created"; the button is Save | Keystatic 0.5.50 code (keystatic-core-ui.js: router.push to the item page, toast "Entry created"). Local test created the file, but the dev server reloaded the page, so the redirect was not seen. |
| Changing a tag's slug makes the tag disappear from every property | Local: renamed reliable-wifi; properties kept the old slug; build passed; pitzer-suites, cornerhouse-on-conan and the-wild-olive-guesthouse pages lost "Reliable WiFi" (live pitzer-suites page has it). |

## Code checks added 2 Dec 2026 (origin/main b920813)
| Guide claim | Source |
|---|---|
| Short summary: under the name on the property page; on the card when a list has one property; Google description when Meta description is empty | property-detail.tsx 143; property-card.tsx 132 and PropertyGridView; properties/[slug].astro 128 |
| Contact route icon from the Title: list/property house, company/team building, accommodation bed, else question mark | contact/index.astro routeIcon |
| "help" in the Contact hero heading underlined in gold; none if the heading has no "help" | contact/index.astro helpHeadingIndex |
| Home Property owner CTA used only where the matching Property owners box is empty | index.astro ownerHeading, body, button labels |
| Business Nodes automatic drop-down only while Destination is /business-nodes and Dropdown items is empty | Layout.astro navItems |
| Properties UI copy Search nav and Network nav not used | Code (brief, 1 Dec) |
| Long-text Image: Image details box with File name and Alt text | Live 1 Dec |

## Website behaviour (Code, origin/main b920813)
| Guide claim | Source |
|---|---|
| Out-of-date help texts: Approval Score not shown; Popular Business Node not used; no forms (Enquiry Email); Default WhatsApp used for every ACOSA WhatsApp button incl. the floating one; testimonials without a property not shown | property-card.tsx, property-detail.tsx, content.ts (getPopularNodes, getGeneralTestimonials unused), Layout.astro, properties/[slug].astro |
| Main Phone Number not shown | Code; live pages have no tel: links (2 Dec) |
| Review Type not shown | Code (no use outside the schema) |
| Business Nodes menu item with empty Dropdown items lists all published nodes; dropdown items replace it | Layout.astro (navItems), content.ts getNodes |
| Footer link destination "email" / "whatsapp"; copyright line automatic | Layout.astro, footer.tsx |
| Social icons for LinkedIn, Instagram, Facebook, X, YouTube, TikTok, Pinterest; other names as text | footer.tsx resolveSocialSlug |
| Tag icon: any lucide.dev name; unknown name shows a tick | tag-icons.ts, tag-icon-cdn.ts |
| https:// added for property Website, Google Maps links, social URL, long-text links; not for buttons, menu, footer | content.config.ts validUrlString; markdoc.config.mjs; content.ts resolveCtaLink |
| WhatsApp numbers: non-digits removed, must start with 27 | content.ts whatsappLink; Web: faq.whatsapp.com/425247423114725 |
| Approved first; first 3 essentials on a card; short summary only on the single wide card | property-search.tsx, property-card.tsx |
| Hidden node: properties still show with plain node name; empty node Google Maps link searches name, city, province | business-nodes/[province]/[node].astro |
| Slug or node Province change breaks links and unlinks reviews / properties; deleting a tag, node or property | keystatic.config.ts relationship fields; content.ts; [slug].astro |
| Unused boxes: Home founder trust strip and Why ACOSA preview, LYP Application Form Intro, Contact route buttons and Contact footer | Code |
| Website wording: {curly} and [square] words; empty box uses built-in wording | wording.yaml, wording-defaults.ts; Live 30 Nov |
| Privacy part 9 cookie and analytics notice | privacy.mdoc, analytics-notice.astro |

## Outside tools (checked 1 and 2 Dec 2026)
| Guide claim | Source |
|---|---|
| Squoosh: Resize, Width 2400, size box, blue download button bottom right saves a .jpg, bottom-left saves the original, X starts again | Browser test with Squoosh's sample photos (2.92 MB to 167 kB at width 2400) |
| Still over 2 MB: lower Quality to 60 | Browser test: quality 75 gave 390 kB, quality 60 gave 277 kB on the sample |
| Google Maps map pin: right-click, numbers at the top of the menu, click to copy | Web: support.google.com/maps/answer/18539; matches the editor's Map pin help text |
| Google Maps link: Share, then Copy link | Web: support.google.com/maps/answer/7101463; matches the editor's help text |

## Added 2 Dec 2026, afternoon
| Guide claim | Source |
|---|---|
| Screenshots | All 34 screens recaptured live (light mode) at full resolution: the editor rendered at 2x and 4 tiles stitched into 1600 x 1094. Each was compared with its earlier capture to confirm it is the same screen. Nothing was saved while capturing; the delete box was cancelled and the edit boxes were closed without changes. |
| Province filter shows only when published properties span more than one province | property-search.tsx (showProvince = provinceOptions.length > 1) |
| Properties search looks in name, property type, province, business node and street address only | lib/property-search.ts matchesPropertySearchQuery |
| Card shows first 3 essentials; single wide card shows up to 6 | property-card.tsx (slice(0, isFeature ? 6 : 3)) |
| Approved badge links to /why-acosa#acosa-approved on the property page only; not a link on cards | property-detail.tsx 140; property-card.tsx 95 |
| Business Nodes map shows names at zoom 7.5 and up, or for the pin or list item under the pointer; clicking a pin opens the node page | business-node-explorer.tsx (LABEL_ZOOM, activeId, onClick) |

## Live logo test, 2 Dec 2026
| Test | Result |
|---|---|
| Re-upload the identical light logo (SHA-256 836b5f2e..., 1101119 bytes, read from the editor's own copy) and click Save | Keystatic did not count it as a change (no Unsaved label). Save produced no commit: origin/main stayed at ad20f47 and the logo hash is unchanged. So a live logo save could not be tested without changing the logo file. Saving a different logo is tested in the local copy only (see above). |

## Not verified
| Claim | Status |
|---|---|
| A failed rebuild keeps the last working version live | Not promised in the guide. Builds did fail during testing on 1 Dec (about 15:30 to 16:03); what visitors saw then was not recorded. |
| Squoosh and Google Maps steps on Vanessa's own computer | Tested in Claude's browser only. |
| Saving a different logo live | Tested only in the local copy. The live re-upload of the same file made no commit (see above). |

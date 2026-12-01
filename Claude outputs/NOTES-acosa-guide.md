# ACOSA editor guide: working notes (reread before every reply about the guide)

## Purpose: the 9 points, word for word as I listed them in this chat (turn 329) and the user approved ("Good boy", turn 330). Recovered from the chat history at 18:07.
1. Teach Vanessa to update the ACOSA website herself in Keystatic.
2. Explain the general idea behind Keystatic: what it is and how it works.
3. Cover every content task she'll do: properties, business nodes, testimonials, tags, pages, Site Settings and Website wording.
   (Checked against keystatic.config.ts 17:49: Content = Properties, Business Nodes, Testimonials; Tags = Business Traveller Essentials, Facilities, Nearby Convenience, Perfect For; Pages = Home, Why ACOSA, For Companies, List Your Property, Contact, Terms & Conditions, Privacy Policy; Settings = Site Settings (incl. the /business-nodes and /properties directory pages), Website wording. Nothing else in the editor.)
4. Use plain English for a non-technical reader whose first language isn't English.
5. Ease her in step by step, so she builds confidence.
6. Make her the real content owner, able to run the site on her own.
7. Be accurate to the live editor, with claims checked.
8. Send her to Luke only in an emergency (luke.dekiewit@yahoo.com, +27 73 878 2766).
9. Present it as an ACOSA-branded A4 PDF, with no em dashes and in British/SA spelling.

My lists at 17:08 (7 points), 17:13 and 17:33 were wrong: they split "confidence" into its own point and dropped branding to a side note. Use the list above.
Branding details: navy #050a3c, gold #d58d05, gold ink #8a5a00, bg #faf8f4, Montserrat/Poppins. Due 2 Dec 2026 (tomorrow, as of 1 Dec).
User's own words for the goal: "100% comprehensive and covers everything to do with editing content on Keystatic for Acosa" and "It eases Vanessa (who is non-technical) into the process and empowers her to truly become the content owner" (both turn 288); "Explains the general concept behind Keystatic, what it is and how it works" (turn 324).

## User's rules (things the user said)
- NO sign-in content in the guide ("she can sign in herself"; said when I asked him for sign-in screenshots, turn 291/316). NO diagrams.
- Screenshots must be big enough to read (he asked earlier; I left them too small once already, turn 309 item 7).
- Never start or change anything without an explicit "go".
- I write files into D:\Nuttshell_Man\Documents\GitHub\acosa; the user commits and pushes. I never push.
- Don't break the project. Investigate before touching; touch only what was asked.
- Never ask for, type or store a password, code or key. Keep the user's name/email/avatar out of screenshots.
- Never claim done without real verification; mark each item tested live, checked in code, or not tested.
- Short, plain replies. Answers, not options. Flag hidden limitations.
- Check things on the live site, not just in code.
- When wrong: state the error in one line, then the fix.
- His standing preferences (sourcing, answer first, under 150 words, no em dashes, no closing offers) are loaded every turn: follow them.
- This notes file: the user's "make the notes" (17:44) and "audit again" requests cover edits to this file only, nothing else.
- Do not raise again: Pitzer/Cornerhouse alt texts, old hidden test properties, logos untested (user: "piss off" / "don't care"). Do not talk about the claims file (user is "done hearing about it"); keep it updated silently.

## My commitments (things I promised, not the user's words)
- Don't ask him questions I can answer myself from his rules and the purpose. Decide, and say what I decided.
- Never say "done", "complete", "comprehensive", "all checked". Every status = what was checked + how (live / local copy / code / looked at the page) + what wasn't.
- Before any delivery: check the whole guide against all 9 points (the list above, not from memory), not just the latest complaint.
- Credits are scarce: one pass, one rebuild, one full page check, one report. No rebuild-and-look loops.
- Every new or rewritten step checked in the editor before it goes in (live read-only, or local copy for anything needing a save). If neither is possible, the step is marked not tested.
- Before saying anything about push/deploy state: check origin/main (git ls-remote / fetch) first. Never assume.
- A zero-context reviewer cannot judge correctness; do not propose it as a correctness check.
- No live saves in Keystatic without first saying exactly what will be saved and what it can affect, and getting a go. (Today's live test saves broke the build.)
- Nothing goes into the project until it is built and checked; after writing, read it back and compare.
- When unsure what the user said earlier, read the chat history (read_conversation "current") instead of guessing.

## "Good" checks I proposed (17:23). The user did NOT agree to them (his reply was about the reviewer idea). His "won't work" (17:32) was about my promise not to overclaim.
1. Every task she will do has numbered steps, not only a table.
2. No word that needs the glossary appears without a plain explanation where she meets it.
3. No sign-in material (except Ch30 "You cannot log in" as a reason to contact Luke; my decision, item 12).
4. Every page at least about two-thirds full; no stranded headings.
5. Every claim tested or marked not tested (in the claims file, not in the guide itself).
6. Early, plain message that mistakes can be fixed.

## Status (evidence only)
- PUSHED by the user at 17:07 as eb58a98 "update" (checked with git fetch at 17:55): keystatic.config.ts per-page folders, 33 photos, 6 yaml files, markdoc.config.mjs, the guide PDF/HTML/squoosh.jpg/claims/backups. I wrongly told him from 17:08 to 17:22 that it was not pushed and asked him to push: I had not checked.
- Live (checked 17:56 in the browser): /, /why-acosa, /for-companies, /contact, /list-your-property, /properties, /business-nodes all 200; the 61 /_astro and /_image addresses found on them all load (first image of each srcset only; public-folder images such as logos not counted); /properties now serves networkImage (new site-settings folder), so the new build is live.
- Live (checked 18:01): 3 property pages and 7 node pages linked from the directories all 200, their 35 image addresses (all srcset sizes) all load. Only 3 properties are published on origin/main (cornerhouse-on-conan, pitzer-suites, the-wild-olive-guesthouse), so that is every live property page. 7 of 11 nodes are published, all Gauteng. Province page /business-nodes/gauteng: 200, its 5 image addresses load (18:03). Hidden entries: /properties/menlyn-boutique-hotel, /properties/new-property, /properties/vanessa-test-property, /business-nodes/kwazulu-natal/umhlanga, and provinces with no published node (western-cape, free-state) all 404. This matches the guide's "hidden properties and nodes have no page". /terms and /privacy: 200 with the right headings, their 2 images each load (checked by opening the site directly; fetching them from squoosh.app failed, cause not checked).
- Live sweep (18:05): every route in src/pages on origin/main was opened: /, /why-acosa, /for-companies, /contact, /list-your-property, /properties, /business-nodes, /business-nodes/gauteng, /terms, /privacy, the 3 property pages, /keystatic: all 200. 145 asset addresses on them (every srcset size, CSS url(), icons, share images) all load. Node pages were covered at 18:01 (src/srcset images only, not CSS backgrounds or share images). Not checked: that each photo is the RIGHT photo for its spot (only that it loads), and how pages look.
- I broke my own rule at 18:02 by saying "every page that exists on the live site has now been checked" before checking all routes.
- NOT tested live: a Keystatic Cloud save of a page or Site Settings with the new folders (only the local copy).
- Ch10 link example (www.acosa.co.za/contact): Markdoc fix is live code; not tested with a real link on the live site. No long text on origin/main contains a www link (the only www, http or /path link found is /privacy in terms.mdoc), so nothing live shows it either way (checked 18:16).
- Ch30 "website leaves out links it cannot open": the drop-invalid-link version of content.config.ts IS on origin/main (checked 17:55); not tested with a real bad link live.
- Property Website box: https:// added if missing. My earlier-session record says this was confirmed live, which can only have been with the test property (since reverted). Today's content can't show it: all 3 Website values on origin/main already start with https:// (checked 18:16).
- Logos: never saved live. Clipboard steps, failed-build behaviour, 2 MB advice: not verified.
- Squoosh steps (Ch19): tested in the browser with Squoosh's sample photos; not on her computer.
- Guide PDF in project: 39 pages, read back identical at 17:01; also on origin/main since the 17:07 push.
- Ch2 tells Vanessa as fact that a failed rebuild leaves visitors on the last working version: not verified. Builds DID fail today (ImageNotFound after my live test saves, about 15:30 to 16:03); my record says the test property stayed live in that time, which suggests the old version kept running, but I did not check the live site for that during the failure. The claims file wrongly says "no build failed during testing": correct it (silently).
- Point 9: guide text checked at 17:09 (guide unchanged since 17:01): no em dashes, no double dashes, none of a list of 23 common American spellings. A full British-spelling read has not been done.
- Point 2: Ch2 was rewritten today as "How Keystatic works". My judgement is that it covers what Keystatic is and how it works; the user has not checked it.

## Before starting the next pass
- Re-stage the project files: the user may have edited, pulled or pushed meanwhile. Check what is on origin/main.
- Reread this file.
- Check the browser pane is still signed in to Keystatic before live read-only checks. If not, ask the user to sign in himself; never type credentials.

## Audit findings still open. Tags = which purpose point or user rule each item serves. Chapter and page numbers refer to the current 39-page guide. (17:15; items 10-12 added 17:49, 13 added 17:58; 4 rewritten as a full pass 18:05; 14 added 18:08; 15 added 18:17; 1 and 12 decided 18:22)
1. [user rule: no sign-in] Remove Ch3 completely, log in AND log out (pages 5-6). Decided 18:22: she can sign in herself, so she can log out herself too. Don't ask him. Chapter numbers are typed into each <h1> and into the contents list (.toc .n), so chapters 4 to 32 must be renumbered in both. Page references are automatic (a.pref with target-counter), no hard-coded page numbers (checked 18:24).
2. [layout: not itself one of the 9 points; closest is 9] Page 30 about 75% blank. Before the Squoosh change the same spot (then page 29) was already about 44% blank; the change made it worse. Page 6 (log-out) half-empty: goes with Ch3.
3. [points 1, 3, 5] No numbered steps for: business nodes, testimonials, changing a page photo/words, menu/footer, logos, social links, contact details in Site Settings, Website wording, Terms/Privacy text. Only tables or a sentence.
4. [point 4] Hard words or unclear wording where she meets them (my reading of the 39-page text at 18:05, not tested on an ESL reader):
   - Ch1: "holds content only", "URL slug", "screen readers".
   - Ch2: "rebuilds itself", "files", "Entries", "fixed wording", "pre-written".
   - Ch4: "branch", "a separate working copy", "cards".
   - Ch7: "most headings", "destination".
   - Ch8: "Point at a button" (hover), "clipboard access", "the technical file behind the entry", "Regenerate".
   - Ch9: "Edit item changes count at once; it has no Cancel".
   - Ch10: "Paragraph menu", "Code: technical text", "Divider", "Code block", "full width".
   - Ch11: "web address ending".
   - Ch12: "click a photo's row (its Alt text, or Image)", "... is required means you did not pick one", "(work, not work desk)", "The photo preview is left out of this picture".
   - Ch13: "Regenerate makes it again from the name", "unlinks its testimonials", "on a card when it is the only property in a list", "Powers", "searchable", "filter".
   - Ch14: "vetting assessment".
   - Ch16: "Its properties show either way", "Fact cards", "unreadable".
   - Ch17: "The entry's name in the editor list".
   - Ch19-20: "SEO", "Meta description", "Social share image", "see-through background", "Eyebrow", "Hero", "CTA", "Destination", "site path".
   - Ch21: "Overlay Opacity (%)", "Founder trust strip".
   - Ch24: "Contact Routes", the icon rule, "Route buttons".
   - Ch26: "Main navigation", "lists every published node by itself", "built-in menu".
   - Ch27: "Directory Page Content", "Editable interface copy", "UI copy", "in-page menus", "Search nav and Network nav ... are not used".
   - Ch28: "fallback", "{count}".
   - Ch29: "Backup menu and footer".
   - Ch30: "rebuilt".
5. [point 5] Step by step breaks down after Ch12 (reference tables).
6. [point 5: confidence] Confidence: no early "mistakes can be fixed" message beyond Ch2/Ch6; tone heavy with warnings.
7. [point 6] Content owner: one sentence in Ch1 only; nothing on what she owns or how to keep listings current.
8. [point 3; point 7: the guide claims something untrue] Ch1 claims "explains every box on every screen": not true for Website wording, Editable interface copy (Ch27) or the directory pages (boxes listed loosely).
9. [point 8] Ch30 says contact Luke "when you ... are still unsure": wider than emergencies.
10. [layout: not itself one of the 9 points; closest is 9] Page 18 about 62% full and page 10 about 70% (measured 17:15): page 18 fails check 4. Method only measures where the last content sits, not how much of the page is filled, so look at every page as well.
11. [point 7] Ch1 "Save makes it live": not true for unpublished entries; reword.
12. [user rule: no sign-in] Also remove: Ch2 "Your login: Keystatic Cloud" paragraph; glossary "Keystatic Cloud" entry; Ch4 item 6 becomes just the light/dark button (drop "for logging out"). Keep Ch30 "You cannot log in" as a reason to contact Luke: it is an emergency, not sign-in instructions.
13. [point 4] Ch7 "Pages: most headings, body text ...": "most" is vague; say which.
14. [point 7] Ch2 states as fact that a failed rebuild leaves visitors on the last working version. Not verified: verify, or reword so it does not promise it.
15. [user rule: readable screenshots] Ch19 Squoosh screenshot is 55 mm wide; its text is readable at print size but the numbered markers inside it are small (looked at 17:00). No other screenshot has been re-checked for size since the earlier fix.

## Where things are
- Build: /home/claude/build/guide.html -> python3 build.py -> ACOSA-Editor-Guide.pdf. Images in build/img; prep.py make() for marked screenshots (raw shots in /home/claude/shots, /home/claude/shots2 and /home/claude/hq). Not every image in build/img has a script: some were made by one-off commands. New screenshots need fresh captures in the browser pane while signed in; keep the user's name, email and avatar out.
- Project copies: acosa-keystatic-guide/{ACOSA-Editor-Guide.pdf, CLAIMS-AND-SOURCES.md, source/guide.html, source/img/, source/fonts/, screenshots/, backup-before-edits/}.
- Working copy is /home/claude/build/guide.html; it was byte-identical to the project's source/guide.html (freshly staged) and to origin/main at 18:14. Re-check before editing (item in "Before starting").
- Transfer: device_stage_files / device_commit_files (device_bash failed earlier: not enough disk space), then read back and compare.
- User's shell: PowerShell 5 (use ; and if ($?), not &&).
- Line endings: guide.html and CLAIMS-AND-SOURCES.md are LF; the site's code files are CRLF (convert before writing).
- /home/claude/lukedekiewitdevelopment/acosa: git repo with origin = GitHub. Its working tree is stale (30 Nov, ffcab4c): never read files from it. Use it only for git fetch / ls-remote / worktrees of origin/main (fetch works, checked 17:55). Push does not work and must not be done.
- /home/claude/kslocal: stale worktree. Do not use.
- Uncommitted local edits in the user's project: check by staging; origin/main is not the same as his disk.
- Local editor testing (for saves): git worktree of origin/main, node_modules via cp -al from /home/claude/lukedekiewitdevelopment/acosa/node_modules (exists; package.json/lock unchanged vs origin/main, checked 17:58), set kind:"local" temporarily in keystatic.config.ts (always back to "cloud"), npx astro dev --port 4400.

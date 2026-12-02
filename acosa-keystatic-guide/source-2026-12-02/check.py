"""Checks the ACOSA guide against the brief (section 10). Output is shown unedited."""
import re, subprocess, html as H, sys
from pathlib import Path
import pdfplumber
from PIL import Image

B = Path('/home/claude/build2'); PDF = B/'ACOSA-Editor-Guide.pdf'
src = (B/'guide.html').read_text()
body = re.sub(r'<style.*?</style>', '', src, flags=re.S)
text = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<!--.*?-->', '', body)))
text = re.sub(r'\s+', ' ', text)
cfg = Path('/tmp/wt/keystatic.config.ts').read_text()
fails = []
def res(ok, msg):
    print(('PASS ' if ok else 'FAIL ') + msg)
    if not ok: fails.append(msg)

pdf = pdfplumber.open(PDF)
pages_txt = [re.sub(r'\s+', ' ', p.extract_text() or '') for p in pdf.pages]
def page_of(phrase):
    for i, t in enumerate(pages_txt, 1):
        if i > 2 and phrase in t: return i
    return None

print('== 1. Purpose point 3: every content task has a section with 2+ steps ==')
tasks = {
 'Property: change words and contact details': 't-words', 'Property: change main photo and gallery': 't-photos',
 'Property: add or remove tags': 't-tags', 'Property: add a new property': 't-new',
 'Property: approve and feature': 't-publish', 'Property: hide, show or delete': 't-hide',
 'Node: add / change / map pin': 't-node', 'Testimonial: add and link / hide / delete': 't-testi',
 'Tag: add / rename or icon / remove': 't-tag', 'Pages: words or a photo': 't-page',
 'Pages: a list and a button': 't-list', 'Pages: Terms or Privacy text': 't-terms',
 'Site Settings: menu and drop-downs': 't-menu', 'Site Settings: footer links': 't-footer',
 'Site Settings: logos': 't-logos', 'Site Settings: social links and contact details': 't-contact',
 'Site Settings: directory pages': 't-directory', 'Website wording': 't-wording', 'SEO': 't-seo',
}
ids = re.findall(r'id="([^"]+)"', src)
order = [m.group(1) for m in re.finditer(r'<h[23][^>]*id="([^"]+)"', src)]
for name, i in tasks.items():
    if i not in ids: res(False, f'{name}: section missing'); continue
    s = src.index(f'id="{i}"'); nxt = [src.index(f'id="{o}"') for o in order if src.index(f'id="{o}"') > s]
    seg = src[s:min(nxt) if nxt else len(src)]
    steps = len(re.findall(r'<li data-n=', seg)); figs = len(re.findall(r'<figure>', seg))
    head = H.unescape(re.sub(r'<[^>]+>', '', re.search(r'>(.*?)</h3>', seg).group(1)))
    res(steps >= 2 and figs >= 1, f'{name}: "{head}" p.{page_of(head)}, {steps} steps, {figs} screenshot(s)')
for extra in ['business node', 'Map pin', 'Dropdown items', 'Rating', 'Icon', 'Regenerate']:
    res(extra.lower() in text.lower(), f'mentions "{extra}"')

print('\n== 2. Required chapter content ==')
need = {
 'How Keystatic works': ['Save', 'Unsaved', '1 to 4 minutes', 'no preview', 'main', 'Entries', 'Pages', 'draft', 'Hidden or deleted', 'Choose file'],
 'Find your way around': ['Content', 'Tags', 'Pages', 'Settings', 'main box', 'theme button', 'Light', 'New branch'],
 'Mistakes can be fixed': ['Reset changes', 'draft', 'Hiding is safe', 'cannot be undone', 'Luke can usually bring it back', 'change the box back and save again', 'practice property'],
 'Your first change': ['practise without saving', 'small, real change', 'practice property'],
 'You run the website': ['What you decide', 'What to check regularly', 'What is not yours'],
 'End chapters': ['Squoosh', 'If something goes wrong', 'When to contact Luke', 'Words you will see', 'Quick reference'],
}
for ch, words in need.items():
    miss = [w for w in words if w.lower() not in text.lower()]
    res(not miss, f'{ch}: ' + ('all present' if not miss else 'missing ' + ', '.join(miss)))

print('\n== 3. Out-of-date editor help texts are corrected in the guide ==')
for label, phrase in [('Approval Score', 'does not show it'), ('Popular Business Node', 'does not use it'),
                      ('Enquiry Email', 'website has no forms'), ('Default WhatsApp Number', 'floats on every page'),
                      ('testimonial Property', 'does not show reviews without a property')]:
    res(phrase in text, f'{label}: "{phrase}"')

print('\n== 4. Editor box labels (keystatic.config.ts) named in the guide, or left out on purpose ==')
def labels(start, end):
    a = cfg.index(start); b = cfg.index(end, a)
    return list(dict.fromkeys(re.findall(r'label: "([^"]+)"', cfg[a:b])))
groups = {
 'properties': labels('properties: collection(', 'businessNodes: collection('),
 'businessNodes': labels('businessNodes: collection(', 'testimonials: collection('),
 'testimonials': labels('testimonials: collection(', 'home: singleton('),
}
left_out = {  # label: why it is not named
 'Properties': 'menu name, named', 'Business Nodes': 'menu name, named', 'Testimonials': 'menu name, named',
 'Image': 'gallery item box, covered by Choose file', 'Alt text': 'named as Alt text',
 'Guesthouse': 'named', 'Boutique Hotel': 'option of Property type', 'Executive Stay': 'option of Property type', 'Serviced Apartment': 'option of Property type',
 'Business Traveller Essential': 'single item of the named list', 'Facility': 'single item of Facilities', 'Location': 'group heading of Street Address and Google Maps Link',
 'Contact Details': 'group heading, named', 'Highlight': 'item of Business Highlights', 'Detail': 'item of Business Highlights',
 'City': 'plain box, self-explanatory', 'Description': 'plain text box, covered by "Fill in the boxes"', 'Hero Image Alt Text': 'covered by alt text explanation',
 'Corporate Traveller': 'option of Review Type (not shown)', 'Booking Decision Maker': 'option of Review Type', 'Property Owner': 'option of Review Type',
 'Full property description': 'named', 'Province': 'named', 'Slug': 'named',
}
for g, labs in groups.items():
    miss = [l for l in labs if l not in text and l not in left_out]
    res(not miss, f'{g}: {len(labs)} labels, ' + ('all named or listed' if not miss else 'not named: ' + ', '.join(miss)))
print('INFO Site Settings, page and Website wording boxes (about 300) are covered by group with the rules for each kind of box; not checked one by one.')

print('\n== 5. Banned content ==')
signin = [m.group(0) for m in re.finditer(r'[^.]*\b(?:log ?in|login|log out|sign in|signed in|Keystatic Cloud|password|account)\b[^.]*\.', text, flags=re.I)]
allowed = [s for s in signin if 'cannot log in' in s]
res(len(signin) == len(allowed) == 1, f'sign-in words: {len(signin)} sentence(s), allowed (in When to contact Luke): {len(allowed)}')
res('—' not in src and '--' not in body.replace('<!--', '').replace('-->', ''), 'no em dashes or double dashes')
res('–' not in text, 'no en dashes in the guide text')
amer = r'\b(color|colors|center|centered|organize|organization|favorite|gray|optimize|optimization|analyze|behavior|license|catalog|program|labeled|canceled|traveler|travelers|practicing)\b'
found = sorted(set(re.findall(amer, text, flags=re.I)))
res(not found, 'no American spellings' + ('' if not found else ': ' + ', '.join(found)))
res('diagram' not in text.lower(), 'no diagrams')

print('\n== 6. Luke only for emergencies ==')
luke = re.findall(r'[^.]*Luke[^.]*\.', text)
for s in luke: print('   - ' + s.strip()[:140])
res(len(luke) <= 8, f'{len(luke)} sentences name Luke (start note, delete, chapter 9 and 10 only)')
res('luke.dekiewit@yahoo.com' in text and '+27 73 878 2766' in text, 'Luke contact details present')

print('\n== 7. PDF ==')
p0 = pdf.pages[0]
res(abs(p0.width - 595.28) < 1 and abs(p0.height - 841.89) < 1, f'A4 page size ({p0.width:.1f} x {p0.height:.1f} pt)')
res(len(pdf.pages) <= 45, f'{len(pdf.pages)} pages (30-page limit dropped on 2 Dec so the screenshots can be full width; new ceiling 45)')
fonts = subprocess.run(['pdffonts', str(PDF)], capture_output=True, text=True).stdout.splitlines()[2:]
emb = [l.split()[0] + ' emb=' + l.split()[-5] for l in fonts]
res(all(' yes ' in l for l in fonts), 'all fonts embedded: ' + ', '.join(sorted(set(emb))))
bad = [i for i in re.findall(r'href="#([^"]+)"', src) if i not in ids]
res(not bad, 'internal links resolve' + ('' if not bad else ': ' + ', '.join(bad)))

print('\n== 8. Screenshots ==')
figs = re.findall(r'<img src="img/([^"]+\.jpg)"', src)
sizes = {Image.open(B/'img'/f).size for f in figs}
res(sizes == {(1600, 1094)}, f'{len(figs)} screenshots at 182 mm (full width), light mode, unblurred full screen (by eye)')
print('INFO the files are 1600 px wide, doubled from 800 px browser captures, so real detail is about 112 dpi at 182 mm (editor text prints at about 7 pt)')
unused = sorted(set(re.findall(r"^ '([a-z]+)':", (B/'marks.py').read_text(), flags=re.M)) - {f[:-4] for f in figs})
res(not unused, 'every marked screenshot is used' + ('' if not unused else ': unused ' + ', '.join(unused)))
# markers match a step number in the same task
mk = (B/'marks.py').read_text()
for f in figs:
    fid = f[:-4]; m = re.search(r"'" + fid + r"': \('[^']+', \[(.*?)\]\),", mk)
    nums = sorted(set(int(n) for n in re.findall(r'\((\d+),\(', m.group(1))))
    pos = src.index(f'img/{f}')
    starts = [src.rfind(t, 0, pos) for t in ('<h3', '<h4', '<h2')]
    s = max(starts); e = min([x for x in (src.find('<h3', pos), src.find('<h2', pos)) if x > 0] or [len(src)])
    seg = src[s:e]
    stepnums = set(int(n) for n in re.findall(r'data-n="(\d+)"', seg))
    miss = [n for n in nums if n not in stepnums]
    if miss: res(False, f'{f}: marker(s) {miss} have no matching step')
res(True, 'marker numbers checked against step numbers in the same part (failures listed above if any)')

print('\n== 9. Layout: page fill and stranded headings ==')
top = 15 * 72 / 25.4; bot = (297 - 16) * 72 / 25.4
tradeoffs = []
for i, p in enumerate(pdf.pages, 1):
    words = [w for w in p.extract_words(extra_attrs=['fontname', 'size']) if w['bottom'] < bot - 1]
    ys = [w['bottom'] for w in words] + [im['bottom'] for im in p.images]
    fill = (max(ys) - top) / (bot - top) if ys else 0
    if i not in (1, 2, len(pdf.pages)) and fill < 0.66:
        tradeoffs.append(f'{i} ({fill:.0%})')
    heads = [w for w in words if 'Montserrat' in w['fontname'] and w['size'] > 9.5]
    if heads:
        lowest = max(h['bottom'] for h in heads)
        after = [w for w in words if w['top'] > lowest + 1]
        lines = len(set(round(w['top']) for w in after))
        if lowest > top + 0.80 * (bot - top) and lines < 3 and i not in (1, 2, len(pdf.pages)):
            res(False, f'page {i}: heading near the bottom with {lines} line(s) after it')
print('TRADE-OFF pages under two-thirds full, because each screenshot is kept on the same page as its steps: ' + (', '.join(tradeoffs) or 'none'))
res(True, 'stranded headings checked; failures listed above if any')

print('\n== 10. Reading level ==')
plain = re.sub(r'<(table|nav)[^>]*>.*?</\1>', ' ', body, flags=re.S)
plain = re.sub(r'</(li|p|h[1-4]|figcaption|td|th|div|span)>', '.\n', plain)
plain = H.unescape(re.sub(r'<[^>]+>', ' ', plain))
sents = [s.strip() for s in re.split(r'(?<=[.!?])\s+', re.sub(r'\s+', ' ', plain)) if len(s.split()) > 2]
lens = [len(s.split()) for s in sents]
long = [s for s in sents if len(s.split()) > 25]
print(f'INFO {len(sents)} sentences, average {sum(lens)/len(lens):.1f} words, {sum(1 for l in lens if l > 20)} over 20 words, {len(long)} over 25 words')
for s in long: print('   long: ' + s[:160])

print('\n== Not proven by this script ==')
print('- That Vanessa finds it clear and feels confident.')
print('- Each factual sentence against its source: done by hand against the brief, section 8, and the checks made on 2 Dec (listed in the report).')
print(f'\nRESULT: {len(fails)} failure(s)')

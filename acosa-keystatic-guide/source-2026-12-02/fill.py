# per page: lowest y of any drawn text or image, as share of the usable height
import pdfplumber, sys
pdf=pdfplumber.open(sys.argv[1] if len(sys.argv)>1 else 'ACOSA-Editor-Guide.pdf')
top=15*72/25.4; bottom_limit=(297-16)*72/25.4
for i,p in enumerate(pdf.pages,1):
    ys=[w['bottom'] for w in p.extract_words() if w['bottom']<bottom_limit-1]+[im['bottom'] for im in p.images]
    low=max(ys) if ys else 0
    fill=(low-top)/(bottom_limit-top)
    words=p.extract_words(); last=[w['text'] for w in words if w['bottom']<bottom_limit-1][-6:]
    print(f"{i:2d} {fill:4.0%} {' '.join(last)[:70]}")

from PIL import Image, ImageDraw, ImageFont
S='/home/claude/shots4/'
DY={'04-property-photo.png':3,'05-gallery.png':4,'07-text-tags.png':3,'09-contact.png':3,'10-seo.png':-3,'12-node-map.png':5,'17-home-section.png':-1,'18-home-button.png':1}; O='/home/claude/build2/img/'
GOLD=(213,141,5); NAVY=(5,10,60)
FONT=ImageFont.truetype('/home/claude/build2/fonts/Poppins-Bold.ttf',22)
SC=2
# figure id: (source, [(number, (x0,y0,x1,y1)), ...]) ; marker sits on the box's top-left corner
FIGS = {
 'dash': ('01-dashboard.png', [(1,(9,56,162,82)),(2,(168,56,194,82)),(3,(229,203,334,227)),(4,(8,142,190,242)),(5,(8,272,190,400)),(6,(8,428,190,500)),(7,(10,513,166,541)),(8,(172,516,195,540))]),
 'branch': ('34-branch-menu.png', [(1,(9,56,162,82)),(2,(76,90,192,150))]),
 'theme': ('33-theme.png', [(1,(172,516,195,540)),(2,(104,433,192,455))]),
 'buttons': ('03-property-top.png', [(1,(541,12,562,36)),(2,(571,12,592,36)),(3,(600,12,621,36)),(4,(630,12,651,36)),(5,(659,12,681,36)),(6,(688,12,709,36)),(7,(718,11,776,37))]),
 'proplist': ('02-proplist.png', [(1,(8,162,182,186)),(2,(566,12,717,38)),(3,(220,307,784,333))]),
 'words': ('03-property-top.png', [(4,(228,93,764,119)),(5,(718,11,776,37))]),
 'text': ('07-text-tags.png', [(1,(240,82,345,108)),(2,(362,84,382,106)),(3,(607,84,628,106)),(4,(719,84,740,106))]),
 'tags': ('07-text-tags.png', [(2,(229,397,270,421)),(5,(729,441,752,465))]),
 'tagpick': ('08-tagpicker.png', [(3,(600,264,625,288)),(4,(180,448,620,471))]),
 'contact': ('09-contact.png', [(1,(229,248,764,273)),(2,(229,326,764,351)),(3,(229,402,764,427)),(4,(229,493,764,518))]),
 'seo': ('10-seo.png', [(4,(229,145,604,169)),(1,(229,287,764,312)),(2,(229,364,764,422)),(3,(229,475,308,500))]),
 'photo': ('04-property-photo.png', [(2,(229,326,307,350))]),
 'gallery': ('05-gallery.png', [(3,(229,225,764,250)),(4,(229,316,270,340)),(8,(236,362,250,382)),(9,(729,360,752,384))]),
 'additem': ('06-additem.png', [(5,(175,218,255,243)),(6,(175,308,626,333)),(7,(573,352,626,377))]),
 'newprop': ('11-newprop.png', [(2,(229,94,764,119)),(3,(684,185,763,210)),(4,(227,232,333,250)),(6,(709,12,776,37))]),
 'publish': ('03-property-top.png', [(2,(226,231,332,251)),(3,(226,308,372,328)),(4,(226,432,346,452)),(5,(718,11,776,37))]),
 'delete': ('32-delete.png', [(3,(377,289,444,314)),(4,(451,289,540,314))]),
 'node': ('12-node-map.png', [(4,(229,94,604,119)),(5,(229,274,764,299)),(6,(718,9,776,35))]),
 'testi': ('14-testimonial.png', [(2,(229,110,764,135)),(3,(229,263,764,320)),(4,(229,413,378,437)),(5,(229,490,764,515))]),
 'tag': ('15-tag.png', [(2,(229,90,776,115)),(3,(697,152,776,177)),(4,(229,229,776,254))]),
 'home': ('16-home.png', [(1,(8,284,182,306)),(2,(229,198,764,222)),(3,(229,259,764,332)),(4,(229,369,308,393))]),
 'homesection': ('17-home-section.png', [(1,(229,64,764,90)),(2,(229,283,308,307))]),
 'button': ('18-home-button.png', [(2,(229,324,764,349)),(3,(229,402,764,427))]),
 'list': ('19-lyp-pricing.png', [(1,(229,215,270,239)),(2,(229,258,764,284)),(3,(236,262,250,280)),(4,(729,260,752,282))]),
 'edititem': ('20-edit-item.png', [(5,(175,233,626,257))]),
 'terms': ('21-terms.png', [(1,(8,338,182,362)),(2,(229,54,340,80)),(3,(575,90,776,115)),(4,(575,194,776,219))]),
 'directory': ('22-directory.png', [(1,(8,438,182,462)),(2,(229,355,764,380))]),
 'menu': ('23-menu.png', [(1,(229,82,270,106)),(2,(229,168,764,194)),(3,(236,172,250,190)),(4,(729,170,752,192))]),
 'menuitem': ('24-menu-item.png', [(5,(175,147,614,172)),(6,(175,224,614,249)),(7,(175,286,216,311))]),
 'footer': ('25-footer.png', [(1,(229,256,764,282))]),
 'footercol': ('26-footer-col.png', [(2,(175,197,626,222)),(3,(175,258,216,283)),(4,(176,302,625,328))]),
 'footerlink': ('27-footer-link.png', [(5,(175,224,626,249)),(6,(175,302,626,327)),(7,(566,346,626,370))]),
 'logos': ('28-logos.png', [(2,(229,156,308,181)),(3,(229,390,764,415))]),
 'sitecontact': ('29-contact-social.png', [(1,(229,150,764,175)),(2,(229,227,764,252)),(3,(229,305,764,330)),(4,(229,396,270,420)),(5,(229,431,764,474))]),
 'social': ('30-social-item.png', [(6,(175,231,626,257)),(7,(175,310,550,335))]),
 'wording': ('31-wording.png', [(1,(8,466,182,490)),(2,(229,152,764,177)),(3,(229,230,764,255))]),
 'squoosh': ('13-squoosh.png', [(2,(742,106,780,128)),(3,(653,226,778,252)),(4,(596,492,726,528)),(5,(738,482,794,538)),(6,(12,12,58,54))]),
}
BELOW={'buttons'}
ABOVE={('additem',7),('text',2),('list',2),('menu',2)}
CORNERN={('home',1)}
BELOWN={('delete',3),('delete',4)}
CORNER={'squoosh','dash','branch'}
def make(fid):
    src, marks = FIGS[fid]
    im = Image.open(S+src).convert('RGB')
    assert im.size==(1600,1094), src
    dy=DY.get(src,0)
    sh=lambda x0,y1: dy if (x0>=200 and y1>50) else 0
    marks=[(n,(x0,y0-sh(x0,y1),x1,y1-sh(x0,y1))) for n,(x0,y0,x1,y1) in marks]
    d = ImageDraw.Draw(im)
    for n,(x0,y0,x1,y1) in marks:
        d.rounded_rectangle((x0*SC-3,y0*SC-3,x1*SC+3,y1*SC+3), radius=8, outline=GOLD, width=5)
    for n,(x0,y0,x1,y1) in marks:
        r=19
        if (fid,n) in BELOWN: cx=(x0+x1)*SC//2; cy=y1*SC+r+8
        elif (fid,n) in ABOVE: cx=(x0+x1)*SC//2; cy=y0*SC-r-8
        elif fid in BELOW or y1 < 42: cx=(x0+x1)*SC//2; cy=y1*SC+r+8          # header buttons: under
        elif (fid,n) in CORNERN: cx=max(r+2,x0*SC-6); cy=max(r+2,y0*SC-6)
        elif x0 < 20 and fid not in CORNER: cx=x1*SC+r+8; cy=(y0+y1)*SC//2  # menu item: right of it
        elif fid in CORNER or x0*SC-r-12 < r: cx=max(r+2,x0*SC-6); cy=max(r+2,y0*SC-6)
        else: cx=x0*SC-r-10; cy=(y0+y1)*SC//2                               # field: left of it, label stays clear
        d.ellipse((cx-r,cy-r,cx+r,cy+r), fill=GOLD, outline=(255,255,255), width=3)
        d.text((cx,cy+1), str(n), fill=NAVY, font=FONT, anchor='mm')
    im.save(O+fid+'.jpg', quality=92, optimize=True, progressive=False)
if __name__=='__main__':
    for f in FIGS: make(f)
    print(len(FIGS),'figures')

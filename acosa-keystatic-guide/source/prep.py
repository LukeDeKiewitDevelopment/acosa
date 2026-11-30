from PIL import Image, ImageDraw, ImageFilter, ImageFont
S='/home/claude/shots/'; O='/home/claude/build/img/'
GOLD=(213,141,5); NAVY=(5,10,60)
F=ImageFont.truetype('/home/claude/build/fonts/Poppins-Bold.ttf',15)

def blur(im, boxes):
    for b in boxes:
        reg=im.crop(b).filter(ImageFilter.GaussianBlur(7)); im.paste(reg,b[:2])
    return im

def make(src, out, crop=None, blurs=(), marks=(), boxes=(), scale=2):
    im=Image.open(S+src).convert('RGB')
    im=blur(im, blurs)
    if crop: im=im.crop(crop); ox,oy=crop[0],crop[1]
    else: ox=oy=0
    im=im.resize((im.width*scale, im.height*scale), Image.LANCZOS)
    d=ImageDraw.Draw(im)
    for b in boxes:
        x0,y0,x1,y1=[(v-(ox if i%2==0 else oy))*scale for i,v in enumerate(b)]
        d.rounded_rectangle((x0,y0,x1,y1), radius=8, outline=GOLD, width=5)
    for n,(x,y) in marks:
        x=(x-ox)*scale; y=(y-oy)*scale; r=17
        d.ellipse((x-r,y-r,x+r,y+r), fill=GOLD, outline=(255,255,255), width=3)
        F2=ImageFont.truetype('/home/claude/build/fonts/Poppins-Bold.ttf',22)
        d.text((x,y+1), str(n), fill=NAVY, font=F2, anchor='mm')
    im.save(O+out, optimize=True)
    return im.size

# Sign in
print(make('01-sign-in.png','signin.png', crop=(200,240,600,360), boxes=[(312,286,488,314)], marks=[(1,(300,300))]))
# Dashboard greeting (signed in)
print(make('02-dashboard.png','signedin.png', crop=(205,0,800,240)))
# user menu
print(make('04-user-menu.png','usermenu.png', crop=(0,70,200,182), boxes=[(12,113,158,137)], marks=[(1,(170,125))]))
# Sidebar composite
a=Image.open(S+'02-dashboard.png').crop((0,0,205,425))
b=Image.open(S+'33-list-your-property.png').crop((0,272,205,508))
row=Image.open(S+'34-contact-page.png').crop((0,378,205,408)); b.paste(row,(0,378-272))
c=Image.open(S+'02-dashboard.png').crop((0,522,205,562))
comp=Image.new('RGB',(205,a.height+b.height+c.height),(250,250,250))
comp.paste(a,(0,0)); comp.paste(b,(0,a.height)); comp.paste(c,(0,a.height+b.height)); comp.save(S+'41-sidebar-composite.png')
H=a.height
print(make('41-sidebar-composite.png','sidebar.png', boxes=[(9,57,161,81)], marks=[(1,(100,69)),(2,(110,150)),(3,(80,279)),(4,(80,H+284-272)),(5,(100,H+469-272)),(6,(150,a.height+b.height+20))]))
# Saving: header icons
print(make('06-property-top.png','header.png', crop=(205,0,800,62), boxes=[(718,12,776,38)], marks=[(1,(747,51)),(2,(552,50)),(3,(582,50))]))
print(make('06-property-top.png','published.png', crop=(215,225,800,360), boxes=[(224,230,330,250)], marks=[(1,(345,240))]))
# Change property: list
print(make('05-properties-list.png','proplist.png', crop=(205,0,800,300), boxes=[(565,12,717,38),(222,236,780,262)], marks=[(1,(553,25)),(2,(395,249))]))
print(make('06-property-top.png','propname.png', crop=(215,62,800,215), boxes=[(226,92,765,118)], marks=[(1,(330,79))]))
print(make('13-property-description-toolbar.png','toolbar.png', crop=(215,195,780,355), boxes=[(240,258,345,284)], marks=[(1,(358,271))]))
print(make('16-property-contact.png','contact.png', crop=(215,170,780,515), blurs=[(229,238,763,264),(229,316,763,342),(229,393,763,419),(229,483,763,509)]))
# Photos
print(make('09-property-hero-image.png','hero.png', crop=(205,72,780,390), boxes=[(228,115,308,138),(228,364,763,389)], marks=[(1,(216,126)),(2,(216,376))]))
print(make('11-property-gallery-summary.png','gallery.png', crop=(215,165,780,390), boxes=[(228,220,270,246)], marks=[(1,(283,233))]))
print(make('12-gallery-edit-item.png','galleryitem.png', crop=(150,66,650,495), boxes=[(174,140,255,164),(175,402,625,427),(566,446,625,471)], marks=[(1,(163,152)),(2,(163,414)),(3,(555,458))]))
print(make('15-tag-pick-item.png','tagitem.png', crop=(150,198,650,363), boxes=[(566,314,625,339)], marks=[(1,(555,326))]))
print(make('14-property-essentials.png','essentials.png', crop=(215,155,780,400), boxes=[(228,212,270,238)], marks=[(1,(283,225))]))
# New property
print(make('19-property-new.png','newprop.png', crop=(205,0,800,290), boxes=[(708,12,776,38),(226,230,325,250)], marks=[(1,(695,25)),(2,(340,240))]))
# Delete tooltip
print(make('07-delete-tooltip.png','delete.png', crop=(100,0,400,70)))
# Nodes
print(make('20-nodes-list.png','nodelist.png', crop=(205,0,800,300)))
print(make('21-node-top.png','node.png', crop=(205,62,780,520), boxes=[(226,130,680,210),(226,230,320,250)], marks=[(1,(215,140)),(2,(335,240))]))
print(make('23-node-new.png','nodenew.png', crop=(205,0,800,52), boxes=[(708,12,776,38)], marks=[(1,(695,25))]))
# Testimonials
print(make('25-testimonial-top.png','testi.png', crop=(205,62,780,520), boxes=[(228,262,763,320),(228,412,380,437)], marks=[(1,(216,272)),(2,(393,424))]))
print(make('26-testimonial-bottom.png','testipub.png', crop=(215,330,780,540), boxes=[(226,480,305,500)], marks=[(1,(318,490))]))
# Tags
print(make('27-tags-essentials-list.png','taglist.png', crop=(205,0,800,300), boxes=[(565,12,717,38)], marks=[(1,(553,25))]))
print(make('28-tag-edit.png','tagedit.png', crop=(215,62,790,265), boxes=[(228,230,775,256)], marks=[(1,(255,203))]))
# Image rules: social share
print(make('18-property-seo.png','seo.png', crop=(215,235,780,530)))
# Pages
print(make('29-home-hero.png','home.png', crop=(205,0,800,345)))
print(make('30-home-cta.png','homecta.png', crop=(205,260,780,445), boxes=[(228,410,763,436)], marks=[(1,(216,423))]))
# Site settings
print(make('37-site-settings-nav.png','nav.png', crop=(215,370,780,562)))
print(make('39-site-settings-logos.png','logos.png', crop=(215,150,780,470)))
print(make('40-site-settings-contact.png','sscontact.png', crop=(215,290,780,520), blurs=[(229,338,763,364),(229,415,763,441),(229,493,763,518)]))
# --- tighter crops for readability ---
print(make('05-properties-list.png','proplist2.png', crop=(205,0,800,200), boxes=[(565,12,717,38),(222,236-0,780,262)] if False else [(565,12,717,38)], marks=[(1,(553,25))]))
print(make('06-property-top.png','propname2.png', crop=(205,66,780,122), boxes=[(226,92,765,118)], marks=[(1,(216,105))]))
print(make('13-property-description-toolbar.png','toolbar2.png', crop=(215,250,780,292), boxes=[(240,258,345,284)], marks=[(1,(358,271))]))
print(make('16-property-contact.png','contact2.png', crop=(215,170,780,515), blurs=[(229,238,763,264),(229,316,763,342),(229,393,763,419),(229,483,763,509)]))
print(make('09-property-hero-image.png','hero2.png', crop=(205,72,780,145), boxes=[(228,115,308,138)], marks=[(1,(320,126))]))
print(make('09-property-hero-image.png','heroalt.png', crop=(205,322,780,392), boxes=[(228,364,763,389)], marks=[(2,(216,376))]))
print(make('12-gallery-edit-item.png','galleryitem2.png', crop=(150,66,650,495), boxes=[(174,140,255,164),(175,402,625,427),(566,446,625,471)], marks=[(1,(163,152)),(2,(163,414)),(3,(555,458))]))
print(make('21-node-top.png','node2.png', crop=(205,62,780,290), boxes=[(226,130,680,210),(226,230,320,250)], marks=[(1,(215,140)),(2,(335,240))]))
print(make('26-testimonial-bottom.png','testi2.png', crop=(205,92,780,540), boxes=[(228,145,763,203),(228,296,380,321),(226,480,305,500)], marks=[(1,(216,155)),(2,(393,308)),(3,(318,490))]))
print(make('28-tag-edit.png','tagedit.png', crop=(215,62,790,265), boxes=[(228,230,775,256)], marks=[(1,(265,203))]))
print(make('29-home-hero.png','home2.png', crop=(205,80,800,340)))
print(make('30-home-cta.png','homecta2.png', crop=(205,265,780,440), boxes=[(228,410,763,436)], marks=[(1,(216,423))]))
print(make('37-site-settings-nav.png','nav2.png', crop=(215,370,780,562)))
print(make('39-site-settings-logos.png','logos2.png', crop=(215,150,780,470)))
print(make('09-property-hero-image.png','hero2.png', crop=(205,72,780,145), boxes=[(228,115,308,138)], marks=[(1,(216,126))]))
print(make('13-property-description-toolbar.png','toolbar2.png', crop=(215,250,780,292), boxes=[(240,258,345,284)], marks=[(1,(229,271))]))
print(make('16-property-contact.png','whatsapp.png', crop=(215,432,780,514), blurs=[(229,483,763,509)]))
print(make('14-property-essentials.png','essentials2.png', crop=(215,160,780,300), boxes=[(228,212,270,238)], marks=[(1,(283,225))]))
print(make('14-property-essentials.png','essentials2.png', crop=(215,130,780,300), boxes=[(228,185,270,210)], marks=[(1,(283,197))]))
print(make('19-property-new.png','newprop.png', crop=(205,0,800,290), boxes=[(708,12,776,38),(226,230,325,250)], marks=[(1,(742,49)),(2,(340,240))]))
g=Image.open(S+'12-gallery-edit-item.png'); top=g.crop((150,66,650,172)); bot=g.crop((150,345,650,495))
comp=Image.new('RGB',(500,top.height+bot.height),(255,255,255)); comp.paste(top,(0,0)); comp.paste(bot,(0,top.height)); comp.save(S+'42-gallery-item-composite.png')
# coords in composite: y_top = y-66 ; y_bot = y-345+106
print(make('42-gallery-item-composite.png','galleryitem3.png', boxes=[(24,74,105,98),(25,57+106,475,82+106),(416,101+106,475,126+106)], marks=[(1,(13,86)),(2,(13,69+106)),(3,(405,113+106))]))
print(make('14-property-essentials.png','essentials2.png', crop=(215,135,780,262), boxes=[(228,185,270,210)], marks=[(1,(283,197))]))
# --- v3: unblurred contact, full top-bar, lists, more pages ---
print(make('16-property-contact.png','contact3.png', crop=(205,170,780,515)))
print(make('16-property-contact.png','whatsapp3.png', crop=(215,432,780,514)))
print(make('17-property-location.png','location.png', crop=(205,255,780,480)))
print(make('06-property-top.png','header2.png', crop=(205,0,800,62), boxes=[(718,12,776,38)], marks=[(1,(747,51)),(2,(552,50)),(3,(580,50)),(4,(610,50)),(5,(640,50)),(6,(669,50)),(7,(697,50))]))
print(make('11-property-gallery-summary.png','listdemo.png', crop=(205,165,780,390), boxes=[(228,220,270,246),(234,268,248,286),(728,268,752,286)], marks=[(1,(283,233)),(2,(217,277)),(3,(765,277))]))
print(make('22-node-description-highlights.png','highlights.png', crop=(205,330,780,545)))
print(make('35-contact-footer.png','contactfooter.png', crop=(205,200,780,500)))
print(make('34-contact-page.png','contacthero.png', crop=(205,80,780,330)))
print(make('31-why-acosa.png','why.png', crop=(205,80,780,330)))
print(make('32-for-companies.png','forco.png', crop=(205,80,780,340)))
print(make('33-list-your-property.png','lyp.png', crop=(205,80,780,330)))
print(make('36-site-settings-top.png','ssdir.png', crop=(205,80,780,480)))
print(make('40-site-settings-contact.png','sscontact3.png', crop=(205,170,780,520)))
print(make('38-site-settings-footer-links.png','footerlinks.png', crop=(205,290,780,562)))
print(make('24-testimonials-list.png','testilist.png', crop=(205,0,800,340)))
print(make('20-nodes-list.png','nodelist2.png', crop=(205,0,800,300)))
print(make('10-business-node-dropdown.png','nodepick.png'))
print(make('18-property-seo.png','seo2.png', crop=(205,235,780,530)))
print(make('13-property-description-toolbar.png','toolbar3.png', crop=(215,250,780,292)))
print(make('21-node-top.png','node3.png', crop=(205,125,780,258), boxes=[(226,130,680,210),(226,230,320,250)], marks=[(1,(215,140)),(2,(335,240))]))

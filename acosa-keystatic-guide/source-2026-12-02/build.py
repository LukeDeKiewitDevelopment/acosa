import weasyprint, sys
doc = weasyprint.HTML('guide.html', base_url='/home/claude/build2/').render()
print('pages', len(doc.pages))
doc.write_pdf('ACOSA-Editor-Guide.pdf', pdf_variant='pdf/ua-1')

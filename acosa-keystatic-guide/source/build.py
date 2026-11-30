from weasyprint import HTML
HTML('guide.html', base_url='.').write_pdf('ACOSA-Editor-Guide.pdf', pdf_variant='pdf/ua-1')

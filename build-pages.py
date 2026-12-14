"""Build the five linked static entries. Only the requested page is active without JS."""
from html import escape
from pathlib import Path
import json
root = Path(__file__).resolve().parent
source, dest = root / 'pages', root / 'preview'
pages = json.loads((source / 'pages.json').read_text())
shell = (source / 'shell.html').read_text()
def url(p):
    return './' if p['file']=='index.html' else p['file']
def title(p):
    return 'Bipasha Biswas · Full Stack Developer & Web Designer' if p['id']=='intro' else p['name']+' · Bipasha Biswas'
def page_html(p,entry):
    section=(source/p['file']).read_text().strip()
    leaf=f'<div class="page" data-id="{p["id"]}" data-title="{escape(title(p))}">\n{section}\n</div>'
    return leaf if p==entry else f'<template data-neighbor>\n{leaf}\n</template>'
def link(p,i,entry):
    selected=' aria-current="page"' if p==entry else ''
    return f'      <a data-page-link="{p["id"]}" href="{url(p)}"{selected}><span>{i:02}</span>{escape(p["name"])}</a>'
for n,entry in enumerate(pages,1):
    html=shell.replace('{{title}}',escape(title(entry))).replace('{{id}}',entry['id'])
    html=html.replace('{{number}}',f'{n:02}').replace(' / 05</span>',f' / {len(pages):02}</span>')
    html=html.replace('{{links}}','\n'.join(link(p,i,entry) for i,p in enumerate(pages,1)))
    html=html.replace('{{pages}}','\n'.join(page_html(p,entry) for p in pages))
    (dest/entry['file']).write_text(html)

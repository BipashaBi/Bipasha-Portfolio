"""Build the five linked static entries. Only the requested page is active without JS."""
from html import escape
from pathlib import Path
import json
root = Path(__file__).resolve().parent
source, dest = root / 'pages', root / 'preview'
pages = json.loads((source / 'pages.json').read_text(encoding='utf-8'))
shell = (source / 'shell.html').read_text(encoding='utf-8')
def url(p):
    return './' if p['file']=='index.html' else p['file']
def title(p):
    return 'Bipasha Biswas · Portfolio' if p['id']=='intro' else p['name']
def page_html(p,entry):
    section=(source/p['file']).read_text(encoding='utf-8').strip()
    leaf=f'<div class="page" data-id="{p["id"]}" data-title="{escape(title(p))}">\n{section}\n</div>'
    return leaf if p==entry else f'<template data-neighbor>\n{leaf}\n</template>'
def link(p,i,entry):
    selected=' aria-current="page"' if p==entry else ''
    return f'      <a data-page-link="{p["id"]}" href="{url(p)}"{selected}><span>{i:02}</span>{escape(p["name"])}</a>'
# SEO and AI search optimization

base = 'https://bipasha-biswas.pages.dev/'

# Keep the homepage URL stable. Use one file for both social previews.
media = dest / 'media'
cover = media / 'bipasha-portfolio-cover.png'
previous = media / 'linkedin-banner-v3.png'
image_file = cover if cover.is_file() else previous
if not image_file.is_file():
    raise SystemExit(f'Missing social banner. Put {cover.name} or {previous.name} in {media}.')
data = image_file.read_bytes()
if (not data.startswith(bytes.fromhex('89504E470D0A1A0A')) or
        data[12:16] != b'IHDR' or not data.endswith(bytes.fromhex('0000000049454E44AE426082'))):
    raise SystemExit(f'{image_file} is not a complete PNG file.')
width = int.from_bytes(data[16:20], 'big')
height = int.from_bytes(data[20:24], 'big')
if not cover.exists():
    cover.write_bytes(data)
cover_url = base + 'media/' + cover.name
print(f'Social image: {cover_url} ({width} x {height})')

descriptions = {
    'intro': 'Bipasha Biswas is a full stack developer, web designer and KIIT computer science student in Bhubaneswar. Explore her projects, resume and contact details.',

    'work': 'Explore projects by Bipasha Biswas, including SyncSpace, SplitPay and SentinelDocs, with technical details, source code and demos.',

    'resume': 'Explore the resume of Bipasha Biswas, including her technical skills, software development experience, education and achievements.',

    'moodboard': 'Explore the Pinterest mood board of Bipasha Biswas featuring photography, pencil sketches, art and creative inspiration.',

    'contact': 'Contact Bipasha Biswas for web development, full stack engineering, web design and project collaborations.'
}


def canonical(p):
    if p['id'] == 'intro':
        return base
    return base + Path(p['file']).stem


def metadata(p):
    tags = [
        '<meta name="robots" content="index, follow, max-image-preview:large">',

        f'<meta name="description" content="{escape(descriptions[p["id"]])}">',

        '<meta name="author" content="Bipasha Biswas">',

        f'<link rel="canonical" href="{canonical(p)}">',

        '<meta property="og:type" content="website">',

        f'<meta property="og:title" content="{escape(title(p))}">',

        f'<meta property="og:description" content="{escape(descriptions[p["id"]])}">',

        f'<meta property="og:url" content="{canonical(p)}">',

        f'<meta property="og:image" content="{cover_url}">',
        f'<meta property="og:image:secure_url" content="{cover_url}">',
        '<meta property="og:image:type" content="image/png">',
        f'<meta property="og:image:width" content="{width}">',
        f'<meta property="og:image:height" content="{height}">',
        '<meta property="og:image:alt" content="Bipasha Biswas — Portfolio">',

        '<meta name="twitter:card" content="summary_large_image">',

        f'<meta name="twitter:title" content="{escape(title(p))}">',

        f'<meta name="twitter:description" content="{escape(descriptions[p["id"]])}">',

        f'<meta name="twitter:image" content="{cover_url}">'
    ]

    if p['id'] == 'intro':
        person = {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Bipasha Biswas",
            "url": base,
            "jobTitle": "Full Stack Developer & Web Designer",
            "sameAs": [
                "https://github.com/BipashaBi",
                "https://www.linkedin.com/in/bipasha-biswas-9jan2005/"
            ],
            "knowsAbout": [
                "Full Stack Development",
                "Web Design",
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Python",
                "C++",
                "Node.js",
                "Go"
            ]
        }

        tags.append(
            '<script type="application/ld+json">'
            + json.dumps(person)
            + '</script>'
        )

    return '\n  '.join(tags)
for n, entry in enumerate(pages, 1):

    html = shell.replace(
        '{{title}}', escape(title(entry))
    ).replace(
        '{{id}}', entry['id']
    )

    # Generate SEO and AI metadata
    html = html.replace(
        '{{metadata}}', metadata(entry)
    )

    html = html.replace(
        '{{number}}', f'{n:02}'
    ).replace(
        ' / 05</span>', f' / {len(pages):02}</span>'
    )

    html = html.replace(
        '{{links}}',
        '\n'.join(
            link(p, i, entry)
            for i, p in enumerate(pages, 1)
        )
    )

    html = html.replace(
        '{{pages}}',
        '\n'.join(
            page_html(p, entry) for p in pages
        )
    )

    (dest / entry['file']).write_text(
        html,
        encoding='utf-8'
    )

    print(f"Successfully generated {entry['file']}")

print("All 5 portfolio pages generated with SEO metadata!")
"""Build the Claude artifact copy from index.html, the single original.

Usage: python3 build_artifact.py OUTPUT.html
"""
import re, sys
s = open('index.html', encoding='utf-8').read()
s = s[s.index('<title>'):]                       # drop the site-only head lines
s = s.replace('\n</head><body>', '', 1).replace('\n</body></html>\n', '', 1)
s = s.replace('<meta name="description"', '<meta name="claude:search"', 1)
s = re.sub(r'(<meta name="claude:search"[^>]*>\n)', r'\1<meta name="claude:viewport-fit-sides" content="cover">\n', s, count=1)
open(sys.argv[1], 'w', encoding='utf-8').write(s)

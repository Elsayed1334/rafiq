#!/usr/bin/env python3
"""English-side gate for rafiq.

Fails if any Arabic character survives in the English build, except an
allowlist of proper nouns that stay Arabic by decision.

Run from the repo root:  python3 tools/en/gate_en.py
Exit 0 = pass, 1 = fail (prints the offending lines).
"""
import re, sys, os

ALLOW = ['إتقان', 'رفيق', 'العربية']  # proper nouns + the footer link back to Arabic (parent's instruction)
# Arabic-language machinery, not UI copy: the search normaliser and stopword list
MACHINERY = ['var STOP', 'replace(/[أإآ]/g', 'u064B-u0652',
             # Arabic-Indic digit glyphs: the AR-mode number formatter keeps them
             '٠١٢٣٤٥٦٧٨٩',
             # the Arabic comma accepted as an input separator, only inside these two regexes
             'split(/[,،', '[×x*,،']
FILES = ['en/index.html', 'app.en.js', 'ask.en.js']
AR = re.compile(r'[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]')
# Inert in the English UI: HTML comments and the data-ar source attributes
INERT = [(re.compile(r'<!--.*?-->', re.S), ' '),
         (re.compile(r'data-ar="[^"]*"'), ' ')]

def strip_inert(text):
    for rx, rep in INERT:
        text = rx.sub(rep, text)
    return text

def strip_allow(text):
    for a in ALLOW:
        text = text.replace(a, '')
    return text

def main():
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    bad = 0
    for rel in FILES:
        p = os.path.join(root, rel)
        if not os.path.exists(p):
            print(f'MISSING {rel}')
            bad += 1
            continue
        lines = strip_inert(open(p, encoding='utf-8').read()).splitlines()
        hits = []
        in_gloss = False
        for i, ln in enumerate(lines, 1):
            # The Arabic–English glossary is bilingual content by the user's decision:
            # its Arabic column is the point of the screen, and its heading and column
            # labels are English. Skip only the GLOSS array itself.
            if 'const GLOSS=[' in ln:
                in_gloss = True
                continue
            if in_gloss:
                if ln.strip() == '];':
                    in_gloss = False
                continue
            if any(m in ln for m in MACHINERY):
                continue
            if AR.search(strip_allow(ln)):
                hits.append((i, ln.strip()[:110]))
        if hits:
            bad += len(hits)
            print(f'{rel}: {len(hits)} line(s) still carry Arabic')
            for i, ln in hits[:12]:
                print(f'  {i}: {ln}')
            if len(hits) > 12:
                print(f'  ... and {len(hits) - 12} more')
        else:
            print(f'{rel}: clean')
    if bad:
        print(f'\nGATE FAIL — {bad} line(s) to translate')
        return 1
    print('\nGATE PASS — English side has no Arabic outside the allowlist')
    return 0

if __name__ == '__main__':
    sys.exit(main())

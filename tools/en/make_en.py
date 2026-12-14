import json, re, glob, os
D='/tmp/work'
AR=re.compile(r'[\u0600-\u06FF]')
def load_maps():
    m={}
    for f in glob.glob(D+'/h*.json')+glob.glob(D+'/j*.json'):
        try: d=json.load(open(f))
        except Exception: continue
        if not isinstance(d,dict): continue
        m.update({k:v for k,v in d.items() if isinstance(v,str)})
    return m

PHRASES = {
"إقرار ض.ق.م وتسديدها":"the VAT return and paying it",
 "مسير الرواتب وإصدار الرواتب":"the payroll run and paying salaries",
 "سداد اشتراكات التأمينات (GOSI)":"paying the GOSI contributions",
 "إقرار ضريبة الاستقطاع":"the withholding tax return",
 "إقرار الزكاة / ضريبة الدخل السنوي":"the annual zakat or income tax return",
 "إصدار القوائم المالية السنوية":"producing the annual financial statements",
 "تجديد السجل التجاري والتراخيص":"renewing the commercial registration and licences",
 "لا Customers بعد — أضف أول اسم بالأعلى.":"No customers yet. Add the first name above.",
 "لا Customers بعد":"No customers yet",
 "لا مهام معلقة — أضف مهمة بالأعلى أو اختر":"No open tasks. Add one above or choose",
 "٪":"%",
 "'<p class=\"src-list\">لا '":"'<p class=\"src-list\">No '",
 " بعد — أضف أول اسم بالأعلى.</p>":" yet. Add the first name above.</p>",
 "لا Customers بعد — أضف أول اسم بالأعلى.":"No customers yet. Add the first name above.",
 "لا عملاء بعد":"No customers yet",
 "شروط/ملاحظات":"Terms and notes",
 "أنجزت ":"Completed ",
 " من ":" of ",
 "مهام جاهزة بضغطة واحدة:":"Tasks ready in one tap:",
 "+ إقرار ض.ق.م وتسديدها":"+ The VAT return and paying it",
 "+ مسير الرواتب وإصدار الرواتب":"+ The payroll run and paying salaries",
 "+ سداد اشتراكات التأمينات (GOSI)":"+ Paying the GOSI contributions",
 "+ إقرار ضريبة الاستقطاع":"+ The withholding tax return",
 "+ إقرار الزكاة / ضريبة الدخل السنوي":"+ The annual zakat or income tax return",
 "+ إصدار القوائم المالية السنوية":"+ Producing the annual financial statements",
 "لا أصول مسجلة بعد.":"No assets recorded yet.",
 "أضف أشهرًا ليظهر الرسم.":"Add some months for the chart to appear.",
}

import os as _os
if _os.path.exists(D+'/ph_en.json'):
    PHRASES.update(json.load(open(D+'/ph_en.json',encoding='utf-8')))

PH2={}
if _os.path.exists(D+'/ph_en.json'):
    PH2=json.load(open(D+'/ph_en.json',encoding='utf-8'))
def apply_ph(txt):
    for k in sorted(PH2, key=len, reverse=True):
        txt=txt.replace(k, PH2[k])
    return txt

def build_index(m):
    src=apply_ph(open('/tmp/rafiq/index.html',encoding='utf-8').read())
    def node(mo):
        t=mo.group(1)
        s=t.strip()
        if s in m:
            lead=t[:len(t)-len(t.lstrip())]; trail=t[len(t.rstrip()):]
            return '>'+lead+m[s]+trail+'<'
        return mo.group(0)
    out=re.sub(r'>([^<>]*)<', node, src)
    # attribute values
    def attr(mo):
        v=mo.group(2)
        return mo.group(1)+'="'+(m.get(v.strip(), v))+'"'
    out=re.sub(r'\b(placeholder|title|aria-label|alt)="([^"]*)"', attr, out)
    out=out.replace('<html lang="ar" dir="rtl">','<html lang="en" dir="ltr">',1)
    out=re.sub(r'<title>.*?</title>','<title>Rafiq Al Mohaseb — a practical toolkit for accountants</title>',out,count=1)
    out=out.replace('<link rel="manifest" href="manifest.json">',
      '<meta name="description" content="A practical toolkit for accountants: step-by-step guides, financial calculators, a trial balance to financial statements converter, and a document and licence tracker with expiry reminders. Works offline.">\n'
      '<base href="../">\n'
      '<link rel="canonical" href="https://elsayed1334.github.io/rafiq/en/">\n'
      '<link rel="alternate" hreflang="ar" href="https://elsayed1334.github.io/rafiq/">\n'
      '<link rel="alternate" hreflang="en" href="https://elsayed1334.github.io/rafiq/en/">\n'
      '<link rel="alternate" hreflang="x-default" href="https://elsayed1334.github.io/rafiq/">\n'
      '<link rel="manifest" href="manifest.json">',1)
    out=out.replace('<script src="app.js?v=','<script>window.__FORCE_LANG=\'en\';</script><script src="app.en.js?v=',1)
    out=out.replace('<script src="ask.js?v=3"></script>','<script src="ask.en.js?v=1"></script>')
    out=re.sub(r'<b>[^<]*سؤالك محاسبي</b>','<b>Ask an accounting question</b>',out)
    out=re.sub(r'<small>[^<]*اكتب مشكلتك[^<]*</small>','<small>Type your problem and get the entry step by step</small>',out)
    out=out.replace(' فيها ',' with ')
    out=out.replace('</head>','<style>.ask-open{color:#0f1b2b}@media(max-width:430px){#bottomnav .nav-btn{font-size:10px;padding:0 2px;line-height:1.2}}</style></head>',1)
    def _nav(mo):
        n=mo.group(1)
        for a,b in [('>Calculators<','>Calc<'),('>My documents<','>Docs<')]:
            n=n.replace(a,b)
        return n
    out=re.sub(r'(<nav id="bottomnav">.*?</nav>)',_nav,out,count=1,flags=re.S)
    os.makedirs('/tmp/rafiq/en',exist_ok=True)
    for k in sorted(PHRASES, key=len, reverse=True):
        out=out.replace(k, PHRASES[k])
    open('/tmp/rafiq/en/index.html','w',encoding='utf-8').write(out)
    left=[x.strip() for x in re.findall(r'>([^<>]*[\u0600-\u06FF][^<>]*)<', out)]
    return len(left), left[:20]
def build_js(m):
    src=apply_ph(open('/tmp/rafiq/app.js',encoding='utf-8').read())
    n=len(src); out=[]; i=0; reps=0; left=[]
    while i<n:
        c=src[i]
        if c in "'\"`":
            q=c; j=i+1; buf=[]; closed=False
            while j<n:
                ch=src[j]
                if ch=='\\': buf.append(src[j:j+2]); j+=2; continue
                if ch==q: closed=True; break
                if ch=='\n' and q!='`': break
                buf.append(ch); j+=1
            raw=''.join(buf)
            if closed and raw in m:
                rep=m[raw]
                if q=="'": rep=rep.replace("\\","\\\\").replace("'","\\'")
                elif q=='"': rep=rep.replace("\\","\\\\").replace('"','\\"')
                else: rep=rep.replace('`','\\`').replace('${','\\${')
                out.append(q+rep+q); reps+=1
            else:
                out.append(q+raw+q if closed else q+raw)
                if AR.search(raw): left.append(raw[:80])
            i=(j+1) if closed else j
        else:
            out.append(c); i+=1
    res=''.join(out)
    for k in sorted(PHRASES, key=len, reverse=True):
        res=res.replace(k, PHRASES[k])
    open('/tmp/rafiq/app.en.js','w',encoding='utf-8').write(res)
    return reps, len(left), left[:15]
if __name__=='__main__':
    m=load_maps(); print('map:',len(m))
    n,left=build_index(m); print('index leftover:',n,left)
    r,l,s=build_js(m); print('js replaced:',r,'leftover literals:',l,s)

"""Pack each built site into one offline HTML file: preview/alva-portfolio.html, preview/alva-sales.html.
Run after tools/build.py. The files are sent to the user in the chat and are not committed."""
import os,re,base64,subprocess,html
from concurrent.futures import ThreadPoolExecutor
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
os.makedirs(R+'preview',exist_ok=True)
get=lambda u:subprocess.run(['curl','-sSf','-m','30','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36',u],capture_output=True,check=True).stdout
b=lambda d,m:f'data:{m};base64,'+base64.b64encode(d).decode()
font=None
for s,n in(('portfolio','alva-portfolio'),('sales','alva-sales')):
    h=open(R+s+'/index.html').read()
    link=re.search(r'<link href="(https://fonts\.googleapis[^"]+)" rel="stylesheet">',h)
    if font is None:
        css=get(html.unescape(link[1])).decode()
        css=''.join(x for x in re.findall(r'/\*.*?\*/\s*@font-face\s*{.*?}',css,re.S) if re.match(r'/\* (hebrew|latin) \*/',x))
        us=sorted(set(re.findall(r'url\((https[^)]+)\)',css)))
        with ThreadPoolExecutor(6) as p:
            for u,d in zip(us,p.map(get,us)): css=css.replace(u,b(d,'font/woff2'))
        font=css
    h=h.replace(link[0],'<style>'+font+'</style>')
    h=re.sub(r'<link rel="(?:icon|apple-touch-icon|preload|preconnect)"[^>]*href="(?!data:)[^>]*>\n?','',h)
    img=lambda t:re.sub(r'(?:\./|/)?img/([\w.-]+\.webp)',lambda m:b(open(f'{R}{s}/img/{m[1]}','rb').read(),'image/webp'),t)
    h=img(h)
    h=re.sub(r'<script src="([\w.]+)"></script>',lambda m:'<script>'+img(open(f'{R}{s}/{m[1]}').read()).replace('</script','<\\/script')+'</script>',h)
    open(R+'preview/'+n+'.html','w').write(h); print('preview/'+n+'.html',len(h)//1024,'KB')

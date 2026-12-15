from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,sys,os,tempfile
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); main=max(re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',html),key=len)
# Isolated test document: original DOM and local styles, no external scripts or network.
markup=re.sub(r'<script\b[^>]*>[\s\S]*?</script>','',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox']); page=b.new_page(viewport={'width':1280,'height':800}); page.route('**/*',lambda route:route.abort()); errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.on('console',lambda msg:print('console error:',msg.text[:500]) if msg.type=='error' else None)
 page.set_content(markup,wait_until='domcontentloaded',timeout=20000)
 page.evaluate('''() => {const store=new Map();const memory={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};Object.defineProperty(window,'localStorage',{value:memory});Object.defineProperty(window,'sessionStorage',{value:memory});window.print=()=>{};window.confirm=()=>true;}''')
 for name in ['classes','races','bestiary']:
  page.add_script_tag(content=(root/'data'/f'{name}.js').read_text())
 page.add_script_tag(content=main)
 print('init',page.evaluate('''()=>({chars:state.characters.length,root:document.getElementById('appRoot').innerHTML.length})'''))
 for route in ['heroes','builder','combat','dice','settings','compendium']:
  print('route',route,page.evaluate('(r)=>{state.activeRoute=r;render();return document.getElementById("appRoot").innerHTML.length}',route))
 page.evaluate('''()=>{const c=getActiveChar();state.activeRoute='heroes';c.name='Проверка печати';c.classes=[{classId:'cleric',level:9,subclass:'Домен сумерек (TCE)'}];c.spellsKnown=[];c.spellsPrepared=[];syncSpellSlots2014(c);syncMartialResources(c);executePrintBundle('flow');}''')
 assert page.locator('#printBundleRoot .mychar-pdf-page').count()==5
 assert 'Лунный луч' in page.locator('#printBundleRoot').text_content()
 print('print: five sections, Twilight domain spell included')
 page.emulate_media(media='print')
 with tempfile.TemporaryDirectory() as tmp:
  pdf=page.pdf(path=str(Path(tmp)/'print.pdf'),prefer_css_page_size=True,print_background=True); assert pdf.startswith(b'%PDF')
 print('errors',errors); b.close()
 if errors: sys.exit(1)

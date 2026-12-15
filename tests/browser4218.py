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
 page.set_viewport_size({'width':390,'height':844})
 page.evaluate("""()=>{const c=getActiveChar();c.classes=[{classId:'wizard',level:5,subclass:''}];c.abilities.STR=12;c.inventory=[];c.attunedItems=[];c.activeInfusions=[];const add=(rid,id)=>{const i=buildInvRecord(getAllItems().find(x=>x.id==='item-rich-'+rid));i.id=id;c.inventory.push(i);};add(452,'belt-test');add(783,'ring-test');state.activeRoute='sheet';state.activeSheetTab='bag';state.bagSubTab='bag';state.bagFilter='all';render();}""")
 belt=page.locator("select[onchange^=\"setPassiveVariant4218('belt-test'\"]")
 ring=page.locator("select[onchange^=\"setPassiveVariant4218('ring-test'\"]")
 assert belt.count()==1 and ring.count()==1
 belt.select_option('storm')
 page.locator("button[onclick=\"toggleEquipItem('belt-test')\"]").click()
 assert page.evaluate('()=>computeDerived(getActiveChar()).effectiveAbilities.STR')==12
 page.locator("button[onclick=\"toggleAttuneItem('belt-test')\"]").click()
 assert page.evaluate('()=>computeDerived(getActiveChar()).effectiveAbilities.STR')==29
 assert belt.input_value()=='storm'
 ring.select_option('Огонь')
 page.locator("button[onclick=\"toggleEquipItem('ring-test')\"]").click()
 page.locator("button[onclick=\"toggleAttuneItem('ring-test')\"]").click()
 assert page.evaluate("()=>computeTypedDamageAmount(getActiveChar(),11,'Огонь').finalDmg")==5
 page.locator("button[onclick=\"toggleEquipItem('ring-test')\"]").click()
 assert page.evaluate("()=>computeTypedDamageAmount(getActiveChar(),11,'Огонь').finalDmg")==11
 print('390px viewport: real variant selections, equip/unequip and attunement buttons passed')
 print('errors',errors);b.close()
 if errors:sys.exit(1)

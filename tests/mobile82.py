from pathlib import Path
from playwright.sync_api import sync_playwright
import re, os, sys
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
main=max(re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',html),key=len)
markup=re.sub(r'<script\b[^>]*>[\s\S]*?</script>','',html)
markup=re.sub(r'<link rel="stylesheet" href="./mobile-design.css[^>]*>','',markup)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844})
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.route('**/*',lambda route:route.abort())
 page.set_content(markup,wait_until='domcontentloaded',timeout=20000)
 page.evaluate("""() => {const store=new Map();const memory={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};Object.defineProperty(window,'localStorage',{value:memory});Object.defineProperty(window,'sessionStorage',{value:memory});window.print=()=>{};window.confirm=()=>true;}""")
 page.add_script_tag(path=os.environ['TAILWIND_JS'])
 page.add_style_tag(content=(root/'mobile-design.css').read_text())
 page.add_style_tag(content=(root/'mobile-art.css').read_text())
 if os.environ.get('LUCIDE_JS'):page.add_script_tag(path=os.environ['LUCIDE_JS'])
 page.add_script_tag(content=(root/'mobile-design.js').read_text())
 for n in ['classes','races','bestiary']:page.add_script_tag(content=(root/'data'/f'{n}.js').read_text())
 page.add_script_tag(content=main)
 page.wait_for_timeout(500)
 print('initial errors',errors)
 assert page.locator('#mobile82Cube').count()==1
 page.evaluate("()=>{state.activeRoute='heroes';render()}")
 page.screenshot(path='/tmp/charn82-home.png')
 page.locator('#mobile82Cube').click()
 assert page.locator('#mobile82Overlay .mobile82-menu-grid').first.locator('button').count()==8
 page.locator('#mobile82Overlay').get_by_role('button',name='Лист персонажа',exact=True).click()
 assert page.locator('#sheetHero75').count()==1
 assert page.locator('#sheetStats76 .mobile82-skill-main').count()==18
 page.screenshot(path='/tmp/charn82-stats.png')
 page.locator('.sheet-hero-hp75').click()
 assert page.locator('#hpDeltaInput').count()==1
 assert page.locator('#hpDeltaInput').is_visible()
 page.locator('#hpDeltaInput').fill('3')
 page.locator('#mobile82Health').get_by_role('button',name='Вр. ХП').click()
 assert page.evaluate('()=>getActiveChar().hp.temp')>=3
 page.locator('#mobile82Nav').get_by_role('button',name='Бой',exact=True).click()
 assert page.get_by_role('tab',name='Ресурсы').count()==1
 assert page.locator('#hpDeltaInput').count()==1
 page.screenshot(path='/tmp/charn82-combat.png')
 page.get_by_role('tab',name='Ресурсы').click()
 page.locator('.mobile82-battle-grid').get_by_role('button',name='Защита').click()
 assert page.locator('.mobile82-battle-panel').get_by_text('Сопротивления и иммунитеты').is_visible()
 page.locator('#mobile82Nav').get_by_role('button',name='Бонусы',exact=True).click()
 assert page.locator('.mobile82-bonus-group').count()>=6
 page.locator('.mobile82-bonus-group summary').filter(has_text='Владения и языки').click()
 assert page.locator('#profAddKind').is_visible()
 page.screenshot(path='/tmp/charn82-bonus.png')
 page.locator('#mobile82Cube').click()
 assert page.locator('#mobile82Overlay .mobile82-menu-grid').first.locator('button').count()==9
 page.locator('#mobile82Overlay').get_by_role('button',name='Магия',exact=True).click()
 assert page.evaluate('()=>state.activeSheetTab')=='magic'
 for theme in ['dark','light','parchment','vampire','classic']:
  page.evaluate("(t)=>{state.settings.theme=t;state.activeSheetTab='stats';render()}",theme)
  assert page.evaluate("()=>document.documentElement.dataset.theme")==theme
  assert page.evaluate("()=>document.documentElement.scrollWidth <= innerWidth+1"), theme
 for width in [320,360,390,430,768,1280]:
  page.set_viewport_size({'width':width,'height':844});page.wait_for_timeout(100)
  page.evaluate("()=>render()")
  assert page.evaluate("()=>document.documentElement.scrollWidth <= innerWidth+1"), width
  assert page.locator('#mobile82Nav').count()==(1 if width<768 else 0)
  assert page.locator('#sheetTabs77').is_visible()==(width>=768)
 page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(150)
 ids=page.evaluate("()=>state.characters.map(c=>c.id)")
 for id in ids:
  for tab in ['stats','combat','bonuses','infusions','magic','bag','notes','table','mounts','init']:
   page.evaluate("([id,t])=>{state.activeCharacterId=id;state.activeRoute='sheet';state.activeSheetTab=t;render()}",[id,tab])
   assert page.locator('#mobile82Cube').count()==1,(id,tab)
   assert page.locator('#hpDeltaInput').count()==1,(id,tab)
  page.evaluate("()=>{state.activeSheetTab='combat';mobile82.battleMode='action';mobile82.category='other';render()}")
  assert page.locator('.mobile82-battle-panel').is_visible()
  assert page.locator('#battle40-weapons').is_visible()
 page.evaluate("()=>{state.activeSheetTab='stats';mobile82.hp=true;render()}")
 page.locator('#hpDeltaInput').fill('2')
 page.locator('#mobile82Health').get_by_role('button',name='Урон',exact=True).click()
 assert page.locator('#modalRoot').is_visible()
 page.evaluate("()=>closeModal()")
 page.locator('#mobile82Nav').get_by_role('button',name='Отдых',exact=True).click()
 assert page.locator('#mobile82Overlay').get_by_role('button',name='Рассвет').is_visible()
 page.locator('#mobile82Overlay').get_by_role('button',name='Короткий отдых',exact=True).click()
 assert page.locator('#modalRoot').get_by_text('Короткий отдых (1 час)').is_visible()
 page.evaluate("()=>closeModal()")
 page.locator('#mobile82Cube').click()
 page.screenshot(path='/tmp/charn82-menu.png')
 print('mobile 82 tests passed, errors:',errors)
 assert not errors,errors
 b.close()

/* Phase 82. Presentation adapter, no independent character or rules state. */
const mobile82 = {
  hero: null, hp: false, battleMode:'action', category:null, participant:'hero', bonus:null, magicFilter:null,
  lastRoute:null
};
const m82 = (tag, cls, html) => {const e=document.createElement(tag); if(cls)e.className=cls; if(html!==undefined)e.innerHTML=html; return e;};
const m82icon = name => '<i data-lucide="'+name+'" aria-hidden="true"></i>';
function m82btn(label,icon,fn,cls='mobile82-tile') {
  const b=m82('button',cls,(icon?m82icon(icon):'')+'<span>'+esc(label)+'</span>');
  b.type='button'; b.addEventListener('click',fn);
  if(cls==='mobile82-tile'){
    const art={'Конструктор':'constructor','Лист персонажа':'sheet','Компендиум':'compendium','Кости':'dice','Трекер боя':'tracker','Авторизация':'auth','Настройки':'settings','О приложении':'about','Скакуны':'mounts','Бестиарий':'bestiary','Главное меню':'home','Таблицы':'table','Инфузии':'infusions','Гримуар':'grimoire','Магия':'magic','Сумка':'bag','Заметки':'notes','Атака':'attack','Активные предметы':'battle-items','Классовые способности':'class','Классовые ресурсы':'class','Ячейки заклинаний':'slots','Заряды предметов':'charges','Состояния и концентрация':'conditions','Облик и призыв':'summons','Защита':'defense'};
    if(art[label])b.dataset.art=art[label];
  }
  return b;
}
function m82route(route,tab) { mobile82.magicFilter=null;m82close(); state.activeRoute=route; if(tab)state.activeSheetTab=tab; render(); window.scrollTo(0,0); }
function m82sheet(tab) {mobile82.hp=false; mobile82.category=null; m82route('sheet',tab);}
function m82close(focus=false){const e=document.getElementById('mobile82Overlay'); if(e)e.hidden=true; const b=document.getElementById('mobile82Cube'); if(b){b.setAttribute('aria-expanded','false');if(focus)b.focus();}}
function m82menu(entries,extra=[],label='Меню') {
  const overlay=document.getElementById('mobile82Overlay'); if(!overlay)return;
  if(!overlay.hidden){m82close(true);return;}
  overlay.replaceChildren();
  const panel=m82('div','mobile82-panel');panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label',label);
  const grid=m82('div','mobile82-menu-grid');
  function fill(host,list){for(const [title,icon,fn,active] of list){const b=m82btn(title,icon,()=>{m82close();fn();});if(active)b.setAttribute('aria-current','page');host.append(b);}}
  fill(grid,entries);panel.append(grid);
  if(extra.length){const d=m82('details','','<summary>Дополнительно</summary>');const g=m82('div','mobile82-menu-grid');fill(g,extra);d.append(g);panel.append(d);}
  overlay.append(panel);overlay.hidden=false;document.getElementById('mobile82Cube')?.setAttribute('aria-expanded','true');
  if(window.lucide)lucide.createIcons();grid.querySelector('button')?.focus();
}
function m82globalMenu(){
  const c=getActiveChar();
  const entries=[
    ['Конструктор','wand-2',()=>m82route('builder')],
    ['Лист персонажа','scroll-text',()=>m82sheet('stats')],
    ['Компендиум','book-open',()=>m82route('compendium')],
    ['Кости','dices',()=>m82route('dice')],
    ['Трекер боя','swords',()=>m82route('combat')],
    ['Авторизация','user',()=>openAuthModal()],
    ['Настройки','settings',()=>m82route('settings')],
    ['О приложении','info',()=>openModal('<div class="p-5 space-y-3"><h3 class="font-bold text-lg">Чарник · D&D 5e (2014)</h3><p class="text-sm text-muted">Лист персонажа, конструктор, компендиум и трекер боя.</p><button class="accent-bg rounded-xl px-4 py-2" onclick="closeModal();state.activeRoute=\'settings\';render()">Настройки</button><button class="surface border rounded-xl px-4 py-2" onclick="closeModal()">Закрыть</button></div>')]
  ];
  const extra=[];
  if(state.activeRoute!=='heroes')extra.push(['Мои герои','users',()=>m82route('heroes')]);
  if(c)extra.push(['Экспорт героя','download',()=>exportCharacterJson(c.id)],['Скачать PDF','printer',()=>openPrintBundleModal()]);
  extra.push(['Прегены','sparkles',()=>openPregensModal()]);
  m82menu(entries,extra);
}
function m82sheetMenu(){
  const c=getActiveChar(); if(!c)return m82globalMenu();
  const tab=(label,icon,id)=>[label,icon,()=>m82sheet(id),state.activeSheetTab===id];
  const entries=[
    ['Скакуны','compass',()=>m82sheet('mounts'),state.activeSheetTab==='mounts'],
    ['Бестиарий','paw-print',()=>{state.compendiumTab='bestiary';m82route('compendium');}],
    ['Главное меню','home',()=>m82route('heroes')],
    tab('Таблицы','table','table'),tab('Инфузии','wand-sparkles','infusions'),
    ['Гримуар','book-open',()=>{m82sheet('magic');openGrimoireModal();}],
    tab('Магия','flame','magic'),tab('Сумка','backpack','bag'),tab('Заметки','sticky-note','notes')
  ];
  const extra=[['Повысить уровень','arrow-up-circle',()=>openLevelUpModal()],['Экспорт JSON','download',()=>exportCharacterJson(c.id)],['Скачать PDF','printer',()=>openPrintBundleModal()],['Трекер боя','swords',()=>m82route('combat')],['Кости','dices',()=>m82route('dice')],['Настройки','settings',()=>m82route('settings')],['Авторизация','user',()=>openAuthModal()],['Компендиум','book-open',()=>m82route('compendium')]];
  if(state.settings.showInitiativeTab)extra.unshift(tab('Инициатива','list-ordered','init'));
  m82menu(entries,extra,'Меню листа персонажа');
}
function m82openRest(kind){openRestModal();const title=kind==='short'?'Короткий отдых':'Длинный отдых';const target=[...document.querySelectorAll('#modalBox span,#modalBox h3,#modalBox h4')].find(x=>x.textContent.trim().startsWith(title));target?.scrollIntoView({block:'start'});}
function m82rest(){m82menu([['Рассвет','sun',()=>openDawn3812()],['Короткий отдых','coffee',()=>m82openRest('short')],['Долгий отдых','moon',()=>m82openRest('long')]],[],'Рассвет и отдых');}
function m82navigation(root,sheet){
  const n=m82('nav',sheet?'':'mobile82-floating');n.id='mobile82Nav';n.setAttribute('aria-label','Мобильная навигация');
  if(sheet){
    const row=m82('div','mobile82-quick');
    const order=[['Сохранить','save',()=>{saveState();showToast('Сохранено','success')}],['Статы','bar-chart-2',()=>m82sheet('stats'),'stats'],['Бой','swords',()=>m82sheet('combat'),'combat'],['Бонусы','sparkles',()=>m82sheet('bonuses'),'bonuses'],['Отдых','moon',m82rest]];
    for(const [name,icon,act,id] of order){const b=m82btn(name,icon,act,'');if(id===state.activeSheetTab)b.setAttribute('aria-current','page');row.append(b);}n.append(row);
  }
  const b=m82('button','mobile82-cube','<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M24 2 44 14v20L24 46 4 34V14Z M24 2 12 24 24 46 36 24 24 2 M4 14h40L24 46 4 14 M4 34h40L24 2 4 34"/><path fill="var(--bg-card)" d="M12 14h24v20H12z" stroke="none"/><text x="24" y="30" text-anchor="middle" fill="var(--text-primary)" stroke="none" font-size="21" font-family="serif" font-weight="700">Ч</text></svg>');
  b.id='mobile82Cube';b.type='button';b.setAttribute('aria-label','Меню Чарника');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mobile82Overlay');b.onclick=sheet?m82sheetMenu:m82globalMenu;n.append(b);
  const o=m82('div','');o.id='mobile82Overlay';o.hidden=true;o.onclick=e=>{if(e.target===o)m82close(true);};
  o.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();m82close(true);}else if(e.key==='Tab'){const bs=[...o.querySelectorAll('button,summary')].filter(x=>x.offsetParent!==null);if(e.shiftKey&&document.activeElement===bs[0]){e.preventDefault();bs.at(-1)?.focus();}else if(!e.shiftKey&&document.activeElement===bs.at(-1)){e.preventDefault();bs[0]?.focus();}}};
  root.append(n,o);
}
function m82portrait(c){return '<div class="mobile82-avatar">'+(c.avatarUrl?'<img alt="" src="'+esc(c.avatarUrl)+'" style="transform:scale('+Number(c.avatarZoom||1)+')">':m82icon('user-round'))+'</div>';}
function m82home(root){
  const home=root.firstElementChild;if(!home||home.children.length<3)return;
  const header=home.firstElementChild, list=home.lastElementChild, search=list.previousElementSibling;
  if(!header||!search||!list.querySelector('[onclick*="openCharacterSheet"]')&&!list.className.includes('grid'))return;
  const active=getActiveChar()||state.characters.find(c=>!c.isArchived);
  const originalLast=header.nextElementSibling!==search?header.nextElementSibling:null;
  const actions=m82('div','mobile82-home-actions');
  const create=header.querySelector('button[onclick="startNewCharacter()"]'),imp=header.querySelector('label'),pre=header.querySelector('button[onclick="openPregensModal()"]');
  if(!create||!imp)return;
  create.textContent='Создать героя';imp.childNodes.forEach(n=>{if(n.nodeType===3)n.textContent=' Импорт';});
  actions.append(create,imp,m82btn('Экспорт',null,()=>{const entries=[];if(active)entries.push(['Последний герой','download',()=>exportCharacterJson(active.id)]);entries.push(['Резервная копия','database',()=>downloadJson('mychar_backup.json',state)]);m82menu(entries,[],'Экспорт');},'elevated border rounded-xl font-semibold'));
  home.className='mobile82-home';
  if(active&&!active.isArchived){const card=m82('button','mobile82-last',m82portrait(active)+'<div class="mobile82-hero-info"><small>Последний герой</small><strong>'+esc(active.name)+'</strong><small>'+esc(getPrimaryClass(active).shortName)+' · '+getTotalLevel(active)+' ур.</small></div>'+m82icon('chevron-right'));card.onclick=()=>openCharacterSheet(active.id);home.prepend(card);}
  originalLast?.remove();header.replaceWith(actions);
  const h=m82('div','mobile82-home-title','Мои герои');list.before(h);
  list.className='mobile82-list';
  for(const old of [...list.children]){
    const open=old.querySelector('button[onclick^="openCharacterSheet"]');if(!open)continue;
    const c=state.characters.find(x=>open.getAttribute('onclick')==="openCharacterSheet('"+esc(x.id)+"')");if(!c)continue;
    const wrapper=m82('div',''), btn=m82('button','mobile82-hero-row',m82portrait(c)+'<div class="mobile82-hero-info"><strong>'+esc(c.name)+'</strong><small>'+esc(getPrimaryClass(c).shortName)+' · '+getTotalLevel(c)+' ур. · '+esc(getRace(c).name)+'</small></div>'+m82icon('chevron-right')); btn.onclick=()=>openCharacterSheet(c.id);
    const tools=m82('details','mobile82-hero-tools','<summary>Действия героя</summary>');const controls=open.parentElement;open.remove();tools.append(controls);wrapper.append(btn,tools);old.replaceWith(wrapper);
  }
  if(pre){pre.classList.add('mobile82-only');home.append(pre);}
}
function m82header(root,char){
  const hero=root.querySelector('#sheetHero75');if(!hero)return;
  const hp=hero.querySelector('.sheet-hero-hp75'),xp=hero.querySelector('.sheet-hero-xp75'),insp=hero.querySelector('.sheet-hero-insp80');
  const level=hero.querySelector('.sheet-hero-level75'),name=hero.querySelector('.sheet-hero-nameline75');if(level&&name)name.append(level);
  if(insp){insp.textContent=char.inspiration?'★':'☆';insp.style.fontSize='25px';}
  if(hp&&xp){
    const bars=m82('div','mobile82-bars');hero.append(bars);bars.append(hp,xp);
    const val=Number(char.hp.temp||0),label=hp.querySelector('.sheet-hero-hplabel75 > :last-child'),bar=hp.querySelector('.sheet-hero-hpbar75');
    if(val>0&&label){label.append(m82('span','mobile82-hp-temp-label',' +'+val));if(bar){const main=bar.firstElementChild;const max=Math.max(1,computeDerived(char).effectiveMaxHp,Number(char.hp.current)+val);main.style.width=(100*Math.max(0,char.hp.current)/max)+'%';const t=m82('div','mobile82-temp');t.style.width=(100*val/max)+'%';bar.append(t);}}
    hp.removeAttribute('onclick'); hp.setAttribute('aria-label','Управление ХП');hp.setAttribute('aria-expanded',String(mobile82.hp));hp.onclick=()=>{mobile82.hp=!mobile82.hp;render();};
  }
  const health=root.querySelector('#battle40-health')||(()=>{const w=m82('div','',renderHealth82(char,computeDerived(char)));return w.firstElementChild;})();
  if(health){
    const holder=m82('div','');holder.id='mobile82Health';holder.hidden=!mobile82.hp;
    const button=health.querySelector('button[onclick="applyCharHp(\'temp\')"]');if(button)button.textContent='Вр. ХП';
    if(char.hp.current===0)holder.hidden=false;
    holder.append(health);hero.append(holder);
  }
}
function m82stats(root,char){
  const list=root.querySelector('#sheetStats76 .sheet-skills76 > .divide-y');if(!list)return;
  const d=computeDerived(char), sorted=[...SKILLS].sort((a,b)=>a.name.localeCompare(b.name,'ru'));
  const byId=new Map([...list.children].map(row=>[row.dataset.skill,row]));
  for(const sk of sorted){
    const row=byId.get(sk.id);if(!row)continue;const info=d.skills[sk.id],btns=row.querySelector('.sheet-skill-buttons76'),prof=row.querySelector('.sheet-skill-prof76');if(!btns||!prof)continue;
    const regular=btns.children[1];const main=m82('button','mobile82-skill-main','<span>'+esc(sk.name)+'</span>'+(info.exp?'<span class="mobile82-skill-mark" aria-label="Экспертность">Ⓔ</span>':info.prof?'<span class="mobile82-skill-mark" aria-label="Владение">●</span>':'')+'<strong>'+fmtMod(info.bonus)+'</strong>');
    main.onclick=()=>regular.click(); // Reuse the original roll mode and mechanics.
    const extra=m82('details','mobile82-skill-detail','<summary>Ещё</summary>');extra.append(btns,prof);const opts=m82('button','mobile82-skill-options','⋮');opts.type='button';opts.setAttribute('aria-label','Дополнительные броски: '+sk.name);opts.onclick=()=>{extra.open=!extra.open;};row.replaceChildren(main,opts,extra);
    // Keep web-only advantage, disadvantage and proficiency editing in expandable options.
    row.classList.toggle('mobile82-proficient',!!(info.prof||info.exp));list.append(row);
  }
  root.querySelector('.sheet-skill-sort76')?.remove();
  const legend=m82('div','mobile82-inner-title','<span class="mobile82-skill-mark">●</span> Владение · <span class="mobile82-skill-mark">Ⓔ</span> Экспертность');
  list.after(legend); // approved mobile order is alphabetical
}
function m82slotSummary(c){
  const bar=m82('div','mobile82-slots','Ячейки');let count=0;
  const add=(name,total,avail)=>{if(!total)return;const x=m82('span','','<b>'+name+' '+avail+'/'+total+'</b>');for(let i=0;i<total;i++)x.append(m82('span','mobile82-slot-dot'+(i<avail?' is-full':'')));bar.append(x);count++;};
  for(let i=1;i<=9;i++){const sl=c.spellSlots?.[i];if(sl?.total)add(i,sl.total,Math.max(0,sl.total-(sl.used||0)));}
  const pact=getCharPactSlots(c);if(pact)add('Договор '+pact.level,pact.total,pact.avail);
  if(mobile82.participant!=='hero'||c.activeWildShape)bar.style.opacity='.6';
  return count?bar:null;
}
function m82battle(root,c){
  const nav=root.querySelector('.battle-nav40'); if(!nav)return;
  const outer=nav.parentElement.parentElement, grid=outer.children[1];if(!grid)return;
  const left=grid.children[0],right=grid.children[1];if(!left||!right)return;
  const weapon=left.querySelector('#battle40-weapons'),magic=right.querySelector('#battle40-magic')?.closest('.card'),summon=right.querySelector('#battle40-summons')?.closest('.card')||right.querySelector('#battle40-summons');
  const form=left.querySelector('#wsHpDeltaInput')?.closest('.card');
  const resource=right.querySelector('#battle40-resources'), classRes=resource?.nextElementSibling, items=right.querySelector('[data-mobile82-items]'), classes=right.querySelector('[data-mobile82-classes]');
  const conditions=[],defense=[],other=[];
  for(const el of [...right.children,...left.children]) {
    if([weapon,magic,summon,form,resource,classRes,items,classes].includes(el)||el.contains(items)||el.contains(classes)||el.id==='battle40-conditions')continue;
    const title=el.querySelector('h3')?.textContent||'';
    if(/Сопротивления и иммунитеты/.test(title))defense.push(el);
    else if(/Состояния|дебаффы/.test(title))conditions.push(el);
    else other.push(el);
  }
  const source=m82('div','mobile82-battle-source');source.hidden=true;source.append(grid);
  outer.replaceChildren();outer.append(source);
  const tabbar=m82('div','mobile82-battle-tabs');tabbar.setAttribute('role','tablist');
  for(const [id,title] of [['action','Действие'],['bonus','Бонусное действие'],['reaction','Реакция'],['resources','Ресурсы']]){
    const b=m82btn(title,null,()=>{mobile82.battleMode=id;mobile82.category=null;mobile82.magicFilter=null;render();},'');b.setAttribute('role','tab');b.setAttribute('aria-selected',String(mobile82.battleMode===id));tabbar.append(b);
  }
  outer.append(tabbar);
  const creatures=c.summonedCreatures||[],participants=m82('div','mobile82-participants');
  if(c.activeWildShape||creatures.length){
    const opts=[['hero',c.activeWildShape?'Облик · '+c.activeWildShape.name:c.name],...creatures.map((s,i)=>['summon:'+i,s.name])];
    if(!opts.some(([id])=>id===mobile82.participant))mobile82.participant='hero';
    for(const [id,name] of opts){const b=m82btn(name,id==='hero'?'user-round':'paw-print',()=>{mobile82.participant=id;mobile82.category=null;render();},'');b.setAttribute('aria-pressed',String(mobile82.participant===id));participants.append(b);}outer.append(participants);
  } else mobile82.participant='hero';
  const slots=m82slotSummary(c);if(slots)outer.append(slots);
  const mode=mobile82.battleMode,tiles=m82('div','mobile82-battle-grid'),panel=m82('div','mobile82-battle-panel');panel.hidden=true;outer.append(tiles,panel);
  let prepared82=[];const categories=[];if(mobile82.category)tiles.classList.add('mobile82-compact');
  const cat=(id,label,icon,nodes,summary)=>{const a=nodes.filter(Boolean);if(a.length)categories.push({id,label,icon,nodes:a,summary});};
  // Every original web action remains accessible through the original sections (including unusual items and tracker objects).
  const selected=mobile82.participant.startsWith('summon:')?Number(mobile82.participant.split(':')[1]):-1;
  let summonCards=[];
  if(summon)summonCards=[...summon.querySelectorAll('input[id^="summonHp-"]')].map(e=>e.closest('.card'));
  if(mode==='resources'){
    if(slots)cat('slots','Ячейки заклинаний','book-open',[magic],'Управление ячейками');
    cat('class','Классовые ресурсы','sparkles',[resource,classRes,classes],(c.classResources||[]).length+' ресурсов');
    if(items?.children.length)cat('items','Заряды предметов','wand-sparkles',[items], 'Предметы и эффекты');
    cat('conditions','Состояния и концентрация','shield-alert',conditions,(c.conditions||[]).length+' состояний');
    cat('summons','Облик и призыв','paw-print',[form,summon],(creatures.length+(c.activeWildShape?1:0))+' активных');
    cat('defense','Защита','shield',defense,'Иммунитеты и сопротивления');
  } else if(selected>=0||c.activeWildShape){
    const sub=selected>=0?creatures[selected]:c.activeWildShape;
    let card=selected>=0?summonCards.find(x=>x.querySelector('#summonHp-'+selected)):form;
    if(card){const pct=Math.min(100,Math.max(0,100*Number(sub.hp?.current||0)/Math.max(1,Number(sub.hp?.max||1))));const info=m82('section','mobile82-battle-panel mobile82-creature','<h3>'+esc(sub.name)+'</h3><p>КД '+esc(String(sub.ac??'—'))+' · ХП '+esc(String(sub.hp?.current??'—'))+' / '+esc(String(sub.hp?.max??'—'))+' · '+esc(String(sub.speed||''))+'</p><div class="mobile82-creature-hp"><span style="width:'+pct+'%"></span></div>');if(selected<0)info.append(m82btn('Вернуться',null,()=>revertCreatureForm(),'mobile82-roll-button'));outer.insertBefore(info,tiles);
      cat('creature','Атаки и способности','swords',[card],'Действия участника');
    }
    cat('summons','Облик и призыв','paw-print',[summon,form],'Управление');
  }else{
    const attacks=weapon?[...weapon.querySelectorAll('[data-weapon82][data-loc82="hands"]')].filter(row=>mode!=='reaction'||row.dataset.ranged82==='false'):[];
    if(mode!=='bonus'&&attacks.length)cat('attack','Атака','swords',[weapon],mode==='reaction'?'Провоцированная атака · '+attacks.length:attacks.length+' варианта');
    if(magic){
      const ids=[...new Set([...(c.spellsKnown||[]),...getActiveItemGrantedSpellIds(c),...getInnateSpellIds(c),...Object.keys(subclassPrepared3707(c))])],spells=getAllSpells(),prepared=new Set([...(c.spellsPrepared||[]),...getActiveItemGrantedSpellIds(c),...getInnateSpellIds(c),...Object.keys(subclassPrepared3707(c))]),known=computeDerived(c).spellLimits?.isKnownOnly;
      const ready=ids.map(id=>spells.find(x=>x.id===id)).filter(sp=>sp&&(sp.actionCat||'action')===mode&&(sp.level===0||known||prepared.has(sp.id)));prepared82=ready;
      if(ready.length)cat('magic','Магия','flame',[magic],ready.length+' закл.');
    }
    if(items?.children.length)cat('items','Активные предметы','wand-sparkles',[items],items.children.length+' групп');
    if((c.classResources||[]).length||classes?.children.length||resource?.children.length)cat('class','Классовые способности','sparkles',[resource,classRes,classes],(c.classResources||[]).length+' ресурсов');
  }
  cat('other','Все возможности','list-checks',[...other,...defense,...conditions,weapon,magic,resource,classRes,items,classes,summon,form],'Полный набор механик');
  function select(id){
    mobile82.magicFilter=null;
    if(mobile82.category===id){mobile82.category=null;render();return;}
    mobile82.category=id;render();
  }
  if(!categories.some(x=>x.id===mobile82.category))mobile82.category=null;
  for(const x of categories){
    const b=m82btn(x.label,x.icon,()=>select(x.id));if(x.id==='magic')b.dataset.art='battle-magic';b.setAttribute('aria-pressed',String(mobile82.category===x.id));if(x.summary)b.append(m82('small','',esc(x.summary)));if(x.id==='other'){b.className='mobile82-all-actions';b.innerHTML='Все возможности сайта';outer.append(b);}else tiles.append(b);
    if(mobile82.category!==x.id)continue;
    panel.hidden=false;panel.append(m82('h3','',esc(x.label)));
    if(x.id==='attack'){
      const rows=[...weapon.querySelectorAll('[data-weapon82][data-loc82="hands"]')].filter(row=>mode!=='reaction'||row.dataset.ranged82==='false');
      for(const row of rows){
        const attack=row.querySelector('button[onclick^="openAttackResolutionModal"]'),damage=row.querySelector('button[onclick^="showRollModal"]');
        if(!attack)continue;
        const line=m82('div','mobile82-attack-line','<span>'+esc(row.dataset.weapon82)+(mode==='reaction'?'<small>Провоцированная атака</small>':'')+'</span>');
        line.append(m82btn(row.dataset.attack82,null,()=>attack.click(),'mobile82-roll-button'));
        if(damage)line.append(m82btn(row.dataset.damage82||'Урон',null,()=>damage.click(),'mobile82-roll-button'));else line.append(m82('span','','Вручную'));
        panel.append(line);
      }
      const full=m82('details','mobile82-full-details','<summary>Оружие и экипировка</summary>');full.append(weapon);panel.append(full);continue;
    }
    if(x.id==='magic'&&mode!=='resources'){
      for(const sp of prepared82){
        const row=m82('div','mobile82-spell-line','<span>'+esc(sp.name)+'</span><small>'+(sp.level?sp.level+' круг':'Заговор')+'</small>');
        row.append(m82btn('Применить',null,()=>openCastModal(sp.id),'mobile82-roll-button'));panel.append(row);
      }
      const full=m82btn('Подробности и ячейки','book-open',()=>{mobile82.magicFilter=mode;openCombatMagicModal();},'mobile82-all-actions');panel.append(full);continue;
    }
    if(x.id==='creature'&&selected>=0){
      const creature=creatures[selected];
      if(creature){
        const group=mode==='action'?'actions':mode==='bonus'?'bonusActions':'reactions';
        const actions=creature[group]||[];
        const mayAttack=creature.hp?.current>0&&!creature.dismissed3907&&!(creature.summonSpellId==='find-familiar'&&creature.companion31!=='chain');
        actions.forEach((raw,i)=>{const a=extractCreatureActions({actions:[raw]})[0];if(!a)return;const row=m82('div','mobile82-attack-line','<span>'+esc(a.name)+'</span>');if(mayAttack&&a.atkBonus!==null)row.append(m82btn(fmtMod(a.atkBonus),null,()=>rollSummonCardAction(selected,group,i),'mobile82-roll-button'));if(mayAttack&&a.dmgFormula&&!companionNonDamage3906(creature,raw))row.append(m82btn(a.dmgFormula,null,()=>rollSummonCardAction(selected,group,i,true),'mobile82-roll-button'));if(!mayAttack)row.append(m82('small','','Недоступно'));panel.append(row);});
        if(!actions.length)panel.append(m82('p','text-xs text-muted','Нет действий этого типа.'));
        const detail=m82('details','mobile82-full-details','<summary>Характеристики и управление существом</summary>');x.nodes.forEach(n=>detail.append(n));panel.append(detail);continue;
      }
    }
    // Avoid moving a nested child twice (summon card may live inside summon section).
    for(const el of [...new Set(x.nodes)].filter(el=>!x.nodes.some(parent=>parent!==el&&parent.contains(el))))panel.append(el);
    if(x.id==='class'&&mode!=='resources')panel.querySelectorAll('[data-action82]').forEach(n=>{if(n.dataset.action82!==mode)n.hidden=true;});
    if(x.id==='other'||mode==='resources')mobile82.magicFilter=null;
    if(x.id==='magic'&&mode!=='resources'){
      const b=panel.querySelector('button[onclick="openCombatMagicModal()"]');if(b){b.removeAttribute('onclick');b.onclick=()=>{mobile82.magicFilter=mode;openCombatMagicModal();};}
    }
    // Full control remains available in the last category even if a subsection was filtered.
  }
}
function m82bonuses(root,c){
  const body=root.querySelector('#sheetTabs77')?.nextElementSibling?.firstElementChild;if(!body)return;
  const first=body.firstElementChild;if(!first)return;
  const add=first.querySelector('button[onclick="openNewAbilityModal()"]'), feats=first.querySelector('button[onclick="openFeatsCatalogModal()"]');if(!add||!feats)return;
  const actions=m82('div','mobile82-bonus-actions');actions.append(add,feats);
  const existing=[...body.children].slice(1);
  const prof=[],dev=[],choices=[],race=[],bg=[],traits=[],hidden=[],misc=[];
  for(const el of existing){
    const key=el.dataset.bonus82;const t=el.textContent||'';
    if(key==='proficiencies'||t.trim().startsWith('Владения и языки'))prof.push(el);
    else if(key==='race')race.push(el);
    else if(key==='bg')bg.push(el);
    else if(key==='removed')hidden.push(el);
    else if(['class','subclass','feats'].includes(key))traits.push(el);
    else if(el.querySelector('[id^="selFeat_"]')||t.includes('Зафиксировано при создании')||t.includes('Требуется выбор'))choices.push(el);
    else if(/УВЕЛИЧЕНИЕ ХАРАКТЕРИСТИК|ХИТЫ|ХП|уровень/i.test(t))dev.push(el);
    else misc.push(el);
  }
  const d=computeDerived(c),p=d.proficiencies||{};
  const profCount=(p.armorTextList||[]).length+(p.weaponTextList||[]).length+(p.sources?.tools||[]).length+(p.sources?.languages||[]).length;
  const autoProf=prof.find(x=>!x.dataset.bonus82);
  if(autoProf){
    const grid=autoProf.querySelector('.grid');
    if(grid){
      const names=['Доспехи','Оружие','Инструменты','Языки'], vals=[(p.armorTextList||[]).map(x=>x.text),(p.weaponTextList||[]).map(x=>x.text),(p.sources?.tools||[]).map(x=>x.val),(p.sources?.languages||[]).map(x=>x.val)];
      for(const [i,node] of [...grid.children].entries()){
        const det=m82('details','mobile82-prof-line','<summary><strong>'+names[i]+'</strong><span>'+esc(vals[i].join(', ')||'Нет')+'</span></summary>');node.replaceWith(det);det.append(node);
      }
    }
  }
  const groups=[['dev','Развитие персонажа',dev,(c.asiPendingLevels||[]).length+(c.hpPendingLevels||[]).length],['prof','Владения и языки',prof,profCount],['choice','Выбор особенностей',choices,choices.length],['race','Расовые бонусы',race,race.reduce((n,x)=>n+Number(x.dataset.count82||0),0)],['bg','Бонусы предыстории',bg,bg.reduce((n,x)=>n+Number(x.dataset.count82||0),0)],['traits','Черты и прочие бонусы',[...traits,...misc],traits.reduce((n,x)=>n+Number(x.dataset.count82||0),0)],['hidden','Скрытые бонусы',hidden,hidden.reduce((n,x)=>n+Number(x.dataset.count82||0),0)]];
  body.replaceChildren(actions);
  for(const [key,title,nodes,count] of groups){
    if(key==='hidden'&&!count)continue;
    const det=m82('details','mobile82-bonus-group','<summary><span>'+esc(title)+'</span><b>'+count+'</b></summary>');det.dataset.group=key;
    const content=m82('div','mobile82-bonus-body');if(!nodes.length)content.textContent='Нет записей';
    for(const node of nodes){if(node.dataset.bonus82){const h=node.firstElementChild;if(h){if(['class','subclass','proficiencies'].includes(node.dataset.bonus82)){const title=h.querySelector('span')?.textContent||'';h.replaceWith(m82('div','mobile82-inner-title',esc(title)));}else h.remove();}}content.append(node);}
    det.append(content);det.open=mobile82.bonus===key;det.addEventListener('toggle',()=>{if(det.open){mobile82.bonus=key;body.querySelectorAll('.mobile82-bonus-group[open]').forEach(x=>{if(x!==det)x.open=false;});}else if(mobile82.bonus===key)mobile82.bonus=null;});body.append(det);
  }
}
function mobileDesign82(root){
  if(typeof window.matchMedia!=='function'||!root?.querySelector||!document.body?.classList)return;
  const mobile=window.matchMedia('(max-width:767px)').matches;document.body.classList.toggle('mobile82-ready',mobile);if(!mobile)return;
  const c=getActiveChar(), sheet=state.activeRoute==='sheet'&&!!c&&!!root.querySelector('#sheetHero75');
  if(mobile82.hero!==c?.id){mobile82.hero=c?.id;mobile82.hp=false;mobile82.category=null;mobile82.participant='hero';mobile82.bonus=null;}
  if(mobile82.lastRoute!==state.activeRoute){mobile82.hp=false;mobile82.category=null;mobile82.lastRoute=state.activeRoute;}
  if(state.activeRoute==='heroes')m82home(root);
  if(sheet){m82header(root,c);if(state.activeSheetTab==='stats')m82stats(root,c);if(state.activeSheetTab==='combat')m82battle(root,c);if(state.activeSheetTab==='bonuses')m82bonuses(root,c);}
  m82navigation(root,sheet);
}
if(typeof window.matchMedia==='function')window.matchMedia('(max-width:767px)').addEventListener('change',()=>{if(typeof render==='function')render();});

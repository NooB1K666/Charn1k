const ABILITIES=['STR','DEX','CON','INT','WIS','CHA'].map(key=>({key}));const SKILLS=['Perception','Insight','Investigation'].map(id=>({id,ability:'WIS'}));const getTotalLevel=c=>c.classes.reduce((n,x)=>n+x.level,0),getPB=l=>2+Math.floor((l-1)/4),getMod=n=>Math.floor((n-10)/2),fmtMod=n=>String(n),getPrimaryClass=c=>({}),getRace=c=>c.race||{},getCharProficiencies=()=>({}),getAllItems=()=>[],isArmorProficient=()=>true,isItemAttunementActive=()=>true,computeSpellLimits=()=>({}),getActiveSubraceObj=()=>null,getSystemDisadvantageSources=()=>[],CLASSES_DATA=[],state={settings:{}};const assert=require('node:assert/strict');function computeDerived(char) {
      const level = getTotalLevel(char);
      const pb = getPB(level);
      const mods = {};
      ABILITIES.forEach(a => { mods[a.key] = getMod(char.abilities[a.key]); });

      const primCls = getPrimaryClass(char);
      const race = getRace(char);

      const proficiencies = getCharProficiencies(char);
      const allCatItems = getAllItems();
      const enrichInv = (inv) => {
        if (!inv) return null;
        const catIt = allCatItems.find(x => x.id === inv.itemId);
        const merged = catIt ? { ...catIt, ...inv, armorType: inv.armorType || catIt.armorType, baseAc: inv.baseAc ?? catIt.baseAc, strReq: inv.strReq ?? catIt.strReq, stealthDisadv: inv.stealthDisadv ?? catIt.stealthDisadv, plus: inv.plus ?? catIt.plus } : { ...inv };
        const infused = (char.activeInfusions || []).filter(x => (x.targetItemId && x.targetItemId === inv.id) || (x.targetName && x.targetName.toLowerCase() === String(inv.name || '').toLowerCase()));
        merged.infusionAcBonus = infused.reduce((n, x) => { const f = getInfusionById(x.infusionId); return n + (f?.kind === 'ac' ? (Number(x.bonusOverride) || (x.source === 'artificer' && getArtificerLevel(char) >= 10 && f.bonus ? 2 : (f?.bonus || 0))) : 0); }, 0);
        merged.infusionWeaponBonus = infused.reduce((n, x) => { const f = getInfusionById(x.infusionId); return n + (f?.kind === 'weapon' ? (Number(x.bonusOverride) || (x.source === 'artificer' && getArtificerLevel(char) >= 10 && f.bonus ? 2 : (f?.bonus || 0))) : 0); }, 0);
        return merged;
      };

      let ac = 10 + mods.DEX;
      let acNote = 'Без доспеха';
      let acBreakdown = [{ label: 'База', value: '10' }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }];
      const rawEquippedArmor = (char.inventory || []).find(i => i.equipped && ((i.armorType && i.armorType !== 'shield') || (allCatItems.find(x => x.id === i.itemId)?.armorType && allCatItems.find(x => x.id === i.itemId)?.armorType !== 'shield')));
      const rawEquippedShield = (char.inventory || []).find(i => i.equipped && i.slotLoc !== 'belt' && i.slotLoc !== 'bag' && ((i.armorType === 'shield') || (allCatItems.find(x => x.id === i.itemId)?.armorType === 'shield')));
      const equippedArmor = enrichInv(rawEquippedArmor);
      const equippedShield = enrichInv(rawEquippedShield);
      const hasShield = Boolean(equippedShield);

      const armorProfOk = equippedArmor ? isArmorProficient(char, equippedArmor, proficiencies) : true;
      const shieldProfOk = equippedShield ? isArmorProficient(char, equippedShield, proficiencies) : true;
      const nonProfArmorPenalty = !armorProfOk || !shieldProfOk;
      const armorWarnings = [];
      if (!armorProfOk) armorWarnings.push(`Нет владения доспехом (${equippedArmor.name}): помеха на проверки, спасброски и атаки Силы/Ловкости, нельзя накладывать заклинания.`);
      if (!shieldProfOk) armorWarnings.push(`Нет владения щитом (${equippedShield.name}): помеха на проверки, спасброски и атаки Силы/Ловкости, нельзя накладывать заклинания.`);

      const armorPlus = (equippedArmor && isItemAttunementActive(char, equippedArmor) ? (equippedArmor.plus || 0) : 0) + (equippedArmor?.infusionAcBonus || 0);
      const shieldPlus = (equippedShield && isItemAttunementActive(char, equippedShield) ? (equippedShield.plus || 0) : 0) + (equippedShield?.infusionAcBonus || 0);

      const hasMedArmorMaster = (char.feats || []).includes('medium-armor-master');
      const hasDefenseStyle = Object.values(char.selectedFeatures || {}).some(v => String(v).includes('Оборона')) || (char.selectedFeatures?.['feat_fighting-initiate'] === 'Оборона');
      const firstUnarmored = (char.classes || []).find(c => ['barbarian','monk'].includes(c.classId))?.classId;
      const hasBarbarian = firstUnarmored === 'barbarian';
      const hasMonk = firstUnarmored === 'monk';
      const hasDraconicSorc = (char.classes || []).some(c => c.classId === 'sorcerer' && (c.subclass || '').toLowerCase().includes('дракон'));

      if (race.fixedNaturalAc) {
        ac = race.fixedNaturalAc;
        acNote = `Панцирь (${race.name})`;
        acBreakdown = [{ label: acNote, value: String(race.fixedNaturalAc) }];
      } else if (equippedArmor) {
        const baseVal = (equippedArmor.baseAc || 11) + armorPlus;
        if (equippedArmor.armorType === 'light') {
          ac = baseVal + mods.DEX;
          acNote = equippedArmor.name;
          acBreakdown = [{ label: equippedArmor.name, value: String(baseVal) }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }];
        } else if (equippedArmor.armorType === 'medium') {
          const maxDex = hasMedArmorMaster ? 3 : 2;
          const dexAdd = Math.min(mods.DEX, maxDex);
          ac = baseVal + dexAdd;
          acNote = equippedArmor.name;
          acBreakdown = [{ label: equippedArmor.name, value: String(baseVal) }, { label: `ЛОВ (макс. +${maxDex})`, value: fmtMod(dexAdd) }];
        } else if (equippedArmor.armorType === 'heavy') {
          ac = baseVal;
          acNote = equippedArmor.name;
          acBreakdown = [{ label: equippedArmor.name, value: String(baseVal) }];
        }
        if (hasDefenseStyle) {
          ac += 1;
          acNote += ' + Оборона';
          acBreakdown.push({ label: 'Боевой стиль: Оборона', value: '+1' });
        }
        if (equippedArmor.stealthDisadv && !(equippedArmor.armorType === 'medium' && hasMedArmorMaster)) {
          armorWarnings.push(`${equippedArmor.name}: помеха на проверки Ловкости (Скрытность).`);
        }
        if (equippedArmor.attunement && !isItemAttunementActive(char, equippedArmor)) {
          armorWarnings.push(`${equippedArmor.name}: требуется настройка для магических свойств.`);
        }
      } else {
        const candidates = [{ val: 10 + mods.DEX, note: 'Без доспеха', parts: [{ label: 'База', value: '10' }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }] }];
        if (hasBarbarian) candidates.push({ val: 10 + mods.DEX + mods.CON, note: 'Защита без доспехов (Варвар)', parts: [{ label: 'База', value: '10' }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }, { label: 'ТЕЛ', value: fmtMod(mods.CON) }] });
        if (hasMonk && !hasShield) candidates.push({ val: 10 + mods.DEX + mods.WIS, note: 'Защита без доспехов (Монах)', parts: [{ label: 'База', value: '10' }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }, { label: 'МУД', value: fmtMod(mods.WIS) }] });
        if (hasDraconicSorc) candidates.push({ val: 13 + mods.DEX, note: 'Драконья стойкость (Чародей)', parts: [{ label: 'База', value: '13' }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }] });
        if ((char.feats || []).includes('dragon-hide')) candidates.push({ val: 13 + mods.DEX, note: 'Драконья шкура (Черта)', parts: [{ label: 'Чешуя', value: '13' }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }] });
        if (race.naturalAcFormula === '12+CON') candidates.push({ val: 12 + mods.CON, note: 'Природная броня (Локсодон)', parts: [{ label: 'Панцирь/кожа', value: '12' }, { label: 'ТЕЛ', value: fmtMod(mods.CON) }] });
        if (race.naturalAcFormula === '13+DEX') candidates.push({ val: 13 + mods.DEX, note: 'Природная броня (Людоящер)', parts: [{ label: 'Чешуя', value: '13' }, { label: 'ЛОВ', value: fmtMod(mods.DEX) }] });
        candidates.sort((a, b) => b.val - a.val);
        ac = candidates[0].val;
        acNote = candidates[0].note;
        acBreakdown = candidates[0].parts;
      }
      if (hasShield) {
        const shVal = (equippedShield.baseAc || 2) + shieldPlus;
        ac += shVal;
        acNote += ' + ' + equippedShield.name;
        acBreakdown.push({ label: equippedShield.name, value: `+${shVal}` });
      }
      if ((char.feats || []).includes('dual-wielder') && !hasShield) {
        const handMeleeInv = (char.inventory || []).filter(i => {
          if (!i.equipped || i.slotLoc === 'belt' || i.slotLoc === 'bag') return false;
          const cat = allCatItems.find(x => x.id === i.itemId);
          const isWep = (i.itemCategory || cat?.itemCategory) === 'weapon' && !(i.isAmmunition || cat?.isAmmunition);
          const isRng = i.isRanged ?? cat?.isRanged;
          return isWep && !isRng;
        }).length;
        const handMeleeLeg = (char.weapons || []).filter(w => (!w.slotLoc || w.slotLoc === 'hands') && !w.isRanged).length;
        if (handMeleeInv + handMeleeLeg >= 2) {
          ac += 1;
          acNote += ' + Сражение двумя оружиями';
          acBreakdown.push({ label: 'Сражение двумя оружиями', value: '+1' });
        }
      }
      if (race.naturalAcBonus) { ac += race.naturalAcBonus; acNote += ` + ${race.naturalAcBonus} (${race.name})`; acBreakdown.push({ label: race.name, value: `+${race.naturalAcBonus}` }); }

      const savingThrows = {};
      ABILITIES.forEach(a => {
        const isProf = (char.proficiencies?.savingThrows || primCls.savingThrows || []).includes(a.key);
        savingThrows[a.key] = { mod: mods[a.key] + (isProf ? pb : 0), prof: isProf };
      });

      const skills = {};
      const isJack = (char.classes || []).some(c => c.classId === 'bard' && c.level >= 2);
      SKILLS.forEach(sk => {
        const prof = (char.proficiencies?.skills || []).includes(sk.id);
        const exp = (char.proficiencies?.expertise || []).includes(sk.id);
        let bonus = mods[sk.ability];
        if (exp) bonus += pb * 2;
        else if (prof) bonus += pb;
        else if (isJack) bonus += Math.floor(pb / 2);
        skills[sk.id] = { bonus, prof, exp, jack: !prof && !exp && isJack };
      });

      const hasObservant = (char.feats || []).includes('observant');
      const passivePerception = 10 + skills['Perception'].bonus + (hasObservant ? 5 : 0);
      const passiveInsight = 10 + skills['Insight'].bonus;
      const passiveInvestigation = 10 + skills['Investigation'].bonus + (hasObservant ? 5 : 0);

      let spellAbility = null;
      (char.classes || []).forEach(c => {
        const cls = CLASSES_DATA.find(x => x.id === c.classId);
        if (cls?.spellcasting) spellAbility = cls.spellcasting.ability;
      });
      const spellDc = spellAbility ? 8 + pb + mods[spellAbility] + (char.manualSpellDcMod || 0) : null;
      const spellLimits = computeSpellLimits(char, mods);
      const focusInfusion = (char.activeInfusions || []).find(x => getInfusionById(x.infusionId)?.kind === 'spellAttack' &&
        (char.inventory || []).some(inv => (x.targetItemId && inv.id === x.targetItemId || x.targetName && String(inv.name || '').toLowerCase() === x.targetName.toLowerCase()) &&
          (inv.equipped || (inv.slotLoc !== 'bag' && inv.slotLoc !== 'belt'))));
      const focusInfusionBonus = focusInfusion ? (Number(focusInfusion.bonusOverride) || (focusInfusion.source === 'artificer' && getArtificerLevel(char) >= 10 ? 2 : 1)) : 0;
      const spellAttack = spellAbility ? pb + mods[spellAbility] + (char.manualSpellAttackMod || 0) + focusInfusionBonus : null;

      const totalWeight = (char.inventory || []).reduce((s, i) => s + (Number(i.weight || 0) * Number(i.quantity || 1)), 0);
      const sizeName = String(race.size || '').toLowerCase();
      const sizeFactor = /крошеч|tiny/.test(sizeName) ? 0.5 : /огром|huge/.test(sizeName) ? 4 : /громад|gargantuan/.test(sizeName) ? 8 : /больш|large/.test(sizeName) ? 2 : 1;
      const powerfulBuild = /^(багбир|голиаф|кентавр|орк|фирболг|локсодон|bugbear|goliath|centaur|orc|firbolg|loxodon)$/i.test(String(race.name || '')) || (race.traits || []).some(t => /^(могучее|мощное|конское) телосложение|^powerful build/i.test(String(t)));
      const bearAspect = (char.classes || []).some(x => x.classId === 'barbarian' && x.level >= 6) && /^медведь/i.test(char.selectedFeatures?.['barb-totem-6'] || '');
      const carryingCapacity = (char.abilities.STR || 10) * 15 * sizeFactor * (powerfulBuild ? 2 : 1) * (bearAspect ? 2 : 1);
      const overEncumbered = state.settings.trackEncumbrance && totalWeight > carryingCapacity;

      const subObj = getActiveSubraceObj(race, char.subraceName);
      let speed = Number(char.speedOverride || subObj?.speed || race.speed || 30);
      if ((char.feats || []).includes('mobile')) speed += 10;
      if ((char.feats || []).includes('squat-nimbleness')) speed += 5;
      const isDwarf = (race?.name || '').toLowerCase().includes('дварф');
      if (equippedArmor && equippedArmor.strReq && (char.abilities.STR || 10) < equippedArmor.strReq && !isDwarf) {
        speed = Math.max(0, speed - 10);
        armorWarnings.push(`${equippedArmor.name}: Сила ниже ${equippedArmor.strReq} — скорость снижена на 10 фт.`);
      }
      const debuffSpeedPen = (char.activeDebuffs || []).reduce((s, db) => s + (Number(db.speedPenalty) || 0), 0);
      if (debuffSpeedPen > 0) speed = Math.max(0, speed - debuffSpeedPen);
      if (char.exhaustion >= 5 || (char.conditions || []).some(c => ['grappled', 'restrained', 'paralyzed', 'petrified', 'stunned', 'unconscious'].includes(c))) speed = 0;
      else if (char.exhaustion >= 2) speed = Math.floor(speed / 2);
      if (overEncumbered && speed > 5) speed = 5;

      const initBonus = mods.DEX + (char.customInitBonus || 0) + ((char.feats || []).includes('alert') ? 5 : 0) + (race.addPbToInit ? pb : isJack ? Math.floor(pb / 2) : 0);
      const sysDisadv = getSystemDisadvantageSources(char);

      const baseMaxHp = Math.max(1, (char.hp?.max || 1) - (char.hp?.maxHpPenalty || 0));
      const effectiveMaxHp = char.exhaustion >= 4 ? Math.max(1, Math.floor(baseMaxHp / 2)) : baseMaxHp;
      return {
        level, pb, mods, ac, acNote, acBreakdown, effectiveMaxHp, savingThrows, skills,
        passivePerception, passiveInsight, passiveInvestigation,
        spellAbility, spellDc, spellAttack, spellLimits, cantripsLimit: spellLimits.cantripsLimit, spellPrepLimit: spellLimits.spellPrepLimit,
        totalWeight: Math.round(totalWeight * 10) / 10, carryingCapacity, overEncumbered,
        speed, initBonus, sysDisadv, proficiencies,
        armorProfOk, shieldProfOk, nonProfArmorPenalty, armorWarnings
      };
    }

    const c={classes:[{classId:'bard',level:11}],abilities:{STR:10,DEX:16,CON:12,INT:10,WIS:18,CHA:10},hp:{max:80},inventory:[]};assert.equal(computeDerived(c).initBonus,5);c.exhaustion=4;assert.equal(computeDerived(c).effectiveMaxHp,40);c.classes=[{classId:'barbarian',level:1},{classId:'monk',level:1}];assert.equal(computeDerived(c).ac,14);c.classes.reverse();assert.equal(computeDerived(c).ac,17);c.feats=['dual-wielder'];c.weapons=[{ability:'DEX'},{ability:'DEX'}];assert.equal(computeDerived(c).ac,18);console.log('5 assertions passed');
c.race={name:"Голиаф",size:"Средний"};assert.equal(computeDerived(c).carryingCapacity,300);c.race={size:"Крошечный"};assert.equal(computeDerived(c).carryingCapacity,75);c.race={size:"Маленький"};assert.equal(computeDerived(c).carryingCapacity,150);c.race={name:"Голиаф",size:"Средний"};c.classes=[{classId:"barbarian",level:6}];c.selectedFeatures={"barb-totem-6":"Медведь"};assert.equal(computeDerived(c).carryingCapacity,600);console.log("4 capacity assertions passed");

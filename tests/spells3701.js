const assert=require('node:assert/strict');
const getAllClasses=()=>[{id:'wizard',spellcasting:{progression:'full'}},{id:'paladin',spellcasting:{progression:'half'}},{id:'artificer',spellcasting:{progression:'artificer'}}]; const getRace=()=>({});const getActiveSubraceObj=()=>null;const getBackground=()=>({});
    const FULL_CASTER_SLOTS_2014 = {
      1:  [2],
      2:  [3],
      3:  [4, 2],
      4:  [4, 3],
      5:  [4, 3, 2],
      6:  [4, 3, 3],
      7:  [4, 3, 3, 1],
      8:  [4, 3, 3, 2],
      9:  [4, 3, 3, 3, 1],
      10: [4, 3, 3, 3, 2],
      11: [4, 3, 3, 3, 2, 1],
      12: [4, 3, 3, 3, 2, 1],
      13: [4, 3, 3, 3, 2, 1, 1],
      14: [4, 3, 3, 3, 2, 1, 1],
      15: [4, 3, 3, 3, 2, 1, 1, 1],
      16: [4, 3, 3, 3, 2, 1, 1, 1],
      17: [4, 3, 3, 3, 2, 1, 1, 1, 1],
      18: [4, 3, 3, 3, 3, 1, 1, 1, 1],
      19: [4, 3, 3, 3, 3, 2, 1, 1, 1],
      20: [4, 3, 3, 3, 3, 2, 2, 1, 1]
    };

    function syncSpellSlots2014(char) {
      if (!char) return;
      const classes = char.classes || [];
      let casterClassesCount = 0;
      let singleCasterType = null;
      let singleClassLevel = 0;
      let multiclassCasterLevel = 0;
      let hasWarlock = false;

      classes.forEach(c => {
        const cid = c.classId;
        const lvl = Math.max(0, Math.min(20, Number(c.level) || 0));
        const sub = (c.subclass || '').toLowerCase();
        const cls = getAllClasses().find(x => x.id === cid);
        const prog = cls?.spellcasting?.progression;

        if (!lvl) return;
        if (cid === 'warlock' || prog === 'pact') {
          if (lvl > 0) hasWarlock = true;
          return;
        }

        if (prog === 'full') {
          casterClassesCount++;
          singleCasterType = 'full';
          singleClassLevel = lvl;
          multiclassCasterLevel += lvl;
        } else if (prog === 'half' || prog === 'artificer' || cid === 'artificer') {
          if (lvl < 2 && cid !== 'artificer' && prog !== 'artificer') return;
          casterClassesCount++;
          singleCasterType = 'half';
          singleClassLevel = lvl;
          // Artificer is the exception among half-casters: round up, and gains slots at level 1.
          multiclassCasterLevel += (cid === 'artificer' || prog === 'artificer') ? Math.ceil(lvl / 2) : Math.floor(lvl / 2);
        } else if (
          (cid === 'fighter' && (sub.includes('мистический рыцарь') || sub.includes('eldritch'))) ||
          (cid === 'rogue' && (sub.includes('мистический ловкач') || sub.includes('arcane trickster')))
        ) {
          if (lvl < 3) return;
          casterClassesCount++;
          singleCasterType = 'third';
          singleClassLevel = lvl;
          multiclassCasterLevel += Math.floor(lvl / 3);
        }
      });

      let effectiveLevel = 0;
      if (casterClassesCount === 1) {
        if (singleCasterType === 'full') effectiveLevel = singleClassLevel;
        else if (singleCasterType === 'half' && (singleClassLevel >= 2 || classes.some(c => c.classId === 'artificer' && Number(c.level) === singleClassLevel))) effectiveLevel = Math.ceil(singleClassLevel / 2);
        else if (singleCasterType === 'third' && singleClassLevel >= 3) effectiveLevel = Math.ceil(singleClassLevel / 3);
      } else if (casterClassesCount > 1) {
        effectiveLevel = Math.min(20, multiclassCasterLevel);
      }

      const slotsArr = FULL_CASTER_SLOTS_2014[effectiveLevel] || [];
      const prevSlots = char.spellSlots || {};
      const nextSlots = {};

      for (let circle = 1; circle <= 9; circle++) {
        const newTotal = slotsArr[circle - 1] || 0;
        if (newTotal > 0) {
          const oldUsed = Math.max(0, Math.floor(Number(prevSlots[circle]?.used) || 0));
          nextSlots[circle] = {
            total: newTotal,
            used: Math.min(newTotal, oldUsed)
          };
        }
      }

      char.spellSlots = nextSlots;
      if (hasWarlock) {
        char.pactSlots = char.pactSlots || { used: 0 };
      } else { char.pactSlots = null; }
    }

    function computeSpellLimits(char, mods) {
      let cantripsClass = 0;
      let cantripsSubclass = 0;
      let prepLimit = 0;
      let hasSpellbook = false;
      let hasPreparedClass = false;
      let hasKnownClass = false;

      const BARD_KNOWN = [0,4,5,6,7,8,9,10,11,12,14,15,15,16,18,19,19,20,22,22,22];
      const SORC_KNOWN = [0,2,3,4,5,6,7,8,9,10,11,12,12,13,13,14,14,15,15,15,15];
      const WARL_KNOWN = [0,2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15];
      const RANG_KNOWN = [0,0,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11];
      const THIRD_KNOWN = [0,0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13];

      (char.classes || []).forEach(c => {
        const lvl = Math.max(1, Math.min(20, Number(c.level) || 1));
        const cid = c.classId;
        const sub = (c.subclass || '').toLowerCase();
        if (cid === 'wizard') {
          cantripsClass += (lvl >= 10 ? 5 : lvl >= 4 ? 4 : 3);
          prepLimit += Math.max(1, lvl + (mods.INT || 0));
          hasSpellbook = true; hasPreparedClass = true;
          if (sub.includes('иллюз') && lvl >= 2) cantripsSubclass += 1;
        } else if (cid === 'cleric') {
          cantripsClass += (lvl >= 10 ? 5 : lvl >= 4 ? 4 : 3);
          prepLimit += Math.max(1, lvl + (mods.WIS || 0));
          hasPreparedClass = true;
          if (sub.includes('свет') || sub.includes('природ')) cantripsSubclass += 1;
          if (sub.includes('тайн') || sub.includes('arcana')) cantripsSubclass += 2;
        } else if (cid === 'druid') {
          cantripsClass += (lvl >= 10 ? 4 : lvl >= 4 ? 3 : 2);
          prepLimit += Math.max(1, lvl + (mods.WIS || 0));
          hasPreparedClass = true;
          if ((sub.includes('земл') || sub.includes('спор')) && lvl >= 2) cantripsSubclass += 1;
        } else if (cid === 'paladin') {
          if (lvl >= 2) { prepLimit += Math.max(1, Math.floor(lvl / 2) + (mods.CHA || 0)); hasPreparedClass = true; }
        } else if (cid === 'artificer') {
          cantripsClass += (lvl >= 14 ? 4 : lvl >= 10 ? 3 : 2);
          prepLimit += Math.max(1, Math.floor(lvl / 2) + (mods.INT || 0));
          hasPreparedClass = true;
        } else if (cid === 'bard') {
          cantripsClass += (lvl >= 10 ? 4 : lvl >= 4 ? 3 : 2);
          prepLimit += BARD_KNOWN[lvl] || 0;
          hasKnownClass = true;
        } else if (cid === 'sorcerer') {
          cantripsClass += (lvl >= 10 ? 6 : lvl >= 4 ? 5 : 4);
          prepLimit += SORC_KNOWN[lvl] || 0;
          hasKnownClass = true;
        } else if (cid === 'warlock') {
          cantripsClass += (lvl >= 10 ? 4 : lvl >= 4 ? 3 : 2);
          prepLimit += WARL_KNOWN[lvl] || 0;
          hasKnownClass = true;
          if (sub.includes('небожител')) cantripsSubclass += 2;
          if (sub.includes('бессмерт')) cantripsSubclass += 1;
        } else if (cid === 'ranger') {
          if (lvl >= 2) { prepLimit += RANG_KNOWN[lvl] || 0; hasKnownClass = true; }
        } else if (cid === 'fighter' && (sub.includes('мистический рыцарь') || sub.includes('eldritch'))) {
          if (lvl >= 3) {
            cantripsClass += (lvl >= 10 ? 3 : 2);
            prepLimit += THIRD_KNOWN[lvl] || 0;
            hasKnownClass = true;
          }
        } else if (cid === 'rogue' && (sub.includes('мистический ловкач') || sub.includes('arcane trickster'))) {
          if (lvl >= 3) {
            cantripsClass += (lvl >= 10 ? 4 : 3);
            prepLimit += THIRD_KNOWN[lvl] || 0;
            hasKnownClass = true;
          }
        }
      });

      const race = getRace(char);
      const subObj = getActiveSubraceObj(race, char.subraceName);
      const raceText = `${race?.name || ''} ${char.subraceName || ''} ${subObj?.name || ''}`.toLowerCase();
      let cantripsRace = 0;
      if (raceText.includes('высш') && raceText.includes('эльф')) cantripsRace += 1;
      else if (raceText.includes('дроу')) cantripsRace += 1;
      else if (raceText.includes('тифлинг')) cantripsRace += 1;
      else if (raceText.includes('аасимар')) cantripsRace += 1;
      else if (raceText.includes('лесн') && raceText.includes('гном')) cantripsRace += 1;
      else if (raceText.includes('генаси')) cantripsRace += 1;
      else if (raceText.includes('юань-ти')) cantripsRace += 1;
      else if (raceText.includes('гит')) cantripsRace += 1;
      else if (raceText.includes('фейри')) cantripsRace += 1;
      else {
        const trTxt = [...(race?.traits || []), ...(subObj?.traits || [])].join(' ').toLowerCase();
        if (trTxt.includes('заговор')) cantripsRace += 1;
      }

      const bg = getBackground(char);
      const bgTxt = `${bg?.feature || ''} ${char.customBackground?.feature || ''} ${char.customBackground?.desc || ''}`.toLowerCase();
      let cantripsBg = 0;
      if (bg?.bonusCantrips) cantripsBg += Number(bg.bonusCantrips) || 0;
      else if (bgTxt.includes('2 заговор')) cantripsBg += 2;
      else if (bgTxt.includes('заговор')) cantripsBg += 1;

      let cantripsFeats = 0;
      (char.feats || []).forEach(fid => {
        if (fid === 'magic-initiate') cantripsFeats += 2;
        else if (fid === 'spell-sniper' || fid === 'telekinetic' || fid === 'artificer-initiate') cantripsFeats += 1;
      });

      const manualCantrips = Number(char.manualBonusCantrips || 0);
      const manualPrepared = Number(char.manualBonusPrepared || 0);
      const cantripsLimit = Math.max(0, cantripsClass + cantripsSubclass + cantripsRace + cantripsBg + cantripsFeats + manualCantrips);
      const spellPrepLimit = Math.max(0, prepLimit + manualPrepared);

      return {
        cantripsLimit,
        cantripsClass: cantripsClass + cantripsSubclass,
        cantripsRace,
        cantripsBg,
        cantripsFeats,
        spellPrepLimit,
        hasSpellbook,
        hasPreparedClass,
        hasKnownClass,
        isKnownOnly: hasKnownClass && !hasPreparedClass
      };
    }
    
let c={classes:[{classId:'paladin',level:3},{classId:'wizard',level:1}]};syncSpellSlots2014(c);assert.equal(c.spellSlots[1].total,3);c.classes=[{classId:'paladin',level:3}];syncSpellSlots2014(c);assert.equal(c.spellSlots[1].total,3);c.classes.push({classId:'fighter',level:2,subclass:'eldritch knight'});syncSpellSlots2014(c);assert.equal(c.spellSlots[1].total,3);c.spellSlots[1].used=-2;syncSpellSlots2014(c);assert.equal(c.spellSlots[1].used,0);c.classes=[{classId:'artificer',level:1},{classId:'wizard',level:1}];syncSpellSlots2014(c);assert.equal(c.spellSlots[1].total,3);c.pactSlots={used:1};syncSpellSlots2014(c);assert.equal(c.pactSlots,null);c.feats=['infernal-constitution','dungeon-delver'];assert.doesNotThrow(()=>computeSpellLimits(c,{INT:3}));console.log('7 spell checks passed');

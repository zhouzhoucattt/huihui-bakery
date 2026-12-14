// Interactive Game Controller for Huihui's Bamboo Bakery (回回面包店)
(function () {
  const S = window.BakerySprites;
  const Scene = window.BakeryScene;
  const AudioFX = window.BakeryAudio;

  const SAVE_KEY = 'huihui_bamboo_bakery_v1';

  const DECOR_ITEMS = [
    {
      id: 'windchime',
      name: '竹风铃',
      price: 15,
      icon: '🎐',
      desc: '挂在窗边的玻璃竹叶风铃，微风拂过会叮咚轻响。'
    },
    {
      id: 'catnip_pots',
      name: '窗台猫草与小竹盆栽',
      price: 20,
      icon: '🌱',
      desc: '绿油油的嫩猫草与小竹笋，回回和宝玉都爱闻一闻。'
    },
    {
      id: 'fairy_lights',
      name: '暖黄竹林串灯',
      price: 28,
      icon: '✨',
      desc: '挂在木梁上的暖橘色小灯泡，黄昏与竹雨时分超级治愈。'
    },
    {
      id: 'tea_set',
      name: '抹茶茶壶试吃小凳',
      price: 25,
      icon: '🍵',
      desc: '配现烤面包刚刚好的热乎竹叶抹茶，香气袅袅。'
    },
    {
      id: 'cat_painting',
      name: '双猫贴贴像素挂画',
      price: 35,
      icon: '🖼️',
      desc: '装裱在木墙上的回回与宝玉像素肖像画，镇店之宝！'
    }
  ];

  // 回回：傲娇猫人设台词（动态使用用户昵称 {nick}）
  const HUIHUI_LINES = [
    '哼，{nick}不许随便乱摸本大厨脑袋…好吧，只准再摸三秒哦！',
    '才、才不是特意早起给{nick}烤面包的呢，只是面团自己发得圆滚滚的罢了！',
    '白手套洗得干干净净，可不是为了给{nick}看才踩奶的…别傻笑啦！',
    '宝玉又在猫窝里打呼噜！{nick}别老盯着我看，快去帮我盯紧烤炉！',
    '哼，今天的面包卖得这么好全靠本大厨手艺，{nick}嘛…也就勉强算个合格帮手吧！'
  ];

  // 宝玉：温柔大橘台词（动态使用用户昵称 {nick}）
  const BAOYU_LINES = [
    '呼噜呼噜…{nick}来啦，回回嘴上说不在意，其实一直偷瞄门口等你呢~',
    '（慢悠悠眨琥珀眼）{nick}陪我在竹林晒太阳配橘皮可颂，最幸福了…',
    '我的大橘背随时给回回当靠垫，{nick}想摸摸我的小下巴也可以哦~',
    '呼噜…{nick}今天也辛苦啦，先吃口热乎面包歇一歇吧。',
    '刚出炉的面包放凉一点点，香气最治愈啦，{nick}快闻闻~'
  ];

  const DUO_LINES = [
    '回回（脸红撇头）：“哼！{nick}不许偷看！只是宝玉的背刚好挡风我才搭爪的！”',
    '宝玉（呼噜呼噜）：“{nick}你看，回回把两只白手套搭我背上睡得可香啦~”',
    '回回：“才不是粘着宝玉呢…{nick}要是羡慕的话，下次勉强让你摸一下肉垫好了！”'
  ];

  const DEFAULT_STATE = {
    userNickname: '',
    coins: 30,
    cozy: 18,
    bakedCount: 2,
    timeOfDay: 'morning',
    mode: 'normal', // 'normal' | 'cuddle'
    showHats: true,
    huihuiMood: 'idle',
    baoyuMood: 'idle',
    isBaking: false,
    guaziPresent: false,
    headbonkActive: false,
    inventory: {
      calico_toast: 1,
      baoyu_croissant: 1,
      bamboo_bolo: 0,
      white_socks_bun: 0,
      orange_custard: 0,
      cuddle_bagel: 0
    },
    decor: ['windchime'],
    ownedAccessories: [],
    equipped: {
      huihui: { head: null, body: null },
      baoyu: { head: null, body: null }
    },
    activeVisitor: null,
    diary: [
      { time: '开店初日', text: '竹林深处的「回回面包店」开张啦！傲娇店长回回戴上小厨师帽揉面，温柔大橘宝玉在窗边当试吃官。' },
      { time: '竹林午后', text: '微风吹过青竹林，第一炉彩狸大理石吐司与宝玉蜜橘可颂香喷喷出炉。' }
    ]
  };

  let state = loadState();
  let moodTimers = { huihui: null, baoyu: null, headbonk: null, guazi: null };
  let activeBaking = null; // { recipeId, step, kneadProgress, ovenPos, ovenDir, stars, guaziHelped }
  let sheetPoses = { huihui: 'sit', baoyu: 'loaf' };
  let wardrobeUI = { targetCat: 'huihui', slotFilter: 'all' };

  // DOM References
  const canvas = document.getElementById('bakeryCanvas');
  const ctx = canvas.getContext('2d');
  const bubbleLayer = document.getElementById('bubbleLayer');

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const validTypes = ['student', 'dasangmen', 'tiegun'];
      const validTimes = ['morning', 'afternoon', 'sunset', 'rain'];
      let savedVisitor =
        parsed.activeVisitor && validTypes.includes(parsed.activeVisitor.type)
          ? parsed.activeVisitor
          : null;
      // Upgrade legacy saved companionName / studentName containing "系" to new college names
      if (savedVisitor && savedVisitor.type === 'tiegun' && savedVisitor.companionName && savedVisitor.companionName.includes('系')) {
        savedVisitor.companionName = `${S.COLLEGES[3]}咪友 · 晓月`;
      }
      if (savedVisitor && savedVisitor.type === 'student' && (!savedVisitor.studentName || savedVisitor.studentName.includes('系'))) {
        const stu = S.COLLEGE_STUDENTS.find((s) => s.id === savedVisitor.studentId) || S.COLLEGE_STUDENTS[0];
        savedVisitor.studentName = `${stu.defaultCollege}咪友 · ${stu.shortName}`;
      }
      return {
        ...structuredCloneSafe(DEFAULT_STATE),
        ...parsed,
        userNickname: typeof parsed.userNickname === 'string' ? parsed.userNickname.trim() : '',
        timeOfDay: validTimes.includes(parsed.timeOfDay) ? parsed.timeOfDay : 'morning',
        activeVisitor: savedVisitor,
        inventory: { ...DEFAULT_STATE.inventory, ...(parsed.inventory || {}) },
        decor: Array.isArray(parsed.decor) ? parsed.decor : [...DEFAULT_STATE.decor],
        ownedAccessories: Array.isArray(parsed.ownedAccessories) ? parsed.ownedAccessories : [],
        equipped: {
          huihui: {
            head: (parsed.equipped && parsed.equipped.huihui && parsed.equipped.huihui.head) || null,
            body: (parsed.equipped && parsed.equipped.huihui && parsed.equipped.huihui.body) || null
          },
          baoyu: {
            head: (parsed.equipped && parsed.equipped.baoyu && parsed.equipped.baoyu.head) || null,
            body: (parsed.equipped && parsed.equipped.baoyu && parsed.equipped.baoyu.body) || null
          }
        },
        diary: Array.isArray(parsed.diary) && parsed.diary.length ? parsed.diary : [...DEFAULT_STATE.diary],
        isBaking: false,
        guaziPresent: false,
        headbonkActive: false,
        huihuiMood: 'idle',
        baoyuMood: 'idle'
      };
    } catch {
      return structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      const toSave = {
        userNickname: state.userNickname,
        coins: state.coins,
        cozy: state.cozy,
        bakedCount: state.bakedCount,
        timeOfDay: state.timeOfDay,
        mode: state.mode,
        showHats: state.showHats,
        inventory: state.inventory,
        decor: state.decor,
        ownedAccessories: state.ownedAccessories,
        equipped: state.equipped,
        activeVisitor: state.activeVisitor,
        diary: state.diary.slice(0, 24)
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
    } catch {
      // ignore storage errors
    }
  }

  function getNick() {
    return state.userNickname || '咪友';
  }

  function fmtLine(template) {
    return String(template).replace(/\{nick\}/g, getNick());
  }

  function updateNicknameUI() {
    const el = document.getElementById('userNickDisplay');
    if (el) el.textContent = state.userNickname || '未登记';
  }

  function openNicknameModal(canCancel = false) {
    const modal = document.getElementById('nicknameModal');
    const input = document.getElementById('nicknameInput');
    const cancelBtn = document.getElementById('btnCancelNickname');
    input.value = state.userNickname || '';
    cancelBtn.classList.toggle('hidden', !canCancel);
    modal.classList.remove('hidden');
    setTimeout(() => input.focus(), 60);
  }

  function addDiary(text) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    state.diary.unshift({ time: `${hh}:${mm}`, text });
    if (state.diary.length > 24) state.diary.pop();
    renderDiary();
    saveState();
  }

  // Trigger special Dasangmen x Guazi head-bonk interaction whenever both are present!
  function triggerHeadbonkInteraction() {
    if (!state.activeVisitor || state.activeVisitor.type !== 'dasangmen') return;
    state.headbonkActive = true;
    state.cozy += 6;
    AudioFX.cuddleChime();
    Scene.spawnParticle('heart', 188, 206, 8);
    showBubble('💞 大嗓门和瓜子同时出现啦！两只小猫轻轻头碰头贴贴~ (+6 贴贴值)', 196, 192, 'huihui');
    addDiary('暖心奇遇：大嗓门和瓜子同时出现在回回面包店，两只猫猫开心地头碰头打招呼！');
    updateHeaderStats();
    clearTimeout(moodTimers.headbonk);
    moodTimers.headbonk = setTimeout(() => {
      state.headbonkActive = false;
    }, 6500);
    saveState();
  }

  // Spawn next visitor: Regular College Students (55%), Dasangmen (25%), Tiegun + Human Girl (20%)
  // Note: Guazi is NEVER a customer — she only randomly appears (20%) during the baking mini-game!
  function spawnVisitor(silent = false) {
    const pastryKeys = Object.keys(S.PASTRIES);
    const wantedId = pastryKeys[Math.floor(Math.random() * pastryKeys.length)];
    const roll = Math.random();

    if (roll < 0.25) {
      // ① 大嗓门：50% 概率和回回吵起来（参考老吴猫）
      const arguing = Math.random() < 0.5;
      const qty = Math.random() < 0.5 ? 1 : 2;
      state.activeVisitor = {
        type: 'dasangmen',
        wantedId,
        qty,
        arguing,
        helping: false,
        helpedCount: 0,
        mediationResult: null
      };
      if (!silent) {
        if (arguing) {
          AudioFX.shoutCat();
          showBubble('💢 大嗓门（老吴猫附体）：“嗷嗷嗷！回回你这吐司怎么涨价了！”', 214, 188, 'baoyu');
          addDiary('突发事件：大嗓门进店就和回回吵了起来，快请宝玉出面劝架！');
        } else {
          showBubble('大嗓门今天心情不错，大声点单：“给我来份刚出炉的面包！”', 356, 114, 'huihui');
        }
      }
      if (state.guaziPresent) {
        triggerHeadbonkInteraction();
      }
    } else if (roll < 0.45) {
      // ② 铁棍：随机带一位各学院人类女生来买面包，30% 概率双倍购买，由女生支付小鱼干
      const girl = S.HUMAN_GIRLS[Math.floor(Math.random() * S.HUMAN_GIRLS.length)];
      const college = S.COLLEGES[Math.floor(Math.random() * S.COLLEGES.length)];
      const companionName = `${college}咪友 · ${girl.shortName}`;
      const baseQty = Math.random() < 0.5 ? 1 : 2;
      const isDouble = Math.random() < 0.3;
      const qty = isDouble ? baseQty * 2 : baseQty;
      state.activeVisitor = {
        type: 'tiegun',
        companionId: girl.id,
        companionName,
        wantedId,
        qty,
        baseQty,
        isDouble
      };
      if (!silent) {
        if (isDouble) {
          AudioFX.cuddleChime();
          showBubble(`✨ 铁棍带着${companionName}来啦！触发双倍购买（×${qty}），女生爽快买单！`, 348, 114, 'baoyu');
        } else {
          showBubble(`铁棍带着${companionName}来挑面包啦，由女生负责付小鱼干~`, 348, 114, 'baoyu');
        }
      }
    } else {
      // ④ 其他咪友：各学院普通人类大学生，每次购买 1-2 个面包
      const stu = S.COLLEGE_STUDENTS[Math.floor(Math.random() * S.COLLEGE_STUDENTS.length)];
      const college = S.COLLEGES[Math.floor(Math.random() * S.COLLEGES.length)];
      const studentName = `${college}咪友 · ${stu.shortName}`;
      const qty = Math.random() < 0.5 ? 1 : 2;
      state.activeVisitor = {
        type: 'student',
        studentId: stu.id,
        studentName,
        wantedId,
        qty
      };
    }

    renderVisitorAndInventory();
    saveState();
  }

  // Baoyu steps in to mediate Dasangmen vs Huihui argument (50% success / 50% fail)
  function mediateDasangmenFight() {
    const v = state.activeVisitor;
    if (!v || v.type !== 'dasangmen' || !v.arguing) return;

    const success = Math.random() < 0.5;
    if (success) {
      // 劝架成功：大嗓门留下来帮忙做 2-5 个面包后离去！
      const helpCount = Math.floor(Math.random() * 4) + 2; // 2..5
      const pastryKeys = Object.keys(S.PASTRIES);
      const madeNames = [];
      for (let i = 0; i < helpCount; i++) {
        const pid = pastryKeys[Math.floor(Math.random() * pastryKeys.length)];
        state.inventory[pid] = (state.inventory[pid] || 0) + 1;
        madeNames.push(S.PASTRIES[pid].name);
      }
      state.bakedCount += helpCount;
      state.cozy += 5;
      v.arguing = false;
      v.helping = true;
      v.helpedCount = helpCount;
      v.mediationResult = 'success';
      state.baoyuMood = 'happy';
      clearTimeout(moodTimers.baoyu);
      moodTimers.baoyu = setTimeout(() => {
        state.baoyuMood = 'idle';
      }, 3000);

      AudioFX.cuddleChime();
      Scene.spawnParticle('heart', 200, 196, 6);
      Scene.spawnParticle('sparkle', 268, 160, 6);
      showBubble(
        `🍊 宝玉劝架成功！大嗓门不好意思地留下来帮忙烤了 ${helpCount} 个面包摆进展示柜！`,
        238,
        156,
        'huihui'
      );
      addDiary(`宝玉成功劝住了回回和大嗓门！大嗓门留下来帮忙做了 ${helpCount} 个面包（${madeNames.slice(0, 3).join('、')}${helpCount > 3 ? '等' : ''}）。`);
    } else {
      // 劝架失败：大嗓门随机带走最多 3 个面包，不给小鱼干！
      const stocked = [];
      Object.keys(state.inventory).forEach((pid) => {
        const c = state.inventory[pid] || 0;
        for (let i = 0; i < c; i++) stocked.push(pid);
      });
      const takenNames = [];
      const toTake = Math.min(3, stocked.length);
      for (let i = 0; i < toTake; i++) {
        const idx = Math.floor(Math.random() * stocked.length);
        const pid = stocked.splice(idx, 1)[0];
        state.inventory[pid] = Math.max(0, (state.inventory[pid] || 0) - 1);
        takenNames.push(S.PASTRIES[pid].name);
      }
      AudioFX.shoutCat();
      if (toTake > 0) {
        showBubble(
          `💢 宝玉劝架失败！大嗓门气呼呼顺走了 ${toTake} 个面包（一分小鱼干也没给）就溜了！`,
          238,
          156,
          'baoyu'
        );
        addDiary(`宝玉劝架失败…大嗓门气呼呼随机带走了 ${toTake} 个面包（${takenNames.join('、')}），没给小鱼干！`);
      } else {
        showBubble('💢 宝玉劝架失败！大嗓门想顺走 3 个面包但展示柜空空的，骂骂咧咧走了！', 238, 156, 'baoyu');
        addDiary('宝玉劝架失败，大嗓门本想白拿 3 个面包，结果展示柜空空如也只好溜走。');
      }
      spawnVisitor(true);
    }

    updateHeaderStats();
    renderVisitorAndInventory();
    saveState();
  }

  // Floating Speech Bubbles above the canvas (clamped horizontally for clean mobile portrait display!)
  function showBubble(text, vx, vy, tone = '') {
    const el = document.createElement('div');
    el.className = `speech-bubble ${tone}`;
    el.textContent = text;
    const rawLeftPct = (vx / Scene.W) * 100;
    const clampedLeft = Math.max(22, Math.min(78, rawLeftPct));
    const clampedTop = Math.max(28, Math.min(92, (vy / Scene.H) * 100));
    el.style.left = `${clampedLeft}%`;
    el.style.top = `${clampedTop}%`;
    bubbleLayer.innerHTML = '';
    bubbleLayer.appendChild(el);
    clearTimeout(showBubble._timer);
    showBubble._timer = setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 3400);
  }

  // Petting Interactions
  function petHuihui() {
    if (state.mode === 'cuddle') {
      petDuo();
      return;
    }
    AudioFX.meowHuihui();
    state.cozy += 1;
    // Alternate between happy squint and adorable huge boba eyes!
    const isBoba = Math.random() < 0.45;
    state.huihuiMood = isBoba ? 'boba' : 'happy';
    Scene.spawnParticle('heart', 152, 108, 4);
    if (isBoba) Scene.spawnParticle('sparkle', 152, 114, 3);
    const line = isBoba
      ? fmtLine('（瞳孔突然放大成圆溜溜波霸黑瞳！）干、干嘛啦{nick}！你是不是藏了小鱼干？我才没馋呢…就闻一下！')
      : fmtLine(HUIHUI_LINES[Math.floor(Math.random() * HUIHUI_LINES.length)]);
    showBubble(line, 154, 102, 'huihui');

    clearTimeout(moodTimers.huihui);
    moodTimers.huihui = setTimeout(() => {
      state.huihuiMood = 'idle';
    }, 2600);
    updateHeaderStats();
    saveState();
  }

  function petBaoyu() {
    if (state.mode === 'cuddle') {
      petDuo();
      return;
    }
    AudioFX.purrBaoyu();
    state.cozy += 1;
    state.baoyuMood = 'happy';
    Scene.spawnParticle('heart', 392, 178, 4);
    const line = fmtLine(BAOYU_LINES[Math.floor(Math.random() * BAOYU_LINES.length)]);
    showBubble(line, 392, 168, 'baoyu');

    clearTimeout(moodTimers.baoyu);
    moodTimers.baoyu = setTimeout(() => {
      state.baoyuMood = 'idle';
    }, 2800);
    updateHeaderStats();
    saveState();
  }

  function petDuo() {
    AudioFX.cuddleChime();
    state.cozy += 2;
    Scene.spawnParticle('heart', 392, 168, 6);
    const line = fmtLine(DUO_LINES[Math.floor(Math.random() * DUO_LINES.length)]);
    showBubble(line, 384, 158, 'huihui');
    updateHeaderStats();
    saveState();
  }

  function toggleCuddleMode() {
    state.mode = state.mode === 'cuddle' ? 'normal' : 'cuddle';
    const btn = document.getElementById('btnCuddleMode');
    btn.classList.toggle('active', state.mode === 'cuddle');
    if (state.mode === 'cuddle') {
      AudioFX.cuddleChime();
      Scene.spawnParticle('heart', 392, 166, 7);
      showBubble(fmtLine('回回（傲娇别过脸）：“哼！才不是想粘着宝玉呢，只是他的背刚好挡风…{nick}不许偷笑！”'), 376, 156, 'huihui');
      addDiary(fmtLine('触发「贴贴模式」：傲娇回回嘴上说不要，还是把两只白手套搭在宝玉背上陪{nick}一起打盹。'));
    } else {
      AudioFX.meowHuihui();
      showBubble(fmtLine('睡够啦！{nick}别以为我在偷懒，本大厨现在就回去烤面包！'), 154, 102, 'huihui');
    }
    saveState();
  }

  // =========================================================================
  // 3-STEP INTERACTIVE BAKING MINI-GAME
  // =========================================================================
  const bakingOverlay = document.getElementById('bakingOverlay');
  const bakingIconCanvas = document.getElementById('bakingIconCanvas');
  const bakingTitle = document.getElementById('bakingTitle');
  const bakingSubtitle = document.getElementById('bakingSubtitle');
  const stepKneadEl = document.getElementById('stepKnead');
  const stepOvenEl = document.getElementById('stepOven');
  const stepTasteEl = document.getElementById('stepTaste');
  const kneadProgressBar = document.getElementById('kneadProgressBar');
  const kneadHint = document.getElementById('kneadHint');
  const kneadCatCanvas = document.getElementById('kneadCatCanvas');
  const tasteCatCanvas = document.getElementById('tasteCatCanvas');
  const ovenPointer = document.getElementById('ovenPointer');

  function startBaking(recipeId) {
    const recipe = S.PASTRIES[recipeId];
    if (!recipe) return;
    if (state.mode === 'cuddle') {
      state.mode = 'normal';
      document.getElementById('btnCuddleMode').classList.remove('active');
    }
    AudioFX.click();
    state.isBaking = true;

    // ③ 瓜子：20% 概率随机在面包制作小游戏中出现，帮忙多做 2 个面包后离开！
    const guaziHelped = Math.random() < 0.2;
    state.guaziPresent = guaziHelped;

    activeBaking = {
      recipeId,
      step: 1,
      kneadProgress: 0,
      kneadFrame: 0,
      ovenPos: 12,
      ovenDir: 1,
      stars: 3,
      guaziHelped
    };

    // Show or hide Guazi helper banner
    const guaziBanner = document.getElementById('guaziHelperBanner');
    const guaziText = document.getElementById('guaziHelperText');
    if (guaziHelped) {
      guaziBanner.classList.remove('hidden');
      const dasangmenHere = state.activeVisitor && state.activeVisitor.type === 'dasangmen';
      if (dasangmenHere) {
        guaziText.textContent = '小狸花瓜子钻进来帮忙多做 2 个面包！而且看到大嗓门也在店里，两只立刻头碰头贴贴起来啦 💞';
        triggerHeadbonkInteraction();
      } else {
        guaziText.textContent = '小狸花瓜子钻进面包店一起揉面，这次会额外多做 2 个面包后离开~';
        AudioFX.cuddleChime();
      }
    } else {
      guaziBanner.classList.add('hidden');
    }

    // Draw recipe icon
    const ictx = bakingIconCanvas.getContext('2d');
    ictx.clearRect(0, 0, 32, 32);
    ictx.imageSmoothingEnabled = false;
    S.drawPastry(ictx, recipeId, 0, 0, 2);

    bakingTitle.textContent = `正在制作：${recipe.name}`;
    bakingSubtitle.textContent = guaziHelped
      ? fmtLine('第 1 步 · 瓜子来帮忙啦！{nick}快和本大厨、瓜子一起踩奶揉面！')
      : fmtLine('第 1 步 · 哼，{nick}手法这么笨，快跟着本大厨的节奏点面团！');
    stepKneadEl.classList.remove('hidden');
    stepOvenEl.classList.add('hidden');
    stepTasteEl.classList.add('hidden');
    kneadProgressBar.style.width = '0%';
    kneadHint.textContent = fmtLine('揉面进度 0% · {nick}别偷懒，把面团揉得蓬松点！');
    drawKneadPreview(0);

    bakingOverlay.classList.remove('hidden');
  }

  function drawKneadPreview(frame) {
    const kctx = kneadCatCanvas.getContext('2d');
    kctx.clearRect(0, 0, 128, 96);
    kctx.imageSmoothingEnabled = false;
    const eqH = state.equipped.huihui || {};
    S.drawHuihui(kctx, 18, 12, 3, frame % 2 === 0 ? 'knead1' : 'knead2', {
      headAcc: eqH.head,
      bodyAcc: eqH.body
    });
  }

  function handleKneadTap() {
    if (!activeBaking || activeBaking.step !== 1) return;
    AudioFX.kneadPoof();
    activeBaking.kneadFrame += 1;
    activeBaking.kneadProgress = Math.min(100, activeBaking.kneadProgress + 17);
    kneadProgressBar.style.width = `${activeBaking.kneadProgress}%`;
    kneadHint.textContent = `揉面进度 ${activeBaking.kneadProgress}% · 面团越来越蓬松香软啦！`;
    drawKneadPreview(activeBaking.kneadFrame);
    Scene.spawnParticle('flour', 152, 148, 3);

    if (activeBaking.kneadProgress >= 100) {
      setTimeout(enterOvenStep, 260);
    }
  }

  function enterOvenStep() {
    if (!activeBaking) return;
    activeBaking.step = 2;
    bakingSubtitle.textContent = '第 2 步 · 盯紧烤炉温度条，在金黄酥香区出炉！';
    stepKneadEl.classList.add('hidden');
    stepOvenEl.classList.remove('hidden');
    activeBaking.ovenPos = 8;
    activeBaking.ovenDir = 1;
  }

  function handleOvenPull() {
    if (!activeBaking || activeBaking.step !== 2) return;
    const pos = activeBaking.ovenPos;
    let stars = 2;
    let comment = fmtLine('宝玉眨眨琥珀眼细嚼慢咽：“嗯~{nick}和回回烤的外皮脆脆的，带着淡淡麦香，不错哦！”');
    if (pos >= 37 && pos <= 63) {
      stars = 3;
      comment = fmtLine('宝玉幸福地眯起眼睛呼噜不停：“完美金黄出炉！{nick}和回回合拍极了，回回嘴硬但心里超得意呢！”');
    } else if (pos < 22 || pos > 78) {
      stars = 1;
      comment = fmtLine('宝玉温柔地安慰：“呼噜~{nick}别灰心，火候调皮一点点，我和回回照样帮你吃光光！”');
    }
    AudioFX.ovenDing(stars === 3);
    activeBaking.step = 3;
    activeBaking.stars = stars;

    const recipe = S.PASTRIES[activeBaking.recipeId];
    const coinReward = Math.round(recipe.price * (stars === 3 ? 0.9 : stars === 2 ? 0.65 : 0.45));
    const cozyReward = stars * 2;
    activeBaking.coinReward = coinReward;
    activeBaking.cozyReward = cozyReward;

    bakingSubtitle.textContent = '第 3 步 · 首席试吃官宝玉品鉴中…';
    stepOvenEl.classList.add('hidden');
    stepTasteEl.classList.remove('hidden');

    document.getElementById('tasteStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('tasteComment').textContent = comment;
    const extraNote = activeBaking.guaziHelped ? ' · 🐾 瓜子额外帮烤 +2 个面包！' : '';
    document.getElementById('tasteReward').textContent = `+${coinReward} 小鱼干 · +${cozyReward} 贴贴值 · 已烤好「${recipe.name}」${extraNote}`;

    // Baoyu live munching mood in main scene too
    state.baoyuMood = 'eat';
    Scene.spawnParticle('sparkle', 56, 130, 6);
  }

  function finishBaking() {
    if (!activeBaking) return;
    const recipe = S.PASTRIES[activeBaking.recipeId];
    const guaziHelped = Boolean(activeBaking.guaziHelped);
    const totalMade = guaziHelped ? 3 : 1; // 1 base + 2 bonus helped by Guazi!

    state.inventory[recipe.id] = (state.inventory[recipe.id] || 0) + totalMade;
    state.coins += activeBaking.coinReward || 8;
    state.cozy += (activeBaking.cozyReward || 4) + (guaziHelped ? 3 : 0);
    state.bakedCount += totalMade;
    state.isBaking = false;
    state.baoyuMood = 'happy';
    clearTimeout(moodTimers.baoyu);
    moodTimers.baoyu = setTimeout(() => {
      state.baoyuMood = 'idle';
    }, 2200);

    AudioFX.coin();
    bakingOverlay.classList.add('hidden');
    document.getElementById('guaziHelperBanner').classList.add('hidden');

    if (guaziHelped) {
      showBubble(fmtLine(`回回（故作淡定）：“哼，算瓜子和{nick}帮了点小忙吧，3 个「${recipe.name}」都摆上柜子啦！”`), 240, 146, 'huihui');
      addDiary(fmtLine(`瓜子在烘焙时突然钻进来帮忙，和{nick}、回回一起多做了 2 个「${recipe.name}」（共 3 个）后离开！`));
      clearTimeout(moodTimers.guazi);
      moodTimers.guazi = setTimeout(() => {
        state.guaziPresent = false;
      }, 3600);
    } else {
      showBubble(fmtLine(`回回（骄傲扬下巴）：“哼！刚出炉的「${recipe.name}」摆进展示柜啦，{nick}快去招待咪友吧！”`), 266, 146, 'huihui');
      addDiary(fmtLine(`{nick}和傲娇回回、温柔宝玉合作烤好了「${recipe.name}」，宝玉给出了 ${activeBaking.stars} 星好评！`));
    }
    activeBaking = null;

    updateHeaderStats();
    renderVisitorAndInventory();
    renderDecorList();
    renderWardrobe();
    saveState();
  }

  function cancelBaking() {
    AudioFX.click();
    activeBaking = null;
    state.isBaking = false;
    state.guaziPresent = false;
    state.baoyuMood = 'idle';
    bakingOverlay.classList.add('hidden');
    document.getElementById('guaziHelperBanner').classList.add('hidden');
  }

  // =========================================================================
  // UI RENDERERS (Recipes, Visitors/Inventory, Decorations, Diary, Character Sheet)
  // =========================================================================
  function updateHeaderStats() {
    document.getElementById('leafCoins').textContent = state.coins;
    document.getElementById('cozyPoints').textContent = state.cozy;
    document.getElementById('bakedCount').textContent = state.bakedCount;
  }

  function renderBrandBadge() {
    const holder = document.getElementById('brandBadge');
    const c = document.createElement('canvas');
    c.width = 44;
    c.height = 44;
    const bctx = c.getContext('2d');
    bctx.imageSmoothingEnabled = false;
    S.drawHuihui(bctx, 4, 5, 1.25, 'sit', { hat: true });
    holder.innerHTML = '';
    holder.appendChild(c);
  }

  function renderRecipeList() {
    const list = document.getElementById('recipeList');
    list.innerHTML = '';
    Object.values(S.PASTRIES).forEach((p) => {
      const card = document.createElement('div');
      card.className = 'recipe-card';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'item-icon-box';
      const ic = document.createElement('canvas');
      ic.width = 32;
      ic.height = 32;
      const ictx = ic.getContext('2d');
      ictx.imageSmoothingEnabled = false;
      S.drawPastry(ictx, p.id, 0, 0, 2);
      iconWrap.appendChild(ic);

      const info = document.createElement('div');
      info.className = 'item-info';
      info.innerHTML = `
        <h4>${p.name} <span class="item-tag">${p.tag}</span></h4>
        <p>${p.desc}</p>
      `;

      const btn = document.createElement('button');
      btn.className = 'pixel-btn btn-small btn-warm';
      btn.textContent = '🥖 现烤';
      btn.addEventListener('click', () => startBaking(p.id));

      card.append(iconWrap, info, btn);
      list.appendChild(card);
    });
  }

  function renderVisitorAndInventory() {
    const vCard = document.getElementById('visitorCard');
    if (!state.activeVisitor) spawnVisitor(true);
    const v = state.activeVisitor;
    const wanted = S.PASTRIES[v.wantedId] || S.PASTRIES.calico_toast;
    const qty = v.qty || 1;
    const stock = state.inventory[wanted.id] || 0;
    const totalPay = wanted.price * qty;

    vCard.className = 'visitor-card';

    if (v.type === 'dasangmen' && v.arguing) {
      // ① 大嗓门吵架突发事件！
      vCard.classList.add('arguing');
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>大嗓门 <span class="event-badge argue">💢 吵起来了！</span></h4>
            <p>老吴猫气场全开！正和回回互相哈气吵架中…</p>
          </div>
        </div>
        <div class="visitor-quote">“嗷嗷嗷——！回回你这店的面包怎么这么香还不给我打折？！”<br /><small style="color:#786655;">宝玉劝架成功率 50%：成功会帮忙烤 2–5 个面包；失败会白拿 3 个面包哦！</small></div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small btn-orange" id="btnMediateFight">🍊 请宝玉出面劝架！</button>
        </div>
      `;
    } else if (v.type === 'dasangmen' && v.helping) {
      // ① 大嗓门劝架成功，帮忙做完 2-5 个面包！
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>大嗓门 <span class="event-badge helper">🥖 帮忙烤了 ${v.helpedCount} 个</span></h4>
            <p>宝玉劝架大成功！大嗓门帮忙把 ${v.helpedCount} 个面包摆进了展示柜~</p>
          </div>
        </div>
        <div class="visitor-quote">“哼…看在宝玉面子上帮你们烤了 ${v.helpedCount} 个，要是瓜子也在就更好玩了~”</div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small btn-primary" id="btnNextVisitor">👋 谢谢大嗓门，迎接下一位咪友</button>
        </div>
      `;
    } else if (v.type === 'tiegun') {
      // ② 铁棍 + 人类女生（30% 双倍购买，女生支付小鱼干！）
      vCard.classList.add('tiegun');
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>铁棍 &amp; ${v.companionName} ${v.isDouble ? '<span class="event-badge double">✨ 双倍购买！</span>' : ''}</h4>
            <p>想买：<strong>${wanted.name} × ${qty}</strong>（女生支付 🐟 ${totalPay} 小鱼干）</p>
          </div>
        </div>
        <div class="visitor-quote">“${v.isDouble ? `铁棍晃着大橘尾巴超想吃，那我们双倍买 ${qty} 个，小鱼干我来付！` : `铁棍一路把我带到回回面包店啦，帮它买 ${qty} 个面包，我来付小鱼干~`}”</div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small ${stock >= qty ? 'btn-primary' : 'btn-warm'}" id="btnServeVisitor">
            ${stock >= qty ? `🧺 递出「${wanted.name} × ${qty}」` : `🥖 库存 ${stock}/${qty}，去现烤`}
          </button>
          <button class="pixel-btn btn-small btn-ghost" id="btnNextVisitor">换位咪友</button>
        </div>
      `;
    } else {
      // 普通大嗓门（未吵架）或 普通人类大学生（每次买 1-2 个面包）
      const isDasangmenCalm = v.type === 'dasangmen';
      const stu = S.COLLEGE_STUDENTS.find((st) => st.id === v.studentId) || S.COLLEGE_STUDENTS[0];
      const stuDisplayName = v.studentName || `${stu.defaultCollege}咪友 · ${stu.shortName}`;
      const title = isDasangmenCalm ? '大嗓门（今日好脾气）' : stuDisplayName;
      const quote = isDasangmenCalm
        ? `“嗷~今天心情不错不吵架，给我来 ${qty} 个${wanted.name}，小鱼干照付！”`
        : `“${stu.greeting}”（想要 ${qty} 个）`;

      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>${title}</h4>
            <p>想买：<strong>${wanted.name} × ${qty}</strong>（支付 🐟 ${totalPay} 小鱼干）</p>
          </div>
        </div>
        <div class="visitor-quote">${quote}</div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small ${stock >= qty ? 'btn-primary' : 'btn-warm'}" id="btnServeVisitor">
            ${stock >= qty ? `🧺 递出「${wanted.name} × ${qty}」` : `🥖 库存 ${stock}/${qty}，去现烤`}
          </button>
          <button class="pixel-btn btn-small btn-ghost" id="btnNextVisitor">换位咪友</button>
        </div>
      `;
    }

    const avatarBox = document.getElementById('visitorAvatarBox');
    const vc = document.createElement('canvas');
    vc.width = 58;
    vc.height = 58;
    const vctx = vc.getContext('2d');
    S.drawVisitorAvatar(vctx, v);
    avatarBox.appendChild(vc);

    const mediateBtn = document.getElementById('btnMediateFight');
    if (mediateBtn) {
      mediateBtn.addEventListener('click', mediateDasangmenFight);
    }

    const serveBtn = document.getElementById('btnServeVisitor');
    if (serveBtn) {
      serveBtn.addEventListener('click', () => {
        if ((state.inventory[wanted.id] || 0) >= qty) {
          state.inventory[wanted.id] -= qty;
          state.coins += totalPay;
          state.cozy += qty >= 2 ? 4 : 3;
          AudioFX.coin();
          Scene.spawnParticle('heart', 376, 118, 5);
          Scene.spawnParticle('sparkle', 268, 166, 5);

          if (v.type === 'tiegun') {
            showBubble(
              `${v.companionName}笑着付了 ${totalPay} 小鱼干：“铁棍开心得直摇橘尾巴！”`,
              348,
              108,
              'baoyu'
            );
            addDiary(
              `招待了铁棍和${v.companionName}${v.isDouble ? '（触发双倍购买！）' : ''}，卖出 ${wanted.name}×${qty}，女生支付了 ${totalPay} 小鱼干。`
            );
          } else if (v.type === 'dasangmen') {
            showBubble(`大嗓门大声夸赞：“味道真不错！下次还来！”`, 356, 108, 'huihui');
            addDiary(`大嗓门和平光顾小店，买了 ${wanted.name}×${qty}，付了 ${totalPay} 小鱼干。`);
          } else {
            const stu = S.COLLEGE_STUDENTS.find((st) => st.id === v.studentId) || S.COLLEGE_STUDENTS[0];
            const stuDisplayName = v.studentName || `${stu.defaultCollege}咪友 · ${stu.shortName}`;
            showBubble(`${stuDisplayName}：“${stu.thanks}”`, 356, 108, 'baoyu');
            addDiary(fmtLine(`{nick}招待了「${stuDisplayName}」，卖出 ${wanted.name}×${qty}，获得 ${totalPay} 小鱼干。`));
          }
          updateHeaderStats();
          renderDecorList();
          renderWardrobe();
          spawnVisitor(false);
        } else {
          startBaking(wanted.id);
        }
      });
    }

    const nextBtn = document.getElementById('btnNextVisitor');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        AudioFX.click();
        spawnVisitor(false);
      });
    }

    // Inventory grid
    const grid = document.getElementById('inventoryGrid');
    grid.innerHTML = '';
    Object.values(S.PASTRIES).forEach((p) => {
      const slot = document.createElement('div');
      slot.className = 'inv-slot';
      const ic = document.createElement('canvas');
      ic.width = 24;
      ic.height = 24;
      const ictx = ic.getContext('2d');
      ictx.imageSmoothingEnabled = false;
      S.drawPastry(ictx, p.id, 4, 4, 1);

      const text = document.createElement('div');
      text.innerHTML = `<div>${p.name}</div><div class="inv-count">x${state.inventory[p.id] || 0}</div>`;
      slot.append(ic, text);
      grid.appendChild(slot);
    });
  }

  function renderDecorList() {
    const list = document.getElementById('decorList');
    list.innerHTML = '';
    DECOR_ITEMS.forEach((d) => {
      const owned = state.decor.includes(d.id);
      const card = document.createElement('div');
      card.className = 'decor-card';
      card.innerHTML = `
        <div class="item-icon-box" style="font-size: 1.35rem;">${d.icon}</div>
        <div class="item-info">
          <h4>${d.name} ${owned ? '<span class="item-tag">已布置</span>' : ''}</h4>
          <p>${d.desc}</p>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = `pixel-btn btn-small ${owned ? 'btn-ghost' : 'btn-primary'}`;
      btn.textContent = owned ? '✓ 已摆好' : `🐟 ${d.price}`;
      btn.disabled = owned || state.coins < d.price;
      btn.addEventListener('click', () => {
        if (owned || state.coins < d.price) return;
        state.coins -= d.price;
        state.cozy += 5;
        state.decor.push(d.id);
        AudioFX.cuddleChime();
        Scene.spawnParticle('sparkle', 240, 120, 8);
        showBubble(`小店添置了「${d.name}」，竹林面包店更治愈啦！`, 240, 96, 'huihui');
        addDiary(`用 ${d.price} 小鱼干布置了「${d.name}」，回回和宝玉开心地巡视了一圈。`);
        updateHeaderStats();
        renderDecorList();
        renderWardrobe();
        saveState();
      });
      card.appendChild(btn);
      list.appendChild(card);
    });
  }

  function renderDiary() {
    const list = document.getElementById('diaryList');
    list.innerHTML = '';
    state.diary.forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'diary-entry';
      li.innerHTML = `<span class="diary-time">${entry.time}</span>${entry.text}`;
      list.appendChild(li);
    });
  }

  // =========================================================================
  // CAT EMPLOYEE WARDROBE (回回 & 宝玉 20 款店员装饰衣橱)
  // =========================================================================
  function renderWardrobe() {
    const list = document.getElementById('wardrobeList');
    const wearingEl = document.getElementById('wardrobeWearingText');
    if (!list) return;

    const catKey = wardrobeUI.targetCat;
    const catName = catKey === 'huihui' ? '回回' : '宝玉';
    const eq = state.equipped[catKey] || { head: null, body: null };

    // Update current wearing summary
    const headObj = S.CAT_ACCESSORIES.find((a) => a.id === eq.head);
    const bodyObj = S.CAT_ACCESSORIES.find((a) => a.id === eq.body);
    const parts = [];
    if (headObj) parts.push(`头饰：${headObj.name}`);
    if (bodyObj) parts.push(`服饰：${bodyObj.name}`);
    wearingEl.textContent = `${catName}当前穿戴：${parts.length ? parts.join(' · ') : '素颜营业中'}`;

    const items = S.CAT_ACCESSORIES.filter((acc) => {
      if (wardrobeUI.slotFilter === 'owned') return state.ownedAccessories.includes(acc.id);
      if (wardrobeUI.slotFilter === 'head') return acc.slot === 'head';
      if (wardrobeUI.slotFilter === 'body') return acc.slot === 'body';
      return true;
    });

    list.innerHTML = '';
    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'photo-empty';
      empty.textContent = '还没有已购买的装扮哦，先用小鱼干挑一件送给回回或宝玉吧！';
      list.appendChild(empty);
      return;
    }

    items.forEach((acc) => {
      const owned = state.ownedAccessories.includes(acc.id);
      const isEquipped = eq[acc.slot] === acc.id;

      const card = document.createElement('div');
      card.className = `wardrobe-card${isEquipped ? ' equipped' : ''}`;

      const iconWrap = document.createElement('div');
      iconWrap.className = 'item-icon-box';
      const ic = document.createElement('canvas');
      ic.width = 40;
      ic.height = 40;
      const ictx = ic.getContext('2d');
      ictx.imageSmoothingEnabled = false;
      S.drawAccessoryIcon(ictx, acc.id, 0, 0, 2);
      iconWrap.appendChild(ic);

      const info = document.createElement('div');
      info.className = 'item-info';
      const slotLabel = acc.slot === 'head' ? '头饰' : '服饰';
      info.innerHTML = `
        <h4>${acc.name} <span class="slot-tag ${acc.slot}">${slotLabel}</span></h4>
        <p>${acc.desc}</p>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      if (!owned) {
        btn.className = 'pixel-btn btn-small btn-warm';
        btn.textContent = `🐟 ${acc.price}`;
        btn.disabled = state.coins < acc.price;
        btn.addEventListener('click', () => {
          if (state.coins < acc.price) return;
          state.coins -= acc.price;
          state.cozy += 4;
          state.ownedAccessories.push(acc.id);
          state.equipped[catKey][acc.slot] = acc.id;
          AudioFX.cuddleChime();
          Scene.spawnParticle('sparkle', catKey === 'huihui' ? 152 : 392, catKey === 'huihui' ? 114 : 182, 7);
          const line =
            catKey === 'huihui'
              ? fmtLine(`回回（偷偷照镜子）：“哼，这件「${acc.name}」也就勉强配得上本大厨吧…谢谢{nick}啦！”`)
              : fmtLine(`宝玉（呼噜呼噜）：“哇，{nick}送的「${acc.name}」好舒服呀，我最喜欢啦~”`);
          showBubble(line, catKey === 'huihui' ? 164 : 374, catKey === 'huihui' ? 104 : 168, catKey);
          addDiary(fmtLine(`{nick}花 ${acc.price} 小鱼干买了「${acc.name}」，第一时间给${catName}戴上啦！`));
          updateHeaderStats();
          renderDecorList();
          renderWardrobe();
          saveState();
        });
      } else if (isEquipped) {
        btn.className = 'pixel-btn btn-small active';
        btn.textContent = '✓ 已穿戴';
        btn.title = '点击卸下';
        btn.addEventListener('click', () => {
          AudioFX.click();
          state.equipped[catKey][acc.slot] = null;
          renderWardrobe();
          saveState();
        });
      } else {
        btn.className = 'pixel-btn btn-small btn-accent';
        btn.textContent = `给${catName}戴`;
        btn.addEventListener('click', () => {
          AudioFX.cuddleChime();
          state.equipped[catKey][acc.slot] = acc.id;
          Scene.spawnParticle('heart', catKey === 'huihui' ? 152 : 392, catKey === 'huihui' ? 114 : 182, 4);
          const line =
            catKey === 'huihui'
              ? fmtLine(`回回：“哼，{nick}让我戴「${acc.name}」我就勉为其难戴一下好了！”`)
              : fmtLine(`宝玉：“呼噜~戴上「${acc.name}」啦，{nick}看我精神吗？”`);
          showBubble(line, catKey === 'huihui' ? 164 : 374, catKey === 'huihui' ? 104 : 168, catKey);
          renderWardrobe();
          saveState();
        });
      }

      card.append(iconWrap, info, btn);
      list.appendChild(card);
    });
  }

  function initWardrobe() {
    document.querySelectorAll('#wardrobeCatTabs button').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.click();
        document.querySelectorAll('#wardrobeCatTabs button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        wardrobeUI.targetCat = btn.dataset.target;
        renderWardrobe();
      });
    });

    document.querySelectorAll('#wardrobeFilterRow button').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.click();
        document.querySelectorAll('#wardrobeFilterRow button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        wardrobeUI.slotFilter = btn.dataset.slot;
        renderWardrobe();
      });
    });

    document.getElementById('btnUnequipAll').addEventListener('click', () => {
      AudioFX.click();
      const catKey = wardrobeUI.targetCat;
      state.equipped[catKey] = { head: null, body: null };
      showBubble(
        catKey === 'huihui'
          ? fmtLine('回回：“呼~摘掉装扮轻松多啦，{nick}不许老盯着我的剪耳看！”')
          : fmtLine('宝玉：“呼噜~素颜晒太阳也很自在呢，{nick}~”'),
        catKey === 'huihui' ? 164 : 374,
        catKey === 'huihui' ? 104 : 168,
        catKey
      );
      renderWardrobe();
      saveState();
    });

    renderWardrobe();
  }

  // =========================================================================
  // CHARACTER DESIGN SHEET MODAL (回回 & 宝玉 像素角色图鉴)
  // =========================================================================
  function initCharacterSheet() {
    const pHui = document.getElementById('paletteHuihui');
    pHui.innerHTML = S.HUIHUI_PALETTE.map(
      (c) => `<span class="swatch"><span class="swatch-dot" style="background:${c.hex}"></span>${c.name}</span>`
    ).join('');

    const pBao = document.getElementById('paletteBaoyu');
    pBao.innerHTML = S.BAOYU_PALETTE.map(
      (c) => `<span class="swatch"><span class="swatch-dot" style="background:${c.hex}"></span>${c.name}</span>`
    ).join('');

    document.querySelectorAll('.pose-switcher').forEach((group) => {
      const cat = group.dataset.cat;
      group.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          AudioFX.click();
          group.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          sheetPoses[cat] = btn.dataset.pose;
        });
      });
    });

    document.querySelectorAll('[data-export]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.coin();
        const kind = btn.dataset.export;
        S.exportSpritePNG(kind, kind === 'duo' ? 'cuddle' : sheetPoses[kind]);
      });
    });
  }

  function renderCharacterSheetCanvases(nowMs) {
    const modal = document.getElementById('characterModal');
    if (modal.classList.contains('hidden')) return;

    const frameToggle = Math.floor(nowMs / 320) % 2 === 0;
    const blink = Math.floor(nowMs / 750) % 6 === 0;

    // Huihui showcase
    const hc = document.getElementById('sheetHuihuiMain');
    const hctx = hc.getContext('2d');
    hctx.clearRect(0, 0, hc.width, hc.height);
    hctx.imageSmoothingEnabled = false;
    let hPose = sheetPoses.huihui;
    let hHat = false;
    if (hPose === 'sit') hPose = blink ? 'blink' : 'sit';
    else if (hPose === 'chef') {
      hPose = blink ? 'blink' : 'sit';
      hHat = true;
    } else if (hPose === 'knead') {
      hPose = frameToggle ? 'knead1' : 'knead2';
      hHat = true;
    } else if (hPose === 'walk') {
      hPose = frameToggle ? 'walk1' : 'walk2';
    }
    S.drawHuihui(hctx, 18, 18, 4, hPose, { hat: hHat });

    // Baoyu showcase
    const bc = document.getElementById('sheetBaoyuMain');
    const bctx = bc.getContext('2d');
    bctx.clearRect(0, 0, bc.width, bc.height);
    bctx.imageSmoothingEnabled = false;
    let bPose = sheetPoses.baoyu;
    let bApron = false;
    let bLeaf = false;
    if (bPose === 'loaf') {
      bPose = blink ? 'blink' : 'loaf';
      bLeaf = true;
    } else if (bPose === 'apron') {
      bPose = blink ? 'blink' : 'loaf';
      bApron = true;
    } else if (bPose === 'eat') {
      bPose = frameToggle ? 'eat1' : 'eat2';
    } else if (bPose === 'walk') {
      bPose = frameToggle ? 'walk1' : 'walk2';
    } else if (bPose === 'happy') {
      bLeaf = true;
    }
    S.drawBaoyu(bctx, 8, 32, 4, bPose, { apron: bApron, leaf: bLeaf });

    // Duo Cuddle showcase
    const dc = document.getElementById('sheetDuoCanvas');
    const dctx = dc.getContext('2d');
    dctx.clearRect(0, 0, dc.width, dc.height);
    dctx.imageSmoothingEnabled = false;
    S.drawDuoCuddle(dctx, 18, 8, 4, Math.floor(nowMs / 1800) % 2 === 0, true);

    // Neighborhood Cats showcase (大嗓门, 铁棍, 瓜子)
    const dCanvas = document.getElementById('sheetDasangmen');
    if (dCanvas) {
      const ctxD = dCanvas.getContext('2d');
      ctxD.clearRect(0, 0, dCanvas.width, dCanvas.height);
      ctxD.imageSmoothingEnabled = false;
      const dPose = Math.floor(nowMs / 1300) % 2 === 0 ? 'idle' : 'shout';
      S.drawDasangmen(ctxD, 14, 10, 3, dPose);
    }
    const tCanvas = document.getElementById('sheetTiegun');
    if (tCanvas) {
      const ctxT = tCanvas.getContext('2d');
      ctxT.clearRect(0, 0, tCanvas.width, tCanvas.height);
      ctxT.imageSmoothingEnabled = false;
      S.drawTiegun(ctxT, 12, 10, 3);
    }
    const gCanvas = document.getElementById('sheetGuazi');
    if (gCanvas) {
      const ctxG = gCanvas.getContext('2d');
      ctxG.clearRect(0, 0, gCanvas.width, gCanvas.height);
      ctxG.imageSmoothingEnabled = false;
      const gPose = Math.floor(nowMs / 1100) % 2 === 0 ? 'idle' : 'happy';
      S.drawGuazi(ctxG, 16, 14, 3, gPose);
    }
  }

  // =========================================================================
  // EVENT BINDINGS
  // =========================================================================
  function bindEvents() {
    // Canvas direct click interaction!
    canvas.addEventListener('click', (e) => {
      if (state.isBaking) return;
      const rect = canvas.getBoundingClientRect();
      const vx = ((e.clientX - rect.left) / rect.width) * Scene.W;
      const vy = ((e.clientY - rect.top) / rect.height) * Scene.H;
      const hit = Scene.hitTest(vx, vy, state);

      if (hit === 'huihui') {
        petHuihui();
      } else if (hit === 'baoyu') {
        petBaoyu();
      } else if (hit === 'duo') {
        petDuo();
      } else if (hit === 'oven') {
        AudioFX.click();
        switchTab('bake');
        showBubble(fmtLine('回回：“烤炉都预热好了，{nick}快在右边挑一款面包开始烤，别磨蹭啦！”'), 74, 102, 'huihui');
      } else if (hit === 'display') {
        AudioFX.click();
        switchTab('orders');
        showBubble(fmtLine('宝玉：“展示柜飘着麦香，{nick}快去看看窗边有没有咪友来点单吧~”'), 268, 146, 'baoyu');
      } else if (hit === 'headbonk') {
        AudioFX.cuddleChime();
        Scene.spawnParticle('heart', 188, 206, 6);
        showBubble(fmtLine('💞 大嗓门和瓜子正在头碰头贴贴，{nick}快看，呼噜声超大！'), 196, 192, 'huihui');
      } else if (hit === 'dasangmen_inside') {
        switchTab('orders');
        if (state.activeVisitor && state.activeVisitor.arguing) {
          AudioFX.shoutCat();
          showBubble(fmtLine('回回（炸毛）：“哼！{nick}快去右边「咪友」里把宝玉叫来劝架，这大嗓门吵死猫啦！”'), 214, 188, 'huihui');
        } else {
          AudioFX.click();
          showBubble('大嗓门刚帮完忙，正骄傲地看着展示柜里的面包呢~', 200, 190, 'huihui');
        }
      } else if (hit === 'visitor') {
        AudioFX.click();
        switchTab('orders');
        const v = state.activeVisitor;
        const w = S.PASTRIES[v.wantedId];
        const qty = v.qty || 1;
        if (v.type === 'tiegun') {
          showBubble(`铁棍带着${v.companionName}想买「${w.name} × ${qty}」哦！`, 348, 114, 'baoyu');
        } else if (v.type === 'dasangmen') {
          showBubble(`大嗓门在窗边大声点单：「${w.name} × ${qty}」！`, 356, 114, 'huihui');
        } else {
          const stu = S.COLLEGE_STUDENTS.find((it) => it.id === v.studentId);
          const stuDisplayName = v.studentName || (stu ? `${stu.defaultCollege}咪友 · ${stu.shortName}` : '窗边咪友');
          showBubble(`${stuDisplayName}想买「${w ? w.name : '面包'} × ${qty}」哦！`, 356, 114, 'baoyu');
        }
      } else if (hit === 'windchime') {
        AudioFX.bambooChime();
        Scene.triggerBambooGust(120);
        showBubble('叮咚~竹风铃在青竹林的微风里轻轻摇晃。', 132, 68, 'huihui');
      } else if (hit === 'bamboo') {
        AudioFX.bambooChime();
        Scene.triggerBambooGust(vx);
        const notes = [
          '一阵清风吹过竹林，沙沙的竹叶声好治愈呀~',
          '竹林里飘落了几片嫩绿竹叶，远处停着一辆单车~',
          '窗外竹影婆娑，阳光穿过竹梢洒在面包店的木桌上。'
        ];
        showBubble(notes[Math.floor(Math.random() * notes.length)], Math.min(390, Math.max(95, vx)), 92, 'huihui');
      }
    });

    // Time of Day switcher
    document.querySelectorAll('#timeControls button').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.bambooChime();
        state.timeOfDay = btn.dataset.time;
        document.querySelectorAll('#timeControls button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const names = {
          morning: fmtLine('回回：“清晨竹露刚好，{nick}可别赖床，第一炉吐司就靠你打下手啦！”'),
          afternoon: fmtLine('宝玉：“午后暖阳穿过竹林，和{nick}一起晒太阳最舒服啦~”'),
          sunset: fmtLine('宝玉：“{nick}你看，橘色晚霞染红竹梢，和我毛色一模一样呢~”'),
          rain: fmtLine('回回：“外面下竹雨了，才不是担心{nick}淋湿才让你留在店里躲雨的呢！”')
        };
        showBubble(names[state.timeOfDay], 240, 96, state.timeOfDay === 'morning' || state.timeOfDay === 'rain' ? 'huihui' : 'baoyu');
        saveState();
      });
    });

    // Quick cat buttons
    document.getElementById('btnPetHuihui').addEventListener('click', petHuihui);
    document.getElementById('btnPetBaoyu').addEventListener('click', petBaoyu);
    document.getElementById('btnCuddleMode').addEventListener('click', toggleCuddleMode);
    document.getElementById('btnOpenWardrobe').addEventListener('click', () => {
      AudioFX.click();
      switchTab('wardrobe');
      showBubble(fmtLine('回回：“哼，{nick}要给本大厨和宝玉挑新装扮吗？眼光可得好一点哦！”'), 166, 116, 'huihui');
    });

    // Nickname Modal events
    document.getElementById('btnEditNickname').addEventListener('click', () => {
      AudioFX.click();
      openNicknameModal(Boolean(state.userNickname));
    });
    document.getElementById('btnCancelNickname').addEventListener('click', () => {
      AudioFX.click();
      document.getElementById('nicknameModal').classList.add('hidden');
    });
    document.getElementById('nicknameForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = document.getElementById('nicknameInput').value.trim();
      if (!raw) return;
      const isFirst = !state.userNickname;
      state.userNickname = raw.slice(0, 16);
      updateNicknameUI();
      saveState();
      AudioFX.cuddleChime();
      document.getElementById('nicknameModal').classList.add('hidden');
      if (isFirst) {
        addDiary(fmtLine('新咪友「{nick}」推门来到回回面包店，傲娇回回嘴硬着递上了试吃面包！'));
        showBubble(fmtLine('哼，{nick}总算进店啦？才、才不是特意等你来帮忙的呢，随便点点吧！'), 166, 116, 'huihui');
      } else {
        showBubble(fmtLine('宝玉：“呼噜~记住新名字啦，以后就叫你{nick}哦~”'), 380, 166, 'baoyu');
      }
    });

    // Sound toggle
    const btnSound = document.getElementById('btnSound');
    btnSound.addEventListener('click', () => {
      const on = AudioFX.toggle();
      btnSound.textContent = on ? '🔊 音效开' : '🔇 音效关';
    });

    // Sidebar Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        AudioFX.click();
        switchTab(btn.dataset.tab);
      });
    });

    // Baking overlay controls
    document.getElementById('btnKneadTap').addEventListener('click', handleKneadTap);
    document.getElementById('btnOvenPull').addEventListener('click', handleOvenPull);
    document.getElementById('btnFinishBake').addEventListener('click', finishBaking);
    document.getElementById('btnCancelBake').addEventListener('click', cancelBaking);

    // Character Design Sheet modal
    const modal = document.getElementById('characterModal');
    document.getElementById('btnCharacterSheet').addEventListener('click', () => {
      AudioFX.click();
      modal.classList.remove('hidden');
    });
    document.getElementById('btnCloseModal').addEventListener('click', () => {
      AudioFX.click();
      modal.classList.add('hidden');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
      }
    });
  }

  function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabId}`));
  }

  // =========================================================================
  // MAIN ANIMATION LOOP
  // =========================================================================
  function loop(nowMs) {
    Scene.render(ctx, state, nowMs);

    // Animate baking oven pointer, Guazi helper mini-canvas & Baoyu tasting canvas when active
    if (activeBaking) {
      if (activeBaking.guaziHelped) {
        const gCanvas = document.getElementById('guaziHelperCanvas');
        if (gCanvas) {
          const gctx = gCanvas.getContext('2d');
          gctx.clearRect(0, 0, gCanvas.width, gCanvas.height);
          gctx.imageSmoothingEnabled = false;
          const gp = Math.floor(nowMs / 260) % 2 === 0 ? 'knead1' : 'knead2';
          S.drawGuazi(gctx, 2, 2, 2, gp);
        }
      }
      if (activeBaking.step === 2) {
        activeBaking.ovenPos += activeBaking.ovenDir * 1.35;
        if (activeBaking.ovenPos >= 96) {
          activeBaking.ovenPos = 96;
          activeBaking.ovenDir = -1;
        } else if (activeBaking.ovenPos <= 4) {
          activeBaking.ovenPos = 4;
          activeBaking.ovenDir = 1;
        }
        ovenPointer.style.left = `${activeBaking.ovenPos}%`;
      } else if (activeBaking.step === 3) {
        const tctx = tasteCatCanvas.getContext('2d');
        tctx.clearRect(0, 0, 128, 96);
        tctx.imageSmoothingEnabled = false;
        const eatPose = Math.floor(nowMs / 240) % 2 === 0 ? 'eat1' : 'eat2';
        const eqB = state.equipped.baoyu || {};
        S.drawBaoyu(tctx, 8, 16, 3, eatPose, { headAcc: eqB.head, bodyAcc: eqB.body });
      }
    }

    // Animate Greeting Cats inside First-Time Nickname Modal
    const nickModal = document.getElementById('nicknameModal');
    if (nickModal && !nickModal.classList.contains('hidden')) {
      const nc = document.getElementById('nickCatsCanvas');
      if (nc) {
        const nctx = nc.getContext('2d');
        nctx.clearRect(0, 0, nc.width, nc.height);
        nctx.imageSmoothingEnabled = false;
        const blink = Math.floor(nowMs / 800) % 6 === 0;
        S.drawHuihui(nctx, 18, 10, 2.2 | 0, blink ? 'blink' : 'sit', { hat: true });
        S.drawBaoyu(nctx, 118, 22, 2, blink ? 'blink' : 'happy', { leaf: true });
      }
    }

    renderCharacterSheetCanvases(nowMs);
    requestAnimationFrame(loop);
  }

  // Boot!
  function init() {
    // Sync active buttons from saved state
    document.querySelectorAll('#timeControls button').forEach((b) => {
      b.classList.toggle('active', b.dataset.time === state.timeOfDay);
    });
    document.getElementById('btnCuddleMode').classList.toggle('active', state.mode === 'cuddle');

    renderBrandBadge();
    updateHeaderStats();
    updateNicknameUI();
    renderRecipeList();
    renderVisitorAndInventory();
    renderDecorList();
    renderDiary();
    initCharacterSheet();
    initWardrobe();
    bindEvents();

    // First-time visit: require nickname registration; returning visit: tsundere welcome with nickname!
    if (!state.userNickname) {
      openNicknameModal(false);
    } else {
      setTimeout(() => {
        showBubble(fmtLine('哼，{nick}又来啦？才、才不是特意等你一起烤面包的呢！'), 166, 116, 'huihui');
      }, 500);
    }

    requestAnimationFrame(loop);
  }

  init();
})();

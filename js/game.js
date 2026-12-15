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
      price: 0,
      perk: '小幅提升咪友打赏小费的概率',
      desc: '挂在窗边的玻璃竹叶风铃，微风拂过会叮咚轻响（初始自带）。'
    },
    {
      id: 'cat_food_bowl',
      name: '盛满猫粮的猫碗',
      price: 200,
      perk: '烘焙完成额外 +10 🐟',
      desc: '陶瓷猫碗盛满香脆猫粮，小猫吃饱干劲十足，每次烘焙更有收获！'
    },
    {
      id: 'catnip_pots',
      name: '窗台猫草与小竹盆栽',
      price: 220,
      perk: '提升小费概率与小费金额',
      desc: '绿油油的嫩猫草与小竹笋，香气吸引咪友驻足并更愿意给小费。'
    },
    {
      id: 'cat_can',
      name: '精选猫罐头',
      price: 260,
      perk: '全店面包售价 +5 🐟 · 招待贴贴值 +1',
      desc: '摆在台面上的鲜鱼猫罐头，香味让猫猫们营业更有活力！'
    },
    {
      id: 'tea_set',
      name: '抹茶茶壶试吃小凳',
      price: 300,
      perk: '全店面包售价 +6 🐟',
      desc: '配现烤面包刚刚好的热乎竹叶抹茶，让每份面包的身价都更上一层楼。'
    },
    {
      id: 'feather_wand',
      name: '小鸟羽毛逗猫棒',
      price: 340,
      perk: '宝玉有概率玩逗猫棒 · 触发30秒收集小鸟羽毛小游戏',
      desc: '顶端缀着小鸟羽毛的逗猫棒！拥有后宝玉有概率想玩，可自由确认是否开始收集羽毛赢小鱼干（上限30个）。'
    },
    {
      id: 'fairy_lights',
      name: '暖黄竹林串灯',
      price: 380,
      perk: '烤炉金黄酥香区加宽，更易三星',
      desc: '挂在木梁上的暖橘色小灯泡，火候更好掌控，轻松烤出三星满分面包！'
    },
    {
      id: 'cat_fountain',
      name: '自动猫饮水器',
      price: 440,
      perk: '提升小费概率 · 提升瓜子帮忙概率',
      desc: '咕嘟咕嘟循环涌出清泉的陶瓷猫饮水器，邻里猫猫都爱来喝一口！'
    },
    {
      id: 'cat_painting',
      name: '双猫贴贴像素挂画',
      price: 500,
      perk: '提升铁棍双倍购买与腰果买单概率 · 招待贴贴值 +2',
      desc: '装裱在木墙上的回回与宝玉像素肖像画，镇店之宝超吸人气！'
    },
    {
      id: 'security_cam',
      name: '监控摄像头',
      price: 580,
      perk: '大嗓门进店捣乱吵架概率大幅下降',
      desc: '装在木柱上的像素监控摄像头，闪烁红绿灯威慑捣蛋猫，店里安宁多啦！'
    },
    {
      id: 'lucky_cat',
      name: '招财竹林猫摆件',
      price: 660,
      perk: '大幅提升咪友打赏丰厚小费的概率',
      desc: '摆在展示柜旁的金色招财小猫，摇着小爪招来满满惊喜小费！'
    },
    {
      id: 'bread_banner',
      name: '手工烘焙菜单黑板',
      price: 760,
      perk: '全店面包售价再 +12 🐟',
      desc: '挂在左墙的手绘粉笔招牌菜单，让手工面包成为竹林网红爆款！'
    },
    {
      id: 'cabin_cat_bed',
      name: '小木屋猫窝',
      price: 880,
      perk: '全店面包售价再 +10 🐟 · 每次招待贴贴值 +2',
      desc: '温暖尖顶原木小猫屋，阳光洒在门口软垫上，治愈感爆棚！'
    },
    {
      id: 'bamboo_cat_tree',
      name: '竹子猫爬架',
      price: 1000,
      perk: '烘焙额外 +20 🐟 · 有概率多出1个面包 · 招待必得小费',
      desc: '翠绿青竹打造的三层竹子猫爬架，猫猫干劲拉满的镇店级梦幻装饰！'
    }
  ];

  // Cozy Level (Lv.1 .. Lv.10 max) -> Daily Visitor Cap (3 .. 8 rising smoothly, max 10 at Lv.10!)
  const COZY_LEVEL_THRESHOLDS = [0, 25, 45, 70, 100, 135, 175, 220, 270, 330];
  const LEVEL_VISITOR_CAPS = [3, 4, 5, 5, 6, 7, 8, 8, 9, 10];

  function getCozyLevel(cozyValue) {
    const val = Math.max(0, Number(cozyValue) || 0);
    let lvl = 1;
    for (let i = COZY_LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
      if (val >= COZY_LEVEL_THRESHOLDS[i]) {
        lvl = i + 1;
        break;
      }
    }
    return Math.min(10, lvl);
  }

  function getDailyVisitorCap(cozyValue) {
    const lvl = getCozyLevel(cozyValue);
    return LEVEL_VISITOR_CAPS[lvl - 1] || 3;
  }

  const TIME_ORDER = ['morning', 'afternoon', 'sunset', 'rain'];
  const TIME_META = {
    morning: { label: '🌿 清晨', tone: 'huihui', line: '回回：“清晨竹露刚好，{nick}可别赖床，点击壁炉就能烤第一炉吐司啦！”' },
    afternoon: { label: '☀️ 午后', tone: 'baoyu', line: '宝玉：“午后暖阳穿过竹林，和{nick}一起晒太阳最舒服啦~”' },
    sunset: { label: '🍊 黄昏', tone: 'baoyu', line: '宝玉：“{nick}你看，橘色晚霞染红竹梢，和我毛色一模一样呢~”' },
    rain: { label: '🌧️ 竹雨', tone: 'huihui', line: '回回：“外面下竹雨了，才不是担心{nick}淋湿才让你留在店里躲雨的呢！”' }
  };

  function getDecorBonuses() {
    const owned = new Set(state.decor || []);
    let priceAdd = 0;
    let tipChance = 0.12;
    let tipMin = 6;
    let tipMax = 14;
    let guaranteedTip = false;
    let wideSweetZone = false;
    let tiegunDoubleChance = 0.3;
    let yaoguoPayChance = 0.55;
    let serveCozyBonus = 0;
    let guaziChance = 0.2;
    let mediateChance = 0.5;
    let dasangmenArgueChance = 0.5;
    let bakeCoinBonus = 0;
    let extraLoafChance = 0;

    if (owned.has('windchime')) tipChance += 0.08;
    if (owned.has('cat_food_bowl')) bakeCoinBonus += 10;
    if (owned.has('catnip_pots')) {
      tipChance += 0.14;
      tipMin += 4;
      tipMax += 8;
    }
    if (owned.has('cat_can')) {
      priceAdd += 5;
      serveCozyBonus += 1;
    }
    if (owned.has('tea_set')) priceAdd += 6;
    if (owned.has('fairy_lights')) wideSweetZone = true;
    if (owned.has('cat_fountain')) {
      tipChance += 0.1;
      guaziChance = 0.34;
    }
    if (owned.has('cat_painting')) {
      tiegunDoubleChance = 0.5;
      yaoguoPayChance = 0.78;
      serveCozyBonus += 2;
    }
    if (owned.has('security_cam')) {
      dasangmenArgueChance = 0.16; // Security camera dramatically lowers Dasangmen trouble!
      mediateChance = 0.68;
    }
    if (owned.has('lucky_cat')) {
      tipChance += 0.22;
      tipMin += 8;
      tipMax += 16;
    }
    if (owned.has('bread_banner')) priceAdd += 12;
    if (owned.has('cabin_cat_bed')) {
      priceAdd += 10;
      serveCozyBonus += 2;
    }
    if (owned.has('bamboo_cat_tree')) {
      bakeCoinBonus += 20;
      extraLoafChance = 0.35;
      guaranteedTip = true;
      tipMin += 10;
      tipMax += 18;
    }

    return {
      priceAdd,
      tipChance: guaranteedTip ? 1 : Math.min(0.85, tipChance),
      tipMin,
      tipMax,
      guaranteedTip,
      wideSweetZone,
      tiegunDoubleChance,
      yaoguoPayChance,
      serveCozyBonus,
      guaziChance,
      mediateChance,
      dasangmenArgueChance,
      bakeCoinBonus,
      extraLoafChance
    };
  }

  function getEffectivePastryPrice(pastry) {
    return (pastry ? pastry.price : 30) + getDecorBonuses().priceAdd;
  }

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
    totalRevenue: 0,
    cozy: 18,
    bakedCount: 2,
    day: 1,
    timeOfDay: 'morning',
    mode: 'normal', // 'normal' | 'cuddle'
    showHats: true,
    huihuiMood: 'idle',
    baoyuMood: 'idle',
    isBaking: false,
    guaziPresent: false,
    headbonkActive: false,
    dasangmenTiegunCuddle: false,
    baoyuWandReady: false,
    dayStats: {
      maxVisitors: 3,
      visitorsCompleted: 0,
      guestsServed: 0,
      revenue: 0,
      cozyStart: 18,
      specialEvents: [],
      dayEnded: false,
      wandOfferedToday: false
    },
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
    unlockedChars: {
      dasangmen: false,
      tiegun: false,
      guazi: false,
      sanlai: false,
      yaoguo: false
    },
    diary: [
      { time: '开店初日', text: '竹林深处的「回回面包店」开张啦！傲娇店长回回戴上小厨师帽揉面，温柔大橘宝玉在窗边当试吃官。' },
      { time: '竹林午后', text: '微风吹过青竹林，第一炉彩狸大理石吐司与宝玉蜜橘可颂香喷喷出炉。' }
    ]
  };

  let state = loadState();
  let moodTimers = { huihui: null, baoyu: null, headbonk: null, dtCuddle: null, guazi: null };
  let activeBaking = null; // { recipeId, step, kneadProgress, ovenPos, ovenDir, stars, guaziHelped }
  let activeFeatherGame = null; // { timeLeft, score, spawnTimer, tickTimer }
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
      const validTypes = ['student', 'dasangmen', 'tiegun', 'sanlai', 'yaoguo', 'sanlai_yaoguo'];
      const validTimes = ['morning', 'afternoon', 'sunset', 'rain'];
      const validDecorIds = new Set(DECOR_ITEMS.map((d) => d.id));
      let savedVisitor =
        parsed.activeVisitor && validTypes.includes(parsed.activeVisitor.type)
          ? parsed.activeVisitor
          : null;
      if (savedVisitor && savedVisitor.type === 'tiegun' && savedVisitor.companionName && savedVisitor.companionName.includes('系')) {
        savedVisitor.companionName = `${S.COLLEGES[3]}咪友 · 晓月`;
      }
      if (savedVisitor && savedVisitor.type === 'student' && (!savedVisitor.studentName || savedVisitor.studentName.includes('系'))) {
        const stu = S.COLLEGE_STUDENTS.find((s) => s.id === savedVisitor.studentId) || S.COLLEGE_STUDENTS[0];
        savedVisitor.studentName = `${stu.defaultCollege}咪友 · ${stu.shortName}`;
      }
      const migratedDecor = Array.isArray(parsed.decor)
        ? [...new Set(parsed.decor.map((id) => (id === 'cat_tree' ? 'bamboo_cat_tree' : id)).filter((id) => validDecorIds.has(id)))]
        : [...DEFAULT_STATE.decor];
      if (!migratedDecor.includes('windchime')) migratedDecor.unshift('windchime');

      const cozyVal = typeof parsed.cozy === 'number' ? parsed.cozy : DEFAULT_STATE.cozy;
      const defaultCap = getDailyVisitorCap(cozyVal);
      const savedDayStats = parsed.dayStats || {};
      const dayStats = {
        maxVisitors: typeof savedDayStats.maxVisitors === 'number' ? Math.max(3, Math.min(10, savedDayStats.maxVisitors)) : defaultCap,
        visitorsCompleted: typeof savedDayStats.visitorsCompleted === 'number' ? savedDayStats.visitorsCompleted : 0,
        guestsServed: typeof savedDayStats.guestsServed === 'number' ? savedDayStats.guestsServed : 0,
        revenue: typeof savedDayStats.revenue === 'number' ? savedDayStats.revenue : 0,
        cozyStart: typeof savedDayStats.cozyStart === 'number' ? savedDayStats.cozyStart : cozyVal,
        specialEvents: Array.isArray(savedDayStats.specialEvents) ? savedDayStats.specialEvents : [],
        dayEnded: Boolean(savedDayStats.dayEnded),
        wandOfferedToday: Boolean(savedDayStats.wandOfferedToday)
      };

      return {
        ...structuredCloneSafe(DEFAULT_STATE),
        ...parsed,
        userNickname: typeof parsed.userNickname === 'string' ? parsed.userNickname.trim() : '',
        day: typeof parsed.day === 'number' && parsed.day >= 1 ? parsed.day : 1,
        totalRevenue: typeof parsed.totalRevenue === 'number' ? parsed.totalRevenue : 0,
        timeOfDay: validTimes.includes(parsed.timeOfDay) ? parsed.timeOfDay : 'morning',
        activeVisitor: dayStats.dayEnded ? null : savedVisitor,
        dayStats,
        unlockedChars: {
          dasangmen: Boolean((parsed.unlockedChars && parsed.unlockedChars.dasangmen) || (savedVisitor && savedVisitor.type === 'dasangmen')),
          tiegun: Boolean((parsed.unlockedChars && parsed.unlockedChars.tiegun) || (savedVisitor && savedVisitor.type === 'tiegun')),
          guazi: Boolean(parsed.unlockedChars && parsed.unlockedChars.guazi),
          sanlai: Boolean((parsed.unlockedChars && parsed.unlockedChars.sanlai) || (savedVisitor && (savedVisitor.type === 'sanlai' || savedVisitor.type === 'sanlai_yaoguo'))),
          yaoguo: Boolean((parsed.unlockedChars && parsed.unlockedChars.yaoguo) || (savedVisitor && (savedVisitor.type === 'yaoguo' || savedVisitor.type === 'sanlai_yaoguo')))
        },
        inventory: { ...DEFAULT_STATE.inventory, ...(parsed.inventory || {}) },
        decor: migratedDecor,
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
        dasangmenTiegunCuddle: false,
        baoyuWandReady: false,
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
        totalRevenue: state.totalRevenue,
        cozy: state.cozy,
        bakedCount: state.bakedCount,
        day: state.day,
        dayStats: state.dayStats,
        timeOfDay: state.timeOfDay,
        mode: state.mode,
        showHats: state.showHats,
        inventory: state.inventory,
        decor: state.decor,
        ownedAccessories: state.ownedAccessories,
        equipped: state.equipped,
        activeVisitor: state.activeVisitor,
        unlockedChars: state.unlockedChars,
        diary: state.diary.slice(0, 60)
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
    } catch {
      // ignore storage errors
    }
  }

  function recordRevenue(amount) {
    const val = Math.max(0, Math.round(amount || 0));
    state.coins += val;
    state.totalRevenue = (state.totalRevenue || 0) + val;
    if (state.dayStats) {
      state.dayStats.revenue = (state.dayStats.revenue || 0) + val;
    }
  }

  function recordSpecialEvent(note) {
    if (!note || !state.dayStats) return;
    if (!Array.isArray(state.dayStats.specialEvents)) state.dayStats.specialEvents = [];
    if (state.dayStats.specialEvents[state.dayStats.specialEvents.length - 1] !== note) {
      state.dayStats.specialEvents.push(note);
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

  function addDiary(text, meta = {}) {
    if (!text) return;
    const prev = state.diary[0];
    if (prev && prev.text === text) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    state.diary.unshift({
      time: `${hh}:${mm}`,
      text,
      kind: meta.kind || 'event',
      tone: meta.tone || ''
    });
    if (state.diary.length > 60) state.diary.pop();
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
    showBubble('💞 大嗓门和瓜子同时出现啦！两只小猫轻轻头碰头贴贴~ (+6 贴贴值)', 196, 192, 'huihui', { logDiary: false });
    addDiary('暖心奇遇：大嗓门和瓜子同时出现在回回面包店，两只猫猫开心地头碰头打招呼！');
    recordSpecialEvent('💞 奇遇事件：大嗓门与瓜子同场头碰头贴贴');
    updateHeaderStats();
    clearTimeout(moodTimers.headbonk);
    moodTimers.headbonk = setTimeout(() => {
      state.headbonkActive = false;
    }, 6500);
    saveState();
  }

  // Trigger special Dasangmen x Tiegun cuddle interaction ON THE INDOOR RUG!
  function triggerDasangmenTiegunCuddle() {
    unlockNeighborChar('dasangmen');
    unlockNeighborChar('tiegun');
    state.dasangmenTiegunCuddle = true;
    state.cozy += 6;
    AudioFX.cuddleChime();
    Scene.spawnParticle('heart', 192, 206, 8);
    showBubble('💞 奇遇！铁棍蹦进店里，和大嗓门在地毯上贴贴蹭蹭啦~ (+6 贴贴值)', 196, 190, 'huihui', { logDiary: false });
    addDiary('暖心奇遇：铁棍钻进店内地毯上，和大嗓门开心地贴贴打招呼！');
    recordSpecialEvent('💞 奇遇事件：大嗓门与铁棍在店内地毯上贴贴互动');
    updateHeaderStats();
    clearTimeout(moodTimers.dtCuddle);
    moodTimers.dtCuddle = setTimeout(() => {
      state.dasangmenTiegunCuddle = false;
    }, 7500);
    saveState();
  }

  const NEIGHBOR_META = {
    dasangmen: {
      name: '大嗓门',
      tag: '老吴猫气场',
      desc: '深灰黑狸花 + 纯白胸毛 + 鼻头小白点。有概率和回回吵起来，宝玉出面有概率劝架成功让它帮忙烤 2–5 个面包，劝架失败则会白拿 3 个面包！',
      cardId: 'neighborCardDasangmen',
      titleId: 'neighborTitleDasangmen',
      descId: 'neighborDescDasangmen'
    },
    tiegun: {
      name: '铁棍',
      tag: '自带人类女生',
      desc: '雪白小猫配额头不对称小橘刘海、粉鼻头与蓬松大橘尾。每次带一位人类女生来买单，有概率触发双倍购买！',
      cardId: 'neighborCardTiegun',
      titleId: 'neighborTitleTiegun',
      descId: 'neighborDescTiegun'
    },
    guazi: {
      name: '瓜子',
      tag: '随机烘焙帮手',
      desc: '大尖耳琥珀眼的小巧经典漩涡狸花。不算来买面包的咪友，烘焙小游戏时有概率出现帮忙多烤 2 个面包；与大嗓门同场会触发头碰头贴贴！',
      cardId: 'neighborCardGuazi',
      titleId: 'neighborTitleGuazi',
      descId: 'neighborDescGuazi'
    },
    sanlai: {
      name: '三来',
      tag: '小鸡叫超萌屎黄嘴',
      desc: '活泼好动、小鸡叫声超夹的橘白小女猫，有着超萌的标志性屎黄小嘴套！和腰果关系特别好，有较高概率与腰果一起出现在店内地毯上；单独来时会到处找腰果乘凉去了哪里。',
      cardId: 'neighborCardSanlai',
      titleId: 'neighborTitleSanlai',
      descId: 'neighborDescSanlai'
    },
    yaoguo: {
      name: '腰果',
      tag: '战力最强咪',
      desc: '纯白大身子配橘色小头顶与橘环纹尾的战力最强咪！平时最爱跟人类贴贴，点击即可互动，但连续戳超过三次可是会抬爪打人的哦！与三来同来时有概率把三来的面包一起买单。',
      cardId: 'neighborCardYaoguo',
      titleId: 'neighborTitleYaoguo',
      descId: 'neighborDescYaoguo'
    }
  };

  function unlockNeighborChar(charId) {
    if (!state.unlockedChars || !(charId in NEIGHBOR_META)) return;
    if (state.unlockedChars[charId]) return;
    state.unlockedChars[charId] = true;
    const meta = NEIGHBOR_META[charId];
    addDiary(`📖 像素角色图鉴已解锁新角色：「${meta.name}」！`);
    renderNeighborCardsMeta();
    saveState();
  }

  function renderNeighborCardsMeta() {
    const unlocked = state.unlockedChars || {};
    const titleNames = ['dasangmen', 'tiegun', 'guazi', 'sanlai', 'yaoguo'].map((id) =>
      unlocked[id] ? NEIGHBOR_META[id].name : '？？？'
    );
    const sectionTitle = document.getElementById('neighborsTitle');
    if (sectionTitle) {
      sectionTitle.textContent = `🌿 竹林邻里猫猫图鉴（${titleNames.join(' · ')}）`;
    }

    Object.keys(NEIGHBOR_META).forEach((id) => {
      const meta = NEIGHBOR_META[id];
      const isUnlocked = Boolean(unlocked[id]);
      const card = document.getElementById(meta.cardId);
      const titleEl = document.getElementById(meta.titleId);
      const descEl = document.getElementById(meta.descId);
      if (card) card.classList.toggle('locked', !isUnlocked);
      if (titleEl) {
        titleEl.innerHTML = isUnlocked
          ? `${meta.name} <span class="role-tag">${meta.tag}</span>`
          : '？？？ <span class="role-tag">？？？</span>';
      }
      if (descEl) {
        descEl.textContent = isUnlocked ? meta.desc : '？？？？？？？？？？？？';
      }
    });
  }

  // Spawn next visitor: Regular College Students, Dasangmen, Tiegun + Girl, Sanlai & Yaoguo!
  // Note: Guazi is NEVER a customer — she only randomly appears during the baking mini-game!
  function spawnVisitor(silent = false, forceStudent = false) {
    if (state.dayStats && state.dayStats.dayEnded) {
      state.activeVisitor = null;
      renderVisitorAndInventory();
      return;
    }
    const pastryKeys = Object.keys(S.PASTRIES);
    const wantedId = pastryKeys[Math.floor(Math.random() * pastryKeys.length)];
    const bonuses = getDecorBonuses();
    const roll = forceStudent ? 0.9 : Math.random();

    if (roll < 0.22) {
      // ① 大嗓门：有概率和回回吵起来（安装监控摄像头后捣乱概率大幅下降！）
      unlockNeighborChar('dasangmen');
      const arguing = Math.random() < bonuses.dasangmenArgueChance;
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
          recordSpecialEvent('💢 特殊客人「大嗓门」进店与回回吵架');
        } else {
          const camNote = state.decor.includes('security_cam') ? '（偷偷瞄了眼监控摄像头，乖乖坐到地毯上）' : '';
          showBubble(`大嗓门${camNote}今天心情不错，蹲在店内地毯上大声点单：“给我来份刚出炉的面包！”`, 192, 190, 'huihui');
          recordSpecialEvent('🐱 特殊客人「大嗓门」在店内地毯和平点单');
        }
      }
      if (state.guaziPresent) {
        triggerHeadbonkInteraction();
      }
    } else if (roll < 0.40) {
      // ② 铁棍：随机带一位各学院人类女生来买面包（有概率触发与大嗓门的地毯贴贴互动！）
      unlockNeighborChar('tiegun');
      const girl = S.HUMAN_GIRLS[Math.floor(Math.random() * S.HUMAN_GIRLS.length)];
      const college = S.COLLEGES[Math.floor(Math.random() * S.COLLEGES.length)];
      const companionName = `${college}咪友 · ${girl.shortName}`;
      const baseQty = Math.random() < 0.5 ? 1 : 2;
      const isDouble = Math.random() < bonuses.tiegunDoubleChance;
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
        if (Math.random() < 0.32) {
          triggerDasangmenTiegunCuddle();
        } else if (isDouble) {
          AudioFX.cuddleChime();
          showBubble(`✨ 铁棍带着${companionName}来啦！触发双倍购买（×${qty}），女生爽快买单！`, 348, 114, 'baoyu');
          recordSpecialEvent(`✨ 特殊客人「铁棍 & ${companionName}」触发双倍购买`);
        } else {
          showBubble(`铁棍带着${companionName}来挑面包啦，由女生负责付小鱼干~`, 348, 114, 'baoyu');
          recordSpecialEvent(`🐱 特殊客人「铁棍 & ${companionName}」光顾小店`);
        }
      }
    } else if (roll < 0.64) {
      // ⑤ 三来 & 腰果（70% 概率同时出现在店内地毯上；否则各自单独在地毯上出现并触发专属台词！）
      const pairRoll = Math.random();
      if (pairRoll < 0.7) {
        unlockNeighborChar('sanlai');
        unlockNeighborChar('yaoguo');
        const sanlaiQty = Math.random() < 0.5 ? 1 : 2;
        const yaoguoQty = 1;
        const yaoguoPaysAll = Math.random() < bonuses.yaoguoPayChance;
        const qty = yaoguoPaysAll ? sanlaiQty + yaoguoQty : sanlaiQty;
        state.activeVisitor = {
          type: 'sanlai_yaoguo',
          wantedId,
          qty,
          sanlaiQty,
          yaoguoQty,
          yaoguoPaysAll,
          yaoguoClicks: 0,
          yaoguoSlapped: false
        };
        if (!silent) {
          AudioFX.meowSanlai();
          if (yaoguoPaysAll) {
            showBubble(`🎀 三来（小鸡夹子音~）和腰果一起蹦到地毯上啦！腰果大方表示把三来的面包也一起买单！`, 188, 188, 'huihui');
            recordSpecialEvent('💛 特殊客人「三来 & 腰果」结伴在地毯光顾（腰果大方一起买单！）');
          } else {
            showBubble(`🎀 三来（小鸡夹子音~）拉着腰果一起蹲在店内地毯上啦！点点腰果可以贴贴互动哦~`, 188, 188, 'huihui');
            recordSpecialEvent('🐾 特殊客人「三来 & 腰果」结伴光顾小店');
          }
        }
      } else if (pairRoll < 0.85) {
        // 三来单独在地毯上出现
        unlockNeighborChar('sanlai');
        const qty = Math.random() < 0.5 ? 1 : 2;
        state.activeVisitor = {
          type: 'sanlai',
          wantedId,
          qty
        };
        if (!silent) {
          AudioFX.meowSanlai();
          showBubble('三来（小鸡夹子音）：“腰果去哪里乘凉了，怎么不跟我说，你们看到他了吗？”', 188, 188, 'huihui');
          recordSpecialEvent('🎀 特殊客人「三来」独自来地毯找腰果乘凉');
        }
      } else {
        // 腰果单独在地毯上出现
        unlockNeighborChar('yaoguo');
        const qty = Math.random() < 0.5 ? 1 : 2;
        state.activeVisitor = {
          type: 'yaoguo',
          wantedId,
          qty,
          yaoguoClicks: 0,
          yaoguoSlapped: false
        };
        if (!silent) {
          AudioFX.purrYaoguo();
          showBubble('腰果（悄悄趴到地毯上）：“我来这里吹一吹空调，不要告诉三来哦~”', 188, 188, 'baoyu');
          recordSpecialEvent('🐱 特殊客人「腰果」偷偷溜进地毯吹空调');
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

  function interactWithSanlai() {
    const v = state.activeVisitor;
    if (!v || (v.type !== 'sanlai' && v.type !== 'sanlai_yaoguo')) return;
    AudioFX.meowSanlai();
    state.cozy += 1;
    const sx = v.type === 'sanlai_yaoguo' ? 160 : 190;
    Scene.spawnParticle('heart', sx, 200, 4);
    const line =
      v.type === 'sanlai'
        ? '三来（小鸡夹子音喵喵转圈）：“腰果去哪里乘凉了，怎么不跟我说，你们看到他了吗？”'
        : fmtLine('三来（小鸡夹子音超开心蹦哒）：“咪呜~{nick}！我和腰果今天一起蹲在地毯上买香喷喷的面包啦！”');
    showBubble(line, sx, 188, 'huihui');
    updateHeaderStats();
    saveState();
  }

  function interactWithYaoguo() {
    const v = state.activeVisitor;
    if (!v || (v.type !== 'yaoguo' && v.type !== 'sanlai_yaoguo')) return;
    v.yaoguoClicks = (v.yaoguoClicks || 0) + 1;
    const yx = v.type === 'sanlai_yaoguo' ? 212 : 190;
    if (v.yaoguoClicks <= 3) {
      AudioFX.purrYaoguo();
      state.cozy += 1;
      Scene.spawnParticle('heart', yx, 200, 5);
      const cuddleLines = [
        fmtLine('腰果（主动蹭蹭{nick}手心）：“呼噜呼噜~最喜欢和人类贴贴啦！”'),
        fmtLine('腰果（眯起琥珀眼撒娇）：“{nick}的手好暖和呀，吹着空调趴在地毯上贴贴太舒服了~”'),
        fmtLine('腰果（轻轻摇尾巴提醒）：“呼噜…贴贴够软乎啦，{nick}再一直戳我可要出猫猫拳了哦！”')
      ];
      showBubble(cuddleLines[v.yaoguoClicks - 1], yx, 188, 'baoyu');
    } else {
      v.yaoguoSlapped = true;
      AudioFX.slapYaoguo();
      Scene.spawnParticle('sparkle', yx, 198, 4);
      showBubble(fmtLine('💢 啪！战力最强咪腰果抬起小肉垫给了{nick}一记无情猫猫拳：“连续贴贴超过三次啦，本喵要打人了！”'), yx, 186, 'baoyu');
      if (v.yaoguoClicks === 4) {
        addDiary(fmtLine('{nick}忍不住连续戳了腰果超过三次，被战力最强咪腰果甩了一记猫猫拳！'));
        recordSpecialEvent('🐾 特殊事件：腰果被连续戳超过三次，甩出猫猫拳打人！');
      }
    }
    updateHeaderStats();
    renderVisitorAndInventory();
    saveState();
  }

  // Advance daily guest counter; when all guests for today finish, open Daily Bill Summary!
  function completeCurrentVisitor(wasServed = true) {
    if (!state.dayStats) return;
    state.dayStats.visitorsCompleted = (state.dayStats.visitorsCompleted || 0) + 1;
    if (wasServed) {
      state.dayStats.guestsServed = (state.dayStats.guestsServed || 0) + 1;
    }

    if (state.dayStats.visitorsCompleted >= state.dayStats.maxVisitors) {
      state.dayStats.dayEnded = true;
      state.activeVisitor = null;
      updateHeaderStats();
      renderVisitorAndInventory();
      saveState();
      setTimeout(() => {
        openDaySummaryModal();
      }, 650);
    } else {
      spawnVisitor(false);
      updateHeaderStats();
      maybeTriggerBaoyuWand();
    }
  }

  function openDaySummaryModal() {
    const modal = document.getElementById('daySummaryModal');
    if (!modal) return;
    const ds = state.dayStats || {};
    const lvl = getCozyLevel(state.cozy);
    const cozyGain = Math.max(0, state.cozy - (typeof ds.cozyStart === 'number' ? ds.cozyStart : state.cozy));
    const nextCap = getDailyVisitorCap(state.cozy);

    document.getElementById('daySummaryTitle').textContent = `🧾 第 ${state.day} 天 · 每日营业账单总结`;
    document.getElementById('daySummarySub').textContent =
      lvl >= 10
        ? '贴贴等级已达满级 Lv.10！明天将继续迎来满额 10 位客人哦~'
        : `贴贴值提升将提高每日客流（明天预计接待 ${nextCap} 位客人）`;
    document.getElementById('billCozyLevel').textContent = lvl >= 10 ? '贴贴 Lv.10 MAX' : `贴贴 Lv.${lvl} / 10`;
    document.getElementById('billTodayRev').textContent = `+${ds.revenue || 0} 🐟`;
    document.getElementById('billTotalRev').textContent = `${state.totalRevenue || 0} 🐟`;
    document.getElementById('billCozyGain').textContent = `+${cozyGain} (总 ${state.cozy})`;
    document.getElementById('billGuestCount').textContent = `${ds.visitorsCompleted || 0} 位`;

    const evList = document.getElementById('billEventsList');
    evList.innerHTML = '';
    const events = Array.isArray(ds.specialEvents) && ds.specialEvents.length ? ds.specialEvents : ['今天是暖烘烘、平平静静的竹林治愈烘焙日常~'];
    events.forEach((ev) => {
      const li = document.createElement('li');
      li.textContent = ev;
      evList.appendChild(li);
    });

    const nextBtn = document.getElementById('btnStartNextDay');
    if (nextBtn) nextBtn.textContent = `🌅 选择下一天（进入第 ${state.day + 1} 天）`;

    AudioFX.dayEndBell();
    modal.classList.remove('hidden');
  }

  function startNextDay() {
    AudioFX.cuddleChime();
    state.day = (state.day || 1) + 1;
    const nextCap = getDailyVisitorCap(state.cozy);
    state.dayStats = {
      maxVisitors: nextCap,
      visitorsCompleted: 0,
      guestsServed: 0,
      revenue: 0,
      cozyStart: state.cozy,
      specialEvents: [],
      dayEnded: false,
      wandOfferedToday: false
    };
    state.timeOfDay = 'morning';
    state.baoyuWandReady = false;
    updateTimeStatusTag();

    const wandBadge = document.getElementById('wandPlayBadge');
    if (wandBadge) wandBadge.classList.add('hidden');
    const modal = document.getElementById('daySummaryModal');
    if (modal) modal.classList.add('hidden');

    addDiary(`🌅 第 ${state.day} 天开张啦！当前贴贴 Lv.${getCozyLevel(state.cozy)}，今天预计迎来 ${nextCap} 位客人。`);
    showBubble(fmtLine(`回回（伸懒腰）：“第 ${state.day} 天营业开始！今天预计有 ${nextCap} 位客人，{nick}快帮本大厨开炉！”`), 166, 110, 'huihui');

    spawnVisitor(false);
    updateHeaderStats();
    renderDecorList();
    maybeTriggerBaoyuWand();
    saveState();
  }

  // =========================================================================
  // BAOYU FEATHER-WAND 30-SECOND MINI-GAME (拥有逗猫棒后宝玉有一半概率想玩！)
  // =========================================================================
  function maybeTriggerBaoyuWand(forceOffer = false) {
    if (!state.decor.includes('feather_wand')) return;
    if (state.isBaking || activeFeatherGame || (state.dayStats && state.dayStats.dayEnded)) return;
    if (!forceOffer && state.dayStats && state.dayStats.wandOfferedToday) return;

    if (forceOffer || Math.random() < 0.5) {
      state.baoyuWandReady = true;
      if (state.dayStats) state.dayStats.wandOfferedToday = true;
      const badge = document.getElementById('wandPlayBadge');
      if (badge) badge.classList.remove('hidden');
      openFeatherConfirmModal();
      saveState();
    }
  }

  function openFeatherConfirmModal() {
    closeCatActionMenu();
    const modal = document.getElementById('featherConfirmModal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeFeatherConfirmModal() {
    const modal = document.getElementById('featherConfirmModal');
    if (modal) modal.classList.add('hidden');
  }

  function calcFeatherReward(caught) {
    if (caught <= 0) return 0;
    if (caught <= 5) return 6;
    if (caught <= 10) return 12;
    if (caught <= 16) return 18;
    if (caught <= 22) return 24;
    return 30; // Cap strictly at 30 小鱼干!
  }

  function startFeatherGame() {
    closeFeatherConfirmModal();
    closeCatActionMenu();
    state.baoyuWandReady = false;
    const badge = document.getElementById('wandPlayBadge');
    if (badge) badge.classList.add('hidden');

    const modal = document.getElementById('featherGameModal');
    const arena = document.getElementById('featherArena');
    const resBox = document.getElementById('featherResultBox');
    const timerEl = document.getElementById('featherTimer');
    const scoreEl = document.getElementById('featherScore');
    const tipEl = document.getElementById('featherLiveTip');

    // Clear old feather targets (keep Baoyu footer!)
    arena.querySelectorAll('.feather-target').forEach((n) => n.remove());
    resBox.classList.add('hidden');
    timerEl.textContent = '30';
    scoreEl.textContent = '0';
    tipEl.textContent = '宝玉正睁大琥珀眼盯着空中的羽毛，快点击羽毛抓呀！';
    modal.classList.remove('hidden');

    if (activeFeatherGame) {
      clearInterval(activeFeatherGame.spawnTimer);
      clearInterval(activeFeatherGame.tickTimer);
    }

    activeFeatherGame = {
      timeLeft: 30,
      score: 0,
      spawnTimer: null,
      tickTimer: null
    };

    const spawnOneFeather = () => {
      if (!activeFeatherGame || activeFeatherGame.timeLeft <= 0) return;
      if (arena.querySelectorAll('.feather-target:not(.caught)').length >= 6) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'feather-target';
      const leftPct = 8 + Math.random() * 80;
      const topPct = 8 + Math.random() * 58;
      btn.style.left = `${leftPct}%`;
      btn.style.top = `${topPct}%`;

      const fc = document.createElement('canvas');
      fc.width = 40;
      fc.height = 36;
      const fctx = fc.getContext('2d');
      fctx.imageSmoothingEnabled = false;
      S.drawBirdFeather(fctx, Math.floor(Math.random() * 4), 4, 4, 2);
      btn.appendChild(fc);

      const removeTimer = setTimeout(() => {
        if (btn.parentNode) btn.remove();
      }, 2400);

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!activeFeatherGame || activeFeatherGame.timeLeft <= 0 || btn.classList.contains('caught')) return;
        clearTimeout(removeTimer);
        btn.classList.add('caught');
        AudioFX.featherCatch();
        activeFeatherGame.score += 1;
        scoreEl.textContent = String(activeFeatherGame.score);
        const curReward = calcFeatherReward(activeFeatherGame.score);
        tipEl.textContent =
          curReward >= 30
            ? `呼噜呼噜太厉害啦！已集齐 ${activeFeatherGame.score} 根羽毛，锁定满额 30 小鱼干！`
            : `抓到第 ${activeFeatherGame.score} 根羽毛！（当前预计奖励 ${curReward} 小鱼干，上限 30）`;
        setTimeout(() => btn.remove(), 180);
      });

      arena.appendChild(btn);
    };

    // Spawn 2 immediately so arena is lively right away!
    spawnOneFeather();
    setTimeout(spawnOneFeather, 280);

    activeFeatherGame.spawnTimer = setInterval(spawnOneFeather, 680);
    activeFeatherGame.tickTimer = setInterval(() => {
      if (!activeFeatherGame) return;
      activeFeatherGame.timeLeft -= 1;
      timerEl.textContent = String(Math.max(0, activeFeatherGame.timeLeft));
      if (activeFeatherGame.timeLeft <= 0) {
        finishFeatherGame();
      }
    }, 1000);
  }

  function finishFeatherGame() {
    if (!activeFeatherGame) return;
    clearInterval(activeFeatherGame.spawnTimer);
    clearInterval(activeFeatherGame.tickTimer);
    const caught = activeFeatherGame.score;
    activeFeatherGame = null;

    const arena = document.getElementById('featherArena');
    arena.querySelectorAll('.feather-target').forEach((n) => n.remove());

    const reward = calcFeatherReward(caught);
    const cozyGain = caught > 0 ? 4 : 1;
    recordRevenue(reward);
    state.cozy += cozyGain;
    AudioFX.cuddleChime();

    const resBox = document.getElementById('featherResultBox');
    document.getElementById('featherResultHeadline').textContent = `🎉 时间到！共收集 ${caught} 根小鸟羽毛`;
    document.getElementById('featherResultDesc').textContent =
      reward > 0
        ? `宝玉开心地扑进羽毛堆里打呼噜！获得 +${reward} 小鱼干 · +${cozyGain} 贴贴值~`
        : '宝玉歪着头等你下次再陪它挥逗猫棒哦~ (+1 贴贴值)';
    resBox.classList.remove('hidden');

    addDiary(fmtLine(`{nick}陪宝玉玩了 30 秒小鸟羽毛逗猫棒，共收集 ${caught} 根羽毛，赢得 ${reward} 小鱼干！`));
    recordSpecialEvent(`🪶 逗猫棒小游戏：帮宝玉收集 ${caught} 根小鸟羽毛（+${reward} 🐟）`);
    updateHeaderStats();
    renderDecorList();
    renderWardrobe();
    saveState();
  }

  // Baoyu steps in to mediate Dasangmen vs Huihui argument (boosted by Bamboo Fountain)
  function mediateDasangmenFight() {
    const v = state.activeVisitor;
    if (!v || v.type !== 'dasangmen' || !v.arguing) return;

    const success = Math.random() < getDecorBonuses().mediateChance;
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
      recordSpecialEvent(`🍊 宝玉劝架成功：大嗓门帮忙烤了 ${helpCount} 个面包`);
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
        recordSpecialEvent(`💢 宝玉劝架失败：大嗓门顺走了 ${toTake} 个面包`);
      } else {
        showBubble('💢 宝玉劝架失败！大嗓门想顺走 3 个面包但展示柜空空的，骂骂咧咧走了！', 238, 156, 'baoyu');
        addDiary('宝玉劝架失败，大嗓门本想白拿 3 个面包，结果展示柜空空如也只好溜走。');
        recordSpecialEvent('💢 宝玉劝架失败：大嗓门骂骂咧咧走了');
      }
      completeCurrentVisitor(false);
    }

    updateHeaderStats();
    renderVisitorAndInventory();
    saveState();
  }

  // Floating Speech Bubbles above the canvas (longer reading duration + auto-logged to diary!)
  function showBubble(text, vx, vy, tone = '', options = {}) {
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

    const stayMs = Math.max(6800, Math.min(10500, 4800 + String(text).length * 85));
    clearTimeout(showBubble._timer);
    showBubble._timer = setTimeout(() => {
      if (el.parentNode) el.remove();
    }, stayMs);

    if (options.logDiary !== false) {
      const diaryLine = options.speaker ? `${options.speaker}：“${text}”` : text;
      addDiary(diaryLine, { kind: 'dialogue', tone });
    }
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
    showBubble(line, 154, 102, 'huihui', { speaker: '回回' });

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
    showBubble(line, 392, 168, 'baoyu', { speaker: '宝玉' });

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
    closeCatActionMenu();
    state.mode = state.mode === 'cuddle' ? 'normal' : 'cuddle';
    if (state.mode === 'cuddle') {
      AudioFX.cuddleChime();
      Scene.spawnParticle('heart', 392, 166, 7);
      showBubble(fmtLine('回回（傲娇别过脸）：“哼！才不是想粘着宝玉呢，只是他的背刚好挡风…{nick}不许偷笑！”'), 376, 156, 'huihui');
      addDiary(fmtLine('触发「贴贴模式」：傲娇回回嘴上说不要，还是把两只白手套搭在宝玉背上陪{nick}一起打盹。'));
    } else {
      AudioFX.meowHuihui();
      showBubble(fmtLine('睡够啦！{nick}别以为我在偷懒，本大厨现在就回去烤面包！'), 154, 102, 'huihui', { speaker: '回回' });
    }
    saveState();
  }

  function updateTimeStatusTag() {
    const tag = document.getElementById('timeStatusTag');
    const info = TIME_META[state.timeOfDay] || TIME_META.morning;
    if (tag) tag.textContent = info.label;
  }

  function cycleTimeOfDay(clickX = 240) {
    closeCatActionMenu();
    const curIdx = TIME_ORDER.indexOf(state.timeOfDay);
    const nextIdx = (curIdx + 1) % TIME_ORDER.length;
    state.timeOfDay = TIME_ORDER[nextIdx];
    const info = TIME_META[state.timeOfDay];
    updateTimeStatusTag();
    AudioFX.bambooChime();
    Scene.triggerBambooGust(clickX);
    showBubble(fmtLine(info.line), Math.min(380, Math.max(100, clickX)), 92, info.tone);
    saveState();
  }

  // Floating 3-option Cat Interaction Menu on clicking Huihui / Baoyu / Duo
  const catActionMenu = document.getElementById('catActionMenu');
  const ovenPromptBadge = document.getElementById('ovenPromptBadge');

  function closeCatActionMenu() {
    if (catActionMenu) {
      catActionMenu.classList.add('hidden');
      catActionMenu.innerHTML = '';
    }
  }

  function openCatActionMenu(target, vx, vy) {
    if (!catActionMenu) return;
    AudioFX.click();
    catActionMenu.innerHTML = '';

    const title = document.createElement('div');
    title.className = 'cat-action-title';
    let actions = [];

    if (target === 'huihui') {
      title.textContent = '🐱 彩狸 · 回回';
      actions = [
        { label: '🐾 摸摸回回', cls: 'btn-warm', onClick: () => { closeCatActionMenu(); petHuihui(); } },
        { label: '💞 和宝玉贴贴', cls: 'btn-cozy', onClick: () => { toggleCuddleMode(); } },
        { label: '🎀 给回回换装', cls: 'btn-accent', onClick: () => { closeCatActionMenu(); openWardrobeModal('huihui'); } }
      ];
    } else if (target === 'baoyu') {
      title.textContent = '🍊 橘猫 · 宝玉';
      actions = [
        { label: '🍊 摸摸宝玉', cls: 'btn-orange', onClick: () => { closeCatActionMenu(); petBaoyu(); } },
        { label: '💞 和回回贴贴', cls: 'btn-cozy', onClick: () => { toggleCuddleMode(); } },
        { label: '🎀 给宝玉换装', cls: 'btn-accent', onClick: () => { closeCatActionMenu(); openWardrobeModal('baoyu'); } }
      ];
      if (state.decor.includes('feather_wand') && state.baoyuWandReady) {
        actions.push({ label: '🪶 陪宝玉玩逗猫棒', cls: 'btn-primary', onClick: () => { closeCatActionMenu(); openFeatherConfirmModal(); } });
      }
    } else {
      title.textContent = '💞 回回 & 宝玉贴贴中';
      actions = [
        { label: '💞 摸摸贴贴双猫', cls: 'btn-cozy', onClick: () => { closeCatActionMenu(); petDuo(); } },
        { label: '🐾 结束贴贴打盹', cls: 'btn-warm', onClick: () => { toggleCuddleMode(); } },
        { label: '🎀 给回回换装', cls: 'btn-accent', onClick: () => { closeCatActionMenu(); openWardrobeModal('huihui'); } },
        { label: '🎀 给宝玉换装', cls: 'btn-orange', onClick: () => { closeCatActionMenu(); openWardrobeModal('baoyu'); } }
      ];
    }

    catActionMenu.appendChild(title);
    actions.forEach((act) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pixel-btn btn-small ${act.cls}`;
      btn.textContent = act.label;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        act.onClick();
      });
      catActionMenu.appendChild(btn);
    });

    const leftPct = Math.max(18, Math.min(82, (vx / Scene.W) * 100));
    const topPct = Math.max(40, Math.min(84, (vy / Scene.H) * 100));
    catActionMenu.style.left = `${leftPct}%`;
    catActionMenu.style.top = `${topPct}%`;
    catActionMenu.classList.remove('hidden');
  }

  function openOvenModal() {
    closeCatActionMenu();
    renderRecipeList();
    const modal = document.getElementById('ovenRecipeModal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeOvenModal() {
    const modal = document.getElementById('ovenRecipeModal');
    if (modal) modal.classList.add('hidden');
  }

  function openWardrobeModal(catKey = 'huihui') {
    closeCatActionMenu();
    wardrobeUI.targetCat = catKey;
    document.querySelectorAll('#wardrobeCatTabs button').forEach((b) => {
      b.classList.toggle('active', b.dataset.target === catKey);
    });
    renderWardrobe();
    const modal = document.getElementById('wardrobeModal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeWardrobeModal() {
    const modal = document.getElementById('wardrobeModal');
    if (modal) modal.classList.add('hidden');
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
  const kneadDoughBg = document.getElementById('kneadDoughBg');
  const kneadGridEl = document.getElementById('kneadGrid');
  const kneadNextNumEl = document.getElementById('kneadNextNum');
  const tasteCatCanvas = document.getElementById('tasteCatCanvas');
  const ovenPointer = document.getElementById('ovenPointer');

  function shuffleNumbers1To16() {
    const arr = Array.from({ length: 16 }, (_, i) => i + 1);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function renderKneadDoughBg(completedCount) {
    if (!kneadDoughBg) return;
    const dctx = kneadDoughBg.getContext('2d');
    S.drawDoughBackground(dctx, kneadDoughBg.width, kneadDoughBg.height, completedCount);
  }

  function renderKneadGrid(order) {
    if (!kneadGridEl) return;
    kneadGridEl.innerHTML = '';
    order.forEach((num) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'knead-cell';
      btn.textContent = String(num);
      btn.dataset.num = String(num);
      btn.addEventListener('click', () => handleKneadCellClick(num, btn));
      kneadGridEl.appendChild(btn);
    });
  }

  function startBaking(recipeId) {
    const recipe = S.PASTRIES[recipeId];
    if (!recipe) return;
    closeOvenModal();
    closeCatActionMenu();
    if (ovenPromptBadge) ovenPromptBadge.classList.add('hidden');
    if (state.mode === 'cuddle') {
      state.mode = 'normal';
    }
    AudioFX.click();
    state.isBaking = true;

    const bonuses = getDecorBonuses();
    // ③ 瓜子：有概率随机在面包制作小游戏中出现，帮忙多做 2 个面包后离开（惊鹿竹泉可提升概率）
    const guaziHelped = Math.random() < bonuses.guaziChance;
    state.guaziPresent = guaziHelped;
    if (guaziHelped) {
      unlockNeighborChar('guazi');
    }

    // Apply widened oven sweet zone if Fairy Lights decor is owned
    const sweetEl = document.querySelector('.oven-sweet-zone');
    if (sweetEl) {
      sweetEl.style.left = bonuses.wideSweetZone ? '32%' : '38%';
      sweetEl.style.width = bonuses.wideSweetZone ? '36%' : '24%';
    }

    const kneadOrder = shuffleNumbers1To16();
    activeBaking = {
      recipeId,
      step: 1,
      kneadOrder,
      kneadNext: 1,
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
      ? fmtLine('第 1 步 · 瓜子来帮忙啦！按 1→16 顺序点击，帮助回回踩奶揉面包！')
      : fmtLine('第 1 步 · 哼，{nick}按 1→16 顺序依次点击，帮助回回踩奶揉面包！');
    stepKneadEl.classList.remove('hidden');
    stepOvenEl.classList.add('hidden');
    stepTasteEl.classList.add('hidden');
    kneadProgressBar.style.width = '0%';
    if (kneadNextNumEl) kneadNextNumEl.textContent = '1';
    kneadHint.textContent = fmtLine('揉面进度 0/16 · {nick}按 1→16 顺序点击数字，帮助回回踩奶揉面包~');
    renderKneadDoughBg(0);
    renderKneadGrid(kneadOrder);
    drawKneadPreview(0);

    bakingOverlay.classList.remove('hidden');
  }

  function drawKneadPreview(frame) {
    const kctx = kneadCatCanvas.getContext('2d');
    kctx.clearRect(0, 0, kneadCatCanvas.width, kneadCatCanvas.height);
    kctx.imageSmoothingEnabled = false;
    const eqH = state.equipped.huihui || {};
    S.drawHuihui(kctx, 10, 8, 3, frame % 2 === 0 ? 'knead1' : 'knead2', {
      headAcc: eqH.head,
      bodyAcc: eqH.body
    });
  }

  function handleKneadCellClick(num, cellEl) {
    if (!activeBaking || activeBaking.step !== 1) return;
    if (num < activeBaking.kneadNext) return;

    if (num !== activeBaking.kneadNext) {
      AudioFX.wrongTap();
      cellEl.classList.remove('wrong');
      void cellEl.offsetWidth;
      cellEl.classList.add('wrong');
      setTimeout(() => cellEl.classList.remove('wrong'), 260);
      kneadHint.textContent = `点错啦！下一个请点击数字 ${activeBaking.kneadNext}，继续帮助回回踩奶揉面包~`;
      return;
    }

    AudioFX.kneadPoof();
    cellEl.classList.add('done');
    cellEl.disabled = true;

    const doneCount = activeBaking.kneadNext;
    activeBaking.kneadNext += 1;
    activeBaking.kneadFrame += 1;
    activeBaking.kneadProgress = Math.round((doneCount / 16) * 100);

    kneadProgressBar.style.width = `${activeBaking.kneadProgress}%`;
    if (kneadNextNumEl) {
      kneadNextNumEl.textContent = doneCount >= 16 ? '完成!' : String(activeBaking.kneadNext);
    }
    kneadHint.textContent =
      doneCount >= 16
        ? '揉面进度 16/16 (100%) · 面团揉得又圆又蓬松，准备进烤炉啦！'
        : `揉面进度 ${doneCount}/16 (${activeBaking.kneadProgress}%) · 下一个点击数字 ${activeBaking.kneadNext}！`;

    renderKneadDoughBg(doneCount);
    drawKneadPreview(activeBaking.kneadFrame);
    Scene.spawnParticle('flour', 152, 148, 3);

    if (doneCount >= 16) {
      setTimeout(enterOvenStep, 280);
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
    const bonuses = getDecorBonuses();
    const pos = activeBaking.ovenPos;
    const sweetMin = bonuses.wideSweetZone ? 31 : 37;
    const sweetMax = bonuses.wideSweetZone ? 69 : 63;
    let stars = 2;
    let comment = fmtLine('宝玉眨眨琥珀眼细嚼慢咽：“嗯~{nick}和回回烤的外皮脆脆的，带着淡淡麦香，不错哦！”');
    if (pos >= sweetMin && pos <= sweetMax) {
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
    const effectivePrice = getEffectivePastryPrice(recipe);
    const baseBakeReward = Math.round(effectivePrice * (stars === 3 ? 0.65 : stars === 2 ? 0.48 : 0.35));
    const coinReward = baseBakeReward + bonuses.bakeCoinBonus;
    const extraLoaf = bonuses.extraLoafChance > 0 && Math.random() < bonuses.extraLoafChance ? 1 : 0;
    const cozyReward = stars * 2;
    activeBaking.coinReward = coinReward;
    activeBaking.cozyReward = cozyReward;
    activeBaking.extraLoaf = extraLoaf;

    bakingSubtitle.textContent = '第 3 步 · 首席试吃官宝玉品鉴中…';
    stepOvenEl.classList.add('hidden');
    stepTasteEl.classList.remove('hidden');

    document.getElementById('tasteStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('tasteComment').textContent = comment;
    const extraNotes = [];
    if (activeBaking.guaziHelped) extraNotes.push('🐾 瓜子额外帮烤 +2 个');
    if (extraLoaf > 0) extraNotes.push('🪵 猫爬架惊喜多出 +1 个');
    const extraSuffix = extraNotes.length ? ` · ${extraNotes.join(' · ')}` : '';
    document.getElementById('tasteReward').textContent = `+${coinReward} 小鱼干 · +${cozyReward} 贴贴值 · 已烤好「${recipe.name}」${extraSuffix}`;

    // Baoyu live munching mood in main scene too
    state.baoyuMood = 'eat';
    Scene.spawnParticle('sparkle', 56, 130, 6);
  }

  function finishBaking() {
    if (!activeBaking) return;
    const recipe = S.PASTRIES[activeBaking.recipeId];
    const guaziHelped = Boolean(activeBaking.guaziHelped);
    const extraLoaf = activeBaking.extraLoaf || 0;
    const totalMade = 1 + (guaziHelped ? 2 : 0) + extraLoaf;

    state.inventory[recipe.id] = (state.inventory[recipe.id] || 0) + totalMade;
    recordRevenue(activeBaking.coinReward || 12);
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
    if (ovenPromptBadge) ovenPromptBadge.classList.remove('hidden');

    if (guaziHelped) {
      showBubble(fmtLine(`回回（故作淡定）：“哼，算瓜子和{nick}帮了点小忙吧，${totalMade} 个「${recipe.name}」都摆上柜子啦！”`), 240, 146, 'huihui');
      addDiary(fmtLine(`瓜子在烘焙时突然钻进来帮忙，和{nick}、回回一起做出了 ${totalMade} 个「${recipe.name}」后离开！`));
      recordSpecialEvent(`🐾 瓜子烘焙帮忙：额外多做出「${recipe.name}」`);
      clearTimeout(moodTimers.guazi);
      moodTimers.guazi = setTimeout(() => {
        state.guaziPresent = false;
      }, 3600);
    } else if (extraLoaf > 0) {
      showBubble(fmtLine(`回回（惊喜摇尾巴）：“竹子猫爬架带来好运啦！一下多烤出 1 个，共 ${totalMade} 个「${recipe.name}」摆上展示柜！”`), 266, 146, 'huihui');
      addDiary(fmtLine(`{nick}和回回、宝玉一起烤好了「${recipe.name}」×${totalMade}（竹子猫爬架惊喜多出 1 个！），宝玉给出 ${activeBaking.stars} 星好评！`));
      recordSpecialEvent(`🎋 竹子猫爬架惊喜：烘焙多出 1 个「${recipe.name}」`);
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
    if (ovenPromptBadge) ovenPromptBadge.classList.remove('hidden');
  }

  // =========================================================================
  // UI RENDERERS (Recipes, Visitors/Inventory, Decorations, Diary, Character Sheet)
  // =========================================================================
  function updateHeaderStats() {
    document.getElementById('leafCoins').textContent = state.coins;
    document.getElementById('cozyPoints').textContent = state.cozy;
    document.getElementById('bakedCount').textContent = state.bakedCount;
    const wc = document.getElementById('wardrobeCoins');
    if (wc) wc.textContent = state.coins;
    const dayEl = document.getElementById('dayNumber');
    if (dayEl) dayEl.textContent = state.day || 1;
    const progEl = document.getElementById('dayGuestProgress');
    if (progEl && state.dayStats) {
      progEl.textContent = `${state.dayStats.visitorsCompleted || 0}/${state.dayStats.maxVisitors || 3}`;
    }
    const lvlEl = document.getElementById('cozyLevelBadge');
    if (lvlEl) {
      const lvl = getCozyLevel(state.cozy);
      lvlEl.textContent = lvl >= 10 ? 'Lv.10 MAX' : `Lv.${lvl}`;
    }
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
    if (!list) return;
    const bonuses = getDecorBonuses();

    const buffStrip = document.getElementById('ovenBuffStrip');
    if (buffStrip) {
      const chips = [];
      if (bonuses.priceAdd > 0) chips.push(`💰 装饰售价加成 +${bonuses.priceAdd} 🐟/个`);
      if (bonuses.wideSweetZone) chips.push('✨ 串灯加成：金黄酥香区加宽');
      if (bonuses.bakeCoinBonus > 0) chips.push(`🎋 烘焙完成额外 +${bonuses.bakeCoinBonus} 🐟`);
      if (bonuses.extraLoafChance > 0) chips.push('🎋 竹子猫爬架：有概率多烤出 1 个面包');
      if (state.decor.includes('cat_fountain')) chips.push('💧 猫饮水器：瓜子帮忙概率提升');
      buffStrip.innerHTML = chips.length
        ? chips.map((c) => `<span class="buff-chip">${c}</span>`).join('')
        : '<span class="buff-chip">💡 提示：布置右侧像素装饰可解锁售价加成、小费提升与烤炉增益！</span>';
    }

    list.innerHTML = '';
    Object.values(S.PASTRIES).forEach((p) => {
      const card = document.createElement('div');
      card.className = 'recipe-card';
      const sellPrice = getEffectivePastryPrice(p);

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
        <h4>${p.name} <span class="item-tag">${p.tag}</span> <span class="price-pill">🐟 ${sellPrice}</span></h4>
        <p>${p.desc}</p>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pixel-btn btn-small btn-warm';
      btn.textContent = '🥖 现烤';
      btn.addEventListener('click', () => startBaking(p.id));

      card.append(iconWrap, info, btn);
      list.appendChild(card);
    });
  }

  function renderVisitorAndInventory() {
    const vCard = document.getElementById('visitorCard');

    // If all guests for today are finished, show Day Complete card with button to open Bill Summary!
    if (state.dayStats && state.dayStats.dayEnded) {
      vCard.className = 'visitor-card';
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="item-info">
            <h4>🌙 第 ${state.day} 天营业结束！</h4>
            <p>今日 ${state.dayStats.maxVisitors} 位客人都已招待完毕，快查收今日营业账单开启下一天吧~</p>
          </div>
        </div>
        <div class="visitor-actions">
          <button type="button" class="pixel-btn btn-small btn-primary" id="btnReopenDayBill">🧾 查看今日账单 / 下一天</button>
        </div>
      `;
      const reopenBtn = document.getElementById('btnReopenDayBill');
      if (reopenBtn) reopenBtn.addEventListener('click', openDaySummaryModal);
      renderInventoryGrid();
      return;
    }

    if (!state.activeVisitor) spawnVisitor(true, true);
    const v = state.activeVisitor;
    const wanted = S.PASTRIES[v.wantedId] || S.PASTRIES.calico_toast;
    const qty = v.qty || 1;
    const stock = state.inventory[wanted.id] || 0;
    const yaoguoTreatBonus = v.type === 'sanlai_yaoguo' && v.yaoguoPaysAll ? 15 : 0;
    const totalPay = getEffectivePastryPrice(wanted) * qty + yaoguoTreatBonus;

    vCard.className = 'visitor-card';

    if (v.type === 'dasangmen' && v.arguing) {
      vCard.classList.add('arguing');
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>大嗓门 <span class="event-badge argue">💢 吵起来了！</span></h4>
            <p>老吴猫气场全开！正和回回互相哈气吵架中…</p>
          </div>
        </div>
        <div class="visitor-quote">“嗷嗷嗷——！回回你这店的面包怎么这么香还不给我打折？！”<br /><small style="color:#786655;">宝玉出面劝架有概率成功：成功会帮忙烤 2–5 个面包；失败则会白拿 3 个面包哦！</small></div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small btn-orange" id="btnMediateFight">🍊 请宝玉出面劝架！</button>
        </div>
      `;
    } else if (v.type === 'dasangmen' && v.helping) {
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
    } else if (v.type === 'sanlai_yaoguo') {
      vCard.classList.add('tiegun');
      const payText = v.yaoguoPaysAll
        ? `<span class="event-badge double">💛 腰果一起买单！</span>`
        : `<span class="event-badge helper">🎀 好朋友同行</span>`;
      const quoteText = v.yaoguoSlapped
        ? '腰果（举爪炸毛）：“连续戳超过三次啦！本喵可要打人了！” · 三来（夹子音偷笑）：“咪呜~腰果又害羞啦！”'
        : v.yaoguoPaysAll
          ? `三来（夹子音喵~）：“我要吃 ${wanted.name}！” · 腰果（贴贴蹭蹭）：“三来挑的面包也由我一起买单啦，再加点心意小鱼干~”`
          : `三来（夹子音蹦蹦跳跳）：“咪呜~和腰果一起买 ${wanted.name}！” · 腰果：“点击地毯上的我可以贴贴哦~”`;
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>三来 &amp; 腰果 ${payText}</h4>
            <p>想买：<strong>${wanted.name} × ${qty}</strong>（支付 🐟 ${totalPay} 小鱼干）</p>
          </div>
        </div>
        <div class="visitor-quote">${quoteText}</div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small ${stock >= qty ? 'btn-primary' : 'btn-warm'}" id="btnServeVisitor">
            ${stock >= qty ? `🧺 递出「${wanted.name} × ${qty}」` : `🥖 库存 ${stock}/${qty}，去现烤`}
          </button>
          <button class="pixel-btn btn-small btn-cozy" id="btnPetYaoguoCard">🐾 贴贴腰果</button>
          <button class="pixel-btn btn-small btn-ghost" id="btnNextVisitor">换位咪友</button>
        </div>
      `;
    } else if (v.type === 'sanlai') {
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>三来 <span class="event-badge helper">🎀 夹子音女猫</span></h4>
            <p>想买：<strong>${wanted.name} × ${qty}</strong>（支付 🐟 ${totalPay} 小鱼干）</p>
          </div>
        </div>
        <div class="visitor-quote">三来（夹子音喵喵）：“腰果去哪里乘凉了，怎么不跟我说，你们看到他了吗？”</div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small ${stock >= qty ? 'btn-primary' : 'btn-warm'}" id="btnServeVisitor">
            ${stock >= qty ? `🧺 递出「${wanted.name} × ${qty}」` : `🥖 库存 ${stock}/${qty}，去现烤`}
          </button>
          <button class="pixel-btn btn-small btn-ghost" id="btnNextVisitor">换位咪友</button>
        </div>
      `;
    } else if (v.type === 'yaoguo') {
      vCard.innerHTML = `
        <div class="visitor-top">
          <div class="visitor-avatar" id="visitorAvatarBox"></div>
          <div class="item-info">
            <h4>腰果 <span class="event-badge double">${v.yaoguoSlapped ? '💢 刚出猫猫拳！' : '🐱 贴贴男猫'}</span></h4>
            <p>想买：<strong>${wanted.name} × ${qty}</strong>（支付 🐟 ${totalPay} 小鱼干）</p>
          </div>
        </div>
        <div class="visitor-quote">${v.yaoguoSlapped ? '腰果（举起肉垫警告）：“呼！说好贴贴一下的，连续戳超过三次本喵真会打人哦！”' : '腰果（悄悄蹭进来）：“我来这里吹一吹空调，不要告诉三来哦~”'}</div>
        <div class="visitor-actions">
          <button class="pixel-btn btn-small ${stock >= qty ? 'btn-primary' : 'btn-warm'}" id="btnServeVisitor">
            ${stock >= qty ? `🧺 递出「${wanted.name} × ${qty}」` : `🥖 库存 ${stock}/${qty}，去现烤`}
          </button>
          <button class="pixel-btn btn-small btn-cozy" id="btnPetYaoguoCard">🐾 贴贴腰果</button>
          <button class="pixel-btn btn-small btn-ghost" id="btnNextVisitor">换位咪友</button>
        </div>
      `;
    } else {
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
    if (avatarBox) {
      const vc = document.createElement('canvas');
      vc.width = 58;
      vc.height = 58;
      const vctx = vc.getContext('2d');
      S.drawVisitorAvatar(vctx, v);
      avatarBox.appendChild(vc);
    }

    const mediateBtn = document.getElementById('btnMediateFight');
    if (mediateBtn) {
      mediateBtn.addEventListener('click', mediateDasangmenFight);
    }

    const petYaoguoBtn = document.getElementById('btnPetYaoguoCard');
    if (petYaoguoBtn) {
      petYaoguoBtn.addEventListener('click', interactWithYaoguo);
    }

    const serveBtn = document.getElementById('btnServeVisitor');
    if (serveBtn) {
      serveBtn.addEventListener('click', () => {
        if ((state.inventory[wanted.id] || 0) >= qty) {
          const bonuses = getDecorBonuses();
          let tipCoins = 0;
          if (Math.random() < bonuses.tipChance) {
            tipCoins = bonuses.tipMin + Math.floor(Math.random() * (bonuses.tipMax - bonuses.tipMin + 1));
          }
          state.inventory[wanted.id] -= qty;
          recordRevenue(totalPay + tipCoins);
          state.cozy += (qty >= 2 ? 4 : 3) + bonuses.serveCozyBonus + (v.yaoguoPaysAll ? 2 : 0);
          AudioFX.coin();
          Scene.spawnParticle('heart', 376, 118, 5);
          Scene.spawnParticle('sparkle', 268, 166, tipCoins > 0 ? 8 : 5);
          const tipNote = tipCoins > 0 ? `（✨ 额外打赏小费 +${tipCoins} 小鱼干！）` : '';

          if (v.type === 'tiegun') {
            showBubble(
              `${v.companionName}笑着付了 ${totalPay} 小鱼干${tipNote}：“铁棍开心得直摇橘尾巴！”`,
              348,
              108,
              'baoyu'
            );
            addDiary(
              `招待了铁棍和${v.companionName}${v.isDouble ? '（触发双倍购买！）' : ''}，卖出 ${wanted.name}×${qty}，获得 ${totalPay} 小鱼干${tipNote}。`
            );
          } else if (v.type === 'sanlai_yaoguo') {
            AudioFX.meowSanlai();
            showBubble(
              v.yaoguoPaysAll
                ? `腰果爽快替三来一起付了 ${totalPay} 小鱼干${tipNote}！三来（夹子音）：“谢谢腰果，面包超香喵~”`
                : `三来和腰果开心地叼走「${wanted.name}×${qty}」，付了 ${totalPay} 小鱼干${tipNote}！`,
              352,
              108,
              'huihui'
            );
            addDiary(
              `招待了三来与腰果${v.yaoguoPaysAll ? '（腰果大方一起买单！）' : ''}，卖出 ${wanted.name}×${qty}，获得 ${totalPay} 小鱼干${tipNote}。`
            );
          } else if (v.type === 'sanlai') {
            AudioFX.meowSanlai();
            showBubble(`三来（夹子音喵~）：“谢谢！我拿着面包继续去找腰果乘凉啦！”${tipNote}`, 352, 108, 'huihui');
            addDiary(`招待了独自来找腰果的三来，卖出 ${wanted.name}×${qty}，获得 ${totalPay} 小鱼干${tipNote}。`);
          } else if (v.type === 'yaoguo') {
            showBubble(`腰果（心满意足）：“吹完空调再带走 ${wanted.name}，千万替我保密哦~”${tipNote}`, 352, 108, 'baoyu');
            addDiary(`招待了偷偷来吹空调的腰果，卖出 ${wanted.name}×${qty}，获得 ${totalPay} 小鱼干${tipNote}。`);
          } else if (v.type === 'dasangmen') {
            showBubble(`大嗓门大声夸赞${tipNote}：“味道真不错！下次还来！”`, 356, 108, 'huihui');
            addDiary(`大嗓门和平光顾小店，买了 ${wanted.name}×${qty}，付了 ${totalPay} 小鱼干${tipNote}。`);
          } else {
            const stu = S.COLLEGE_STUDENTS.find((st) => st.id === v.studentId) || S.COLLEGE_STUDENTS[0];
            const stuDisplayName = v.studentName || `${stu.defaultCollege}咪友 · ${stu.shortName}`;
            showBubble(`${stuDisplayName}：“${stu.thanks}”${tipNote}`, 356, 108, 'baoyu');
            addDiary(fmtLine(`{nick}招待了「${stuDisplayName}」，卖出 ${wanted.name}×${qty}，获得 ${totalPay} 小鱼干${tipNote}。`));
          }
          updateHeaderStats();
          renderDecorList();
          renderWardrobe();
          completeCurrentVisitor(true);
        } else {
          startBaking(wanted.id);
        }
      });
    }

    const nextBtn = document.getElementById('btnNextVisitor');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        AudioFX.click();
        const wasHelping = Boolean(v.type === 'dasangmen' && v.helping);
        completeCurrentVisitor(wasHelping);
      });
    }

    renderInventoryGrid();
  }

  function renderInventoryGrid() {
    const grid = document.getElementById('inventoryGrid');
    if (!grid) return;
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
    const summaryEl = document.getElementById('decorBuffSummary');
    if (summaryEl) {
      const b = getDecorBonuses();
      const chips = [];
      chips.push(`已布置 ${state.decor.length}/${DECOR_ITEMS.length}`);
      if (b.priceAdd > 0) chips.push(`💰 面包售价 +${b.priceAdd} 🐟`);
      if (b.guaranteedTip) chips.push('🎋 招待必得小费');
      else if (state.decor.length > 0) chips.push('✨ 小费概率已提升');
      if (state.decor.includes('security_cam')) chips.push('📹 监控威慑捣乱');
      if (state.decor.includes('feather_wand')) chips.push('🪶 逗猫棒小游戏已解锁');
      if (b.wideSweetZone) chips.push('🔥 烤炉酥香区加宽');
      if (b.bakeCoinBonus > 0) chips.push(`🍲 烘焙 +${b.bakeCoinBonus} 🐟`);
      summaryEl.innerHTML = chips.map((c) => `<span class="buff-chip">${c}</span>`).join('');
    }

    const list = document.getElementById('decorList');
    list.innerHTML = '';
    DECOR_ITEMS.forEach((d) => {
      const owned = state.decor.includes(d.id);
      const card = document.createElement('div');
      card.className = 'decor-card';

      // Crisp 16x16 Pixel-Art Decoration Icon Canvas!
      const iconBox = document.createElement('div');
      iconBox.className = 'item-icon-box';
      const ic = document.createElement('canvas');
      ic.width = 36;
      ic.height = 36;
      const ictx = ic.getContext('2d');
      ictx.imageSmoothingEnabled = false;
      S.drawDecorIcon(ictx, d.id, 0, 0, 2);
      iconBox.appendChild(ic);

      const info = document.createElement('div');
      info.className = 'item-info';
      info.innerHTML = `
        <h4>${d.name} ${owned ? '<span class="item-tag">已布置</span>' : ''}</h4>
        <p>${d.desc}</p>
        <span class="decor-perk">✨ ${d.perk}</span>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pixel-btn btn-small ${owned ? 'btn-ghost' : 'btn-primary'}`;
      btn.textContent = owned ? '✓ 已摆好' : `🐟 ${d.price}`;
      btn.disabled = owned || state.coins < d.price;
      btn.addEventListener('click', () => {
        if (owned || state.coins < d.price) return;
        state.coins -= d.price;
        state.cozy += 8;
        state.decor.push(d.id);
        AudioFX.cuddleChime();
        Scene.spawnParticle('sparkle', 240, 120, 10);
        showBubble(`小店添置了像素装饰「${d.name}」（${d.perk}），竹林面包店更兴旺啦！`, 240, 96, 'huihui');
        addDiary(`用 ${d.price} 小鱼干布置了「${d.name}」，触发属性：${d.perk}！`);
        recordSpecialEvent(`🌿 添置装饰「${d.name}」`);
        updateHeaderStats();
        renderVisitorAndInventory();
        renderRecipeList();
        renderDecorList();
        renderWardrobe();
        saveState();
        if (d.id === 'feather_wand') {
          maybeTriggerBaoyuWand(true);
        }
      });

      card.append(iconBox, info, btn);
      list.appendChild(card);
    });
  }

  function renderDiary() {
    const list = document.getElementById('diaryList');
    list.innerHTML = '';
    state.diary.forEach((entry) => {
      const li = document.createElement('li');
      const isDialogue = entry.kind === 'dialogue';
      const toneClass = isDialogue && entry.tone ? ` tone-${entry.tone}` : '';
      li.className = `diary-entry${isDialogue ? ' diary-dialogue' : ''}${toneClass}`;
      const timeSpan = document.createElement('span');
      timeSpan.className = 'diary-time';
      timeSpan.textContent = isDialogue ? `💬 ${entry.time}` : entry.time;
      li.appendChild(timeSpan);
      li.appendChild(document.createTextNode(entry.text));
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

    const modalTitle = document.getElementById('wardrobeModalTitle');
    if (modalTitle) modalTitle.textContent = `🎀 给${catName}换装 · 店员衣橱`;
    const wc = document.getElementById('wardrobeCoins');
    if (wc) wc.textContent = state.coins;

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

    renderNeighborCardsMeta();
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

    // Neighborhood Cats showcase (大嗓门, 铁棍, 瓜子 — gray silhouette with '?' while locked!)
    const unlocked = state.unlockedChars || {};
    const dCanvas = document.getElementById('sheetDasangmen');
    if (dCanvas) {
      const ctxD = dCanvas.getContext('2d');
      ctxD.clearRect(0, 0, dCanvas.width, dCanvas.height);
      ctxD.imageSmoothingEnabled = false;
      if (unlocked.dasangmen) {
        const dPose = Math.floor(nowMs / 1300) % 2 === 0 ? 'idle' : 'shout';
        S.drawDasangmen(ctxD, 14, 10, 3, dPose);
      } else {
        S.drawLockedCatSilhouette(ctxD, 'dasangmen', 14, 10, 3);
      }
    }
    const tCanvas = document.getElementById('sheetTiegun');
    if (tCanvas) {
      const ctxT = tCanvas.getContext('2d');
      ctxT.clearRect(0, 0, tCanvas.width, tCanvas.height);
      ctxT.imageSmoothingEnabled = false;
      if (unlocked.tiegun) {
        S.drawTiegun(ctxT, 12, 10, 3);
      } else {
        S.drawLockedCatSilhouette(ctxT, 'tiegun', 12, 10, 3);
      }
    }
    const gCanvas = document.getElementById('sheetGuazi');
    if (gCanvas) {
      const ctxG = gCanvas.getContext('2d');
      ctxG.clearRect(0, 0, gCanvas.width, gCanvas.height);
      ctxG.imageSmoothingEnabled = false;
      if (unlocked.guazi) {
        const gPose = Math.floor(nowMs / 1100) % 2 === 0 ? 'idle' : 'happy';
        S.drawGuazi(ctxG, 16, 12, 3, gPose);
      } else {
        S.drawLockedCatSilhouette(ctxG, 'guazi', 16, 12, 3);
      }
    }
    const sCanvas = document.getElementById('sheetSanlai');
    if (sCanvas) {
      const ctxS = sCanvas.getContext('2d');
      ctxS.clearRect(0, 0, sCanvas.width, sCanvas.height);
      ctxS.imageSmoothingEnabled = false;
      if (unlocked.sanlai) {
        const sPose = Math.floor(nowMs / 700) % 2 === 0 ? 'bounce' : 'idle';
        S.drawSanlai(ctxS, 14, 10, 3, sPose);
      } else {
        S.drawLockedCatSilhouette(ctxS, 'sanlai', 14, 10, 3);
      }
    }
    const yCanvas = document.getElementById('sheetYaoguo');
    if (yCanvas) {
      const ctxY = yCanvas.getContext('2d');
      ctxY.clearRect(0, 0, yCanvas.width, yCanvas.height);
      ctxY.imageSmoothingEnabled = false;
      if (unlocked.yaoguo) {
        const yPose = Math.floor(nowMs / 1200) % 2 === 0 ? 'happy' : 'idle';
        S.drawYaoguo(ctxY, 14, 10, 3, yPose);
      } else {
        S.drawLockedCatSilhouette(ctxY, 'yaoguo', 14, 10, 3);
      }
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

      if (hit === 'feather_wand') {
        closeCatActionMenu();
        AudioFX.click();
        if (state.baoyuWandReady || (state.dayStats && !state.dayStats.wandOfferedToday)) {
          openFeatherConfirmModal();
        } else {
          showBubble('宝玉（伸个懒腰）：“今天刚抓完小鸟羽毛好过瘾呀，明天我们再玩逗猫棒吧~”', 392, 168, 'baoyu');
        }
      } else if (hit === 'huihui') {
        openCatActionMenu('huihui', 152, 102);
      } else if (hit === 'baoyu') {
        openCatActionMenu('baoyu', 386, 170);
      } else if (hit === 'duo') {
        openCatActionMenu('duo', 388, 160);
      } else if (hit === 'oven') {
        AudioFX.click();
        openOvenModal();
      } else if (hit === 'display') {
        closeCatActionMenu();
        AudioFX.click();
        switchTab('orders');
        showBubble(fmtLine('宝玉：“展示柜飘着麦香，{nick}快去看看窗边有没有咪友来点单吧~”'), 268, 146, 'baoyu');
      } else if (hit === 'dasangmen_tiegun') {
        closeCatActionMenu();
        AudioFX.cuddleChime();
        Scene.spawnParticle('heart', 192, 206, 6);
        showBubble(fmtLine('💞 大嗓门和铁棍正在地毯上亲昵贴贴，{nick}快看，两只猫猫好融洽呀！'), 196, 190, 'huihui');
      } else if (hit === 'headbonk') {
        closeCatActionMenu();
        AudioFX.cuddleChime();
        Scene.spawnParticle('heart', 188, 206, 6);
        showBubble(fmtLine('💞 大嗓门和瓜子正在头碰头贴贴，{nick}快看，呼噜声超大！'), 196, 192, 'huihui');
      } else if (hit === 'dasangmen_inside') {
        closeCatActionMenu();
        switchTab('orders');
        if (state.activeVisitor && state.activeVisitor.arguing) {
          AudioFX.shoutCat();
          showBubble(fmtLine('回回（炸毛）：“哼！{nick}快去右边「咪友」里把宝玉叫来劝架，这大嗓门吵死猫啦！”'), 214, 188, 'huihui');
        } else if (state.activeVisitor && state.activeVisitor.helping) {
          AudioFX.click();
          showBubble('大嗓门刚帮完忙，正骄傲地看着展示柜里的面包呢~', 192, 190, 'huihui');
        } else if (state.activeVisitor) {
          AudioFX.click();
          const w = S.PASTRIES[state.activeVisitor.wantedId];
          showBubble(`大嗓门蹲在店内地毯上大声点单：「${w ? w.name : '面包'} × ${state.activeVisitor.qty || 1}」！`, 192, 190, 'huihui');
        }
      } else if (hit === 'visitor_sanlai') {
        closeCatActionMenu();
        switchTab('orders');
        interactWithSanlai();
      } else if (hit === 'visitor_yaoguo') {
        closeCatActionMenu();
        switchTab('orders');
        interactWithYaoguo();
      } else if (hit === 'visitor') {
        closeCatActionMenu();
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
        closeCatActionMenu();
        AudioFX.bambooChime();
        Scene.triggerBambooGust(120);
        showBubble('叮咚~竹风铃在青竹林的微风里轻轻摇晃。', 132, 68, 'huihui');
      } else if (hit === 'bamboo') {
        // Click bamboo background to cycle through the 4 time-of-day states!
        cycleTimeOfDay(vx);
      } else {
        closeCatActionMenu();
      }
    });

    // Click fireplace baking prompt badge to open oven recipe modal
    if (ovenPromptBadge) {
      ovenPromptBadge.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.isBaking) return;
        AudioFX.click();
        openOvenModal();
      });
    }

    // Click Baoyu feather-wand prompt badge
    const wandPlayBadge = document.getElementById('wandPlayBadge');
    if (wandPlayBadge) {
      wandPlayBadge.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioFX.click();
        openFeatherConfirmModal();
      });
    }

    // Feather-Wand Confirm & Mini-Game buttons
    const btnStartFeather = document.getElementById('btnStartFeatherGame');
    if (btnStartFeather) btnStartFeather.addEventListener('click', startFeatherGame);
    const btnDeclineFeather = document.getElementById('btnDeclineFeatherGame');
    if (btnDeclineFeather) {
      btnDeclineFeather.addEventListener('click', () => {
        AudioFX.click();
        closeFeatherConfirmModal();
        showBubble('宝玉（乖巧收起逗猫棒）：“好哒~{nick}忙完想玩的时候点点我身边的逗猫棒就好啦~”'.replace('{nick}', getNick()), 392, 168, 'baoyu');
      });
    }
    const btnCloseFeatherRes = document.getElementById('btnCloseFeatherResult');
    if (btnCloseFeatherRes) {
      btnCloseFeatherRes.addEventListener('click', () => {
        AudioFX.click();
        document.getElementById('featherGameModal').classList.add('hidden');
      });
    }

    // Daily Summary Bill -> Next Day button
    const btnStartNextDay = document.getElementById('btnStartNextDay');
    if (btnStartNextDay) btnStartNextDay.addEventListener('click', startNextDay);

    // Dismiss floating cat action menu when clicking outside
    document.addEventListener('click', (e) => {
      if (
        catActionMenu &&
        !catActionMenu.classList.contains('hidden') &&
        !catActionMenu.contains(e.target) &&
        e.target !== canvas
      ) {
        closeCatActionMenu();
      }
    });

    // Fireplace Oven Recipe Modal events
    const ovenModal = document.getElementById('ovenRecipeModal');
    const btnCloseOven = document.getElementById('btnCloseOvenModal');
    if (btnCloseOven) {
      btnCloseOven.addEventListener('click', () => {
        AudioFX.click();
        closeOvenModal();
      });
    }
    if (ovenModal) {
      ovenModal.addEventListener('click', (e) => {
        if (e.target === ovenModal) closeOvenModal();
      });
    }

    // Cat Wardrobe Modal events
    const wardrobeModal = document.getElementById('wardrobeModal');
    const btnCloseWardrobe = document.getElementById('btnCloseWardrobeModal');
    if (btnCloseWardrobe) {
      btnCloseWardrobe.addEventListener('click', () => {
        AudioFX.click();
        closeWardrobeModal();
      });
    }
    if (wardrobeModal) {
      wardrobeModal.addEventListener('click', (e) => {
        if (e.target === wardrobeModal) closeWardrobeModal();
      });
    }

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
        showBubble(fmtLine('哼，{nick}总算进店啦？才、才不是特意等你来帮忙的呢，随便点点吧！'), 166, 116, 'huihui', { speaker: '回回' });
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
    document.getElementById('btnOvenPull').addEventListener('click', handleOvenPull);
    document.getElementById('btnFinishBake').addEventListener('click', finishBaking);
    document.getElementById('btnCancelBake').addEventListener('click', cancelBaking);

    // Character Design Sheet modal
    const modal = document.getElementById('characterModal');
    document.getElementById('btnCharacterSheet').addEventListener('click', () => {
      AudioFX.click();
      renderNeighborCardsMeta();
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
      if (e.key === 'Escape') {
        closeCatActionMenu();
        if (!modal.classList.contains('hidden')) modal.classList.add('hidden');
        closeOvenModal();
        closeWardrobeModal();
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
  let lastLoopMs = 0;

  function loop(nowMs) {
    const dt = lastLoopMs ? Math.min(0.05, (nowMs - lastLoopMs) / 1000) : 1 / 60;
    lastLoopMs = nowMs;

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
        // Slower, frame-rate independent oven slider speed (~44%/sec)
        activeBaking.ovenPos += activeBaking.ovenDir * (44 * dt);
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

    // Animate live Cat Preview inside Wardrobe Modal
    const wModal = document.getElementById('wardrobeModal');
    if (wModal && !wModal.classList.contains('hidden')) {
      const wc = document.getElementById('wardrobePreviewCanvas');
      if (wc) {
        const wctx = wc.getContext('2d');
        wctx.clearRect(0, 0, wc.width, wc.height);
        wctx.imageSmoothingEnabled = false;
        const blink = Math.floor(nowMs / 800) % 6 === 0;
        const target = wardrobeUI.targetCat;
        const eq = state.equipped[target] || {};
        if (target === 'huihui') {
          S.drawHuihui(wctx, 27, 14, 3, blink ? 'blink' : 'sit', {
            headAcc: eq.head,
            bodyAcc: eq.body
          });
        } else {
          S.drawBaoyu(wctx, 18, 22, 3, blink ? 'blink' : 'loaf', {
            headAcc: eq.head,
            bodyAcc: eq.body
          });
        }
      }
    }

    // Animate Baoyu inside Feather Confirm & Feather Arena modals
    const fConfirm = document.getElementById('featherConfirmModal');
    if (fConfirm && !fConfirm.classList.contains('hidden')) {
      const fc = document.getElementById('featherConfirmCanvas');
      if (fc) {
        const fctx = fc.getContext('2d');
        fctx.clearRect(0, 0, fc.width, fc.height);
        fctx.imageSmoothingEnabled = false;
        const eqB = state.equipped.baoyu || {};
        S.drawBaoyu(fctx, 18, 16, 2.5 | 0, Math.floor(nowMs / 400) % 2 === 0 ? 'happy' : 'loaf', { headAcc: eqB.head, bodyAcc: eqB.body });
        S.drawBirdFeather(fctx, 0, 102, 12 + Math.round(Math.sin(nowMs / 220) * 5), 2);
      }
    }
    const fGame = document.getElementById('featherGameModal');
    if (fGame && !fGame.classList.contains('hidden')) {
      const fb = document.getElementById('featherBaoyuCanvas');
      if (fb) {
        const bctx = fb.getContext('2d');
        bctx.clearRect(0, 0, fb.width, fb.height);
        bctx.imageSmoothingEnabled = false;
        const eqB = state.equipped.baoyu || {};
        const hop = Math.round(Math.abs(Math.sin(nowMs / 240)) * 4);
        S.drawBaoyu(bctx, 12, 18 - hop, 2, Math.floor(nowMs / 350) % 2 === 0 ? 'happy' : 'loaf', { headAcc: eqB.head, bodyAcc: eqB.body });
      }
    }

    renderCharacterSheetCanvases(nowMs);
    requestAnimationFrame(loop);
  }

  // Boot!
  function init() {
    updateTimeStatusTag();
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
    } else if (state.dayStats && state.dayStats.dayEnded) {
      openDaySummaryModal();
    } else {
      setTimeout(() => {
        showBubble(fmtLine('哼，{nick}又来啦？才、才不是特意等你一起烤面包的呢！'), 166, 116, 'huihui', { speaker: '回回' });
      }, 500);
    }

    requestAnimationFrame(loop);
  }

  init();
})();

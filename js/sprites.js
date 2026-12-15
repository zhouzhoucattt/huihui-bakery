// Hand-crafted pixel-art sprites for Huihui (回回), Baoyu (宝玉),
// Neighborhood Cats: Dasangmen (大嗓门), Guazi (瓜子), Tiegun (铁棍),
// Human College Students, custom pastries, and special interactive poses.
window.BakerySprites = (function () {
  const HUIHUI_PALETTE = [
    { name: '可可勾线', hex: '#3c2b21' },
    { name: '深棕狸纹', hex: '#583f2d' },
    { name: '暖褐底毛', hex: '#8b6545' },
    { name: '彩狸蜜橘', hex: '#d88b45' },
    { name: '奶油奶橘', hex: '#f1c184' },
    { name: '雪白围脖袜', hex: '#faf6ee' },
    { name: '橄榄绿瞳', hex: '#95b968' },
    { name: '蜜桃粉鼻', hex: '#e89b93' }
  ];

  const BAOYU_PALETTE = [
    { name: '栗棕勾线', hex: '#5d361b' },
    { name: '深橘虎斑', hex: '#c86823' },
    { name: '蜜橘主毛', hex: '#ea903d' },
    { name: '暖阳金橘', hex: '#f7b764' },
    { name: '奶油脖纹', hex: '#fdf6e6' },
    { name: '柔米阴影', hex: '#edd9b4' },
    { name: '琥珀金瞳', hex: '#d9a432' },
    { name: '浅粉鼻头', hex: '#ec9f90' }
  ];

  function drawMap(ctx, map, palette, x, y, s = 1, flipX = false) {
    const h = map.length;
    const w = map[0].length;
    for (let row = 0; row < h; row++) {
      const line = map[row];
      for (let col = 0; col < w; col++) {
        const ch = line[col];
        if (ch === '.' || ch === ' ') continue;
        const color = palette[ch];
        if (!color) continue;
        const drawCol = flipX ? w - 1 - col : col;
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x + drawCol * s), Math.round(y + row * s), s, s);
      }
    }
  }

  // Color palettes
  const HP = {
    'K': '#4b3318',
    'D': '#5c412d',
    'B': '#85654b',
    'L': '#b09070',
    'O': '#e69b57',
    'T': '#c8783a',
    'C': '#f6c88f',
    'n': '#d9bc9d',
    'W': '#ffffff',
    'w': '#f7efe5',
    'S': '#e3dac8',
    'G': '#486f2e',
    'g': '#96c75a',
    'E': '#2b1f18',
    'e': '#463428',
    'P': '#eb828d',
    'p': '#f8d8d4',
    'd': '#d29d96',
    'H': '#fffdf8',
    'h': '#ddd4c2',
    'M': '#63965e',
    'm': '#416c44',
    'R': '#f2a4a8',
    'Y': '#f5e6c8'
  };

  const BP = {
    'K': '#5d361b',
    'T': '#c86823',
    'O': '#ea903d',
    'L': '#f7b764',
    'C': '#fdf6e6',
    'S': '#ebd6b0',
    'A': '#d9a432',
    'a': '#f2cd6d',
    'E': '#332011',
    'U': '#b66122',
    'P': '#ec9f90',
    'W': '#ffffff',
    'M': '#63965e',
    'm': '#3f6b43',
    'R': '#f4a39c',
    'B': '#d98a3c'
  };

  // 大嗓门 Palette (cool dark grey-black mackerel tabby + white chest + tiny white nose dot + fierce 老吴猫 open mouth!)
  const DP = {
    'K': '#272a2e', // dark outline & bold black stripes
    'D': '#464b52', // charcoal tabby stripe
    'G': '#777e85', // silver-grey base fur
    'L': '#a2a9b0', // light grey highlight
    'W': '#faf9f5', // crisp white chest & nose smudge
    'S': '#dde0e2', // white shade
    'Y': '#c5d47a', // pale yellow-green sharp eyes
    'E': '#1c1e20', // pupil
    'N': '#574848', // dark nose
    'M': '#d9666e', // shouting open mouth red (老吴猫!)
    'T': '#fffdf8', // tiny fang
    'P': '#e09fa2', // inner ear
    'R': '#f2b8bc'  // subtle blush
  };

  // 瓜子 Palette (petite classic-swirl ash-grey/taupe tabby kitten + white chin & cream chest + pale yellow-green eyes!)
  const GP = {
    'K': '#2f2b26', // dark charcoal outline
    'D': '#4a433b', // bold charcoal-brown classic swirl & forehead M stripes
    'B': '#8a7f70', // warm ash-grey/taupe base tabby coat
    'L': '#aba090', // soft light grey-taupe highlight
    'C': '#e6decb', // warm cream-beige chest & chin fur
    'W': '#f8f4eb', // bright white chin & muzzle highlight
    'Y': '#c4cf6b', // bright pale yellow-green eyes
    'y': '#e5ed9f', // eye glint
    'E': '#211c17', // crisp pupil
    'P': '#d98c7c', // terracotta nose & inner ear
    'R': '#f2b4b8'  // subtle blush
  };

  // 铁棍 Palette (snow-white cat with asymmetric ginger bangs, pink nose, hazel eyes & fluffy ginger tail!)
  const TP = {
    'K': '#5c4d44', // soft warm grey-brown outline
    'W': '#fbf9f5', // pure snow-white fur
    'S': '#e3ded6', // soft fur shadow
    'O': '#de8f49', // ginger forehead bangs, back spot & fluffy tail
    'L': '#f2b879', // light ginger highlight
    'P': '#f09da6', // bright pink nose & inner ears
    'A': '#9c7c3e', // warm hazel-amber eyes
    'E': '#2c221b', // pupil
    'R': '#f5b2b8'  // blush
  };

  // 三来 Palette (Exact custom 17x22 orange-and-white tabby design: yellow-green eyes, symmetrical ginger mustache, snow-white chest & paws!)
  const SP = {
    'K': '#4b3318', // warm deep cocoa outline & closed eye
    'O': '#ed9f5b', // main warm ginger-orange
    'T': '#d17d3b', // deeper orange tabby shade
    'L': '#f8c88f', // light warm apricot highlight
    'M': '#e69553', // symmetrical ginger mustache flanks
    'm': '#f3be8e', // soft peach-apricot muzzle transition
    'c': '#fde5cc', // soft cream under-nose center
    'W': '#ffffff', // pure snow-white blaze, chest & paws
    'S': '#dde2e6', // cool-white belly & paw shadow
    'E': '#566620', // deep olive-green upper eye
    'G': '#a0b540', // bright yellow-green lower eye
    'P': '#e5807a', // rose-pink nose
    'p': '#fad9d5'  // pale pastel pink inner ear
  };

  // 腰果 Palette (Exact custom 17x14 middle-part orange-bangs snow-white cat face + sturdy white body & ringed orange tail!)
  const YP = {
    'K': '#4b3318', // warm deep cocoa outline & closed eye
    'O': '#f0a65f', // warm ginger-orange bangs & tail
    'T': '#d78541', // deeper orange tabby shade & tail rings
    'L': '#fad09a', // light warm apricot highlight
    'm': '#f7cfa8', // soft peach transition edge
    'f': '#f0b88a', // signature tiny ginger nose-side freckle!
    'W': '#ffffff', // pure snow-white face, chest & sturdy body
    'S': '#f4ece6', // soft warm-cream chin shadow
    's': '#dde2e6', // subtle cool shadow along legs/belly
    'p': '#fcdcd9', // pale pastel pink inner ear
    'd': '#dda49d', // warm rose inner-ear shadow
    'E': '#525e28', // deep olive-green upper eye
    'G': '#92a34c', // bright olive-green lower eye
    'P': '#eb808b', // rose-pink nose & paw pad
    'R': '#f7b2b8', // blush
    'M': '#e05252'  // anger mark when poked >3 times!
  };

  // Stardew Valley-style hue-shifted palette (warm brown skin outline, colored hair & cloth shading!)
  const UP = {
    'K': '#3b261e', // warm deep brown outline (never harsh pure black!)
    'O': '#8c5a42', // soft warm skin-edge outline (authentic Stardew face contour!)
    'F': '#fde0c2', // sunlit warm skin
    'f': '#e9b890', // soft peach skin shade / under-bangs shadow
    'P': '#f5a1a6', // gentle rosy blush
    'E': '#2c2420', // upper eye dark pixel (1x2 Stardew vertical eye)
    'e': '#5a7856', // hazel-green iris lower pixel
    'u': '#4c6794', // blue-slate iris lower pixel
    'v': '#6b4739', // warm brown iris lower pixel
    'w': '#fffdf8', // eye glint / crisp white tee
    // Hair tones (with hue-shifted highlights & deep roots)
    'H': '#2c2228', // deep raven/espresso hair (Sebastian / Abigail vibe)
    'h': '#4f3d4a', // cool highlight on dark hair
    'C': '#9e5330', // warm auburn/chestnut hair (Leah / Penny vibe)
    'c': '#cc7a47', // sunlit copper-chestnut highlight
    'A': '#634332', // warm cocoa brown hair (Harvey vibe)
    'a': '#8c6248', // cocoa hair highlight
    // Clothing tones (saturated cozy Stardew colors with shaded outlines)
    'W': '#fcf8ee', // cream shirt / collar
    'S': '#dcd3c0', // cream shade
    'R': '#d46874', // berry-rose cardigan
    'r': '#9e3f4d', // cardigan deep shade / seam
    'L': '#8e74bd', // lavender knit sweater
    'l': '#5e478a', // lavender shade / seam
    'G': '#5d9960', // forest-matcha hoodie/jacket
    'g': '#3b6b42', // green deep shade
    'B': '#5280b5', // denim blue jacket/hoodie
    'b': '#345882', // blue shade
    'Y': '#e6ad49', // honey-mustard sweater
    'y': '#b57b24', // mustard shade
    'T': '#4a3d36', // glasses frame / camera strap
    'D': '#e37682'  // hair ribbon / clip
  };

  // =========================================================================
  // HUIHUI (回回) — 30x30 Sitting Sprite with Exact Custom 17x14 鸳鸯脸!
  // Left orange-apricot / right deep brown tabby split, clear green eyes,
  // pink nose, pear-shaped sitting body, white chest bib & 4 white socks!
  // =========================================================================
  const HUIHUI_SIT_BASE = [
    '..............................',
    '.........KK......KK...........',
    '........KODK....KBDK..........',
    '........KpODKKKKDBpDK.........',
    '........KpdODOBDBdpDK.........',
    '........KOOTDODBDLBDBK........',
    '.......KOOOOTCDBLBDBDK........',
    '.......KOOTOOCDBLLBBDK........',
    '......KOTOOOOCDBLBDDDLK.......',
    '......OOOTOOCWDBBLLLBBK.......',
    '......KTOOOGCWDBGBDDDBL.......',
    '......COOOCgwPnngnLBBK........',
    '.......KOOCwWWWWnnLBDL........',
    '........KOCWWWWWWLLBK.........',
    '.........KKKKKKKKKKK..........',
    '.......KOBBKDDWWDDKBK.........',
    '......KOOOBBKKDDKKBBBK........',
    '......KOBBBBWWWWWWBBDK........',
    '.....KOOBDBBWWWWWWBBDDBK......',
    '.....KOBBDBBLWWWWLBBBDDBK.....',
    '.....KOBDBBKKWSSWKKBBDDBK.....',
    '.....KOBDBKBBKSSKBBKBDBBK.KK..',
    '.....KOBBBKDDKSSKDDKBBBBKKDK..',
    '......KOBBKBBKWWKBBKBBBKKBBK..',
    '......KWWWKDDKWWKDDKBBKWWKDK..',
    '.......KKKWWWWKKWWWWKKWWKKK...',
    '.........KWWSSKKSSWWK..KK.....',
    '..........KKKK..KKKK..........',
    '..............................',
    '..............................'
  ];

  const HUIHUI_SIT_BLINK = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 10) return '......KTOOOOCWDBBBDDDBL.......';
    if (i === 11) return '......COOOKKwPnnKKnLBK........';
    return row;
  });

  const HUIHUI_SIT_HAPPY = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 10) return '......KTOOOOCWDBBBDDDBL.......';
    if (i === 11) return '......COOOKKwPnnKKnLBK........';
    if (i === 12) return '.......KOORwWWWWnnRBDL........';
    return row;
  });

  // 委屈大眼版 (Exact custom 17x14 big glossy boba black eyes!)
  const HUIHUI_SIT_BOBA = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 10) return '......KTOOOECWDBEBDDDBL.......';
    if (i === 11) return '......COOOCewPnnenLBBK........';
    return row;
  });

  const HUIHUI_SIT_ANGRY = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 9)  return '......OOOTKKCWDBKKLLBBK.......';
    if (i === 10) return '......KTOOOGCWDBGBDDDBL.......';
    if (i === 12) return '.......KOOCwWRRRnnLBDL........';
    return row;
  });

  const HUIHUI_KNEAD_1 = [
    '..............................',
    '.........KK......KK...........',
    '........KODK....KBDK..........',
    '........KpODKKKKDBpDK.........',
    '........KpdODOBDBdpDK.........',
    '........KOOTDODBDLBDBK........',
    '.......KOOOOTCDBLBDBDK........',
    '.......KOOTOOCDBLLBBDK........',
    '......KOTOOOOCDBLBDDDLK.......',
    '......OOOTOOCWDBBLLLBBK.......',
    '......KTOOOGCWDBGBDDDBL.......',
    '......COOOCgwPnngnLBBK........',
    '.......KOORwWWWWnnRBDL........',
    '........KOCWWWWWWLLBK.........',
    '.........KKKKKKKKKKK..........',
    '.......KOBBKDDWWDDKBK.........',
    '......KOOOBBKKDDKKBBBK........',
    '......KOBBKKKKWWKKKKDK........',
    '.....KOOBKBBKWWWWKBBKDBK......',
    '.....KOBBKDDKWWWWKDDKDBK......',
    '.....KOBBKWWKYYYYKBBKDBK......',
    '......KBBKWWKYYYYKWWKBK.......',
    '.......KK.KKYYYYYYWWK.K.......',
    '.........KYYYYYYYYKK..........',
    '..........KKKKKKKK............',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................'
  ];

  const HUIHUI_KNEAD_2 = [
    '..............................',
    '.........KK......KK...........',
    '........KODK....KBDK..........',
    '........KpODKKKKDBpDK.........',
    '........KpdODOBDBdpDK.........',
    '........KOOTDODBDLBDBK........',
    '.......KOOOOTCDBLBDBDK........',
    '.......KOOTOOCDBLLBBDK........',
    '......KOTOOOOCDBLBDDDLK.......',
    '......OOOTOOCWDBBLLLBBK.......',
    '......KTOOOOCWDBBBDDDBL.......',
    '......COOOKKwPnnKKnLBK........',
    '.......KOORwWWWWnnRBDL........',
    '........KOCWWWWWWLLBK.........',
    '.........KKKKKKKKKKK..........',
    '.......KOBBKDDWWDDKBK.........',
    '......KOOOBBKKDDKKBBBK........',
    '......KOBBKKKKWWKKKKDK........',
    '.....KOOBKBBKWWWWKBBKDBK......',
    '.....KOBBKBBKYYYYKDDKDBK......',
    '.....KOBBKWWKYYYYKWWKDBK......',
    '......KBBKWWYYYYYYKK.BK.......',
    '.......KK.KKYYYYYYKK..K.......',
    '.........KYYYYYYYYK...........',
    '..........KKKKKKKK............',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................'
  ];

  const HUIHUI_WALK_1 = [
    '..............................',
    '........................KK....',
    '.....KK......KK........KDK....',
    '....KODK....KBDK.......KDK....',
    '....KpODKKKKDBpDK......KOBK...',
    '....KpdODOBDBdpDK......KDK....',
    '....KOOTDODBDLBDBK.....KOBK...',
    '...KOOOOTCDBLBDBDK....KBDK....',
    '...KOOTOOCDBLLBBDK....KOBK....',
    '..KOTOOOOCDBLBDDDLK..KBDK.....',
    '..KTOOOGCWDBGBDDDBL..KOBK.....',
    '..COOOCgwPnngnLBBK..KBDK......',
    '...KOOCwWWWWnnLBDL.KBDK.......',
    '....KOCWWWWWWLLBK.KOBK........',
    '.....KKKKKKKKKKKKKOBK.........',
    '......KBBKDDDBBDBBOOBK........',
    '.....KOBBBDBBDBBBBOOOBK.......',
    '.....KBBBBBDDBBBDBOOOBK.......',
    '.....KBBBWWBBBDBBBOOOBK.......',
    '......KKBWWBBBDBBBOOOBK.......',
    '.......KDDKBBBBBDBOODK........',
    '.......KBBK.KKKKKKOOK.........',
    '.......KDDK......KODK.........',
    '......KWWK.......KODK.........',
    '......KWWK........KWWK........',
    '.......KK..........KK.........',
    '..............................',
    '..............................',
    '..............................',
    '..............................'
  ];

  const HUIHUI_WALK_2 = HUIHUI_WALK_1.map((row, i) => {
    if (i === 22) return '........KDDK....KODK..........';
    if (i === 23) return '........KWWK....KODK..........';
    if (i === 24) return '.........WWK...KWWK...........';
    if (i === 25) return '..........KK....KK............';
    return row;
  });

  const CHEF_HAT = [
    '....KKKKKK....',
    '..KKHHHHHHKK..',
    '.KHHHHHHHHHHK.',
    '.KHHhHHHHhHHK.',
    '..KHHHHHHHHK..',
    '...KMMMMMMK...',
    '...KKKKKKKK...'
  ];

  // =========================================================================
  // BAOYU (宝玉) — 36x26 Perler-Style Warm Ginger Tabby Loaf
  // Tight 4px eye spacing, crisp 3 forehead stripes & 2 side cheek stripes,
  // clean pink nose ONLY, subtle blush, soft cream neck bib strictly below chin!
  // =========================================================================
  const BAOYU_LOAF_BASE = [
    '....................................',
    '....................................',
    '...KK........KK.....................',
    '..KOTK......KTOK....................',
    '..KOPKKKKKKKKPOK....................',
    '.KOOTOLTOLTOLTOOK...................',
    '.KOOOTOLTOLTOOOOK...................',
    'KTOOOOOOOOOOOOOOTK..................',
    '.KOOOOOOOOOOOOOOKKKKKKKK............',
    'KTOOOAEOOOOEAOOOTKOOOTOOOKK.........',
    'KOOOOaEOPPOEaOOOOKOTOOOTOOOK........',
    '.KOOROOOOOOOOROOKOOOTOOOTOOOK.......',
    '..KKOOOOOOOOOOKKOTOOOTOOOTOOOK......',
    '....KKOOOOOOKKOOOTOOOTOOOOOOK.......',
    '.....KCCCCCCOOOTOOOTOOOTOOOOOK......',
    '....KOOCCCCCCOOOTOOOTOOOTOOOOK......',
    '....KOOTCCCCCOOOTOOOTOOOTOOOOK......',
    '....KOOOSCCCSOOOOOTOOOTOOOOOOK......',
    '....KOOTOOSSOOOOOOTOOOTOOOOOOK......',
    '....KOOOLOOOOOOOKKKKKKKOOOOOOK......',
    '...KOTOLOKOOOKOLKOTOLTOKOOOOOK......',
    '...KOOLOOKOOOKOOLKOOOLOKOOOOOK......',
    '...KOOOOOK...KOOOKKKKKKKKKKKK.......',
    '....KKKKK.....KKKK..................',
    '....................................',
    '....................................'
  ];

  const BAOYU_LOAF_BLINK = BAOYU_LOAF_BASE.map((row, i) => {
    if (i === 9)  return 'KTOOOOOOOOOOOOOOTKOOOTOOOKK.........';
    if (i === 10) return 'KOOOOKKOPPOKKOOOOKOTOOOTOOOK........';
    return row;
  });

  const BAOYU_LOAF_HAPPY = BAOYU_LOAF_BASE.map((row, i) => {
    if (i === 9)  return 'KTOOOKKOOOOKKOOOTKOOOTOOOKK.........';
    if (i === 10) return 'KOOOROOOPPOOOROOOKOTOOOTOOOK........';
    return row;
  });

  // Dynamic eating poses: happy squinted eyes, warm blush & munching bread — NO 2-pixel mouth dots!
  const BAOYU_EAT_1 = BAOYU_LOAF_HAPPY.map((row, i) => {
    if (i === 10) return 'KOOOROOOPPOOOROOOKOTOOOTOOOK........';
    if (i === 11) return '.KOOROOOOOOOOROOKOOOTOOOTOOOK.......';
    if (i === 20) return '...KOTOLOKBBBKKOLKOTOLTOKOOOOOK.....';
    if (i === 21) return '...KOOLOOBBBBBOOLKOOOLOKOOOOOK......';
    if (i === 22) return '...KOOOOOKBBBBKOOKKKKKKKKKKKK.......';
    return row;
  });

  const BAOYU_EAT_2 = BAOYU_LOAF_HAPPY.map((row, i) => {
    if (i === 9)  return 'KTOOOKKOOOOKKOOOTKOOOTOOOKK.........';
    if (i === 10) return 'KOOOROOOPPOOOROOOKOTOOOTOOOK........';
    if (i === 11) return '.KOOOOOOOOOOOOOOKOOOTOOOTOOOK.......';
    if (i === 20) return '...KOTOLOKBBKKOLKOTOLTOKOOOOOK......';
    if (i === 21) return '...KOOLOOBBBKOOLKOOOLOKOOOOOK.......';
    if (i === 22) return '...KOOOOOKKKKOOOKKKKKKKKKKKKK.......';
    return row;
  });

  const BAOYU_WALK_1 = [
    '....................................',
    '.............................KK.....',
    '...KK........KK.............KOTK....',
    '..KOTK......KTOK...........KOOLK....',
    '..KOPKKKKKKKKPOK..........KOTOK.....',
    '.KOOTOLTOLTOLTOOK........KOOLK......',
    '.KOOOTOLTOLTOOOOK.......KOTOK.......',
    'KTOOOOOOOOOOOOOOTK.....KOOLK........',
    '.KOOOOOOOOOOOOOOK.....KOTOK.........',
    'KTOOOAEOOOOEAOOOTKKKKKKOOK..........',
    'KOOOOaEOPPOEaOOOOKOTOOOTOOK.........',
    '.KOOROOOOOOOOROOKOOOTOOOOOK.........',
    '..KKOOOOOOOOOOKKOTOOOTOOOK..........',
    '....KKOOOOOOKKOOOTOOOOOOK...........',
    '.....KCCCCCOOOOTOOOTOOOOK...........',
    '.....KOCCCCCOOOOTOOOTOOOOK..........',
    '.....KOOSCCSOOOOTOOOTOOOOK..........',
    '......KOOLOOOOOOOOTOOOOOK...........',
    '......KOTOKKKKKKKKKOTOOOK...........',
    '......KOOLK.......KOOLK.............',
    '......KOTOK.......KOTOK.............',
    '......KOOLK........KOOLK............',
    '.......KKK..........KKK.............',
    '....................................',
    '....................................',
    '....................................'
  ];

  const BAOYU_WALK_2 = BAOYU_WALK_1.map((row, i) => {
    if (i === 19) return '.......KOOLK.....KOOLK..............';
    if (i === 20) return '.......KOTOK.....KOTOK..............';
    if (i === 21) return '........KOOLK...KOOLK...............';
    if (i === 22) return '.........KKK.....KKK................';
    return row;
  });

  const BAOYU_BANDANA = [
    '..KKKKKKKKKK..',
    '.KMMMMMMMMMMK.',
    '..KMMmMMmMMK..',
    '...KMMMMMMK...',
    '....KMMMMK....',
    '.....KKKK.....'
  ];

  const BAMBOO_LEAF_TINY = [
    '....KK..',
    '..KKMMK.',
    '.KMMmMK.',
    'KKmmmK..',
    '.KKKK...'
  ];

  // =========================================================================
  // NEIGHBORHOOD CAT 1: 大嗓门 (Dasangmen) — 26x26 Perler-Style Silver Tabby + White Bib
  // Tight 4px eye gap, crisp forehead M stripes & cheek stripes!
  // =========================================================================
  const DASANGMEN_IDLE = [
    '..........................',
    '..........................',
    '..........................',
    '.....KK......KK...........',
    '....KDK......KDK..........',
    '....KDPKKKKKKPDK..........',
    '...KGGDGDGGDGDGGK.........',
    '...KGGGDGGGGDGGGK.........',
    '..KDGGGGGGGGGGGGDK........',
    '...KGGGGGGGGGGGGK.........',
    '..KDGGYEGGGGEYGGDK........',
    '..KGGGYEWNNWEYGGGK........',
    '...KGRGWWWWWWGRGK.........',
    '....KKGGWWWWGGKK..........',
    '....KGGGWWWWGGGK..........',
    '....KGGGWWWWGGGK..........',
    '...KGGDGWWWWGDGGK.........',
    '...KGGGGWWWWGGGGK.........',
    '...KGGDGGWWGGDGGK.........',
    '...KGGGGGWWGGGGGK.........',
    '....KGGDGKKGDGGK..........',
    '....KGGKG..GKGGK..........',
    '....KGGKG..GKGGK..........',
    '.....KKKK..KKKK...........',
    '..........................',
    '..........................'
  ];

  // 老吴猫-inspired shouting / arguing pose with crisp tabby stripes & tight eyes
  const DASANGMEN_SHOUT = [
    '..........................',
    '..........................',
    '..........................',
    '....KK........KK..........',
    '....KDK......KDK..........',
    '....KDPKKKKKKPDK..........',
    '...KGGDGDGGDGDGGK.........',
    '...KGGKKGGGGKKGGK.........',
    '..KDGGYKGGGGKYGGDK........',
    '...KGGYEWNNWEYGGK.........',
    '..KDGGWKKKKKKWGGDK........',
    '..KGGKTMTTMTKGGGGK........',
    '...KGGKMMMMMMKGGK.........',
    '....KKKMMMMMMKKK..........',
    '....KGGGWWWWGGGK..........',
    '....KGGGWWWWGGGK..........',
    '...KGGDGWWWWGDGGK.........',
    '...KGGGGWWWWGGGGK.........',
    '...KGGDGGWWGGDGGK.........',
    '...KGGGGGWWGGGGGK.........',
    '....KGGDGKKGDGGK..........',
    '....KGGKG..GKGGK..........',
    '....KGGKG..GKGGK..........',
    '.....KKKK..KKKK...........',
    '..........................',
    '..........................'
  ];

  const DASANGMEN_HAPPY = DASANGMEN_IDLE.map((row, i) => {
    if (i === 10) return '..KDGGKKGGGGKKGGDK........';
    if (i === 11) return '..KGRGGGWNNWGGGRGK........';
    return row;
  });

  // =========================================================================
  // NEIGHBORHOOD CAT 2: 瓜子 (Guazi) — 24x24 Confirmed Variant C!
  // Side-sitting petite ash-grey classic marble-swirl tabby kitten (real photos!)
  // =========================================================================
  const GUAZI_IDLE = [
    '........................',
    '........................',
    '....KK......KK..........',
    '...KDK......KDK.........',
    '...KBPKKKKKKPBK.........',
    '...KBDBDBBDBDBK.........',
    '..KDBBBBBBBBBBDK........',
    '...KBBBBBBBBBBK.........',
    '..KDBBEBBBBEBBDK........',
    '..KBBBYBPPBYBBBK........',
    '...KBRBWWWWBRBK.........',
    '....KKCCCCCCKKKK........',
    '...KDBDCCCCDBDDDK.......',
    '...KBBCCCCBBDBBBDK......',
    '...KBBCCBBBDBBBBDK......',
    '...KDBBBBBBBDDDBDK......',
    '....KDBBBBBBDBBBDK......',
    '....KDKB..KBBBBBDKKKK...',
    '....KBDK..KDBBBBBDBDK...',
    '....KCCK..KCCKKKKKKK....',
    '.....KK....KK...........',
    '........................',
    '........................',
    '........................'
  ];

  const GUAZI_HAPPY = GUAZI_IDLE.map((row, i) => {
    if (i === 8) return '..KDBBKBBBBKBBDK........';
    if (i === 9) return '..KBBRBBPPBBRBBK........';
    return row;
  });

  const GUAZI_KNEAD_1 = GUAZI_HAPPY.map((row, i) => {
    if (i === 17) return '....KDKBWWKBBBBBDKKKK...';
    if (i === 18) return '....KCCWWWWBBBBBBDBDK...';
    if (i === 19) return '.....KWWWWWWKKKKKKKK....';
    if (i === 20) return '......KKKKKK............';
    return row;
  });

  const GUAZI_KNEAD_2 = GUAZI_IDLE.map((row, i) => {
    if (i === 17) return '....KDWWWWKBBBBBDKKKK...';
    if (i === 18) return '....KCCWWWWBBBBBBDBDK...';
    if (i === 19) return '.....KWWWWWWKKKKKKKK....';
    if (i === 20) return '......KKKKKK............';
    return row;
  });

  // =========================================================================
  // NEIGHBORHOOD CAT 3: 铁棍 (Tiegun) — 26x26 Perler-Style Snow-White Cat
  // =========================================================================
  const TIEGUN_IDLE = [
    '..........................',
    '..........................',
    '.....KK......KK...........',
    '....KWK......KWK..........',
    '....KWPKKKKKKPWK..........',
    '...KWWOOOWWWWOOWK.........',
    '...KWWOOOWWWWWWWK.........',
    '..KWWWOOOWWWWWWWWK........',
    '...KWWWWWWWWWWWWK.........',
    '..KWWWAEWWWWEAWWWK........',
    '..KWWWAEWPPWEAWWWK........',
    '...KWWRWWWWWWRWWK.........',
    '....KKWWWWWWWWKK..........',
    '....KWWWWSSWWWWK......KK..',
    '...KWWWWWSSWWWWWK....KOLK.',
    '...KWWWWWWWWWWWWK...KOOLK.',
    '...KWWWWWWWWWWWWK..KOOOK..',
    '...KWWWWWWWWWWWWK.KOOLK...',
    '....KWWKWWWWKWWKKOOOK.....',
    '....KOOKWWWWKWWKKK........',
    '....KWWK....KWWK..........',
    '.....KK......KK...........',
    '..........................',
    '..........................',
    '..........................',
    '..........................'
  ];

  // =========================================================================
  // NEIGHBORHOOD CAT 4: 三来 (Sanlai) — 26x26 (Centered Exact 17x22 Custom Design!)
  // =========================================================================
  const SANLAI_IDLE = [
    '..........................',
    '..........................',
    '.......KK......KK.........',
    '......KLOK....KOLK........',
    '......KpOTKKKKTOpTK.......',
    '......KpPOTOOTOPpTK.......',
    '......KTOOTOOOTOOOTK......',
    '.....KOOLOTOOOTOLOTK......',
    '.....KOOOOOTOTOOOOTK......',
    '....KOTOOOOWOOOOOTOTK.....',
    '....LOOOOOmWWmOOOOOTK.....',
    '....KTOOOEWWWWEOOTOOW.....',
    '....WOOmWGMPMWGWmOWK......',
    '.....KWWWWmcmWWWWWWK......',
    '......KWWWWWWWWWWWK.......',
    '.......KKWWWWWWKKK........',
    '.......KOWWWWWWOOTK.......',
    '.......KTWSWSWWOTOTK......',
    '.......KOWSSWWWOTKOK......',
    '.......KSWWSSWWOTKTLK.....',
    '........KSWWSWWTKTOWK.....',
    '........KSWWKWWTKSWWK.....',
    '.........KSSKSSKSWWK......',
    '..........KKKKKKKKK.......',
    '..........................',
    '..........................'
  ];

  // 俏皮眨眼版 (Wink + lively 1px bounce!)
  const SANLAI_BOUNCE = [
    '..........................',
    '.......KK......KK.........',
    '......KLOK....KOLK........',
    '......KpOTKKKKTOpTK.......',
    '......KpPOTOOTOPpTK.......',
    '......KTOOTOOOTOOOTK......',
    '.....KOOLOTOOOTOLOTK......',
    '.....KOOOOOTOTOOOOTK......',
    '....KOTOOOOWOOOOOTOTK.....',
    '....LOOOOOmWWmOOOOOTK.....',
    '....KTOOOWWWWWEOOTOOW.....',
    '....WOOmKKMPMWGWmOWK......',
    '.....KWWWWmcmWWWWWWK......',
    '......KWWWWWWWWWWWK.......',
    '.......KKWWWWWWKKK........',
    '.......KOWWWWWWOOTK.......',
    '.......KTWSWSWWOTOTK......',
    '.......KOWSSWWWOTKOK......',
    '.......KSWWSSWWOTKTLK.....',
    '........KSWWSWWTKTOWK.....',
    '........KSWWKWWTKSWWK.....',
    '.........KSSKSSKSWWK......',
    '..........KKKKKKKKK.......',
    '..........................',
    '..........................',
    '..........................'
  ];

  // 惬意眯眼版 (打盹 / Sleep)
  const SANLAI_SLEEP = SANLAI_IDLE.map((row, i) => {
    if (i === 11) return '....KTOOOWWWWWOOOTOOW.....';
    if (i === 12) return '....WOOmKKMPMWKKmOWK......';
    return row;
  });

  // =========================================================================
  // NEIGHBORHOOD CAT 5: 腰果 (Yaoguo) — 26x26 Confirmed Pose A + Exact 17x14 Custom Face!
  // Loves cuddling humans (1-3 clicks -> sunbathing squint!), slaps on >3 clicks!
  // =========================================================================
  const YAOGUO_IDLE = [
    '..........................',
    '......KK......KK..........',
    '.....KLOK....KOLK.........',
    '.....KpOTKKKKTOpTK........',
    '.....KpdOTWmTOdpTK........',
    '.....KOOTOWWOTOOOTK.......',
    '....KOLOOmWWmTOLOTK.......',
    '....KOOTOmWWmOTOOTK.......',
    '...KOTOOmWWWWmOOTOTK......',
    '...mOOTOmWWWWmOOOOTK......',
    '...KOOmWEWWWWEmOTOmW......',
    '...WWWWWGWPfWGWWWWK.......',
    '....KWWWWWSWWWWWWWK.......',
    '.....KWWWWWWWWWWWK........',
    '....KKWWWWWWWWWWWKK.......',
    '...KWWWWWWWWWWWWWWWK......',
    '...KWWWWWWWWWWWWWWWK......',
    '...KWWWWWWWWWWWWWWsK......',
    '...KWWWWWWWWWWWWWWsK..KK..',
    '...KWWWWWssssWWWWWsK.KOOK.',
    '...KWWWWKWWWWKWWWWsKKOLTK.',
    '...KWWWWKWWWWKWWWOOOKOTOK.',
    '....KWWWKWWWWKWWWOOOKOLK..',
    '....KWWWKWWWWKWWWWKKKKK...',
    '.....KKK..KKK..KKKK.......',
    '..........................'
  ];

  // 晒太阳眯眼版 (Exact custom sunbathing squint face!)
  const YAOGUO_HAPPY = YAOGUO_IDLE.map((row, i) => {
    if (i === 10) return '...KOOmWWWWWWWmOTOmW......';
    if (i === 11) return '...WWWWKKWPfWKKWWWK.......';
    if (i === 12) return '....KWWWRWSWRWWWWWK.......';
    return row;
  });

  // 连续点超过三次举爪打人版 (Furrowed brows + red anger mark + raised paw with pink toe beans!)
  const YAOGUO_SLAP = [
    '...................MM.....',
    '......KK......KK..M..M....',
    '.....KLOK....KOLK..MM.....',
    '.....KpOTKKKKTOpTK........',
    '.....KpdOTWmTOdpTK........',
    '.....KOOTOWWOTOOOTK.......',
    '....KOLOOmWWmTOLOTK.......',
    '....KOOTOmWWmOTOOTK.......',
    '...KOTOOmWWWWmOOTOTK......',
    '...mOOTOmWWWWmOOOOTK......',
    '...KOOmKKWWWWKKOTOmW......',
    '...WWWWWGWPfWGWWWWK...KK..',
    '....KWWWWWSWWWWWWWK..KPPK.',
    '.....KWWWWWWWWWWWK..KWPPK.',
    '....KKWWWWWWWWWWWKK.KWWWK.',
    '...KWWWWWWWWWWWWWWWKKWWK..',
    '...KWWWWWWWWWWWWWWWWWWK...',
    '...KWWWWWWWWWWWWWWsKKK....',
    '...KWWWWWWWWWWWWWWsK..KK..',
    '...KWWWWWssssWWWWWsK.KOOK.',
    '...KWWWWKWWWWKWWWWsKKOLTK.',
    '...KWWWWKWWWWKWWWOOOKOTOK.',
    '....KWWWKWWWWKWWWOOOKOLK..',
    '....KWWWKWWWWKWWWWKKKKK...',
    '.....KKK..KKK..KKKK.......',
    '..........................'
  ];

  // =========================================================================
  // SPECIAL DUO SPRITE: 三来 × 腰果 同框贴贴团子 (50x30 — Exact Custom Snuggled Double-Loaf!)
  // Left: petite orange-and-white Sanlai curled with striped tail; Right: chubby snow-white Yaoguo!
  // =========================================================================
  const SANLAI_YAOGUO_DUO_PALETTE = {
    'K': '#4b3318',
    'W': '#ffffff',
    'S': '#f8f2ea',
    's': '#dce2e6',
    'O': '#eea25c',
    'T': '#d3803d',
    'L': '#f9cc94',
    'm': '#f5c79b',
    'M': '#e69553',
    'f': '#f0b88a',
    'c': '#fde5cc',
    'P': '#e88082',
    'p': '#fbdad7',
    'd': '#dba199',
    'R': '#f7b2b8',
    'A': '#e05252'
  };

  const SANLAI_YAOGUO_DUO_BASE = [
    '..................................................',
    '..................................................',
    '..................................................',
    '...........................KKKKKKKKKKKK...........',
    '........................KKKWWWWWWWWWWWWKKK........',
    '......................KKWWWWWWWWWWWWWWWWWWKK......',
    '.....................KWWWWWWWWWWWWWWWWWWWWWWK.....',
    '................KK..KWWWKKWWWWWWWWKKWWWWWWKKWK....',
    '...........KKKKKLOKKKKKKOLKWWWWWWKLOKWWWWKOLKWK...',
    '........KKKOOTTKpOTKKKKTOpTKWWWWWKpOTKKKKTOpTKK...',
    '......KKOOLLTOOKpdOTOOTOdpTKWWWWWKpdOTWmTOdpTKWK..',
    '.....KOOTTOOOOOKTOOTOOOTOOOTKWWWWKOOTOWWOTOOOTKK..',
    '....KOOOTOOOOOKOOLOTOOOTOLOOKWWWKOLOOmWWmTOLOTKK..',
    '...KOOTTOOOOOOKOOOOOTOTOOOOTKWWWKOOTOmWWmOTOOTKK..',
    '...KOOTOOOOOOKOTOOOOWOOOOOTOTKWKOTOOmWWWWmOOTOTK..',
    '..KOOTTOOOOOOLOOOOOmWWmOOOOOTKKmOOTOmWWWWmOOOOTK..',
    '..KOOTOOOOOOTKTOOOmWWWWmOOTOOWsKOOmWWWWWWWmOTOmW..',
    '..KOOTTOOOOOOWOOmKKMPMWKKmOWKWWsKWWKKWPfWKKWWWK...',
    '..KOOTOOOOOOTTKWWWWmcmWWWWWWWWWWsKWWWWSWWWWWWWW...',
    '..KOOTTOOOOOOOOKWWWWWWWWWWWKsWWWWsKWWWWWWWWWWK....',
    '..KOOOTOOOOOOOOWKKWWWWWWKKKWWWWWWWsKWWWWWWKKK.....',
    '...KTOOOTOOOOOOWWWWWWWssWWWWWWWWWWWKsWWSSK........',
    '...KOTOOTTOOssWWWWWWWWsWWWWWWWWWWSSKSSSW..........',
    '....KOTTTOOKKssWWsWWWWWKKKKKKKKK.KKKKKKK..........',
    '....KTOOTTOOSKKWWWWWWWK...........................',
    '.....KOOTTOOSSOOKWWSSK............................',
    '......KKKTTOOSSOOKKKK.............................',
    '.........KOOTTSSSKK...............................',
    '..........KKKKKKKK................................',
    '..................................................'
  ];

  const SANLAI_YAOGUO_DUO_HAPPY = SANLAI_YAOGUO_DUO_BASE.map((row, i) => {
    if (i === 18) return '..KOOTOOOOOOTTKWWWRmcmRWWWWWWWWWsKWWRWSWRWWWWWW...';
    return row;
  });

  const SANLAI_YAOGUO_DUO_SLAP = SANLAI_YAOGUO_DUO_BASE.map((row, i) => {
    if (i === 1)  return '.........................................AA.......';
    if (i === 2)  return '........................................A..A......';
    if (i === 3)  return '...........................KKKKKKKKKKKK..AA.......';
    if (i === 16) return '..KOOTOOOOOOTKTOOOmWWWWmOOTOOWsKOOmKKWWWKKmOTOmW..';
    return row;
  });

  function drawSanlaiYaoguoDuo(ctx, x, y, s = 2, yPose = 'idle', sPose = 'idle', flipX = false) {
    const map = yPose === 'slap' ? SANLAI_YAOGUO_DUO_SLAP : yPose === 'happy' ? SANLAI_YAOGUO_DUO_HAPPY : SANLAI_YAOGUO_DUO_BASE;
    drawMap(ctx, map, SANLAI_YAOGUO_DUO_PALETTE, x, y, s, flipX);
  }

  // =========================================================================
  // SPECIAL INTERACTION SPRITE: 大嗓门 × 瓜子 头碰头 (Head-Bonk!)
  // =========================================================================
  function drawDasangmenGuaziHeadbonk(ctx, x, y, s = 2, tSec = 0) {
    const lean = Math.round(Math.sin(tSec * 5) * 1.5);
    // Dasangmen on the left leaning right toward Guazi
    drawMap(ctx, DASANGMEN_HAPPY, DP, x + lean * s, y, s, false);
    // Petite Guazi on the right leaning left to touch foreheads!
    drawMap(ctx, GUAZI_HAPPY, GP, x + (22 - lean) * s, y + 2 * s, s, true);
    // Cute pixel sparkle/heart right where their foreheads meet!
    const hx = x + 21 * s;
    const hy = y + (3 + Math.round(Math.sin(tSec * 6))) * s;
    ctx.fillStyle = '#e87683';
    ctx.fillRect(hx, hy, 2 * s, 2 * s);
    ctx.fillRect(hx + 3 * s, hy, 2 * s, 2 * s);
    ctx.fillRect(hx, hy + 1 * s, 5 * s, 2 * s);
    ctx.fillRect(hx + 1 * s, hy + 3 * s, 3 * s, 1 * s);
    ctx.fillRect(hx + 2 * s, hy + 4 * s, 1 * s, 1 * s);
  }

  // SPECIAL INTERACTION SPRITE: 大嗓门 × 铁棍 地毯贴贴 (Indoor Rug Cuddle!)
  function drawDasangmenTiegunCuddle(ctx, x, y, s = 2, tSec = 0) {
    const lean = Math.round(Math.sin(tSec * 4.5) * 1.5);
    drawMap(ctx, DASANGMEN_HAPPY, DP, x + lean * s, y, s, false);
    drawMap(ctx, TIEGUN_IDLE, TP, x + (22 - lean) * s, y, s, true);
    const hx = x + 21 * s;
    const hy = y + (2 + Math.round(Math.sin(tSec * 5.5))) * s;
    ctx.fillStyle = '#e87683';
    ctx.fillRect(hx, hy, 2 * s, 2 * s);
    ctx.fillRect(hx + 3 * s, hy, 2 * s, 2 * s);
    ctx.fillRect(hx, hy + 1 * s, 5 * s, 2 * s);
    ctx.fillRect(hx + 1 * s, hy + 3 * s, 3 * s, 1 * s);
    ctx.fillRect(hx + 2 * s, hy + 4 * s, 1 * s, 1 * s);
  }

  // =========================================================================
  // AUTHENTIC STARDEW VALLEY-STYLE HUMAN CHARACTERS (18x28 classic 16-bit style!)
  // Signature Stardew traits:
  // - Soft hue-shifted outlines (warm brown 'O' around face, colored cloth shadows)
  // - Lush layered bangs & framing hair with specular highlights
  // - Iconic 1x2 vertical Stardew eyes (dark upper 'E' + colored iris lower 'e'/'u'/'v')
  // - Clean, soft expression (gentle rosy blush 'P', no blocky mouth bar)
  // - Classic Stardew sleeved upper torso with shaded arm seams & cozy campus layers!
  // =========================================================================

  // Girl 1: 阿柠 (Leah/Penny inspired — flowing warm auburn hair, side-swept bangs, rose cardigan + cream tee)
  const STUDENT_GIRL_1 = [
    '..................',
    '.....KKKKKKKK.....',
    '...KKCCccCCCCKK...',
    '..KCCccCCCCCCccK..',
    '..KCCCCCCCCCCCCK..',
    '..KCCcCffffCcCCK..',
    '..KCCFFFFFFFFCCK..',
    '..KCCFEFFFFEFCCK..',
    '..KCCFeFFFFeFCCK..',
    '..KCCFPFFFFPFCCK..',
    '..KCCCfFFFFfCCCK..',
    '..KCCCOOffOOCcCK..',
    '..KCCrRWWWWWRrCK..',
    '..KCrRRWSSWRRrCK..',
    '..KCrRRWWWWWRrCK..',
    '..KCrRrWWWWWrRrK..',
    '..KCrRrWWWWWrRrK..',
    '...KrRrWWWWWrRr...',
    '...KrRrWSSWWrRr...',
    '...KrRrWWWWWrRr...',
    '...KrRrWWWWWrRr...',
    '...KFRrWWWWWrRF...',
    '...KOrRRRRRRrOK...',
    '....KrrrrrrrrK....',
    '....KBBBBBBBBK....',
    '....KbBBBBBBbK....',
    '....KKKKKKKKKK....',
    '..................'
  ];

  // Girl 2: 晓月 (Penny-inspired bob with pink hairclip, soft lavender knit + camera strap)
  const STUDENT_GIRL_2 = [
    '..................',
    '.....KKKKKKKK.....',
    '...KKAAaaAAAAKK...',
    '..KAAaaAADDAAaaK..',
    '..KAAAAAAAAAAAAK..',
    '..KAAaAffffAaAAK..',
    '..KAAFFFFFFFFAAK..',
    '..KAAFEFFFFEFAAK..',
    '..KAAFvFFFFvFAAK..',
    '..KAAFPFFFFPFAAK..',
    '...KAAfFFFFfAAK...',
    '....KKOOffOOKK....',
    '....KlLWWWWWLlK...',
    '...KlLTLLLLLTLlK..',
    '...KlLTLLLLLTLlK..',
    '...KlLlTLLLTlLlK..',
    '...KlLlLTTTLlLlK..',
    '...KlLlLLTLLlLlK..',
    '...KlLlLLTLLlLlK..',
    '...KlLlLLLLLlLlK..',
    '...KlLlLLLLLlLlK..',
    '...KFLlLLLLLlLFK..',
    '...KOlLLLLLLlOK...',
    '....KllllllllK....',
    '....KBBBBBBBBK....',
    '....KbBBBBBBbK....',
    '....KKKKKKKKKK....',
    '..................'
  ];

  // Girl 3: 小苏 (Abigail/Maru vibe — cute dark hair with berry ribbon bun, matcha hoodie + white strings)
  const STUDENT_GIRL_3 = [
    '......KKKKKK......',
    '.....KHHDDHHK.....',
    '...KKHHhhHHHHKK...',
    '..KHHhhHHHHHHhhK..',
    '..KHHHHHHHHHHHHK..',
    '..KHHhHffffHhHHK..',
    '..KHHFFFFFFFFHHK..',
    '..KHHFEFFFFEFHHK..',
    '..KHHFvFFFFvFHHK..',
    '..KHHFPFFFFPFHHK..',
    '...KHHfFFFFfHHK...',
    '....KKOOffOOKK....',
    '....KgGGGGGGGgK...',
    '...KgGGWGGWGGGgK..',
    '...KgGGWGGWGGGgK..',
    '...KgGgWGGWGgGgK..',
    '...KgGgWGGWGgGgK..',
    '...KgGgGGGGgGgGK..',
    '...KgGgGGGGgGgGK..',
    '...KgGgGGGGgGgGK..',
    '...KgGgGGGGgGgGK..',
    '...KFGgGGGGgGFGK..',
    '...KOgGGGGGGgOK...',
    '....KggggggggK....',
    '....KBBBBBBBBK....',
    '....KbBBBBBBbK....',
    '....KKKKKKKKKK....',
    '..................'
  ];

  // Boy 1: 小陈 (Sebastian-inspired swept dark bangs, denim blue hoodie + white drawstrings)
  const STUDENT_BOY_1 = [
    '..................',
    '.....KKKKKKKK.....',
    '...KKHHhhHHHHKK...',
    '..KHHhhHHHHHHhhK..',
    '..KHHHHHHHHHHHHK..',
    '..KHHHfHffHfHHHK..',
    '..KHHFFFFFFFFHHK..',
    '..KHOFEFFFFEFOHK..',
    '..KHOFuFFFFuFOHK..',
    '...KOFfFFFFfFOK...',
    '...KOOOfFFfOOOK...',
    '.....KOOffOOK.....',
    '....KbBBBBBBBbK...',
    '...KbBBWBBWBBBbK..',
    '...KbBBWBBWBBBbK..',
    '...KbBbWBBWBbBbK..',
    '...KbBbWBBWBbBbK..',
    '...KbBbBBBBbBbBK..',
    '...KbBbBBBBbBbBK..',
    '...KbBbBBBBbBbBK..',
    '...KbBbBBBBbBbBK..',
    '...KFBbBBBBbBFBK..',
    '...KObBBBBBBbOK...',
    '....KbbbbbbbbK....',
    '....KHHHHHHHHK....',
    '....KhHHHHHHhK....',
    '....KKKKKKKKKK....',
    '..................'
  ];

  // Boy 2: 小林 (Harvey-inspired neat brown hair, thin Stardew glasses, matcha jacket over white tee)
  const STUDENT_BOY_2 = [
    '..................',
    '.....KKKKKKKK.....',
    '...KKAAaaAAAAKK...',
    '..KAAaaAAAAAAaaK..',
    '..KAAAAAAAAAAAAK..',
    '..KAAfAffffAfAAK..',
    '..KAOTTTFFTTTOAK..',
    '..KAOTETFFTETOAK..',
    '..KAOTTTFFTTTOAK..',
    '...KOFfFFFFfFOK...',
    '...KOOOfFFfOOOK...',
    '.....KOOffOOK.....',
    '....KgGGWWGGGgK...',
    '...KgGGWWWWGGGgK..',
    '...KgGGWWWWGGGgK..',
    '...KgGgWWWWGgGgK..',
    '...KgGgWSSWGgGgK..',
    '...KgGgWWWWGgGgK..',
    '...KgGgWWWWGgGgK..',
    '...KgGgWWWWGgGgK..',
    '...KgGgWSSWGgGgK..',
    '...KFGgWWWWGgFGK..',
    '...KOgGWWWWGgOK...',
    '....KggggggggK....',
    '....KBBBBBBBBK....',
    '....KbBBBBBBbK....',
    '....KKKKKKKKKK....',
    '..................'
  ];

  // Boy 3: 小何 (Sam/Alex vibe — warm fluffy brown-gold hair, cozy mustard sweater + cream collar)
  const STUDENT_BOY_3 = [
    '..................',
    '....KKKKKKKKKK....',
    '...KCCccCCccCCK...',
    '..KCCccCCCCCCccK..',
    '..KCCCCCCCCCCCCK..',
    '..KCCfCCffCCfCCK..',
    '..KCCFFFFFFFFCCK..',
    '..KCOFEFFFFEFOCK..',
    '..KCOFeFFFFeFOCK..',
    '...KOFfFFFFfFOK...',
    '...KOOOfFFfOOOK...',
    '.....KOOffOOK.....',
    '....KyYWWWWWYyK...',
    '...KyYYWSSWYYYyK..',
    '...KyYYYYYYYYYyK..',
    '...KyYyYYYYyYyYK..',
    '...KyYyYYYYyYyYK..',
    '...KyYyYyyYyYyYK..',
    '...KyYyYYYYyYyYK..',
    '...KyYyYYYYyYyYK..',
    '...KyYyYYYYyYyYK..',
    '...KFYyYYYYyYFYK..',
    '...KOyYYYYYYyOK...',
    '....KyyyyyyyyK....',
    '....KBBBBBBBBK....',
    '....KbBBBBBBbK....',
    '....KKKKKKKKKK....',
    '..................'
  ];

  const COLLEGES = [
    '林草院',
    '机电院',
    '材料院',
    '风园院',
    '外语院',
    '信息院',
    '交通院',
    '经管院',
    '土木院',
    '人文院',
    '化工院',
    '家居院',
    '艺术院'
  ];

  const HUMAN_GIRLS = [
    { id: 'girl_ning', shortName: '阿柠', defaultCollege: '林草院', map: STUDENT_GIRL_1 },
    { id: 'girl_yue', shortName: '晓月', defaultCollege: '风园院', map: STUDENT_GIRL_2 },
    { id: 'girl_su', shortName: '小苏', defaultCollege: '外语院', map: STUDENT_GIRL_3 }
  ];

  const COLLEGE_STUDENTS = [
    {
      id: 'student_chen',
      shortName: '小陈',
      defaultCollege: '信息院',
      greeting: '刚上完早八路过竹林，想买点香喷喷的面包垫垫肚子~',
      thanks: '回回烤的面包太香啦，下午满课都有动力了！',
      map: STUDENT_BOY_1
    },
    {
      id: 'student_zhou',
      shortName: '阿柠',
      defaultCollege: '人文院',
      greeting: '背着书包从图书馆出来，闻到烤炉味道就走不动道了~',
      thanks: '谢谢傲娇的回回店长和温柔的宝玉，明天复习还来买！',
      map: STUDENT_GIRL_1
    },
    {
      id: 'student_lin',
      shortName: '小林',
      defaultCollege: '机电院',
      greeting: '把单车停在竹林外头，顺路来带几份热乎面包回宿舍！',
      thanks: '室友们肯定超喜欢，回回手艺太稳啦！',
      map: STUDENT_BOY_2
    },
    {
      id: 'student_su',
      shortName: '小苏',
      defaultCollege: '家居院',
      greeting: '哇！回回和宝玉今天也在认真营业呀，我要买现烤面包~',
      thanks: '拍照发朋友圈啦，竹林面包店太治愈了！',
      map: STUDENT_GIRL_3
    },
    {
      id: 'student_he',
      shortName: '小何',
      defaultCollege: '艺术院',
      greeting: '在竹林写生画完一张速写，来回回面包店补补能量！',
      thanks: '包装和面包都好可爱，下次给回回和宝玉画张速写！',
      map: STUDENT_BOY_3
    }
  ];

  // =========================================================================
  // ICONIC DUO CUDDLE POSE (回回搭爪贴贴宝玉 — 还原「嘻嘻 不嘻嘻」竹林实拍遮挡关系!)
  // Layer order:
  //   1) Baoyu (Variant B) lying horizontally across foreground-bottom & right
  //   2) Baoyu's body outfit (draped over his back UNDER Huihui's arms!)
  //   3) Huihui (Variant B) perched behind Baoyu, front arms & white paws OVER Baoyu
  //   4) Huihui's body outfit (cuddle-perspective SLEEVES wrapping her 2 front arms!)
  //   5) Headpieces on top of both cats' crowns
  // =========================================================================
  function drawDuoCuddle(ctx, x, y, s = 1, sleeping = false, showHats = false, outfitOpts = null) {
    // 44x25 Baoyu (Perler-style tight-eye head on right, orange back extending left)
    const duoBaoyu = [
      '............................................',
      '............................................',
      '............................................',
      '............................................',
      '............................................',
      '............................................',
      '............................................',
      '............................................',
      '...........................KK........KK.....',
      '..........................KOTK......KTOK....',
      '..........................KOPKKKKKKKKPOK....',
      '.......KKKKKKKKKKKKKKK...KOOTOLTOLTOLTOOK...',
      '.....KKOOOTOOOTOOOTOOOKKKKOOOTOLTOLTOOOOK...',
      '....KOOOTOOOTOOOTOOOTOOOKTOOOOOOOOOOOOOOTK..',
      '...KOOOTOOOTOOOTOOOTOOOOOKOOOOOOOOOOOOOOK...',
      '..KOOOTOOOTOOOTOOOTOOOOOKTOOOAEOOOOEAOOOTK..',
      '..KOOOTOOOTOOOTOOOTOOOOOKOOOOaEOPPOEaOOOOK..',
      '..KOOOTOOOTOOOTOOOTOOOOOOKOOROOOOOOOOROOK...',
      '..KOOOTOOOTOOOTOOOTOOOOOOKKOOOOOOOOOOKK.....',
      '...KOOOTOOOTOOOTOOOTOOOOOOOKKOOOOOOKK.......',
      '...KOOOOOTOOOTOOOTOOOOOOOOOKCCCCCCOOOK......',
      '....KOOOOOOOTOOOTOOOOOOOOOKOOCCCCCCOOOK.....',
      '.....KKKKKKKKKKKKKKKKKKKKKKOOSCCCCSOOK......',
      '...........................KKKKKKKKKK.......',
      '............................................'
    ];
    const duoBaoyuMod = sleeping
      ? duoBaoyu.map((row, idx) => {
          if (idx === 15) return '..KOOOTOOOTOOOTOOOTOOOOOKTOOOKKOOOOKKOOOTK..';
          if (idx === 16) return '..KOOOTOOOTOOOTOOOTOOOOOKOOOROOOPPOOOROOOK..';
          return row;
        })
      : duoBaoyu;

    // Layer 1: Baoyu base
    drawMap(ctx, duoBaoyuMod, BP, x, y, s);

    // Layer 2: Baoyu's body outfit UNDER Huihui's paws (authentic photo occlusion!)
    const bBody = outfitOpts && outfitOpts.baoyu && outfitOpts.baoyu.body;
    if (bBody) {
      const accB = getAccessory(bBody);
      if (accB) {
        if (accB.mapCuddleB) {
          drawMap(ctx, accB.mapCuddleB, ACC_PALETTE, x + 2 * s, y + 11 * s, s);
        } else {
          // Neckwear sits neatly under Baoyu's chin on the right
          drawMap(ctx, accB.map, ACC_PALETTE, x + 27 * s, y + 20 * s, s);
        }
      }
    }

    // 44x25 Huihui (Exact custom 17x14 鸳鸯脸 + 2 front arms draped OVER Baoyu!)
    const duoHuihui = [
      '.........KK......KK.........................',
      '........KODK....KBDK........................',
      '........KpODKKKKDBpDK.......................',
      '........KpdODOBDBdpDK.......................',
      '........KOOTDODBDLBDBK......................',
      '.......KOOOOTCDBLBDBDK......................',
      '.......KOOTOOCDBLLBBDK......................',
      '......KOTOOOOCDBLBDDDLK.....................',
      '......OOOTOOCWDBBLLLBBK.....................',
      '......KTOOOGCWDBGBDDDBL.....................',
      '......COOOCgwPnngnLBBK......................',
      '.......KOOCwWWWWnnLBDL......................',
      '........KOCWWWWWWLLBK.......................',
      '.........KKKKKKKKKKK........................',
      '.......KOBBWWWWBBBK.........................',
      '......KOBBKDDDDKBBBK........................',
      '......KBBBK.KK.KDBBK........................',
      '......KDDK......KBBK........................',
      '......KWWK......KWWK........................',
      '......KWWK......KWWK........................',
      '.......KK........KK.........................',
      '............................................',
      '............................................',
      '............................................',
      '............................................'
    ];
    const duoHuihuiMod = sleeping
      ? duoHuihui.map((row, idx) => {
          if (idx === 9)  return '......KTOOOOCWDBBBDDDBL.....................';
          if (idx === 10) return '......COOOKKwPnnKKnLBK......................';
          return row;
        })
      : duoHuihui;

    // Layer 3: Huihui perched & draping paws OVER Baoyu's back & clothes
    drawMap(ctx, duoHuihuiMod, HP, x, y, s);

    // Layer 4 & 5: Huihui's cuddle-fitted sleeves / neckwear + both cats' headpieces
    if (outfitOpts) {
      const hHead = outfitOpts.huihui && outfitOpts.huihui.head;
      const hBody = outfitOpts.huihui && outfitOpts.huihui.body;
      const bHead = outfitOpts.baoyu && outfitOpts.baoyu.head;
      if (hBody) {
        const accH = getAccessory(hBody);
        if (accH) {
          if (accH.mapCuddleH) {
            drawMap(ctx, accH.mapCuddleH, ACC_PALETTE, x + 6 * s, y + 13 * s, s);
          } else {
            drawMap(ctx, accH.map, ACC_PALETTE, x + 7 * s, y + 13 * s, s);
          }
        }
      }
      if (hHead) {
        const acc = getAccessory(hHead);
        if (acc) drawMap(ctx, acc.map, ACC_PALETTE, x + acc.offsetH.x * s, y + (acc.offsetH.y - 1) * s, s);
      }
      if (bHead) {
        const acc = getAccessory(bHead);
        if (acc) drawMap(ctx, acc.map, ACC_PALETTE, x + (24 + acc.offsetB.x) * s, y + (6 + acc.offsetB.y) * s, s);
      }
    } else if (showHats) {
      drawMap(ctx, CHEF_HAT, HP, x + 7 * s, y - 3 * s, s);
      drawMap(ctx, BAMBOO_LEAF_TINY, BP, x + 30 * s, y + 6 * s, s);
    }
  }

  // =========================================================================
  // 20 PIXEL-ART ACCESSORIES FOR HUIHUI & BAOYU (12 Headpieces + 8 Neck/Outfits)
  // Purchased with 小鱼干 (8..45 🐟 scaled by craft complexity!)
  // Contour-matched to Huihui B, Baoyu B, AND Duo Cuddle sleeved perspective!
  // =========================================================================
  const ACC_PALETTE = {
    'K': '#3c2b21',
    'W': '#fffdf8', // crisp white / pompom / shirt
    'S': '#ded6c5', // white shade
    'G': '#5e9958', // bamboo / xmas green
    'g': '#3b6b3e', // deep green
    'L': '#9bd17b', // fresh leaf light
    'R': '#d94f56', // festive red / santa / collar
    'r': '#a32f37', // deep red shade
    'P': '#f28fa2', // pastel pink bow / flower
    'p': '#cc647a', // pink shade
    'Y': '#f5c443', // gold / ingot / bell / crown / tassel
    'y': '#c98e1e', // gold shade
    'O': '#eb8934', // autumn leaf / tangerine
    'o': '#b85c1b', // burnt orange
    'B': '#8c5d3c', // beret caramel / apron brown
    'b': '#613c24', // dark brown
    'D': '#2f323b', // graduation cap charcoal
    'd': '#4e5463', // cap highlight
    'C': '#f5e7cb', // cream linen apron / cape
    'c': '#d9c298', // linen shade
    'U': '#5585bd', // blue dot / stripe
    'M': '#689e5c'  // matcha ribbon
  };

  const CAT_ACCESSORIES = [
    // --- 12 Headpieces (头饰 — 紧贴回回 B & 宝玉 B 两耳之间的头顶！) ---
    {
      id: 'autumn_leaf',
      name: '落叶头饰',
      slot: 'head',
      price: 8,
      desc: '竹林飘落的金黄小秋叶，轻巧别在头顶。',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '.....KK.....',
        '...KKOOK....',
        '..KOOYOOOK..',
        '.KOOoYOOoK..',
        '..KKOoOKK...',
        '....KbK.....',
        '.....K......'
      ]
    },
    {
      id: 'little_flower',
      name: '小花头饰',
      slot: 'head',
      price: 10,
      desc: '清新小白花配嫩黄花蕊，自带春日治愈滤镜。',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '....KKKK....',
        '..KKWWWWKK..',
        '.KWWKYYKWWK.',
        '.KWWYYYYWWK.',
        '..KKWWWWKK..',
        '...KGKKGK...',
        '....KKKK....'
      ]
    },
    {
      id: 'clover_pin',
      name: '四叶草发卡',
      slot: 'head',
      price: 12,
      desc: '竹林里采到的幸运四叶草发卡，愿好运常伴小店。',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '..KKK..KKK..',
        '.KLLGKKGLLK.',
        '.KGGgGGgGGK.',
        '..KKGggGKK..',
        '.KLLGKKGLLK.',
        '..KKK..KKK..',
        '.....KK.....'
      ]
    },
    {
      id: 'tangerine_hat',
      name: '小橘子头饰',
      slot: 'head',
      price: 14,
      desc: '圆滚滚的迷你糖心小蜜橘，顶在头上稳稳当当！',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '.....KKGGK..',
        '...KKOKKK...',
        '..KOOYOOOK..',
        '.KOOOOOOOOK.',
        '.KOOoOOoOOK.',
        '..KOOOOOOK..',
        '...KKKKKK...'
      ]
    },
    {
      id: 'pink_bow',
      name: '蝴蝶结发带',
      slot: 'head',
      price: 15,
      desc: '甜美草莓粉像素蝴蝶结，傲娇猫嘴硬但戴上超好看！',
      offsetH: { x: 8, y: 0 },
      offsetB: { x: 3, y: 0 },
      map: [
        '............',
        '.KKK....KKK.',
        'KPPPKKKKPPPK',
        'KPPpKWWKpPPK',
        'KPPPKKKKPPPK',
        '.KKK....KKK.',
        '............'
      ]
    },
    {
      id: 'beret_hat',
      name: '焦糖贝雷帽',
      slot: 'head',
      price: 18,
      desc: '暖焦糖色复古画家贝雷帽，文艺甜品主厨范儿。',
      offsetH: { x: 8, y: 0 },
      offsetB: { x: 3, y: 0 },
      map: [
        '.....KK.....',
        '..KKKKKKKK..',
        '.KBBBBBBBBK.',
        'KBBbBBBBbBBK',
        'KBBBBBBBBBBK',
        '.KKKKKKKKKK.',
        '............'
      ]
    },
    {
      id: 'birthday_hat',
      name: '彩色生日帽',
      slot: 'head',
      price: 20,
      desc: '波点尖尖生日帽配雪白绒球，每天都是猫猫生日！',
      offsetH: { x: 8, y: -2 },
      offsetB: { x: 3, y: -2 },
      map: [
        '.....KK.....',
        '....KWWK....',
        '....KPPK....',
        '...KPYPPK...',
        '..KPPUPPPK..',
        '.KPYPPPPYPK.',
        'KWWWWWWWWWWK',
        '.KKKKKKKKKK.'
      ]
    },
    {
      id: 'chef_hat',
      name: '招牌厨师帽',
      slot: 'head',
      price: 22,
      desc: '蓬松高顶白色厨师帽配竹绿丝带，稳稳戴在两耳间！',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '...KKKKKK...',
        '.KKWWWWWWKK.',
        'KWWWWWWWWWWK',
        'KWWSWWWWSWWK',
        '.KWWWWWWWWK.',
        '..KMMMMMMK..',
        '..KKKKKKKK..'
      ]
    },
    {
      id: 'ingot_hat',
      name: '招财元宝头饰',
      slot: 'head',
      price: 26,
      desc: '金灿灿招财金元宝，保佑回回面包店小鱼干赚翻天！',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '....KKKK....',
        '...KYYYYK...',
        'KKKYYWWYYKKK',
        'KYYYYYYYYYYK',
        '.KYYyYYyYYK.',
        '..KyyyyyyK..',
        '...KKKKKK...'
      ]
    },
    {
      id: 'grad_cap',
      name: '高校学士帽',
      slot: 'head',
      price: 30,
      desc: '经典黑色学士帽配金黄流苏，竹林大学荣誉毕业生！',
      offsetH: { x: 8, y: 0 },
      offsetB: { x: 3, y: 0 },
      map: [
        '...KKKKKK...',
        '.KKDDDDDDKK.',
        'KDDdDDDDdDDK',
        '.KKDDDDDDKKY',
        '..KDDDDDDK.Y',
        '..KKKKKKKK.Y',
        '...........K'
      ]
    },
    {
      id: 'santa_hat',
      name: '圣诞小红帽',
      slot: 'head',
      price: 32,
      desc: '喜庆红彤彤圣诞帽配雪白毛边与蓬松大绒球。',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '....KKKK....',
        '...KRRRRKK..',
        '..KRRRRRRKWK',
        '.KRRrRRRRKWK',
        '.KRRRRRRKKK.',
        'KWWWWWWWWWWK',
        '.KKKKKKKKKK.'
      ]
    },
    {
      id: 'tiny_crown',
      name: '宝石小皇冠',
      slot: 'head',
      price: 38,
      desc: '镶嵌红蓝宝石的金丝迷你皇冠，竹林最尊贵猫猫！',
      offsetH: { x: 8, y: -1 },
      offsetB: { x: 3, y: -1 },
      map: [
        '.K...KK...K.',
        'KYK.KYYK.KYK',
        'KYYKKYYKKYYK',
        'KYYRYYYYUYYK',
        'KYYYYYYYYYYK',
        '.KyyyyyyyyK.',
        '..KKKKKKKK..'
      ]
    },

    // --- 8 Neckwear & Full-Body Outfits (精准贴合回回 B、宝玉 B 及贴贴视角袖子与遮挡！) ---
    {
      id: 'bamboo_scarf',
      name: '竹叶小领巾',
      slot: 'body',
      price: 12,
      desc: '清新竹林绿三角小领巾，紧贴脖颈清爽百搭。',
      offsetH: { x: 8, y: 14 },
      offsetB: { x: 3, y: 14 },
      map: [
        '.KKKKKKKKKK.',
        'KGGGGGGGGGGK',
        '.KGGgGGgGGK.',
        '..KGGGGGGK..',
        '...KGGGGK...',
        '....KKKK....'
      ]
    },
    {
      id: 'bell_collar',
      name: '招财铃铛项圈',
      slot: 'body',
      price: 16,
      desc: '朱红软皮项圈配一颗亮晶晶金色小铃铛。',
      offsetH: { x: 8, y: 14 },
      offsetB: { x: 3, y: 14 },
      map: [
        '.KKKKKKKKKK.',
        'KRRRRRRRRRRK',
        '.KKKYYYYKKK.',
        '....KYYK....',
        '....KyyK....',
        '.....KK.....'
      ]
    },
    {
      id: 'striped_bowtie',
      name: '学院条纹领结',
      slot: 'body',
      price: 18,
      desc: '红蓝条纹学院风小领结，绅士又俏皮。',
      offsetH: { x: 8, y: 14 },
      offsetB: { x: 3, y: 14 },
      map: [
        '.KKK....KKK.',
        'KRUUKKKKUURK',
        'KRUUKRRKUURK',
        'KRUUKKKKUURK',
        '.KKK....KKK.'
      ]
    },
    {
      id: 'xmas_scarf',
      name: '圣诞暖暖围巾',
      slot: 'body',
      price: 24,
      desc: '红绿白三色针织圣诞围巾，贴合肩颈带垂坠流苏超暖和！',
      offsetH: { x: 7, y: 14 },
      offsetB: { x: 2, y: 14 },
      map: [
        '..KKKKKKKKKK..',
        '.KRRGGRRGGRRK.',
        'KWWGGRRRRGGWWK',
        '.KKKKKKKKKKRRK',
        '..........KGGK',
        '..........KWWK',
        '...........KK.'
      ]
    },
    {
      id: 'picnic_cape',
      name: '格子野餐披肩',
      slot: 'body',
      price: 28,
      desc: '暖杏格纹大披肩配雪白蕾丝花边，完整包裹肩背充满田园烘焙气息。',
      offsetH: { x: 5, y: 14 },
      offsetB: { x: 4, y: 8 },
      map: [
        '....KKKKKKKKKK....',
        '..KKCCOCCOCCOCOK..',
        '.KCOoCCoCCoCCoOCK.',
        '.KOOCCOOCCOOCCOOK.',
        'KCCOOCCOOCCOOCCOCK',
        'KWWWWWWWWWWWWWWWWK',
        '.KKKKKKKKKKKKKKKK.'
      ],
      mapKnead: [
        '..KKKKKKKKKK..',
        '.KCCOCCOCCOCK.',
        'KOOCCOOCCOOCCK',
        'KWWWWWWWWWWWWK',
        '.KKKKKKKKKKKK.'
      ],
      // Huihui cuddle perspective: shoulder cape + short gingham sleeves over front arms!
      mapCuddleH: [
        '..KKKKKKKKKK..',
        '.KCCOCCOCCOCK.',
        'KOOCCOOCCOOCCK',
        'KWWWWK..KWWWWK',
        '.KKKK....KKKK.'
      ],
      // Baoyu loaf fitted (head right K at col 16, back cols 17..29 -> mapB starts x=4, y=8)
      mapB: [
        '.............KKKKKKKK.....',
        '.............KCCOCCOKK....',
        '.............KOOCCOOCCKK..',
        '.............KCCoCCoCCoCK.',
        '............KOOCCOOCCOOCCK',
        '...........KCCOOCCOOCCOOOK',
        '.KKKKKKKKKKKOOCCOOCCOOCCOK',
        'KCCOCCOCCOCCKCCoCCoCCoCCOK',
        'KOOCCOOCCOOOKWWWWWWWWWWWWK',
        'KWWWWWWWWWWWK.KKKKKKKKKKKK',
        '.KKKKKKKKKKK..............'
      ],
      // Baoyu cuddle back cape (drawn UNDER Huihui's paws! starts x=2, y=11, 24x12)
      mapCuddleB: [
        '.....KKKKKKKKKKKKKKK....',
        '...KKCCOCCOCCOCCOCCOKKK.',
        '..KCOoCCoCCoCCoCCoCCoCCK',
        '.KOOCCOOCCOOCCOOCCOOCCOK',
        'KCCOOCCOOCCOOCCOOCCOOCCK',
        'KOOCCOOCCOOCCOOCCOOCCOCK',
        'KWWWWWWWWWWWWWWWWWWWWWWK',
        '.KKKKKKKKKKKKKKKKKKKKKK.'
      ]
    },
    {
      id: 'bakery_apron',
      name: '亚麻烘焙围裙',
      slot: 'body',
      price: 32,
      desc: '贴身剪裁奶油亚麻围裙，带大容量前兜与小面包刺绣，专业烘焙必备！',
      offsetH: { x: 5, y: 14 },
      offsetB: { x: 4, y: 9 },
      map: [
        '....KKKKKKKKKK....',
        '..KKCCKKKKKKCCKK..',
        '.KCCCKCCCCCCKCCCK.',
        '.KCCCCCCCCCCCCCCK.',
        'KCCCCcOOOOOOcCCCCK',
        'KCCCCcBBBBBBcCCCCK',
        'KCCCCcCCCCCCcCCCCK',
        'KCCCCCCCCCCCCCCCCK',
        '.KKKKKKKKKKKKKKKK.'
      ],
      mapKnead: [
        '..KKKKKKKKKK..',
        '.KCCKKKKKKCCK.',
        'KCCCCCCCCCCCCK',
        'KCCCcOOOOcCCCK',
        'KCCCcBBBBcCCCK',
        '.KKKKKKKKKKKK.'
      ],
      // Huihui cuddle perspective: shoulder straps + linen sleeve cuffs wrapping front arms!
      mapCuddleH: [
        '..KKKKKKKKKK..',
        '.KCCKKKKKKCCK.',
        'KCCCcCCCCcCCCK',
        'KCCCK....KCCCK',
        'KCCK......KCCK',
        '.KK........KK.'
      ],
      mapB: [
        '.............KKKKKKKK.....',
        '.............KCCCCCCKK....',
        '.............KCCcCCcCKK...',
        '............KCCCCCCCCCCK..',
        '...........KCCCCcOOOOcCCK.',
        '.KKKKKKKKKKKCCCCcBBBBcCCCK',
        'KCCKKKKKKCCKCCCCCCCCCCCCCK',
        'KCCCCCCCCCCKCCCCCCCCCCCCCK',
        'KCCcOOOOcCCKCCCCCCCCCCCCCK',
        'KCCcBBBBcCCK.KKKKKKKKKKKK.',
        '.KKKKKKKKKK...............'
      ],
      mapCuddleB: [
        '.....KKKKKKKKKKKKKKK....',
        '...KKCCCCCCCCCCCCCCCKKK.',
        '..KCCCcCCCCCCCCCCcCCCCCK',
        '.KCCCCCCCcOOOOcCCCCCCCCK',
        'KCCCCCCCCcBBBBcCCCCCCCCK',
        'KCCCCCCCCCCCCCCCCCCCCCCK',
        'KCCCCCCCCCCCCCCCCCCCCCCK',
        '.KCCCCCCCCCCCCCCCCCCCCK.',
        '..KKKKKKKKKKKKKKKKKKKK..'
      ]
    },
    {
      id: 'chef_uniform',
      name: '高定厨师服',
      slot: 'body',
      price: 38,
      desc: '合身剪裁双排扣雪白主厨制服配焦糖领巾，完美贴合猫猫体型气场拉满！',
      offsetH: { x: 5, y: 14 },
      offsetB: { x: 4, y: 8 },
      map: [
        '....KKKKKKKKKK....',
        '..KKWWKBBBBKWWKK..',
        '.KWWWWKBBBBKWWWWK.',
        '.KWWbWWWWWWWWbWWK.',
        'KWWWSWWWWWWWWSWWWK',
        'KWWWbWWWWWWWWbWWWK',
        'KWWWSWWWWWWWWSWWWK',
        'KWWWbWWWWWWWWbWWWK',
        'KWWWWWWWWWWWWWWWWK',
        '.KKKKKKKKKKKKKKKK.'
      ],
      mapKnead: [
        '..KKKKKKKKKK..',
        '.KWWKBBBBKWWK.',
        'KWWbWWWWWWbWWK',
        'KWWWSWWWWWSWWK',
        'KWWbWWWWWWbWWK',
        '.KKKKKKKKKKKK.'
      ],
      // Huihui cuddle perspective: caramel chef neckerchief at throat + TWO CRISP WHITE SLEEVES
      // hugging her two extended front arms down to her white socks (exposing Baoyu's back between arms!)
      mapCuddleH: [
        '..KKKKKKKKKK..',
        '.KWWKBBBBKWWK.',
        'KWWWKBBBBKWWWK',
        'KWWWK.KK.KWWWK',
        'KWSK......KSWK',
        '.KK........KK.'
      ],
      mapB: [
        '.............KKKKKKKK.....',
        '.............KWWWWWWKK....',
        '.............KWWWSWWWKK...',
        '.............KWWWWWWWWWK..',
        '............KWWWSWWWWWWWK.',
        '...........KWWWWWWWWWWWSWK',
        '.KKKKKKKKKKKWWWSWWWWWWWWWK',
        'KWWKBBBBKWWKWWWWWWWWWWWSWK',
        'KWWbWWWWbWWKWWWSWWWWWWWWWK',
        'KWWWSWWWSWWKWWWWWWWWWWWWWK',
        'KWWbWWWWbWWK.KKKKKKKKKKKK.',
        '.KKKKKKKKKK...............'
      ],
      // Baoyu cuddle chef coat draped across his back (drawn UNDER Huihui's sleeved arms & paws!)
      mapCuddleB: [
        '.....KKKKKKKKKKKKKKK....',
        '...KKWWWWWWWWWWWWWWWKKK.',
        '..KWWWSWWWWWWWSWWWWWWWWK',
        '.KWWWWWWWWWWWWWWWWWWWSWK',
        'KWWWSWWWWWWWSWWWWWWWWWWK',
        'KWWWWWWWWWWWWWWWWWWWSWWK',
        'KWWWSWWWWWWWSWWWWWWWWWWK',
        '.KWWWWWWWWWWWWWWWWWWWWK.',
        '..KKKKKKKKKKKKKKKKKKKK..'
      ]
    },
    {
      id: 'festive_vest',
      name: '新春喜庆唐装',
      slot: 'body',
      price: 45,
      desc: '合身朱红金边盘扣唐装马甲，华丽包裹圆润身姿，与招财元宝头饰绝配！',
      offsetH: { x: 5, y: 14 },
      offsetB: { x: 4, y: 8 },
      map: [
        '....KKKKKKKKKK....',
        '..KKRRYYYYYYRRKK..',
        '.KRRRRYRRRRRYRRRK.',
        '.KRRRRYrYYrYRRRRK.',
        'KRRRRRYRRRRRYRRRRK',
        'KRRRRRYrYYrYRRRRRK',
        'KRRRRRYRRRRRYRRRRK',
        'KRRRRRYrYYrYRRRRRK',
        'KYYYYYYYYYYYYYYYYK',
        '.KKKKKKKKKKKKKKKK.'
      ],
      mapKnead: [
        '..KKKKKKKKKK..',
        '.KRRYYYYYYRRK.',
        'KRRRYRRRRRYRRK',
        'KRRRYrYYrYRRRK',
        'KYYYYYYYYYYYYK',
        '.KKKKKKKKKKKK.'
      ],
      // Huihui cuddle perspective: gold Tang collar + two festive crimson gold-cuffed sleeves!
      mapCuddleH: [
        '..KKKKKKKKKK..',
        '.KRRYYYYYYRRK.',
        'KRRRRYYYYRRRRK',
        'KRRRK.KK.KRRRK',
        'KYYK......KYYK',
        '.KK........KK.'
      ],
      mapB: [
        '.............KKKKKKKK.....',
        '.............KYYYYYYKK....',
        '.............KRRRRRRRKK...',
        '.............KRRRYYRRRRK..',
        '............KRRRYRRYRRRRK.',
        '...........KRRRRRYYRRRRRRK',
        '.KKKKKKKKKKKRRRRRRRRRRRRRK',
        'KRRYYYYYYRRKRRRRRYYRRRRRRK',
        'KRRRYrYYrYRKRRRRRRRRRRRRRK',
        'KRRRYRRRRRYKYYYYYYYYYYYYYK',
        'KYYYYYYYYYYK.KKKKKKKKKKKK.',
        '.KKKKKKKKKK...............'
      ],
      mapCuddleB: [
        '.....KKKKKKKKKKKKKKK....',
        '...KKYYYYYYYYYYYYYYYKKK.',
        '..KRRRRRYYRRRRRRYYRRRRRK',
        '.KRRRRRYRRYRRRRRYRRYRRRK',
        'KRRRRRRRYYRRRRRRRYYRRRRK',
        'KRRRRRRRRRRRRRRRRRRRRRRK',
        'KYYYYYYYYYYYYYYYYYYYYYYK',
        '.KRRRRRRRRRRRRRRRRRRRRK.',
        '..KKKKKKKKKKKKKKKKKKKK..'
      ]
    }
  ];

  function getAccessory(id) {
    return CAT_ACCESSORIES.find((a) => a.id === id) || null;
  }

  function drawAccessoryIcon(ctx, id, x = 0, y = 0, s = 2) {
    const acc = getAccessory(id);
    if (!acc) return;
    const w = acc.map[0].length * s;
    const h = acc.map.length * s;
    const scale = w > ctx.canvas.width - 2 ? Math.max(1, Math.floor((ctx.canvas.width - 2) / acc.map[0].length)) : s;
    const rw = acc.map[0].length * scale;
    const rh = acc.map.length * scale;
    const ox = Math.floor((ctx.canvas.width - rw) / 2);
    const oy = Math.floor((ctx.canvas.height - rh) / 2);
    drawMap(ctx, acc.map, ACC_PALETTE, x || ox, y || oy, scale);
  }

  function drawCatEquipped(ctx, catKey, x, y, s, options = {}, pose = 'sit') {
    const headId = options.headAcc || (options.hat ? 'chef_hat' : null);
    const bodyId = options.bodyAcc || (options.apron ? 'bamboo_scarf' : null);
    const flipX = Boolean(options.flipX);

    if (bodyId && pose !== 'walk1' && pose !== 'walk2') {
      const acc = getAccessory(bodyId);
      if (acc) {
        if (catKey === 'huihui') {
          const isKnead = pose === 'knead1' || pose === 'knead2';
          const mapToUse = isKnead && acc.mapKnead ? acc.mapKnead : acc.map;
          const ox = isKnead && acc.mapKnead ? 7 : acc.offsetH.x;
          const oy = acc.offsetH.y;
          drawMap(ctx, mapToUse, ACC_PALETTE, x + ox * s, y + oy * s, s, flipX);
        } else {
          const mapToUse = acc.mapB || acc.map;
          drawMap(ctx, mapToUse, ACC_PALETTE, x + acc.offsetB.x * s, y + acc.offsetB.y * s, s, flipX);
        }
      }
    }
    if (headId) {
      const acc = getAccessory(headId);
      if (acc) {
        let ox = catKey === 'huihui' ? acc.offsetH.x : acc.offsetB.x;
        let oy = catKey === 'huihui' ? acc.offsetH.y : acc.offsetB.y;
        if (pose === 'walk1' || pose === 'walk2') {
          ox = catKey === 'huihui' ? (flipX ? 13 : 4) : 3;
          oy = catKey === 'huihui' ? 1 : -1;
        }
        drawMap(ctx, acc.map, ACC_PALETTE, x + ox * s, y + oy * s, s, flipX);
      }
    }
  }

  // Draw a locked character as a uniform gray silhouette with a darker gray outer
  // outline and a centered pixel '?' question mark (hides all internal details!)
  const PIXEL_QMARK = [
    '.KKKKK.',
    'KK...KK',
    '.....KK',
    '...KKK.',
    '...KK..',
    '.......',
    '...KK..'
  ];

  function drawLockedCatSilhouette(ctx, kind, x, y, s = 3) {
    let map = DASANGMEN_IDLE;
    if (kind === 'tiegun') map = TIEGUN_IDLE;
    else if (kind === 'guazi') map = GUAZI_IDLE;
    else if (kind === 'sanlai') map = SANLAI_IDLE;
    else if (kind === 'yaoguo') map = YAOGUO_IDLE;

    const h = map.length;
    const w = map[0].length;
    const isSolid = (r, c) => r >= 0 && r < h && c >= 0 && c < w && map[r][c] !== '.' && map[r][c] !== ' ';

    let minR = h, maxR = 0;
    const solidCols = [];
    for (let row = 0; row < h; row++) {
      for (let col = 0; col < w; col++) {
        if (!isSolid(row, col)) continue;
        if (row < minR) minR = row;
        if (row > maxR) maxR = row;
        solidCols.push(col);
        const isEdge =
          !isSolid(row - 1, col) ||
          !isSolid(row + 1, col) ||
          !isSolid(row, col - 1) ||
          !isSolid(row, col + 1);
        ctx.fillStyle = isEdge ? '#6d7278' : '#b7bcc2';
        ctx.fillRect(Math.round(x + col * s), Math.round(y + row * s), s, s);
      }
    }

    // Center crisp pixel '?' right inside the gray silhouette body (median X ignores thin tails!)
    solidCols.sort((a, b) => a - b);
    const medianCol = solidCols.length ? solidCols[Math.floor(solidCols.length / 2)] : w / 2;
    const qScale = Math.max(2, Math.round(s * 0.95));
    const qw = PIXEL_QMARK[0].length * qScale;
    const qh = PIXEL_QMARK.length * qScale;
    const cx = x + (medianCol + 0.5) * s;
    const cy = y + ((minR + maxR + 1) / 2) * s;
    const qx = Math.round(cx - qw / 2);
    const qy = Math.round(cy - qh / 2);

    // Subtle dark drop shadow + crisp white/light '?' for clear legibility
    drawMap(ctx, PIXEL_QMARK, { K: '#585d63' }, qx + 1, qy + 1, qScale);
    drawMap(ctx, PIXEL_QMARK, { K: '#f3f4f6' }, qx, qy, qScale);
  }

  // Draw a cute semi-transparent pixel-art kneading dough mound for the 4x4 kneading grid backdrop
  function drawDoughBackground(ctx, width, height, progress = 0) {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    // Soft warm flour-dusted tabletop tint
    ctx.fillStyle = 'rgba(248, 236, 212, 0.42)';
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2 + 6;
    const squish = 1 + Math.sin(progress * 0.4) * 0.03;
    const rx = width * 0.42 * squish;
    const ry = height * 0.36 / squish;

    // Soft outer dough shadow
    ctx.fillStyle = 'rgba(182, 146, 98, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + ry * 0.22, rx * 1.04, ry * 0.88, 0, 0, Math.PI * 2);
    ctx.fill();

    // Main plump semi-transparent dough body
    ctx.fillStyle = 'rgba(250, 232, 192, 0.56)';
    ctx.strokeStyle = 'rgba(166, 124, 78, 0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft highlight & kneading swirl lines on dough
    ctx.fillStyle = 'rgba(255, 252, 244, 0.55)';
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.28, cy - ry * 0.26, rx * 0.32, ry * 0.2, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Cute subtle paw-kneading dimples & flour speckles
    ctx.fillStyle = 'rgba(210, 172, 122, 0.32)';
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.22, cy + ry * 0.14, 11, 7, 0.2, 0, Math.PI * 2);
    ctx.ellipse(cx + rx * 0.22, cy + ry * 0.1, 11, 7, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Flour dust speckles
    ctx.fillStyle = 'rgba(255, 255, 250, 0.65)';
    const specks = [
      [0.14, 0.18, 4], [0.84, 0.2, 3], [0.18, 0.82, 4],
      [0.82, 0.78, 5], [0.5, 0.14, 3], [0.28, 0.52, 3],
      [0.72, 0.48, 3], [0.46, 0.85, 4]
    ];
    specks.forEach(([px, py, r]) => {
      ctx.fillRect(Math.round(width * px), Math.round(height * py), r, r);
    });
    ctx.restore();
  }
  const PASTRY_PALETTE = {
    'K': '#4a3121',
    'C': '#d9893d',
    'L': '#f3be72',
    'D': '#73482b',
    'B': '#4f3220',
    'W': '#fffaf0',
    'S': '#eadbc2',
    'G': '#689e5a',
    'g': '#9fd183',
    'O': '#f08c2e',
    'Y': '#fde08d',
    'P': '#eb8d96'
  };

  const PASTRIES = {
    calico_toast: {
      id: 'calico_toast',
      name: '彩狸大理石吐司',
      tag: '回回招牌',
      desc: '可可、焦糖与奶香交织的三色纹理，像极了回回圆滚滚的背影。',
      price: 40,
      icon: [
        '................',
        '....KKKKKKKK....',
        '..KKLLLLLLLLKK..',
        '.KLLCCCCCCCCLLK.',
        '.KLCCWWWWDDCCLK.',
        '.KLCWWDDDDWOCLK.',
        '.KLCWWDDWWOOCCK.',
        '.KLCWWWWWWOOCCK.',
        '.KLCWDDWWWOOCCK.',
        '.KLCWDDDWWOOCCK.',
        '.KLCWWWWWWWWCCK.',
        '.KLCWSSWWWSSCCK.',
        '.KLCCCCCCCCCCLK.',
        '..KKKKKKKKKKKK..',
        '................',
        '................'
      ]
    },
    baoyu_croissant: {
      id: 'baoyu_croissant',
      name: '宝玉蜜橘可颂',
      tag: '宝玉最爱',
      desc: '刷上蜂蜜糖渍橘皮烘烤的层层酥皮，像蜷缩在阳光里的宝玉。',
      price: 45,
      icon: [
        '................',
        '................',
        '.....KKKKKK.....',
        '...KKOOLLOOOK...',
        '..KOOLLCCLLOOOK.',
        '.KOLLCCOOCCLLOK.',
        '.KOCOOLLLLOOOCK.',
        'KOOCCLLOOLLCCOK.',
        'KOCOOCCLLCCOOCK.',
        '.KOOOCOOOOOOOK..',
        '..KKOOKKKKOOKK..',
        '...KKK....KKK...',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    bamboo_bolo: {
      id: 'bamboo_bolo',
      name: '竹叶抹茶菠萝包',
      tag: '竹林限定',
      desc: '带着竹林晨露清香的酥脆抹茶菠萝皮，夹入厚切冰黄油。',
      price: 32,
      icon: [
        '................',
        '.......KK.......',
        '.....KKGGKK.....',
        '...KKGgGGgGKK...',
        '..KGGgGGGGgGGK..',
        '.KGGGgGggGgGGGK.',
        '.KGGgGGggGGgGGK.',
        '.KGGGGGggGGGGGK.',
        '.KCCCCCCCCCCCCK.',
        '.KCCYYYYYYYYCCK.',
        '.KCLCCCCCCCCLCK.',
        '..KCCCCCCCCCCK..',
        '...KKKKKKKKKK...',
        '................',
        '................',
        '................'
      ]
    },
    white_socks_bun: {
      id: 'white_socks_bun',
      name: '白袜子奶油猫爪包',
      tag: '软绵绵',
      desc: '复刻回回雪白小肉垫的牛奶小餐包，内馅满满北海道生乳。',
      price: 28,
      icon: [
        '................',
        '...KK..KK..KK...',
        '..KWWKKWWKKWWK..',
        '..KWWKWPPWKWWK..',
        '.KKWWKWWWWKWWKK.',
        '.KWWWWWPPWWWWWK.',
        '.KWWSSPPPPSSWWK.',
        '.KWWWPPPPPPWWWK.',
        '.KWWSSPPPPSSWWK.',
        '..KWWSSSSSSWWK..',
        '...KWWWWWWWWK...',
        '....KKKKKKKK....',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    orange_custard: {
      id: 'orange_custard',
      name: '橘猫圆圆奶酥包',
      tag: '暖烘烘',
      desc: '圆鼓鼓像橘猫脸蛋的奶酥软包，点缀两只酥脆小耳朵。',
      price: 35,
      icon: [
        '................',
        '..KK........KK..',
        '.KOOK......KOOK.',
        '.KOOLKKKKKKLOOK.',
        '.KOOLLLLLLLLOOOK',
        '.KOOLOOOOOOLOOOK',
        '.KOOOKOOOKOOOOOK',
        '.KOOOOPPPPOOOOOK',
        '.KOOLWWWWWWLOOOK',
        '.KOOLLWWWWLLOOOK',
        '..KOOOOOOOOOOOK.',
        '...KKKKKKKKKKK..',
        '................',
        '................',
        '................',
        '................'
      ]
    },
    cuddle_bagel: {
      id: 'cuddle_bagel',
      name: '贴贴双色贝果',
      tag: '双猫同款',
      desc: '一半彩狸黑糖、一半宝玉蜜橘的双拼嚼劲贝果，绝配！',
      price: 52,
      icon: [
        '................',
        '....KKKKKKKK....',
        '..KKDDDOOOOOOK..',
        '.KDDDDOOOLLOOOK.',
        '.KDDCCCKKOOLLOK.',
        '.KDDCKK..KKOOOK.',
        '.KDDK......KOOK.',
        '.KDDK......KOOK.',
        '.KDDDK....KOOOK.',
        '.KDDDDKKKKOOOOK.',
        '..KDDDOOOOOOOK..',
        '...KKKKKKKKKK...',
        '................',
        '................',
        '................',
        '................'
      ]
    }
  };

  // Public Draw Functions
  function drawHuihui(ctx, x, y, s = 1, pose = 'sit', options = {}) {
    const flipX = Boolean(options.flipX);
    const hat = Boolean(options.hat);
    let map = HUIHUI_SIT_BASE;
    if (pose === 'blink') map = HUIHUI_SIT_BLINK;
    else if (pose === 'happy') map = HUIHUI_SIT_HAPPY;
    else if (pose === 'boba') map = HUIHUI_SIT_BOBA;
    else if (pose === 'angry') map = HUIHUI_SIT_ANGRY;
    else if (pose === 'knead1') map = HUIHUI_KNEAD_1;
    else if (pose === 'knead2') map = HUIHUI_KNEAD_2;
    else if (pose === 'walk1') map = HUIHUI_WALK_1;
    else if (pose === 'walk2') map = HUIHUI_WALK_2;

    drawMap(ctx, map, HP, x, y, s, flipX);
    drawCatEquipped(ctx, 'huihui', x, y, s, options, pose);
  }

  function drawBaoyu(ctx, x, y, s = 1, pose = 'loaf', options = {}) {
    const flipX = Boolean(options.flipX);
    const leaf = Boolean(options.leaf);
    let map = BAOYU_LOAF_BASE;
    if (pose === 'blink') map = BAOYU_LOAF_BLINK;
    else if (pose === 'happy') map = BAOYU_LOAF_HAPPY;
    else if (pose === 'eat1') map = BAOYU_EAT_1;
    else if (pose === 'eat2') map = BAOYU_EAT_2;
    else if (pose === 'walk1') map = BAOYU_WALK_1;
    else if (pose === 'walk2') map = BAOYU_WALK_2;

    drawMap(ctx, map, BP, x, y, s, flipX);
    drawCatEquipped(ctx, 'baoyu', x, y, s, options, pose);

    if (leaf && !options.headAcc && pose !== 'walk1' && pose !== 'walk2') {
      drawMap(ctx, BAMBOO_LEAF_TINY, BP, x + 5 * s, y - 1 * s, s, flipX);
    }
  }

  function drawDasangmen(ctx, x, y, s = 2, pose = 'idle', flipX = false) {
    const map = pose === 'shout' ? DASANGMEN_SHOUT : pose === 'happy' ? DASANGMEN_HAPPY : DASANGMEN_IDLE;
    drawMap(ctx, map, DP, x, y, s, flipX);
  }

  function drawGuazi(ctx, x, y, s = 2, pose = 'idle', flipX = false) {
    let map = GUAZI_IDLE;
    if (pose === 'happy') map = GUAZI_HAPPY;
    else if (pose === 'knead1') map = GUAZI_KNEAD_1;
    else if (pose === 'knead2') map = GUAZI_KNEAD_2;
    drawMap(ctx, map, GP, x, y, s, flipX);
  }

  function drawTiegun(ctx, x, y, s = 2, flipX = false) {
    drawMap(ctx, TIEGUN_IDLE, TP, x, y, s, flipX);
  }

  function drawSanlai(ctx, x, y, s = 2, pose = 'idle', flipX = false) {
    const map = pose === 'sleep' ? SANLAI_SLEEP : pose === 'bounce' ? SANLAI_BOUNCE : SANLAI_IDLE;
    drawMap(ctx, map, SP, x, y, s, flipX);
  }

  function drawYaoguo(ctx, x, y, s = 2, pose = 'idle', flipX = false) {
    const map = pose === 'slap' ? YAOGUO_SLAP : pose === 'happy' ? YAOGUO_HAPPY : YAOGUO_IDLE;
    drawMap(ctx, map, YP, x, y, s, flipX);
  }

  // =========================================================================
  // 16x16 PIXEL-ART DECORATION ICONS (for 🌿 布置 panel!)
  // =========================================================================
  const DECOR_PALETTE = {
    'K': '#453123',
    'W': '#fffdf7',
    'S': '#ddd5c5',
    'G': '#5d9b58',
    'g': '#3b6d3c',
    'L': '#9bd47e',
    'B': '#8f5e3b',
    'b': '#c7925b',
    'C': '#f5e2bd',
    'O': '#e88b3a',
    'Y': '#f7ce4f',
    'y': '#c9931f',
    'R': '#de545c',
    'P': '#f29aa8',
    'U': '#78c3dc',
    'u': '#4c8fb0',
    'D': '#38463e',
    'M': '#9ea8b2',
    'm': '#626c75'
  };

  const DECOR_ICONS = {
    windchime: [
      '.......KK.......',
      '.....KKUUKK.....',
      '....KUUWWUUK....',
      '....KUUWWUUK....',
      '....KUUUUUUK....',
      '.....KKKKKK.....',
      '.......KK.......',
      '......KGGK......',
      '......KGLK......',
      '......KGGK......',
      '......KWWK......',
      '......KGGK......',
      '......KGLK......',
      '......KKKK......',
      '................',
      '................'
    ],
    cat_food_bowl: [
      '................',
      '................',
      '.....KKKKKK.....',
      '...KKBBOOBBKK...',
      '..KBOOBBBBOOBK..',
      '.KKBBOOBBOOBBKK.',
      '.KWWWWWWWWWWWWK.',
      '.KWUUUWWWWUUUWK.',
      '.KWUUUUUUUUUUWK.',
      '..KWWUUUUUUWWK..',
      '..KWWWWWWWWWWK..',
      '...KKKKKKKKKK...',
      '................',
      '................',
      '................',
      '................'
    ],
    catnip_pots: [
      '................',
      '....KK....KK....',
      '...KGLK..KGLK...',
      '..KGGK.KK.KGGK..',
      '...KGGKGLKGGK...',
      '....KKGGGGKK....',
      '...KKKKKKKKKK...',
      '..KOOOOOOOOOOK..',
      '...KBBBBBBBBK...',
      '...KBOOOOOOBK...',
      '....KBBBBBBK....',
      '....KBBBBBBK....',
      '.....KKKKKK.....',
      '................',
      '................',
      '................'
    ],
    cat_can: [
      '................',
      '................',
      '...KKKKKKKKKK...',
      '..KMMMMMMMMMMK..',
      '..KMWWWWWWWWMK..',
      '..KKKKKKKKKKKK..',
      '..KRRRRRRRRRRK..',
      '..KRWWUUUWWWRK..',
      '..KRWUUUUUUWRK..',
      '..KRWWUUUWWWRK..',
      '..KRRRRRRRRRRK..',
      '..KMMMMMMMMMMK..',
      '...KKKKKKKKKK...',
      '................',
      '................',
      '................'
    ],
    tea_set: [
      '................',
      '................',
      '....KKKK........',
      '...KggggK.......',
      '..KGGGGGGK..KK..',
      '.KGGGGGGGGKKWWK.',
      '.KGGLLGGGGKKWWK.',
      '..KGGGGGGK.KKKK.',
      '...KKKKKK.......',
      '.KKKKKKKKKKKKKK.',
      '.KbbbbbbbbbbbbK.',
      '..KBBK....KBBK..',
      '..KBBK....KBBK..',
      '..KKKK....KKKK..',
      '................',
      '................'
    ],
    feather_wand: [
      '................',
      '..........KKKK..',
      '.........KUUUUK.',
      '........KUUWWUUK',
      '.......KUUYYYYUK',
      '......KKUUUUUUK.',
      '.....K..KKKKKK..',
      '....K...........',
      '...K............',
      '..KBB...........',
      '..KBbK..........',
      '.KBbK...........',
      '.KBK............',
      '.KK.............',
      '................',
      '................'
    ],
    fairy_lights: [
      '................',
      'KK............KK',
      '..KK........KK..',
      '....KKKKKKKK....',
      '...K...KK...K...',
      '..KYK.KYYK.KYK..',
      '..KYK.KWWK.KYK..',
      '..KKK.KYYK.KKK..',
      '.......KK.......',
      '....Y......Y....',
      '................',
      '..KYK......KYK..',
      '..KWWK....KWWK..',
      '...KK......KK...',
      '................',
      '................'
    ],
    cat_fountain: [
      '................',
      '.......KK.......',
      '......KWWK......',
      '.....KUUUU......',
      '....KUUWWUK.....',
      '...KUU.KK.UK....',
      '..KKKKKKKKKKK...',
      '..KWWWWWWWWWWK..',
      '..KWUUUUUUUUWK..',
      '..KWWWWWWWWWWK..',
      '..KWSSSSSSSSWK..',
      '..KWWWWWWWWWWK..',
      '...KKKKKKKKKK...',
      '................',
      '................',
      '................'
    ],
    cat_painting: [
      '................',
      '.KKKKKKKKKKKKKK.',
      '.KBBBBBBBBBBBBK.',
      '.KBLLLLLLLLLLBK.',
      '.KBLBLLRRLOBLBK.',
      '.KBLBBLLLLOBLBK.',
      '.KBLBWWLLWOBLBK.',
      '.KBLBBLLLLOBLBK.',
      '.KBLLLLLLLLLLBK.',
      '.KBBBBBBBBBBBBK.',
      '.KKKKKKKKKKKKKK.',
      '................',
      '................',
      '................',
      '................',
      '................'
    ],
    security_cam: [
      '................',
      '................',
      '....KKKKKKKK....',
      '...KWWWWWWWWK...',
      '..KWWRWWWWWWWK..',
      '..KWWWWWWKmmWK..',
      '..KWWWWWKmuuWK..',
      '..KWWWWWWKmmWK..',
      '...KKKKKKKKKK...',
      '.......KmmK.....',
      '......KmmmmK....',
      '....KKKKKKKKK...',
      '....KmmmmmmmK...',
      '....KKKKKKKKK...',
      '................',
      '................'
    ],
    lucky_cat: [
      '................',
      '....KK....KK....',
      '...KYYK..KYYK...',
      '...KYYKKKKYYK...',
      '..KYYYYYYYYYYK..',
      '..KYYKYYYYKYYK..',
      '..KYYYYYYYYYYK..',
      '..KKRRRRRRRRKKK.',
      '..KYYYYYYWYYKPK.',
      '..KYYYYYYYYYKYYK',
      '..KYYYYYYYYYYKK.',
      '.KKKKKKKKKKKKKK.',
      '.KRRRRRRRRRRRRK.',
      '..KKKKKKKKKKKK..',
      '................',
      '................'
    ],
    bread_banner: [
      '................',
      '..KKKKKKKKKKKK..',
      '..KBBBBBBBBBBK..',
      '..KBDDDDDDDDBK..',
      '..KBDCCCCCCDBK..',
      '..KBDDDDDDDDBK..',
      '..KBDOODWWWDBK..',
      '..KBDDDDDDDDBK..',
      '..KBDLLDWWWDBK..',
      '..KBDDDDDDDDBK..',
      '..KBDYYDWWWDBK..',
      '..KBDDDDDDDDBK..',
      '..KBBBBBBBBBBK..',
      '..KKKKKKKKKKKK..',
      '................',
      '................'
    ],
    cabin_cat_bed: [
      '................',
      '.......KK.......',
      '.....KKBBKK.....',
      '...KKBBbbBBKK...',
      '.KKBBbbbbbbBBKK.',
      'KBBBBBBBBBBBBBBK',
      '.KbbCCCCCCCCbbK.',
      '.KbbCKKKKKKCbbK.',
      '.KbbCKDDDDKCbbK.',
      '.KbbCKDYYDKCbbK.',
      '.KbbCKDDDDKCbbK.',
      '.KbbCKGGGGKCbbK.',
      '.KKKKKKKKKKKKKK.',
      '................',
      '................',
      '................'
    ],
    bamboo_cat_tree: [
      '................',
      '....KKKKKKKK....',
      '...KLLLLLLLLK...',
      '....KKKKKKKK....',
      '......KGGK.K....',
      '......KGLK.PK...',
      '..KKKKKGGK......',
      '.KLLLLKGLK......',
      '..KKKKKGGK......',
      '......KGLK......',
      '......KGGK......',
      '..KKKKKKKKKKKK..',
      '.KbbbbbbbbbbbbK.',
      '..KKKKKKKKKKKK..',
      '................',
      '................'
    ]
  };

  function drawDecorIcon(ctx, id, x = 0, y = 0, s = 2) {
    const map = DECOR_ICONS[id] || DECOR_ICONS.windchime;
    const w = map[0].length * s;
    const h = map.length * s;
    const ox = Math.floor((ctx.canvas.width - w) / 2);
    const oy = Math.floor((ctx.canvas.height - h) / 2);
    drawMap(ctx, map, DECOR_PALETTE, x || ox, y || oy, s);
  }

  // Pixel Bird Feathers for the 30-second Baoyu Feather-Wand Mini-Game!
  const FEATHER_MAP = [
    '........KKK.....',
    '......KKAAAK....',
    '.....KAAWWAAK...',
    '....KAAWAAWAAK..',
    '...KAAWAAWAAK...',
    '...KAAAWAAAK....',
    '..KAAWAAAAK.....',
    '..KAAWAAAK......',
    '.KAAAWAK........',
    '.KAAAK..........',
    '..KAK...........',
    '.KK.............'
  ];

  const FEATHER_PALETTES = [
    { K: '#3b4e63', A: '#6fc3e8', W: '#e9f9ff' }, // sky-blue bird feather
    { K: '#5c3c1b', A: '#f3b247', W: '#fff5cf' }, // golden-amber bird feather
    { K: '#2e573b', A: '#7cc77b', W: '#e8fae3' }, // bamboo-mint bird feather
    { K: '#6e3240', A: '#f08fa2', W: '#ffeef2' }  // sakura-pink bird feather
  ];

  function drawBirdFeather(ctx, colorIdx = 0, x = 0, y = 0, s = 2) {
    const pal = FEATHER_PALETTES[colorIdx % FEATHER_PALETTES.length];
    drawMap(ctx, FEATHER_MAP, pal, x, y, s);
  }

  function drawStudent(ctx, studentId, x, y, s = 2) {
    const girl = HUMAN_GIRLS.find((g) => g.id === studentId);
    if (girl) {
      drawMap(ctx, girl.map, UP, x, y, s);
      return;
    }
    const stu = COLLEGE_STUDENTS.find((st) => st.id === studentId) || COLLEGE_STUDENTS[0];
    drawMap(ctx, stu.map, UP, x, y, s);
  }

  function drawPastry(ctx, id, x, y, s = 2) {
    const p = PASTRIES[id] || PASTRIES.calico_toast;
    drawMap(ctx, p.icon, PASTRY_PALETTE, x, y, s);
  }

  // Unified visitor avatar drawer for sidebar cards (58x58)
  function drawVisitorAvatar(ctx, visitorState) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.imageSmoothingEnabled = false;
    if (!visitorState) return;
    if (visitorState.type === 'dasangmen') {
      const pose = visitorState.arguing ? 'shout' : visitorState.helping ? 'happy' : 'idle';
      drawDasangmen(ctx, 2, 4, 2, pose);
    } else if (visitorState.type === 'tiegun') {
      // Draw Stardew-style human girl sprite + snow-white Tiegun side-by-side!
      drawStudent(ctx, visitorState.companionId, 2, 2, 2);
      drawTiegun(ctx, 30, 26, 1);
    } else if (visitorState.type === 'sanlai') {
      drawSanlai(ctx, 4, 5, 2, 'bounce');
    } else if (visitorState.type === 'yaoguo') {
      const yPose = visitorState.yaoguoSlapped ? 'slap' : visitorState.yaoguoClicks > 0 ? 'happy' : 'idle';
      drawYaoguo(ctx, 4, 5, 2, yPose);
    } else if (visitorState.type === 'sanlai_yaoguo') {
      const yPose = visitorState.yaoguoSlapped ? 'slap' : visitorState.yaoguoClicks > 0 ? 'happy' : 'idle';
      drawSanlaiYaoguoDuo(ctx, 4, 15, 1, yPose, 'idle');
    } else {
      // Classic Stardew Valley-style sprite centered nicely in the 58x58 card!
      drawStudent(ctx, visitorState.studentId, 11, 2, 2);
    }
  }

  function exportSpritePNG(kind, pose) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    if (kind === 'huihui') {
      canvas.width = 240;
      canvas.height = 240;
      const p = pose === 'chef' ? 'sit' : pose === 'knead' ? 'knead1' : pose === 'walk' ? 'walk1' : pose;
      drawHuihui(ctx, 20, 28, 6, p, { hat: pose === 'chef' || pose === 'knead' });
    } else if (kind === 'baoyu') {
      canvas.width = 260;
      canvas.height = 220;
      const p = pose === 'apron' ? 'loaf' : pose === 'eat' ? 'eat1' : pose === 'walk' ? 'walk1' : pose;
      drawBaoyu(ctx, 22, 34, 6, p, { apron: pose === 'apron', leaf: pose === 'loaf' || pose === 'happy' });
    } else {
      canvas.width = 320;
      canvas.height = 190;
      drawDuoCuddle(ctx, 28, 20, 6, false, true);
    }
    const link = document.createElement('a');
    link.download = `huihui-bakery-${kind}-${pose || 'cuddle'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  return {
    HUIHUI_PALETTE,
    BAOYU_PALETTE,
    CAT_ACCESSORIES,
    COLLEGES,
    PASTRIES,
    HUMAN_GIRLS,
    COLLEGE_STUDENTS,
    drawHuihui,
    drawBaoyu,
    drawDasangmen,
    drawGuazi,
    drawTiegun,
    drawSanlai,
    drawYaoguo,
    drawSanlaiYaoguoDuo,
    drawStudent,
    drawDasangmenGuaziHeadbonk,
    drawDasangmenTiegunCuddle,
    drawDuoCuddle,
    drawPastry,
    drawAccessoryIcon,
    drawDecorIcon,
    drawBirdFeather,
    drawVisitorAvatar,
    drawLockedCatSilhouette,
    drawDoughBackground,
    exportSpritePNG
  };
})();

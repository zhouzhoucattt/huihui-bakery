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
    { name: '奶油嘴套', hex: '#fdf6e6' },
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
    'K': '#3c2b21',
    'D': '#583f2d',
    'B': '#8b6545',
    'L': '#a77e58',
    'O': '#d88b45',
    'C': '#f1c184',
    'W': '#faf6ee',
    'S': '#e3dac8',
    'G': '#95b968',
    'g': '#bfd996',
    'E': '#221a14',
    'P': '#e89b93',
    'p': '#b86c66',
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
    'K': '#232629', // dark outline & bold black stripes
    'D': '#43484c', // charcoal tabby stripe
    'G': '#6f757a', // silver-grey base fur
    'L': '#959b9f', // light grey highlight
    'W': '#faf9f5', // crisp white chest & nose smudge
    'S': '#dde0e2', // white shade
    'Y': '#ced68b', // pale yellow-green sharp eyes
    'E': '#1c1e20', // pupil
    'N': '#574848', // dark nose
    'M': '#d9666e', // shouting open mouth red (老吴猫!)
    'T': '#fffdf8', // tiny fang
    'P': '#d99898'  // inner ear
  };

  // 瓜子 Palette (petite classic-swirl warm brown & sandy-beige tabby + big amber eyes)
  const GP = {
    'K': '#2f241b', // dark outline & bold classic swirl stripes
    'D': '#4e3c2c', // dark brown swirl
    'B': '#8f7554', // warm taupe-brown tabby
    'C': '#d4bc94', // sandy cream-beige flanks & chin
    'W': '#f4ead8', // pale chin accent
    'Y': '#deb94e', // bright round amber-yellow eyes
    'y': '#f5df8c', // eye highlight
    'E': '#221a14', // pupil
    'P': '#d98b7c', // terracotta nose & inner ear
    'R': '#f0a6ab'  // blush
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
  // HUIHUI (回回) — 30x30 Front Pear-Shaped Sitting Sprite
  // Photo-faithful feline face proportions + clean half-orange / half-tabby split
  // =========================================================================
  const HUIHUI_SIT_BASE = [
    '..............................',
    '......................KK......',
    '.....................KDK......',
    '......KKKK..........KDPK......',
    '.....KOPPK.........KDPPK......',
    '.....KOPOKK..KKKKKKBDPPK......',
    '.....KOOOOKKKDKDKDBBBDBK......',
    '.....KOOOOOOBKDKDBDBBDBK......',
    '....KOOOOOOOBBBBBBBBBDBK......',
    '....KOOOOgGEOOBBgGEBBBBK......',
    '....KOOOOGGEOOBBGGEBBBBK......',
    '....KOOOOOOOPPPBBBBBBBDK......',
    '.....KOOOWWKKpKWWBBBBKK.......',
    '......KKWWWWWpWWBBDKK.........',
    '.......KDDWWWWWWDDK...........',
    '......KBBKDDWWDDKBBK..........',
    '.....KOBBBKKDDKKBBDBK.........',
    '....KOOOBBBLWWLBBDDDBK........',
    '....KOBBBBWWWWWWBBDDBBK.......',
    '...KOOBDBBWWWWWWBBDDBBBK......',
    '...KOBBDBBLWWWWLBBBDDBBK......',
    '...KOBDBBKKWSSWKKBBDDBBK......',
    '...KOBDBKBBKSSKBBKBDBBBK..KK..',
    '...KOBBBKDDKSSKDDKBBBBBK.KDK..',
    '....KOBBKBBKWWKBBKBBBBKKKBBK..',
    '....KWWWKDDKWWKDDKBBKWWKODK...',
    '.....KKKWWWWKKWWWWKKWWKKDK....',
    '.......KWWSSKKSSWWK..KKK......',
    '........KKKK..KKKK............',
    '..............................'
  ];

  const HUIHUI_SIT_BLINK = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 9)  return '....KOOOOOOOOBBBBBBBBBBK......';
    if (i === 10) return '....KOOOKKKOOBBKKKBBBBBK......';
    return row;
  });

  const HUIHUI_SIT_HAPPY = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 9)  return '....KOOOKKOOOBBKKBBBBBBK......';
    if (i === 10) return '....KOORKCKOOBBKCKRBBBBK......';
    return row;
  });

  const HUIHUI_SIT_BOBA = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 8)  return '....KOOOOEGOOBBBEGBBBDBK......';
    if (i === 9)  return '....KOOOOWEEOOBBWEEBBBBK......';
    if (i === 10) return '....KOOOOEEEOOBBEEEBBBBK......';
    if (i === 11) return '....KOOROOOOPPPBRBBBBBDK......';
    return row;
  });

  const HUIHUI_SIT_ANGRY = HUIHUI_SIT_BASE.map((row, i) => {
    if (i === 8)  return '....KOOOKKOOOBBKKBBBBDBK......';
    if (i === 9)  return '....KOOOOGKKOOBBKKGBBBBK......';
    if (i === 10) return '....KOOOOGGEOOBBGGEBBBBK......';
    if (i === 12) return '.....KOOOWWKKRKWWBBBBKK.......';
    if (i === 13) return '......KKWWWRRRWWBBDKK.........';
    return row;
  });

  const HUIHUI_KNEAD_1 = [
    '..............................',
    '......................KK......',
    '.....................KDK......',
    '......KKKK..........KDPK......',
    '.....KOPPK.........KDPPK......',
    '.....KOPOKK..KKKKKKBDPPK......',
    '.....KOOOOKKKDKDKDBBBDBK......',
    '.....KOOOOOOBKDKDBDBBDBK......',
    '....KOOOOOOOBBBBBBBBBDBK......',
    '....KOOOOgGEOOBBgGEBBBBK......',
    '....KOOOOGGEOOBBGGEBBBBK......',
    '....KOOROOOOPPPBRBBBBBDK......',
    '.....KOOOWWKKpKWWBBBBKK.......',
    '......KKWWWWWpWWBBDKK.........',
    '.......KDDWWWWWWDDK...........',
    '......KBBKDDWWDDKBBK..........',
    '.....KOBBBKKDDKKBBDBK.........',
    '....KOOOBBBLWWLBBDDDBK........',
    '....KOBBKKKKWWKKKKDDBBK.......',
    '...KOOBKBBKWWWWKBBKDBBBK......',
    '...KOBBKDDKWWWWKDDKDBBBK......',
    '...KOBBKWWKYYYYKBBKDBBBK......',
    '....KBBKWWKYYYYKWWKBBBK.......',
    '.....KK.KKYYYYYYWWK.KK........',
    '........KYYYYYYYYKK...........',
    '.........KKKKKKKK.............',
    '..............................',
    '..............................',
    '..............................',
    '..............................'
  ];

  const HUIHUI_KNEAD_2 = [
    '..............................',
    '......................KK......',
    '.....................KDK......',
    '......KKKK..........KDPK......',
    '.....KOPPK.........KDPPK......',
    '.....KOPOKK..KKKKKKBDPPK......',
    '.....KOOOOKKKDKDKDBBBDBK......',
    '.....KOOOOOOBKDKDBDBBDBK......',
    '....KOOOOOOOBBBBBBBBBDBK......',
    '....KOOOKKOOOBBKKBBBBBBK......',
    '....KOOOKCKOOBBKCKBBBBBK......',
    '....KOOROOOOPPPBRBBBBBDK......',
    '.....KOOOWWKKpKWWBBBBKK.......',
    '......KKWWWWWpWWBBDKK.........',
    '.......KDDWWWWWWDDK...........',
    '......KBBKDDWWDDKBBK..........',
    '.....KOBBBKKDDKKBBDBK.........',
    '....KOOOBBBLWWLBBDDDBK........',
    '....KOBBKKKKWWKKKKDDBBK.......',
    '...KOOBKBBKWWWWKBBKDBBBK......',
    '...KOBBKBBKYYYYKDDKDBBBK......',
    '...KOBBKWWKYYYYKWWKDBBBK......',
    '....KBBKWWYYYYYYKK.BBBK.......',
    '.....KK.KKYYYYYYKK..KK........',
    '........KYYYYYYYYK............',
    '.........KKKKKKKK.............',
    '..............................',
    '..............................',
    '..............................',
    '..............................'
  ];

  const HUIHUI_WALK_1 = [
    '..............................',
    '........................KK....',
    '.......................KDK....',
    '.......................KDK....',
    '.......................KOBK...',
    '........KK....KK.......KDK....',
    '.......KPK...KDPK......KOBK...',
    '......KOPOKKKBDPK.....KBDK....',
    '.....KOOOOBDKDBDBK....KOBK....',
    '....KOOgGEOBBDBDBK...KBDK.....',
    '....KOOGGEOBBBDDKK...KOBK.....',
    '....KOOOPPOWBBDKK...KBDK......',
    '.....KKWWWWWDKK....KBDK.......',
    '.......KWWDDKKKKKKKOBK........',
    '......KBBKDDDBBDBBBOOBK.......',
    '.....KOBBBDBBDBBBDBOOOBK......',
    '.....KBBBBBDDBBBDBBOOOBK......',
    '.....KBBBWWBBBDBBBBOOOBK......',
    '......KKBWWBBBDBBBBOOOBK......',
    '.......KDDKBBBBBDBBOODK.......',
    '.......KBBK.KKKKKKKOOK........',
    '.......KDDK......KODK.........',
    '......KWWK.......KODK.........',
    '......KWWK........KWWK........',
    '.......KK..........KK.........',
    '..............................',
    '..............................',
    '..............................',
    '..............................',
    '..............................'
  ];

  const HUIHUI_WALK_2 = HUIHUI_WALK_1.map((row, i) => {
    if (i === 21) return '........KDDK....KODK..........';
    if (i === 22) return '........KWWK....KODK..........';
    if (i === 23) return '.........WWK...KWWK...........';
    if (i === 24) return '..........KK....KK............';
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
  // BAOYU (宝玉) — Warm Honey-Orange Ginger Tabby
  // Symmetrical, photo-faithful gentle round cat face with centered eyes & nose
  // =========================================================================
  const BAOYU_LOAF_BASE = [
    '....................................',
    '....................................',
    '....KK........KK....................',
    '...KOTK......KTOK...................',
    '...KOPOK....KOPOK...................',
    '...KOOLKKKKKKLOOK...................',
    '...KOOTOLTOLTOOK....................',
    '..KOOOLTOTTOLTOOKKKKKKKK............',
    '..KOOLOOOOOOOLOOOTOOOTOOOKK.........',
    '..KOOOUUOOOOOUUOOOTOOOTOOOK.........',
    '..KOOaAEAOaAEAOOTOOTOOOTOOOOK.......',
    '..KOOOOOOOPOOOOOTOOOTOOOTOOOOK......',
    '...KOOOCCCPCCCOOOOTOOOTOOOOOOK......',
    '...KOOOOSCCCSOOTOOOTOOOTOOOOOK......',
    '....KKOOSCCSOOOOOOOTOOOTOOOOOK......',
    '.....KOOOSCSOOOOOOOTOOOTOOOOOK......',
    '.....KOOTOOOOOOOOOOTOOOTOOOOOK......',
    '....KOTOOLOOOOOOOOOOOOOTOOOOOK......',
    '....KOOOLOOOOOOOKKKKKKKOOOOOOK......',
    '...KOTOLOKOOOKOLKOTOLTOKOOOOOK......',
    '...KOOLOOKOOOKOOLKOOOLOKOOOOOK......',
    '...KOOOOOK...KOOOKKKKKKKKKKKK.......',
    '....KKKKK.....KKKK..................',
    '....................................'
  ];

  const BAOYU_LOAF_BLINK = BAOYU_LOAF_BASE.map((row, i) => {
    if (i === 9)  return '..KOOOOOOOOOOOOOOOTOOOTOOOK.........';
    if (i === 10) return '..KOOKKKOOKKKOOOTOOTOOOTOOOOK.......';
    return row;
  });

  const BAOYU_LOAF_HAPPY = BAOYU_LOAF_BASE.map((row, i) => {
    if (i === 9)  return '..KOOOKKOOOKKOOOOOTOOOTOOOK.........';
    if (i === 10) return '..KOORKOKORKOKOOTOOTOOOTOOOOK.......';
    return row;
  });

  const BAOYU_EAT_1 = BAOYU_LOAF_HAPPY.map((row, i) => {
    if (i === 12) return '...KOOOCPKPCCOOOOOTOOOTOOOOOOK......';
    if (i === 19) return '...KOTOLOKBBBKKOLKOTOLTOKOOOOOK.....';
    if (i === 20) return '...KOOLOOBBBBBOOLKOOOLOKOOOOOK......';
    if (i === 21) return '...KOOOOOKBBBBKOOKKKKKKKKKKKK.......';
    return row;
  });

  const BAOYU_EAT_2 = BAOYU_LOAF_HAPPY.map((row, i) => {
    if (i === 12) return '...KOOOCCCPCCCOOOOTOOOTOOOOOOK......';
    if (i === 13) return '...KOOOSKPKSOOOTOOOTOOOTOOOOOK......';
    if (i === 19) return '...KOTOLOKBBKKOLKOTOLTOKOOOOOK......';
    if (i === 20) return '...KOOLOOBBBKOOLKOOOLOKOOOOOK.......';
    if (i === 21) return '...KOOOOOKKKKOOOKKKKKKKKKKKKK.......';
    return row;
  });

  const BAOYU_WALK_1 = [
    '....................................',
    '.............................KK.....',
    '............................KOTK....',
    '...........................KOOLK....',
    '....KK.....KK.............KOTOK.....',
    '...KOTK...KTOK...........KOOLK......',
    '...KOPOKKKOPOK..........KOTOK.......',
    '..KOOTOLTOLTOOK........KOOLK........',
    '..KOOLOOOOOOLOOK......KOTOK.........',
    '..KOTUUOOOUUOOOKKKKKKKOOOK..........',
    '..KOOaAEAOaAEAOOTOOOTOOOOK..........',
    '..KOTOCPPCOOOOTOOOTOOOOOOK..........',
    '...KOOCCCOOOOOOTOOOTOOOOOK..........',
    '....KKOSCOOOOOOTOOOTOOOOOK..........',
    '.....KOOOOOOOOOTOOOTOOOOOK..........',
    '.....KOTOOOOOOOTOOOTOOOOOK..........',
    '......KOOLOOOOOOOOTOOOOOK...........',
    '......KOTOKKKKKKKKKOTOOOK...........',
    '......KOOLK.......KOOLK.............',
    '......KOTOK.......KOTOK.............',
    '......KOOLK........KOOLK............',
    '.......KKK..........KKK.............',
    '....................................',
    '....................................'
  ];

  const BAOYU_WALK_2 = BAOYU_WALK_1.map((row, i) => {
    if (i === 18) return '.......KOOLK.....KOOLK..............';
    if (i === 19) return '.......KOTOK.....KOTOK..............';
    if (i === 20) return '........KOOLK...KOOLK...............';
    if (i === 21) return '.........KKK.....KKK................';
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
  // NEIGHBORHOOD CAT 1: 大嗓门 (Dasangmen) — 26x24
  // Clean, simplified face (minimal clutter!) with natural feline proportions:
  // cool grey tabby base + forehead M-stripe + pale green eyes + signature
  // tiny white nose smudge + crisp snow-white chest bib!
  // =========================================================================
  const DASANGMEN_IDLE = [
    '..........................',
    '....KK........KK..........',
    '...KDK........KDK.........',
    '...KDPK......KPDK.........',
    '...KDGKKKKKKKKGDK.........',
    '..KGGGGDGDGDGGGGK.........',
    '..KGGGGGGDGGGGGGK.........',
    '..KGGGYEGGGEYGGGK.........',
    '..KGGGYEGGGEYGGGK.........',
    '..KGGGGGWNNWGGGGK.........',
    '...KGGWWKNNKWWGK..........',
    '....KKGWWWWWWGKK..........',
    '.....KDDWWWWDDK...........',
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

  // 老吴猫-inspired shouting / arguing pose (clean grey face + fierce furrowed brows + open shouting mouth!)
  const DASANGMEN_SHOUT = [
    '..........................',
    '...KK..........KK.........',
    '..KDK..........KDK........',
    '..KDPK........KPDK........',
    '...KDGKKKKKKKKGDK.........',
    '..KGGGGDGDGDGGGGK.........',
    '..KGGKKGGGGGGKKGK.........',
    '..KGGGYKGGGGKYGGK.........',
    '..KGGGYEWNNWEYGGK.........',
    '..KGGGWKKKKKKWGGK.........',
    '...KGGKTMTTMTKGGK.........',
    '...KGGKMMMMMMKGGK.........',
    '....KKKMMMMMMKKK..........',
    '.....KDDKKKKDDK...........',
    '....KGGGWWWWGGGK..........',
    '...KGGDGWWWWGDGGK.........',
    '...KGGGGWWWWGGGGK.........',
    '...KGGDGGWWGGDGGK.........',
    '....KGGDGKKGDGGK..........',
    '....KGGKG..GKGGK..........',
    '....KGGKG..GKGGK..........',
    '.....KKKK..KKKK...........',
    '..........................',
    '..........................'
  ];

  const DASANGMEN_HAPPY = DASANGMEN_IDLE.map((row, i) => {
    if (i === 7) return '..KGGGKKGGGGKKGGK.........';
    if (i === 8) return '..KGGKGGKGGKGGKGK.........';
    return row;
  });

  // =========================================================================
  // NEIGHBORHOOD CAT 2: 瓜子 (Guazi) — 24x22 Petite Classic-Swirl Tabby Helper
  // Clean, simplified face (no scattered noisy blocks!) with natural kitten
  // proportions: tall upright pointed ears, clean warm brown face + M brow,
  // big bright amber-yellow eyes, pink nose & tiny cream chin!
  // =========================================================================
  const GUAZI_IDLE = [
    '........................',
    '...KK........KK.........',
    '..KDK........KDK........',
    '..KBPK......KPBK........',
    '..KBBPKKKKKKPBBK........',
    '..KBBBDBBBDBBBBK........',
    '..KBBBBBBBBBBBBK........',
    '..KBBBYEBBEYBBBK........',
    '..KBBBYEBBEYBBBK........',
    '...KBBBBPPBBBBK.........',
    '....KBBWWWWBBK..........',
    '.....KKDDDDKK...........',
    '....KBBCCCCBBK..........',
    '...KDBBDDDDBBBK.........',
    '...KBBBBBBBBBBK.........',
    '...KBBBDCCDBBBK.........',
    '....KDBCCCCBDK..........',
    '....KBKC..KCBK..........',
    '....KDKB..KBDK..........',
    '....KCCK..KCCK..........',
    '.....KK....KK...........',
    '........................'
  ];

  const GUAZI_HAPPY = GUAZI_IDLE.map((row, i) => {
    if (i === 7) return '..KBBBKKBBKKBBBK........';
    if (i === 8) return '..KBRKCKBBKCKRBK........';
    return row;
  });

  const GUAZI_KNEAD_1 = GUAZI_HAPPY.map((row, i) => {
    if (i === 17) return '....KBKCWWKCBK..........';
    if (i === 18) return '....KCCWWWWCCK..........';
    if (i === 19) return '.....KWWWWWWK...........';
    if (i === 20) return '......KKKKKK............';
    return row;
  });

  const GUAZI_KNEAD_2 = GUAZI_IDLE.map((row, i) => {
    if (i === 17) return '....KBWWWWWWBK..........';
    if (i === 18) return '....KCCWWWWCCK..........';
    if (i === 19) return '.....KWWWWWWK...........';
    if (i === 20) return '......KKKKKK............';
    return row;
  });

  // =========================================================================
  // NEIGHBORHOOD CAT 3: 铁棍 (Tiegun) — 26x24
  // Natural medium eye spacing (4px nose bridge — neither wide nor cramped!),
  // asymmetric ginger bangs, bright pink nose & fluffy ginger tail!
  // =========================================================================
  const TIEGUN_IDLE = [
    '..........................',
    '....KK........KK..........',
    '...KWK........KWK.........',
    '...KWPK......KPWK.........',
    '...KWWKKKKKKKKWWK.........',
    '..KWWOOOWWWWWOWWWK........',
    '..KWWOOOWWWWWWWOWK........',
    '..KWWWWWWWWWWWWWWK........',
    '..KWWWAEWWWWEAWWWK........',
    '..KWWWAEWWWWEAWWWK........',
    '...KWWWWWPPWWWWWK.........',
    '....KWWWWKKWWWWK..........',
    '.....KKWWWWWWKK...........',
    '.....KWWWWWWWWK.......KK..',
    '....KWWWWSSWWWWK.....KOLK.',
    '...KWWWWWSSWWWWWK...KOOLK.',
    '...KWWWWWWWWWWWWK..KOOOK..',
    '...KWWWWWWWWWWWWK.KOOLK...',
    '....KWWKWWWWKWWKKOOOK.....',
    '....KOOKWWWWKWWKKK........',
    '....KWWK....KWWK..........',
    '.....KK......KK...........',
    '..........................',
    '..........................'
  ];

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
  // ICONIC DUO CUDDLE POSE (回回搭爪贴贴宝玉)
  // =========================================================================
  function drawDuoCuddle(ctx, x, y, s = 1, sleeping = false, showHats = false, outfitOpts = null) {
    const duoBaoyu = [
      '............................................',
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
      '..........................KOPOK....KOPOK....',
      '.......KKKKKKKKKKKKKK.....KOOLKKKKKKLOOK....',
      '.....KKOOOTOOOTOOOTOOOKKK.KOOTOLTOLTOOK.....',
      '....KOOOTOOOTOOOTOOOTOOOOKOOLTOTTOLTOOK.....',
      '...KOOOTOOOTOOOTOOOTOOOOOKOOOLOOOOOOLOOK....',
      '..KOOOTOOOTOOOTOOOTOOOOOOKOTUUUUOOOUUUUK....',
      '..KOOOTOOOTOOOTOOOTOOOOOOKOOaAEAOaAEAOOK....',
      '..KOOOTOOOTOOOTOOOTOOOOOOKOTOOOOOOPOOOOTK...',
      '..KOOOTOOOTOOOTOOOTOOOOOOKOOOCCCPCCCOOOK....',
      '...KOOOTOOOTOOOTOOOTOOOOOOKOOOSCCCSOOK......',
      '...KOOOOOTOOOTOOOTOOOOOOOOKOOOOSCSOOOK......',
      '....KOOOOOOOTOOOTOOOOOOOOOKOOOOOOOOOK.......',
      '.....KKKKKKKKKKKKKKKKKKKKKKKOOOOOOOK........',
      '............................KKKKKKK.........'
    ];
    const duoBaoyuMod = sleeping
      ? duoBaoyu.map((row, idx) => {
          if (idx === 16) return '..KOOOTOOOTOOOTOOOTOOOOOOKOTOOOOOOOOOOOK....';
          if (idx === 17) return '..KOOOTOOOTOOOTOOOTOOOOOOKOKKKOOKKKOOOOK....';
          return row;
        })
      : duoBaoyu;

    drawMap(ctx, duoBaoyuMod, BP, x, y, s);

    const duoHuihui = [
      '............................................',
      '.....................KK.....................',
      '....................KDK.....................',
      '.........KKKK......KDPK.....................',
      '........KOPPK.....KDPPK.....................',
      '........KOPOKKKKKKBDPPK.....................',
      '........KOOOOBBDKDBBBBK.....................',
      '.......KOOOOOBBKDKDBBDBK....................',
      '.......KOOOgGEOBBgGEBBK.....................',
      '.......KOOOGGEOBBGGEBBK.....................',
      '......KOOOOOOPPBBBDBDDK.....................',
      '.......KOOOWWKpKWWBBKK......................',
      '.......KKDDWWWWWWDDK........................',
      '......KOBBKKDDWWDDKBK.......................',
      '.....KOOOBBBKKDDKKBBBK......................',
      '.....KOBBDBBKBBKBBKBBK......................',
      '......KBBBBBKDDKDDKBK.......................',
      '.......KKKK.KWWKWWKK........................',
      '............KWWKWWK.........................',
      '.............KK.KK..........................',
      '............................................',
      '............................................',
      '............................................',
      '............................................',
      '............................................'
    ];
    const duoHuihuiMod = sleeping
      ? duoHuihui.map((row, idx) => {
          if (idx === 8) return '.......KOOOKKOOBBKKBBBK.....................';
          if (idx === 9) return '.......KOOOKCKOBBKCKBBK.....................';
          return row;
        })
      : duoHuihui;

    drawMap(ctx, duoHuihuiMod, HP, x, y, s);

    if (outfitOpts) {
      const hHead = outfitOpts.huihui && outfitOpts.huihui.head;
      const hBody = outfitOpts.huihui && outfitOpts.huihui.body;
      const bHead = outfitOpts.baoyu && outfitOpts.baoyu.head;
      if (hBody) {
        const acc = getAccessory(hBody);
        if (acc) drawMap(ctx, acc.map, ACC_PALETTE, x + 10 * s, y + 12 * s, s);
      }
      if (hHead) {
        const acc = getAccessory(hHead);
        if (acc) drawMap(ctx, acc.map, ACC_PALETTE, x + acc.offsetH.x * s, y + acc.offsetH.y * s, s);
      }
      if (bHead) {
        const acc = getAccessory(bHead);
        if (acc) drawMap(ctx, acc.map, ACC_PALETTE, x + (23 + acc.offsetB.x) * s, y + (7 + acc.offsetB.y) * s, s);
      }
    } else if (showHats) {
      drawMap(ctx, CHEF_HAT, HP, x + 10 * s, y - 3 * s, s);
      drawMap(ctx, BAMBOO_LEAF_TINY, BP, x + 31 * s, y + 8 * s, s);
    }
  }

  // =========================================================================
  // 20 PIXEL-ART ACCESSORIES FOR HUIHUI & BAOYU (12 Headpieces + 8 Neck/Outfits)
  // Purchased with 小鱼干 (8..45 🐟 scaled by craft complexity!)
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
    // --- 12 Headpieces (头饰 — 紧贴猫猫两耳之间的头顶！) ---
    {
      id: 'autumn_leaf',
      name: '落叶头饰',
      slot: 'head',
      price: 8,
      desc: '竹林飘落的金黄小秋叶，轻巧别在头顶。',
      offsetH: { x: 9, y: 1 },
      offsetB: { x: 4, y: 1 },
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
      offsetH: { x: 9, y: 0 },
      offsetB: { x: 4, y: 0 },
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
      offsetH: { x: 9, y: 0 },
      offsetB: { x: 4, y: 0 },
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
      offsetH: { x: 9, y: 0 },
      offsetB: { x: 4, y: 0 },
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
      offsetH: { x: 9, y: 1 },
      offsetB: { x: 4, y: 1 },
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
      offsetH: { x: 9, y: 1 },
      offsetB: { x: 4, y: 1 },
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
      offsetH: { x: 9, y: -1 },
      offsetB: { x: 4, y: -1 },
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
      offsetH: { x: 9, y: 0 },
      offsetB: { x: 4, y: 0 },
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
      offsetH: { x: 9, y: 0 },
      offsetB: { x: 4, y: 0 },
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
      offsetH: { x: 9, y: 1 },
      offsetB: { x: 4, y: 1 },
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
      offsetH: { x: 9, y: 0 },
      offsetB: { x: 4, y: 0 },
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
      offsetH: { x: 9, y: 0 },
      offsetB: { x: 4, y: 0 },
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

    // --- 8 Neckwear & Outfits (颈饰 / 服饰) ---
    {
      id: 'bamboo_scarf',
      name: '竹叶小领巾',
      slot: 'body',
      price: 12,
      desc: '清新竹林绿三角小领巾，百搭又清爽。',
      offsetH: { x: 8, y: 14 },
      offsetB: { x: 2, y: 14 },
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
      offsetB: { x: 2, y: 14 },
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
      offsetB: { x: 2, y: 14 },
      map: [
        '.KKK....KKK.',
        'KRUUKKKKUURK',
        'KRUUKRRKUURK',
        'KRUUKKKKUURK',
        '.KKK....KKK.',
        '............'
      ]
    },
    {
      id: 'xmas_scarf',
      name: '圣诞暖暖围巾',
      slot: 'body',
      price: 24,
      desc: '红绿白三色针织圣诞围巾，带垂坠小流苏超暖和！',
      offsetH: { x: 8, y: 14 },
      offsetB: { x: 2, y: 14 },
      map: [
        '.KKKKKKKKKK.',
        'KRRGGRRGGRRK',
        'KWWGGRRGGWWK',
        '.KKKKKKKKRRK',
        '........KGGK',
        '........KWWK',
        '.........KK.'
      ]
    },
    {
      id: 'picnic_cape',
      name: '格子野餐披肩',
      slot: 'body',
      price: 28,
      desc: '暖杏格纹小披肩配奶油花边，满满田园烘焙气息。',
      offsetH: { x: 7, y: 14 },
      offsetB: { x: 1, y: 14 },
      map: [
        '..KKKKKKKKKK..',
        '.KCCOCCOCCOCCK',
        'KCCoCCoCCoCCoK',
        'KOOCCOOCCOOCCK',
        'KWWWWWWWWWWWWK',
        '.KKKKKKKKKKKK.'
      ]
    },
    {
      id: 'bakery_apron',
      name: '亚麻烘焙围裙',
      slot: 'body',
      price: 32,
      desc: '奶油亚麻围裙带前兜和小面包刺绣，专业烘焙必备！',
      offsetH: { x: 8, y: 15 },
      offsetB: { x: 2, y: 15 },
      map: [
        '.KK......KK.',
        'KCCKKKKKKCCK',
        'KCCCCCCCCCCK',
        'KCCcOOOOcCCK',
        'KCCcBBBBcCCK',
        'KCCCCCCCCCCK',
        '.KKKKKKKKKK.'
      ]
    },
    {
      id: 'chef_uniform',
      name: '高定厨师服',
      slot: 'body',
      price: 38,
      desc: '经典双排扣雪白主厨制服配焦糖小领巾，气场拉满！',
      offsetH: { x: 7, y: 14 },
      offsetB: { x: 1, y: 14 },
      map: [
        '..KKBBBBBBKK..',
        '.KWWKBBBBKWWK.',
        'KWWWKWWWWKWWWK',
        'KWWbWWWWWWbWWK',
        'KWWWSWWWWWSWWK',
        'KWWbWWWWWWbWWK',
        '.KKKKKKKKKKKK.'
      ]
    },
    {
      id: 'festive_vest',
      name: '新春喜庆唐装',
      slot: 'body',
      price: 45,
      desc: '朱红金边盘扣小唐装马甲，和招财元宝头饰绝配！',
      offsetH: { x: 7, y: 14 },
      offsetB: { x: 1, y: 14 },
      map: [
        '..KKYYYYYYKK..',
        '.KRRYYYYYYRRK.',
        'KRRRYRRRRRYRRK',
        'KRRRYrYYrYRRRK',
        'KRRRYRRRRRYRRK',
        'KYYYYYYYYYYYYK',
        '.KKKKKKKKKKKK.'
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
    const ox = Math.floor((ctx.canvas.width - w) / 2);
    const oy = Math.floor((ctx.canvas.height - h) / 2);
    drawMap(ctx, acc.map, ACC_PALETTE, x || ox, y || oy, s);
  }

  function drawCatEquipped(ctx, catKey, x, y, s, options = {}, pose = 'sit') {
    const headId = options.headAcc || (options.hat ? 'chef_hat' : null);
    const bodyId = options.bodyAcc || (options.apron ? 'bamboo_scarf' : null);
    const flipX = Boolean(options.flipX);

    if (bodyId && pose !== 'walk1' && pose !== 'walk2') {
      const acc = getAccessory(bodyId);
      if (acc) {
        const off = catKey === 'huihui' ? acc.offsetH : acc.offsetB;
        drawMap(ctx, acc.map, ACC_PALETTE, x + off.x * s, y + off.y * s, s, flipX);
      }
    }
    if (headId) {
      const acc = getAccessory(headId);
      if (acc) {
        let ox = catKey === 'huihui' ? acc.offsetH.x : acc.offsetB.x;
        let oy = catKey === 'huihui' ? acc.offsetH.y : acc.offsetB.y;
        if (pose === 'walk1' || pose === 'walk2') {
          ox = catKey === 'huihui' ? (flipX ? 13 : 3) : 2;
          oy = catKey === 'huihui' ? 1 : 0;
        }
        drawMap(ctx, acc.map, ACC_PALETTE, x + ox * s, y + oy * s, s, flipX);
      }
    }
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
      price: 16,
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
      price: 18,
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
      price: 15,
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
      price: 14,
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
      price: 15,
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
      price: 20,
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
      drawMap(ctx, BAMBOO_LEAF_TINY, BP, x + 6 * s, y + 1 * s, s, flipX);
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

  // Unified visitor avatar drawer for sidebar cards (56x52)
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
    drawStudent,
    drawDasangmenGuaziHeadbonk,
    drawDuoCuddle,
    drawPastry,
    drawAccessoryIcon,
    drawVisitorAvatar,
    exportSpritePNG
  };
})();

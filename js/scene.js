// 480x270 Pixel-Art Bakery & Swaying Bamboo Forest Renderer
window.BakeryScene = (function () {
  const W = 480;
  const H = 270;

  const TIME_THEMES = {
    morning: {
      skyTop: '#cbead9',
      skyBot: '#f5f4dc',
      farBamboo: '#8bb88c',
      midBamboo: '#629863',
      nearBamboo: '#3f7648',
      nodeColor: '#cde2b5',
      sunColor: 'rgba(255, 249, 214, 0.22)',
      indoorTint: 'rgba(255, 250, 232, 0.04)',
      lightGlow: 0.25
    },
    afternoon: {
      skyTop: '#a9dcb9',
      skyBot: '#fff0c7',
      farBamboo: '#7eb17c',
      midBamboo: '#589056',
      nearBamboo: '#396f40',
      nodeColor: '#d9ecbe',
      sunColor: 'rgba(255, 235, 165, 0.28)',
      indoorTint: 'rgba(255, 234, 180, 0.08)',
      lightGlow: 0.3
    },
    sunset: {
      skyTop: '#e79e72',
      skyBot: '#fce1a6',
      farBamboo: '#7e7d5d',
      midBamboo: '#5c6c4a',
      nearBamboo: '#3d5039',
      nodeColor: '#e9c892',
      sunColor: 'rgba(255, 184, 108, 0.28)',
      indoorTint: 'rgba(240, 148, 86, 0.14)',
      lightGlow: 0.65
    },
    rain: {
      skyTop: '#95b2a8',
      skyBot: '#c7dbd2',
      farBamboo: '#6b917c',
      midBamboo: '#4d7761',
      nearBamboo: '#345b49',
      nodeColor: '#a8cab5',
      sunColor: 'rgba(210, 235, 230, 0.08)',
      indoorTint: 'rgba(116, 154, 152, 0.13)',
      lightGlow: 0.55
    }
  };

  // Pre-generate bamboo stalks across the exterior window & doorway range
  const BAMBOO_STALKS = [
    // Far layer
    { x: 18, w: 5, layer: 0, phase: 0.3, lean: 1 },
    { x: 46, w: 6, layer: 0, phase: 1.1, lean: -1 },
    { x: 82, w: 5, layer: 0, phase: 2.0, lean: 1 },
    { x: 118, w: 6, layer: 0, phase: 0.8, lean: 0 },
    { x: 158, w: 5, layer: 0, phase: 2.6, lean: -1 },
    { x: 204, w: 6, layer: 0, phase: 1.5, lean: 1 },
    { x: 244, w: 5, layer: 0, phase: 0.2, lean: -1 },
    { x: 288, w: 6, layer: 0, phase: 1.9, lean: 1 },
    { x: 332, w: 5, layer: 0, phase: 2.8, lean: 0 },
    { x: 378, w: 6, layer: 0, phase: 0.6, lean: 1 },
    { x: 422, w: 5, layer: 0, phase: 1.7, lean: -1 },
    { x: 458, w: 6, layer: 0, phase: 2.3, lean: 1 },
    // Mid layer
    { x: 30, w: 8, layer: 1, phase: 0.5, lean: 1 },
    { x: 68, w: 7, layer: 1, phase: 1.8, lean: -1 },
    { x: 136, w: 8, layer: 1, phase: 0.9, lean: 1 },
    { x: 184, w: 7, layer: 1, phase: 2.4, lean: -1 },
    { x: 230, w: 8, layer: 1, phase: 1.2, lean: 0 },
    { x: 274, w: 7, layer: 1, phase: 0.4, lean: 1 },
    { x: 318, w: 8, layer: 1, phase: 2.1, lean: -1 },
    { x: 364, w: 8, layer: 1, phase: 1.4, lean: 1 },
    { x: 410, w: 7, layer: 1, phase: 2.9, lean: -1 },
    { x: 446, w: 8, layer: 1, phase: 0.7, lean: 1 },
    // Near foreground stalks outside glass
    { x: 98, w: 10, layer: 2, phase: 0.9, lean: -1 },
    { x: 214, w: 11, layer: 2, phase: 2.2, lean: 1 },
    { x: 350, w: 10, layer: 2, phase: 1.3, lean: -1 },
    { x: 432, w: 11, layer: 2, phase: 0.2, lean: 1 }
  ];

  // Ambient falling bamboo leaves, rain, fireflies, interactive particles
  const leaves = Array.from({ length: 14 }, (_, i) => ({
    x: (i * 37) % W,
    y: (i * 19) % 150,
    vx: 0.25 + (i % 3) * 0.12,
    vy: 0.22 + (i % 4) * 0.08,
    phase: i * 0.9
  }));

  const raindrops = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 23) % W,
    y: (i * 13) % 165,
    speed: 2.6 + (i % 4) * 0.5
  }));

  const fireflies = Array.from({ length: 16 }, (_, i) => ({
    x: 20 + ((i * 31) % 440),
    y: 25 + ((i * 17) % 115),
    phase: i * 1.3
  }));

  const fxParticles = [];
  let windGust = 0;

  function spawnParticle(kind, x, y, count = 4) {
    for (let i = 0; i < count; i++) {
      fxParticles.push({
        kind,
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.45,
        vy: kind === 'leaf' ? 0.35 + Math.random() * 0.4 : -0.35 - Math.random() * 0.45,
        life: 1,
        decay: kind === 'leaf' ? 0.01 : 0.016 + Math.random() * 0.01
      });
    }
  }

  function triggerBambooGust(clickX) {
    windGust = 1.8;
    spawnParticle('leaf', clickX, 45, 7);
  }

  function drawPixelRect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // Draw the lush swaying bamboo forest visible outside the bakery windows & door
  function drawBambooForest(ctx, time, theme, tSec) {
    // Sky gradient bands (pixel stepped for crisp 2D look)
    const grad = ctx.createLinearGradient(0, 12, 0, 162);
    grad.addColorStop(0, theme.skyTop);
    grad.addColorStop(1, theme.skyBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 12, W, 152);

    // Distant soft bamboo-forest hill silhouette
    ctx.fillStyle = theme.farBamboo;
    ctx.globalAlpha = 0.45;
    for (let x = 0; x < W; x += 6) {
      const hillH = 26 + Math.round(Math.sin(x * 0.025) * 9 + Math.cos(x * 0.06) * 5);
      ctx.fillRect(x, 156 - hillH, 6, hillH);
    }
    ctx.globalAlpha = 1;

    // Subtle sunlit shafts in morning / afternoon / sunset
    if (time === 'morning' || time === 'afternoon' || time === 'sunset') {
      ctx.fillStyle = theme.sunColor;
      const shafts = [65, 165, 275, 385];
      shafts.forEach((sx, idx) => {
        ctx.beginPath();
        ctx.moveTo(sx + Math.sin(tSec * 0.4 + idx) * 4, 14);
        ctx.lineTo(sx + 34, 14);
        ctx.lineTo(sx - 18, 160);
        ctx.lineTo(sx - 46, 160);
        ctx.closePath();
        ctx.fill();
      });
    }

    // Draw bamboo stalks in 3 depth layers
    const layerColors = [theme.farBamboo, theme.midBamboo, theme.nearBamboo];
    for (let layer = 0; layer < 3; layer++) {
      const col = layerColors[layer];
      BAMBOO_STALKS.forEach((stalk) => {
        if (stalk.layer !== layer) return;
        const sway = Math.sin(tSec * (1.1 + layer * 0.25) + stalk.phase) * (1.4 + windGust * 2.2) * (layer + 1) * 0.55;
        const segH = 20 + layer * 4;
        for (let seg = 0; seg < 8; seg++) {
          const sy = 158 - (seg + 1) * segH;
          const sx = Math.round(stalk.x + (seg * sway) / 5 + seg * stalk.lean * 0.4);
          // Main stalk body
          drawPixelRect(ctx, sx, sy, stalk.w, segH - 1, col);
          // Sunlit left highlight edge on stalk
          ctx.fillStyle = 'rgba(255,255,235,0.16)';
          ctx.fillRect(sx + 1, sy, Math.max(1, Math.floor(stalk.w / 3)), segH - 1);
          // Pale horizontal bamboo joint/node ring
          drawPixelRect(ctx, sx - 1, sy + segH - 2, stalk.w + 2, 2, theme.nodeColor);

          // Leaf clusters sprouting near upper joints
          if (seg >= 2 && (seg + stalk.x) % 2 === 0) {
            const dir = (seg + stalk.layer) % 2 === 0 ? 1 : -1;
            const lx = dir > 0 ? sx + stalk.w : sx - 11;
            const ly = sy + 2;
            ctx.fillStyle = col;
            ctx.fillRect(lx, ly, 9, 2);
            ctx.fillRect(lx + (dir > 0 ? 3 : -2), ly + 2, 8, 2);
            ctx.fillRect(lx + (dir > 0 ? 1 : 2), ly - 2, 6, 2);
            if (layer === 2) {
              ctx.fillStyle = theme.nodeColor;
              ctx.fillRect(lx + 2, ly, 4, 1);
            }
          }
        }
      });
    }

    // Bamboo fallen leaves ground & stone garden path outside right door
    drawPixelRect(ctx, 0, 146, W, 18, '#7b9c65');
    // Fallen pale dry bamboo leaves dotting the forest floor (just like the photos!)
    for (let i = 0; i < 36; i++) {
      const lx = (i * 19 + 7) % W;
      const ly = 148 + (i % 5) * 3;
      drawPixelRect(ctx, lx, ly, 5, 1, '#c7b58a');
    }

    // Sweet Easter Egg: tiny pixel bicycle parked outside in the bamboo lane
    drawPixelBicycle(ctx, 396, 128, false);

    // Drifting ambient bamboo leaves
    leaves.forEach((lf) => {
      lf.x += lf.vx + windGust * 0.8;
      lf.y += lf.vy + Math.sin(tSec * 2 + lf.phase) * 0.14;
      if (lf.x > W + 8) lf.x = -6;
      if (lf.y > 158) {
        lf.y = 14;
        lf.x = Math.random() * W;
      }
      ctx.fillStyle = '#85bc72';
      ctx.fillRect(Math.round(lf.x), Math.round(lf.y), 4, 2);
      ctx.fillRect(Math.round(lf.x) + 1, Math.round(lf.y) - 1, 2, 1);
    });

    // Raindrops
    if (time === 'rain') {
      ctx.fillStyle = 'rgba(225, 245, 245, 0.65)';
      raindrops.forEach((r) => {
        r.y += r.speed;
        r.x -= 0.7;
        if (r.y > 158) {
          r.y = 14;
          r.x = Math.random() * W;
        }
        ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 6);
      });
    }
  }

  function drawPixelBicycle(ctx, x, y, isNight) {
    const dark = isNight ? '#263433' : '#4a433d';
    const frame = isNight ? '#4f7068' : '#7ea892';
    // Two wheels
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 10, 10, 10);
    ctx.strokeRect(x + 18, y + 10, 10, 10);
    // Frame
    drawPixelRect(ctx, x + 5, y + 14, 14, 2, frame);
    drawPixelRect(ctx, x + 9, y + 7, 2, 8, frame);
    drawPixelRect(ctx, x + 19, y + 6, 2, 9, frame);
    drawPixelRect(ctx, x + 8, y + 7, 13, 2, frame);
    // Seat & handlebar
    drawPixelRect(ctx, x + 7, y + 5, 5, 2, dark);
    drawPixelRect(ctx, x + 18, y + 4, 5, 2, dark);
  }

  // Draw the warm cozy bakery interior frame around the panoramic bamboo windows
  function drawBakeryInterior(ctx, state, theme, tSec) {
    // Cream plaster side walls & upper beam
    drawPixelRect(ctx, 0, 0, W, 24, '#7d593e');      // ceiling wood beam
    drawPixelRect(ctx, 0, 22, W, 4, '#5e402b');      // beam shadow
    drawPixelRect(ctx, 0, 26, 98, 166, '#f6eedc');   // left wall behind brick oven
    drawPixelRect(ctx, 294, 26, 36, 166, '#f6eedc'); // pillar between main window & door window
    drawPixelRect(ctx, 444, 26, 36, 166, '#f6eedc'); // right wall edge

    // Subtle warm plaster bricks on left wall
    drawPixelRect(ctx, 12, 42, 16, 6, '#ecdfc5');
    drawPixelRect(ctx, 44, 58, 18, 6, '#ecdfc5');
    drawPixelRect(ctx, 22, 74, 14, 6, '#ecdfc5');

    // Main panoramic bakery window frame (x: 98..294, y: 28..148)
    drawWindowFrame(ctx, 98, 28, 196, 118, true);
    // Right garden French window / half-open doorway view (x: 330..444, y: 28..154)
    drawWindowFrame(ctx, 330, 28, 114, 124, false);

    // Lower wooden wainscoting wall (y: 146..196)
    drawPixelRect(ctx, 0, 146, 330, 50, '#d5a36e');
    drawPixelRect(ctx, 0, 146, 330, 4, '#9a683e');
    for (let x = 0; x < 330; x += 14) {
      drawPixelRect(ctx, x, 150, 2, 46, '#c28d57');
    }
    // Right wall lower trim
    drawPixelRect(ctx, 444, 146, 36, 50, '#d5a36e');
    drawPixelRect(ctx, 330, 152, 114, 44, '#c48f5a'); // wooden bench back under right window

    // Warm Honey-Wood Plank Floor (y: 196..270)
    drawPixelRect(ctx, 0, 196, W, 74, '#e6c596');
    drawPixelRect(ctx, 0, 196, W, 3, '#a87a4e');
    for (let fy = 208; fy < H; fy += 14) {
      drawPixelRect(ctx, 0, fy, W, 1, '#d3ad7a');
      for (let fx = (fy % 28 === 0 ? 18 : 42); fx < W; fx += 64) {
        drawPixelRect(ctx, fx, fy, 1, 14, '#d3ad7a');
      }
    }

    // Soft woven matcha-cream rug under the kneading zone
    drawPixelRect(ctx, 108, 224, 166, 34, '#cfe0be');
    drawPixelRect(ctx, 112, 227, 158, 28, '#eef5e3');
    drawPixelRect(ctx, 116, 230, 150, 22, '#dcead0');
    // Rug tassels
    for (let ty = 226; ty < 256; ty += 4) {
      drawPixelRect(ctx, 104, ty, 4, 2, '#f7f1e1');
      drawPixelRect(ctx, 274, ty, 4, 2, '#f7f1e1');
    }

    // Hanging Wooden Bakery Signboard: 「回回面包店」
    drawBakerySign(ctx, 148, 28);

    // Left: Rustic Brick Bakery Oven (x: 10..94, y: 86..206)
    drawBrickOven(ctx, 10, 86, state, theme, tSec);

    // Center-Left: Wooden Kneading Counter (x: 102..204, y: 158..214)
    drawKneadingCounter(ctx, 102, 158, state);

    // Center-Right: Glass Pastry Display Cabinet (x: 214..322, y: 152..216)
    drawDisplayCase(ctx, 214, 152, state);

    // Right: Cozy Bamboo-Leaf Cat Bed & Cushion (x: 334..456, y: 186..244)
    drawBambooCatBed(ctx, 336, 188);

    // Unlockable Pixel-Art Decorations
    if (state.decor.includes('bread_banner')) {
      drawBreadBanner(ctx, 6, 36);
    }
    if (state.decor.includes('windchime')) {
      drawWindChime(ctx, 120, 34, tSec);
    }
    if (state.decor.includes('catnip_pots')) {
      drawCatnipPots(ctx, 236, 128, tSec);
    }
    if (state.decor.includes('cat_can')) {
      drawCatCan(ctx, 178, 146);
    }
    if (state.decor.includes('lucky_cat')) {
      drawLuckyCat(ctx, 300, 134, tSec);
    }
    if (state.decor.includes('tea_set')) {
      drawTeaSet(ctx, 304, 216, tSec);
    }
    if (state.decor.includes('cat_painting')) {
      drawCatPainting(ctx, 297, 56);
    }
    if (state.decor.includes('security_cam')) {
      drawSecurityCam(ctx, 298, 30, tSec);
    }
    if (state.decor.includes('cabin_cat_bed')) {
      drawCabinCatBed(ctx, 20, 212);
    }
    if (state.decor.includes('cat_fountain')) {
      drawCatFountain(ctx, 274, 224, tSec);
    }
    if (state.decor.includes('cat_food_bowl')) {
      drawCatFoodBowl(ctx, 308, 240);
    }
    if (state.decor.includes('feather_wand')) {
      drawFeatherWand(ctx, 424, 174, tSec, Boolean(state.baoyuWandReady));
    }
    if (state.decor.includes('bamboo_cat_tree')) {
      drawBambooCatTree(ctx, 444, 118, tSec);
    }
    if (state.decor.includes('fairy_lights')) {
      drawFairyLights(ctx, tSec, theme.lightGlow);
    }
  }

  function drawWindowFrame(ctx, x, y, w, h, hasMullions) {
    // Soft green striped cloth awning peeking at top of window
    for (let ax = x; ax < x + w; ax += 12) {
      const col = ((ax - x) / 12) % 2 === 0 ? '#78aa6c' : '#fbf6e8';
      drawPixelRect(ctx, ax, y, Math.min(12, x + w - ax), 9, col);
      drawPixelRect(ctx, ax + 1, y + 9, Math.min(10, x + w - ax - 1), 2, col);
    }
    // Outer wooden border
    drawPixelRect(ctx, x - 4, y - 2, w + 8, 4, '#6e4d34');
    drawPixelRect(ctx, x - 4, y + h, w + 8, 6, '#8b6242');
    drawPixelRect(ctx, x - 4, y, 4, h, '#6e4d34');
    drawPixelRect(ctx, x + w, y, 4, h, '#6e4d34');
    // Subtle window mullions
    if (hasMullions) {
      drawPixelRect(ctx, x + Math.floor(w / 2) - 1, y + 10, 3, h - 10, '#7d593e');
      drawPixelRect(ctx, x, y + Math.floor(h * 0.56), w, 2, '#7d593e');
    }
    // Subtle diagonal glass highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(x + 10, y + 18, 6, 32);
    ctx.fillRect(x + 20, y + 24, 3, 20);
  }

  function drawBakerySign(ctx, x, y) {
    // Hanging strings
    drawPixelRect(ctx, x + 12, y - 4, 2, 8, '#5a3d28');
    drawPixelRect(ctx, x + 84, y - 4, 2, 8, '#5a3d28');
    // Sign plaque
    drawPixelRect(ctx, x, y + 3, 98, 22, '#5a3d28');
    drawPixelRect(ctx, x + 2, y + 5, 94, 18, '#fbf4e2');
    drawPixelRect(ctx, x + 4, y + 7, 90, 14, '#f2e4c7');
    // Tiny pixel bamboo leaves on corners
    drawPixelRect(ctx, x + 5, y + 8, 4, 2, '#62985d');
    drawPixelRect(ctx, x + 7, y + 10, 4, 2, '#85bc72');
    drawPixelRect(ctx, x + 89, y + 8, 4, 2, '#62985d');
    drawPixelRect(ctx, x + 87, y + 10, 4, 2, '#85bc72');
    // Crisp text
    ctx.fillStyle = '#4b3322';
    ctx.font = 'bold 11px "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('回回面包店', x + 49, y + 18);
    ctx.textAlign = 'left';
  }

  function drawBrickOven(ctx, x, y, state, theme, tSec) {
    // Chimney
    drawPixelRect(ctx, x + 22, 26, 36, 62, '#c89e78');
    drawPixelRect(ctx, x + 24, 26, 32, 62, '#d8b38f');
    drawPixelRect(ctx, x + 18, 82, 44, 6, '#8b5c3e');

    // Main brick oven dome
    drawPixelRect(ctx, x + 4, y, 76, 120, '#b56e4d');
    drawPixelRect(ctx, x + 8, y + 4, 68, 114, '#cb8460');
    // Brick pattern
    for (let by = y + 8; by < y + 110; by += 12) {
      drawPixelRect(ctx, x + 8, by, 68, 1, '#9c5a3d');
      const offset = (by / 12) % 2 === 0 ? 14 : 26;
      for (let bx = x + offset; bx < x + 72; bx += 22) {
        drawPixelRect(ctx, bx, by, 1, 12, '#9c5a3d');
      }
    }

    // Hearth counter ledge
    drawPixelRect(ctx, x, y + 72, 84, 8, '#7d5539');
    drawPixelRect(ctx, x + 2, y + 73, 80, 4, '#a67550');

    // Oven arch opening
    drawPixelRect(ctx, x + 18, y + 26, 48, 46, '#43281d');
    drawPixelRect(ctx, x + 22, y + 22, 40, 6, '#43281d');

    // Glowing flickering firelight inside oven!
    const flicker = Math.sin(tSec * 9) * 2;
    drawPixelRect(ctx, x + 22, y + 54, 40, 18, '#a63e1f');
    drawPixelRect(ctx, x + 26, y + 46 + flicker * 0.4, 32, 24, '#e56f2c');
    drawPixelRect(ctx, x + 31, y + 52 - flicker * 0.5, 22, 18, '#f9ba4a');
    drawPixelRect(ctx, x + 36, y + 58, 12, 10, '#fff3b8');

    // Warm oven light aura on floor & nearby counter
    const glowAlpha = (state.isBaking ? 0.28 : 0.14) + theme.lightGlow * 0.14;
    const grad = ctx.createRadialGradient(x + 42, y + 56, 8, x + 42, y + 56, 68);
    grad.addColorStop(0, `rgba(255, 178, 86, ${glowAlpha})`);
    grad.addColorStop(1, 'rgba(255, 178, 86, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - 10, y - 6, 130, 145);

    // Firewood stacked under hearth
    drawPixelRect(ctx, x + 16, y + 86, 52, 28, '#523424');
    for (let i = 0; i < 4; i++) {
      drawPixelRect(ctx, x + 20 + i * 11, y + 98, 9, 12, '#8b5c3b');
      drawPixelRect(ctx, x + 22 + i * 11, y + 100, 5, 8, '#c29263');
    }

    // Little baked bread aroma steam wisps rising
    ctx.fillStyle = 'rgba(255, 252, 242, 0.55)';
    for (let s = 0; s < 3; s++) {
      const sy = y + 20 - ((tSec * 12 + s * 14) % 28);
      const sx = x + 30 + s * 11 + Math.sin(tSec * 2 + s) * 2;
      ctx.fillRect(Math.round(sx), Math.round(sy), 3, 4);
    }
  }

  function drawKneadingCounter(ctx, x, y, state) {
    // Counter body
    drawPixelRect(ctx, x, y + 6, 102, 50, '#b57b4a');
    drawPixelRect(ctx, x + 4, y + 12, 94, 40, '#cc9460');
    // Panels
    drawPixelRect(ctx, x + 10, y + 18, 36, 28, '#be8450');
    drawPixelRect(ctx, x + 56, y + 18, 36, 28, '#be8450');
    // Countertop maple wood surface
    drawPixelRect(ctx, x - 3, y, 108, 9, '#6e4a2e');
    drawPixelRect(ctx, x - 1, y + 1, 104, 6, '#f2d9b1');
    // Rolling pin & flour bowl on counter
    drawPixelRect(ctx, x + 8, y + 2, 16, 4, '#d99e62');
    drawPixelRect(ctx, x + 5, y + 3, 3, 2, '#8a5933');
    drawPixelRect(ctx, x + 24, y + 3, 3, 2, '#8a5933');
    // Flour dusting spot in center
    drawPixelRect(ctx, x + 38, y + 2, 28, 4, '#fffaf0');
    if (state.mode !== 'cuddle') {
      // Soft dough ball waiting on the kneading board
      drawPixelRect(ctx, x + 46, y - 3, 14, 7, '#f8ebd0');
      drawPixelRect(ctx, x + 48, y - 5, 10, 3, '#fffaf0');
    }
  }

  function drawDisplayCase(ctx, x, y, state) {
    // Wooden base cabinet
    drawPixelRect(ctx, x, y + 34, 106, 30, '#9c683d');
    drawPixelRect(ctx, x + 4, y + 38, 98, 22, '#be8553');
    // Glass showcase top
    drawPixelRect(ctx, x, y, 106, 36, '#6e4a2e');
    drawPixelRect(ctx, x + 3, y + 3, 100, 30, 'rgba(232, 248, 240, 0.72)');
    // Middle wooden shelf inside glass
    drawPixelRect(ctx, x + 3, y + 18, 100, 3, '#a47042');

    // Render actual stocked pastries individually across both glass shelves (up to 6 visible!)
    const displayList = [];
    Object.keys(state.inventory).forEach((k) => {
      const count = state.inventory[k] || 0;
      for (let i = 0; i < count && displayList.length < 6; i++) {
        displayList.push(k);
      }
    });
    if (displayList.length === 0) {
      displayList.push('calico_toast', 'baoyu_croissant');
    }
    displayList.forEach((pId, idx) => {
      const row = idx < 3 ? 0 : 1;
      const col = idx % 3;
      const px = x + 10 + col * 30;
      const py = y + 3 + row * 15;
      window.BakerySprites.drawPastry(ctx, pId, px, py, 1);
    });

    // Crisp glass shine streaks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.fillRect(x + 8, y + 5, 4, 24);
    ctx.fillRect(x + 15, y + 5, 2, 18);
    ctx.fillRect(x + 86, y + 6, 3, 22);
  }

  function drawBambooCatBed(ctx, x, y) {
    // Woven rattan basket rim
    drawPixelRect(ctx, x + 4, y + 26, 114, 28, '#9e6b3b');
    drawPixelRect(ctx, x + 8, y + 22, 106, 30, '#c69358');
    // Soft matcha-bamboo leaf plush cushion inside
    drawPixelRect(ctx, x + 12, y + 18, 98, 26, '#87b875');
    drawPixelRect(ctx, x + 16, y + 20, 90, 20, '#b7db9c');
    drawPixelRect(ctx, x + 22, y + 24, 78, 12, '#d5ecc0');
    // Cute little woven basket texture lines
    for (let bx = x + 12; bx < x + 114; bx += 10) {
      drawPixelRect(ctx, bx, y + 44, 6, 3, '#84552d');
    }
    // Tiny bamboo leaf pillow detail
    drawPixelRect(ctx, x + 98, y + 24, 10, 5, '#62965a');
  }

  // Unlockable Decorations
  function drawWindChime(ctx, x, y, tSec) {
    const sway = Math.round(Math.sin(tSec * 2.4 + windGust) * 3);
    drawPixelRect(ctx, x, y - 6, 2, 8, '#5a3d28');
    // Glass bell
    drawPixelRect(ctx, x - 5, y + 2, 12, 10, '#bfe6dc');
    drawPixelRect(ctx, x - 3, y + 4, 4, 4, '#ffffff');
    // Bamboo-green paper strip swaying
    drawPixelRect(ctx, x + sway - 1, y + 12, 4, 15, '#78b06d');
    drawPixelRect(ctx, x + sway, y + 14, 2, 8, '#eef9e6');
  }

  function drawCatnipPots(ctx, x, y, tSec) {
    const sway = Math.round(Math.sin(tSec * 2) * 1);
    // Terracotta pot 1
    drawPixelRect(ctx, x, y + 10, 14, 10, '#c76e4b');
    drawPixelRect(ctx, x - 1, y + 8, 16, 3, '#df8560');
    drawPixelRect(ctx, x + 4 + sway, y, 2, 9, '#5e9655');
    drawPixelRect(ctx, x + 7 - sway, y + 2, 2, 7, '#82bb72');
    drawPixelRect(ctx, x + 10 + sway, y + 1, 2, 8, '#5e9655');
    // Mini bamboo pot 2
    drawPixelRect(ctx, x + 22, y + 11, 12, 9, '#739e68');
    drawPixelRect(ctx, x + 26, y + 2, 3, 10, '#5a9455');
    drawPixelRect(ctx, x + 29, y + 4, 5, 2, '#91c67c');
  }

  function drawTeaSet(ctx, x, y, tSec) {
    // Low wooden stool
    drawPixelRect(ctx, x, y + 10, 32, 6, '#9c683d');
    drawPixelRect(ctx, x + 4, y + 16, 4, 14, '#7d522f');
    drawPixelRect(ctx, x + 24, y + 16, 4, 14, '#7d522f');
    // Ceramic matcha teapot & cup
    drawPixelRect(ctx, x + 5, y + 3, 10, 7, '#6b9d68');
    drawPixelRect(ctx, x + 7, y + 1, 6, 2, '#4f7a4d');
    drawPixelRect(ctx, x + 15, y + 5, 3, 2, '#6b9d68');
    drawPixelRect(ctx, x + 21, y + 6, 6, 4, '#faf4e6');
    // Warm tea steam
    const sy = y - ((Math.floor(tSec * 6) % 6));
    drawPixelRect(ctx, x + 23, sy, 2, 3, 'rgba(255,255,255,0.65)');
  }

  function drawCatPainting(ctx, x, y) {
    drawPixelRect(ctx, x, y, 28, 24, '#754e32');
    drawPixelRect(ctx, x + 2, y + 2, 24, 20, '#e3f1d8');
    // Tiny abstract pixel Huihui & Baoyu silhouettes inside portrait!
    drawPixelRect(ctx, x + 5, y + 11, 8, 8, '#8b6545');
    drawPixelRect(ctx, x + 7, y + 15, 4, 4, '#faf6ee');
    drawPixelRect(ctx, x + 14, y + 10, 9, 9, '#ea903d');
    drawPixelRect(ctx, x + 16, y + 15, 5, 4, '#fdf6e6');
    // Little pixel heart between them
    drawPixelRect(ctx, x + 12, y + 6, 4, 3, '#e87e87');
  }

  function drawFairyLights(ctx, tSec, glowStrength) {
    // Wire draped across ceiling beam
    for (let lx = 24; lx < W - 20; lx += 4) {
      const sag = Math.round(Math.sin((lx / W) * Math.PI * 3) * 6);
      drawPixelRect(ctx, lx, 26 + Math.abs(sag), 4, 1, '#4b382a');
    }
    for (let i = 0; i < 11; i++) {
      const lx = 36 + i * 40;
      const ly = 28 + Math.abs(Math.round(Math.sin((lx / W) * Math.PI * 3) * 6));
      const pulse = 0.65 + 0.35 * Math.sin(tSec * 3.2 + i * 0.9);
      ctx.fillStyle = `rgba(255, 224, 130, ${(0.22 + glowStrength * 0.32) * pulse})`;
      ctx.fillRect(lx - 5, ly - 3, 12, 12);
      drawPixelRect(ctx, lx, ly + 1, 3, 3, '#fff6c7');
    }
  }

  function drawLuckyCat(ctx, x, y, tSec) {
    // Cute golden Maneki-neko on the display cabinet corner waving its paw!
    const wave = Math.floor(tSec * 2.6) % 2;
    drawPixelRect(ctx, x, y + 14, 16, 4, '#b83c3c'); // red cushion
    drawPixelRect(ctx, x + 2, y + 4, 12, 11, '#f7d054'); // gold body
    drawPixelRect(ctx, x + 3, y + 5, 10, 9, '#ffe382');
    drawPixelRect(ctx, x + 3, y + 1, 3, 3, '#f7d054'); // left ear
    drawPixelRect(ctx, x + 10, y + 1, 3, 3, '#f7d054'); // right ear
    drawPixelRect(ctx, x + 4, y + 6, 2, 1, '#4a301c'); // left eye
    drawPixelRect(ctx, x + 10, y + 6, 2, 1, '#4a301c'); // right eye
    drawPixelRect(ctx, x + 5, y + 9, 6, 2, '#d94848'); // red collar
    drawPixelRect(ctx, x + 7, y + 10, 2, 2, '#fff08a'); // bell
    // Waving paw!
    drawPixelRect(ctx, x + 12, y + (wave ? 4 : 6), 3, 5, '#ffe382');
    drawPixelRect(ctx, x + 12, y + (wave ? 4 : 6), 3, 2, '#e89598');
  }

  function drawBreadBanner(ctx, x, y) {
    // Hand-drawn wooden-framed bakery menu chalkboard on the left brick wall
    drawPixelRect(ctx, x, y, 22, 34, '#6e492e');
    drawPixelRect(ctx, x + 2, y + 2, 18, 30, '#364d3e');
    // Mini chalk title & bread lines
    drawPixelRect(ctx, x + 5, y + 5, 12, 2, '#f7e9c4');
    drawPixelRect(ctx, x + 4, y + 10, 4, 3, '#f0b35e'); // tiny toast icon
    drawPixelRect(ctx, x + 10, y + 11, 8, 1, '#e8f0e4');
    drawPixelRect(ctx, x + 4, y + 16, 4, 3, '#e8903c'); // tiny croissant
    drawPixelRect(ctx, x + 10, y + 17, 7, 1, '#e8f0e4');
    drawPixelRect(ctx, x + 4, y + 22, 4, 3, '#9bd17b'); // tiny matcha bun
    drawPixelRect(ctx, x + 10, y + 23, 8, 1, '#e8f0e4');
    drawPixelRect(ctx, x + 6, y + 28, 10, 1, '#f5d27a');
  }

  function drawBambooCatTree(ctx, x, y, tSec) {
    // 3-tier lush green bamboo cat tower against the right wall edge
    drawPixelRect(ctx, x + 4, y + 56, 26, 6, '#5c8c4f'); // bamboo base
    drawPixelRect(ctx, x + 6, y + 57, 22, 3, '#84bd6d');
    // Segmented emerald bamboo main trunk
    drawPixelRect(ctx, x + 13, y + 14, 6, 44, '#4e884b');
    drawPixelRect(ctx, x + 14, y + 14, 2, 44, '#79b86c');
    for (let ry = y + 20; ry < y + 56; ry += 10) {
      drawPixelRect(ctx, x + 12, ry, 8, 2, '#cde3b2'); // bamboo joint rings
    }
    // Mid woven bamboo perch
    drawPixelRect(ctx, x + 2, y + 36, 24, 5, '#598f51');
    drawPixelRect(ctx, x + 4, y + 34, 20, 2, '#e4f3d4');
    // Top bamboo perch + sprouting bamboo leaves
    drawPixelRect(ctx, x + 6, y + 10, 24, 6, '#598f51');
    drawPixelRect(ctx, x + 8, y + 8, 20, 2, '#e4f3d4');
    drawPixelRect(ctx, x + 2, y + 7, 5, 2, '#629c59');
    drawPixelRect(ctx, x + 4, y + 5, 4, 2, '#92cb7c');
    // Swaying toy pom-pom
    const sway = Math.round(Math.sin(tSec * 2.8) * 2);
    drawPixelRect(ctx, x + 8, y + 16, 1, 7, '#5a3d28');
    drawPixelRect(ctx, x + 7 + sway, y + 23, 4, 4, '#f28fa2');
  }

  function drawCabinCatBed(ctx, x, y) {
    // Cozy pitched-roof wooden cabin cat house on the sunny floor!
    drawPixelRect(ctx, x + 8, y, 24, 4, '#784c2e');
    drawPixelRect(ctx, x + 4, y + 4, 32, 5, '#99643d');
    drawPixelRect(ctx, x, y + 9, 40, 5, '#b57b4a'); // roof eaves
    drawPixelRect(ctx, x + 4, y + 14, 32, 26, '#d9ab76'); // cabin walls
    drawPixelRect(ctx, x + 6, y + 16, 28, 22, '#e8c493');
    // Arched cat doorway + cozy green pillow inside
    drawPixelRect(ctx, x + 12, y + 20, 16, 18, '#4a301f');
    drawPixelRect(ctx, x + 14, y + 18, 12, 4, '#4a301f');
    drawPixelRect(ctx, x + 14, y + 33, 12, 5, '#8ec27a');
    drawPixelRect(ctx, x + 16, y + 34, 8, 3, '#c8e6b4');
    // Tiny wood plank shadow & nameplate
    drawPixelRect(ctx, x + 2, y + 38, 36, 3, '#8a5934');
  }

  function drawFeatherWand(ctx, x, y, tSec, isReady) {
    // Wooden wand leaning beside Baoyu's bed tipped with a bobbing pixel bird/feather!
    const bob = Math.round(Math.sin(tSec * (isReady ? 6.5 : 2.6)) * (isReady ? 3 : 1.5));
    // Stand base
    drawPixelRect(ctx, x + 8, y + 34, 10, 4, '#7d5232');
    // Diagonal wooden stick
    for (let i = 0; i < 14; i++) {
      drawPixelRect(ctx, x + 12 - Math.floor(i * 0.5), y + 34 - i * 2, 2, 2, '#b87f4d');
    }
    // Thin string
    drawPixelRect(ctx, x + 5, y + 8, 1, 9 + bob, '#5a3d28');
    // Cute sky-blue & gold bird-feather tip!
    const fy = y + 16 + bob;
    drawPixelRect(ctx, x + 2, fy, 7, 5, '#59b5db');
    drawPixelRect(ctx, x + 3, fy + 1, 4, 2, '#d8f4ff');
    drawPixelRect(ctx, x + 8, fy + 1, 2, 2, '#f5c443'); // tiny beak / plume
    drawPixelRect(ctx, x + 1, fy + 4, 3, 2, '#78c97e'); // tail feather
    if (isReady) {
      // Twinkling sparkle inviting the player to play the 30s feather mini-game!
      const sp = Math.floor(tSec * 5) % 2;
      drawPixelRect(ctx, x + 4, fy - 5 - sp, 2, 4, '#ffe57a');
      drawPixelRect(ctx, x + 3, fy - 4 - sp, 4, 2, '#ffe57a');
    }
  }

  function drawCatCan(ctx, x, y) {
    // Stacked pixel gourmet cat-food tins on counter corner
    drawPixelRect(ctx, x, y + 6, 12, 7, '#c74c52');
    drawPixelRect(ctx, x + 1, y + 5, 10, 2, '#cfd6dc'); // metal lid
    drawPixelRect(ctx, x + 3, y + 8, 6, 3, '#fff7e8'); // fish label
    drawPixelRect(ctx, x + 4, y + 9, 4, 1, '#5ca3c9');
    drawPixelRect(ctx, x + 10, y + 6, 10, 7, '#4f8db8');
    drawPixelRect(ctx, x + 11, y + 5, 8, 2, '#cfd6dc');
    drawPixelRect(ctx, x + 13, y + 8, 4, 3, '#fff7e8');
  }

  function drawCatFountain(ctx, x, y, tSec) {
    // Cute ceramic automatic cat water fountain with gentle animated blue water stream
    drawPixelRect(ctx, x, y + 9, 20, 10, '#6a5343');
    drawPixelRect(ctx, x + 1, y + 10, 18, 8, '#fbf8f1');
    drawPixelRect(ctx, x + 3, y + 11, 14, 3, '#7bc8e2'); // water basin
    // Central fountain spout
    drawPixelRect(ctx, x + 8, y + 3, 4, 8, '#e3e8ec');
    const drip = Math.floor(tSec * 8) % 3;
    drawPixelRect(ctx, x + 6, y + 4 + drip, 2, 4, '#9ce0f5');
    drawPixelRect(ctx, x + 12, y + 5 + ((drip + 1) % 3), 2, 4, '#9ce0f5');
    drawPixelRect(ctx, x + 9, y + 2, 2, 2, '#d9f6ff');
  }

  function drawCatFoodBowl(ctx, x, y) {
    // Ceramic bowl heaped full with crunchy kibble
    drawPixelRect(ctx, x + 3, y + 1, 12, 4, '#8f5a34'); // heaped kibble
    drawPixelRect(ctx, x + 5, y, 8, 2, '#c48347');
    drawPixelRect(ctx, x + 4, y + 2, 2, 1, '#e0a25e');
    drawPixelRect(ctx, x + 10, y + 2, 2, 1, '#e0a25e');
    drawPixelRect(ctx, x, y + 4, 18, 8, '#5a3d28'); // bowl rim
    drawPixelRect(ctx, x + 1, y + 5, 16, 6, '#fffaf0');
    drawPixelRect(ctx, x + 3, y + 7, 12, 3, '#72b5d6'); // blue stripe
  }

  function drawSecurityCam(ctx, x, y, tSec) {
    // Wall-mounted pixel security camera with blinking indicator LED!
    drawPixelRect(ctx, x + 8, y + 10, 6, 4, '#5e666e'); // mount bracket
    drawPixelRect(ctx, x + 10, y + 7, 3, 4, '#7d8690');
    drawPixelRect(ctx, x + 2, y + 2, 14, 8, '#4f575e'); // camera body outline
    drawPixelRect(ctx, x + 3, y + 3, 12, 6, '#f4f6f8');
    drawPixelRect(ctx, x + 2, y + 4, 3, 4, '#39414a'); // lens barrel
    drawPixelRect(ctx, x + 3, y + 5, 2, 2, '#69b3d6'); // blue glass lens
    // Blinking recording LED
    const blinkOn = Math.floor(tSec * 2) % 2 === 0;
    drawPixelRect(ctx, x + 12, y + 4, 2, 2, blinkOn ? '#e84c4c' : '#56b868');
  }

  // Draw Huihui & Baoyu in the live scene!
  function drawCats(ctx, state, tSec) {
    const S = window.BakerySprites;
    const blinkCycle = Math.floor(tSec * 1.4) % 7 === 0;
    const bob = Math.round(Math.sin(tSec * 3.2) * 0.8);

    const eqH = (state.equipped && state.equipped.huihui) || {};
    const eqB = (state.equipped && state.equipped.baoyu) || {};

    if (state.mode === 'cuddle') {
      // Iconic Bamboo-Photo Cuddle Mode on the cozy cushion!
      const sleeping = Math.floor(tSec * 0.6) % 3 !== 0;
      S.drawDuoCuddle(ctx, 344, 166 + bob, 2, sleeping, false, { huihui: eqH, baoyu: eqB });
      if (Math.floor(tSec * 1.5) % 2 === 0) {
        drawTinyHeart(ctx, 398, 152 + Math.round(Math.sin(tSec * 3) * 3));
      }
    } else {
      // 1. Huihui at the Kneading Counter (wearing her equipped head & body accessories!)
      let huiPose = blinkCycle ? 'blink' : 'sit';
      let huiX = 122;
      let huiY = 104 + bob;
      if (state.activeVisitor && state.activeVisitor.type === 'dasangmen' && state.activeVisitor.arguing) {
        huiPose = 'angry';
        huiY = 102 + Math.round(Math.sin(tSec * 14) * 1.2);
      } else if (state.huihuiMood === 'happy') {
        huiPose = 'happy';
      } else if (state.huihuiMood === 'boba') {
        huiPose = 'boba';
      } else if (state.isBaking || Math.floor(tSec * 0.5) % 4 === 1) {
        huiPose = Math.floor(tSec * 4) % 2 === 0 ? 'knead1' : 'knead2';
        huiY = 114;
      }
      S.drawHuihui(ctx, huiX, huiY, 2, huiPose, {
        headAcc: eqH.head || null,
        bodyAcc: eqH.body || null
      });

      // 2. Baoyu loafing warmly in the sunlit bamboo cat bed (wearing his equipped head & body accessories!)
      let baoPose = blinkCycle ? 'blink' : 'loaf';
      if (state.baoyuMood === 'happy') baoPose = 'happy';
      else if (state.baoyuMood === 'eat') baoPose = Math.floor(tSec * 5) % 2 === 0 ? 'eat1' : 'eat2';

      S.drawBaoyu(ctx, 356, 174 + bob, 2, baoPose, {
        headAcc: eqB.head || null,
        bodyAcc: eqB.body || null
      });
    }

    // 3. Special In-Store Cats on the Indoor Floor Rug (大嗓门, 三来, 腰果, 瓜子, 贴贴彩蛋!)
    const v = state.activeVisitor;
    if (state.dasangmenTiegunCuddle) {
      // Dasangmen x Tiegun indoor rug cuddle!
      S.drawDasangmenTiegunCuddle(ctx, 146, 200, 2, tSec);
    } else if (state.headbonkActive) {
      // Adorable Dasangmen x Guazi head-bonk right on the cozy matcha floor rug!
      S.drawDasangmenGuaziHeadbonk(ctx, 146, 200, 2, tSec);
    } else {
      if (v && v.type === 'dasangmen') {
        const dPose = v.arguing
          ? Math.floor(tSec * 8) % 2 === 0
            ? 'shout'
            : 'idle'
          : v.helping
            ? 'happy'
            : 'idle';
        const dx = v.arguing ? 186 : 166;
        const dy = v.arguing ? 198 + Math.round(Math.sin(tSec * 16) * 1.5) : 200 + bob;
        S.drawDasangmen(ctx, dx, dy, 2, dPose, Boolean(v.arguing));

        if (v.arguing) {
          // Comic 老吴猫 shouting lines & anger marks!
          drawAngerMark(ctx, 182, 110);
          drawAngerMark(ctx, 198, 194);
          ctx.fillStyle = '#e55c5c';
          const wave = Math.floor(tSec * 10) % 2;
          ctx.fillRect(180 - wave * 2, 206, 5, 2);
          ctx.fillRect(178 - wave * 2, 212, 6, 2);
        } else if (!v.helping && v.wantedId) {
          drawWantedBubble(ctx, v, dx + 48, dy - 4);
        }
      } else if (v && v.type === 'sanlai') {
        const sPose = Math.floor(tSec * 3.4) % 2 === 0 ? 'bounce' : 'idle';
        const sHop = sPose === 'bounce' ? -2 : 0;
        S.drawSanlai(ctx, 164, 198 + sHop, 2, sPose, false);
        if (v.wantedId) drawWantedBubble(ctx, v, 214, 194);
      } else if (v && v.type === 'yaoguo') {
        const yPose = v.yaoguoSlapped ? 'slap' : v.yaoguoClicks > 0 ? 'happy' : 'idle';
        S.drawYaoguo(ctx, 164, 198 + bob, 2, yPose, false);
        if (v.wantedId) drawWantedBubble(ctx, v, 214, 194);
      } else if (v && v.type === 'sanlai_yaoguo') {
        const sPose = Math.floor(tSec * 2.2) % 3 === 0 ? 'bounce' : 'idle';
        const yPose = v.yaoguoSlapped ? 'slap' : v.yaoguoClicks > 0 ? 'happy' : 'idle';
        S.drawSanlaiYaoguoDuo(ctx, 138, 192 + bob, 2, yPose, sPose, false);
        if (v.wantedId) drawWantedBubble(ctx, v, 238, 192);
      }

      if (state.guaziPresent) {
        const gPose = state.isBaking
          ? Math.floor(tSec * 5) % 2 === 0
            ? 'knead1'
            : 'knead2'
          : 'happy';
        S.drawGuazi(ctx, 108, 204 + bob, 2, gPose, false);
      }
    }
  }

  function drawWantedBubble(ctx, v, bx, by) {
    const S = window.BakerySprites;
    const isHighlight = Boolean(v.isDouble || v.yaoguoPaysAll);
    drawPixelRect(ctx, bx, by, 28, 20, '#5a3d28');
    drawPixelRect(ctx, bx + 1, by + 1, 26, 18, isHighlight ? '#fff7d6' : '#fffdf5');
    drawPixelRect(ctx, bx - 2, by + 11, 3, 3, '#5a3d28');
    drawPixelRect(ctx, bx - 1, by + 11, 2, 2, isHighlight ? '#fff7d6' : '#fffdf5');
    if (v.wantedId) {
      S.drawPastry(ctx, v.wantedId, bx + 2, by + 2, 1);
      ctx.fillStyle = isHighlight ? '#c4581e' : '#4b3322';
      ctx.font = 'bold 8px monospace';
      ctx.fillText(`x${v.qty || 1}`, bx + 16, by + 14);
    }
  }

  function drawAngerMark(ctx, x, y) {
    ctx.fillStyle = '#e04f4f';
    ctx.fillRect(x, y, 2, 4);
    ctx.fillRect(x + 2, y + 2, 2, 2);
    ctx.fillRect(x + 6, y, 2, 4);
    ctx.fillRect(x + 4, y + 2, 2, 2);
    ctx.fillRect(x, y + 6, 2, 4);
    ctx.fillRect(x + 2, y + 6, 2, 2);
    ctx.fillRect(x + 6, y + 6, 2, 4);
    ctx.fillRect(x + 4, y + 6, 2, 2);
  }

  function drawVisitorAtWindow(ctx, state, tSec) {
    const v = state.activeVisitor;
    if (!v) return;
    // All special cat-only customers (大嗓门, 三来, 腰果) appear indoors on the floor rug, NOT at the window!
    // Only human college students and Tiegun with his human college girl appear at the window!
    if (v.type !== 'student' && v.type !== 'tiegun') return;

    const S = window.BakerySprites;
    const bounce = Math.round(Math.sin(tSec * 2.4) * 1);

    if (v.type === 'tiegun') {
      // Human college girl stands at the window; Tiegun is beside her unless cuddling Dasangmen on the indoor rug!
      S.drawStudent(ctx, v.companionId, 340, 102 + bounce, 2);
      if (!state.dasangmenTiegunCuddle) {
        S.drawTiegun(ctx, 382, 110 + bounce, 2, false);
      }
    } else {
      // Classic Stardew Valley-style human 咪友 standing cleanly behind the wooden window sill!
      S.drawStudent(ctx, v.studentId, 356, 102 + bounce, 2);
    }

    const bx = v.type === 'tiegun' ? 404 : 398;
    const by = 84 + bounce;
    drawWantedBubble(ctx, v, bx, by);
  }

  function drawTinyHeart(ctx, x, y) {
    ctx.fillStyle = '#e87683';
    ctx.fillRect(x, y, 2, 2);
    ctx.fillRect(x + 4, y, 2, 2);
    ctx.fillRect(x - 1, y + 1, 8, 3);
    ctx.fillRect(x + 1, y + 4, 4, 2);
    ctx.fillRect(x + 2, y + 6, 2, 1);
  }

  function drawParticles(ctx) {
    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const p = fxParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        fxParticles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.kind === 'heart') {
        drawTinyHeart(ctx, Math.round(p.x), Math.round(p.y));
      } else if (p.kind === 'flour') {
        drawPixelRect(ctx, p.x, p.y, 4, 4, '#fffdf7');
      } else if (p.kind === 'sparkle') {
        drawPixelRect(ctx, p.x, p.y - 2, 2, 6, '#ffe585');
        drawPixelRect(ctx, p.x - 2, p.y, 6, 2, '#ffe585');
      } else if (p.kind === 'leaf') {
        drawPixelRect(ctx, p.x, p.y, 5, 2, '#6ea862');
        drawPixelRect(ctx, p.x + 1, p.y - 1, 3, 1, '#9fd083');
      }
      ctx.globalAlpha = 1;
    }
  }

  // Main render entry called every animation frame
  function render(ctx, state, nowMs) {
    ctx.imageSmoothingEnabled = false;
    const tSec = nowMs / 1000;
    const theme = TIME_THEMES[state.timeOfDay] || TIME_THEMES.morning;
    if (windGust > 0.02) windGust *= 0.96;
    else windGust = 0;

    // 1. Exterior Bamboo Forest
    drawBambooForest(ctx, state.timeOfDay, theme, tSec);

    // 2. Active Visitor peeking outside the window
    drawVisitorAtWindow(ctx, state, tSec);

    // 3. Cozy Bakery Interior
    drawBakeryInterior(ctx, state, theme, tSec);

    // 4. Huihui & Baoyu
    drawCats(ctx, state, tSec);

    // 5. Time-of-day interior atmosphere tint
    ctx.fillStyle = theme.indoorTint;
    ctx.fillRect(0, 0, W, H);

    // 6. Interactive particles
    drawParticles(ctx);
  }

  // Click hit-testing in virtual 480x270 coordinates
  function hitTest(vx, vy, state) {
    if (state.decor.includes('feather_wand') && vx >= 418 && vx <= 448 && vy >= 168 && vy <= 216) return 'feather_wand';
    if (state.mode === 'cuddle') {
      if (vx >= 336 && vx <= 448 && vy >= 156 && vy <= 238) return 'duo';
    } else {
      if (vx >= 112 && vx <= 194 && vy >= 98 && vy <= 176) return 'huihui';
      if (vx >= 346 && vx <= 446 && vy >= 168 && vy <= 238) return 'baoyu';
    }
    if (state.decor.includes('windchime') && vx >= 110 && vx <= 134 && vy >= 28 && vy <= 68) return 'windchime';
    if (vx >= 10 && vx <= 94 && vy >= 86 && vy <= 206) return 'oven';
    if (vx >= 214 && vx <= 322 && vy >= 150 && vy <= 216) return 'display';
    if (state.dasangmenTiegunCuddle && vx >= 142 && vx <= 246 && vy >= 194 && vy <= 254) return 'dasangmen_tiegun';
    if (state.headbonkActive && vx >= 142 && vx <= 236 && vy >= 196 && vy <= 252) return 'headbonk';
    const v = state.activeVisitor;
    if (v && vy >= 190 && vy <= 256) {
      if (v.type === 'dasangmen' && vx >= 158 && vx <= 246) return 'dasangmen_inside';
      if (v.type === 'sanlai' && vx >= 156 && vx <= 228) return 'visitor_sanlai';
      if (v.type === 'yaoguo' && vx >= 156 && vx <= 228) return 'visitor_yaoguo';
      if (v.type === 'sanlai_yaoguo' && vx >= 134 && vx <= 246) {
        return vx > 190 ? 'visitor_yaoguo' : 'visitor_sanlai';
      }
    }
    if (v && (v.type === 'student' || v.type === 'tiegun') && vx >= 330 && vx <= 444 && vy >= 58 && vy <= 156) {
      return 'visitor';
    }
    if (vx >= 98 && vx <= 444 && vy >= 28 && vy <= 146) return 'bamboo';
    return 'floor';
  }

  return {
    W,
    H,
    render,
    hitTest,
    spawnParticle,
    triggerBambooGust
  };
})();

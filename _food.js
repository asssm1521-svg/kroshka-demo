    // ===================== MENU ILLUSTRATIONS =====================
    const FOOD_IDS = {
      'raf-caramel': 1, cappuccino: 1, 'iced-matcha': 1, 'espresso-tonic': 1,
      'hot-chocolate': 1, 'sea-buckthorn-tea': 1, 'croissant-classic': 1,
      'croissant-almond': 1, 'croissant-pistachio': 1, 'macarons-box': 1,
      'san-sebastian': 1, napoleon: 1
    };
    const foodCache = {};

    function itemImage(item) {
      if (item && item.id && FOOD_IDS[item.id]) return foodArt(item.id);
      if (item && item.img && String(item.img).indexOf('data:') === 0) return item.img;
      return foodArt('cappuccino');
    }

    function foodArt(id) {
      const key = FOOD_IDS[id] ? id : 'cappuccino';
      if (foodCache[key]) return foodCache[key];
      const c = document.createElement('canvas');
      c.width = 800; c.height = 600;
      const ctx = c.getContext('2d');
      const sky = ctx.createLinearGradient(0, 0, 0, 600);
      sky.addColorStop(0, '#f7f1e8');
      sky.addColorStop(1, '#e6d3bd');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 800, 600);
      const glow = ctx.createRadialGradient(160, 30, 10, 240, 120, 460);
      glow.addColorStop(0, 'rgba(255,255,255,0.75)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 800, 600);
      ctx.fillStyle = '#d7b48f';
      ctx.beginPath();
      ctx.ellipse(400, 530, 390, 62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c49970';
      ctx.beginPath();
      ctx.ellipse(400, 556, 390, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      if (key === 'raf-caramel' || key === 'cappuccino' || key === 'hot-chocolate') {
        drawCup(ctx, 400, 330, key);
      } else if (key === 'iced-matcha' || key === 'espresso-tonic' || key === 'sea-buckthorn-tea') {
        drawGlass(ctx, 400, 300, key);
      } else if (key === 'croissant-classic' || key === 'croissant-almond' || key === 'croissant-pistachio') {
        drawCroissant(ctx, 400, 320, key);
      } else if (key === 'macarons-box') {
        drawMacarons(ctx, 400, 340);
      } else if (key === 'san-sebastian') {
        drawCheesecake(ctx, 390, 300);
      } else {
        drawNapoleon(ctx, 400, 310);
      }
      foodCache[key] = c.toDataURL('image/jpeg', 0.86);
      return foodCache[key];
    }

    function drawHeart(ctx, x, y, s, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 0.45);
      ctx.bezierCurveTo(-0.55, 0.1, -0.85, -0.35, -0.4, -0.65);
      ctx.bezierCurveTo(-0.12, -0.86, 0, -0.55, 0, -0.36);
      ctx.bezierCurveTo(0, -0.55, 0.12, -0.86, 0.4, -0.65);
      ctx.bezierCurveTo(0.85, -0.35, 0.55, 0.1, 0, 0.45);
      ctx.fill();
      ctx.restore();
    }

    function drawCup(ctx, x, y, kind) {
      ctx.save();
      ctx.fillStyle = 'rgba(48, 28, 16, 0.18)';
      ctx.beginPath();
      ctx.ellipse(x, y + 118, 168, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f4ece3';
      ctx.beginPath();
      ctx.ellipse(x, y + 102, 150, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e4d5c4';
      ctx.lineWidth = 2;
      ctx.stroke();
      const body = ctx.createLinearGradient(x - 120, y, x + 120, y);
      body.addColorStop(0, '#e7d8c8');
      body.addColorStop(0.28, '#fffaf4');
      body.addColorStop(0.62, '#f6ece2');
      body.addColorStop(1, '#c9b09a');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.moveTo(x - 92, y + 78);
      ctx.bezierCurveTo(x - 108, y + 10, x - 102, y - 78, x - 86, y - 96);
      ctx.lineTo(x + 86, y - 96);
      ctx.bezierCurveTo(x + 102, y - 78, x + 108, y + 10, x + 92, y + 78);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fbf7f2';
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(x + 108, y - 6, 58, -1.15, 1.15);
      ctx.stroke();
      const liquids = { 'raf-caramel': '#c9854a', cappuccino: '#8d5a32', 'hot-chocolate': '#4a2c1c' };
      ctx.fillStyle = liquids[kind] || '#8d5a32';
      ctx.beginPath();
      ctx.ellipse(x, y - 96, 86, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = kind === 'hot-chocolate' ? '#f3e2cc' : '#fffaf3';
      ctx.beginPath();
      ctx.ellipse(x, y - 100, 74, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      if (kind === 'hot-chocolate') {
        ctx.fillStyle = '#fff8f1';
        ctx.beginPath();
        ctx.ellipse(x - 18, y - 112, 28, 16, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 16, y - 118, 24, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5a3824';
        for (let i = 0; i < 18; i++) ctx.fillRect(x - 40 + (i * 17) % 80, y - 124 + (i % 4) * 3, 2, 2);
      } else {
        drawHeart(ctx, x, y - 104, kind === 'raf-caramel' ? 34 : 28, kind === 'raf-caramel' ? '#f6d7b0' : '#fff');
      }
      ctx.restore();
    }

    function drawGlass(ctx, x, y, kind) {
      const tones = {
        'iced-matcha': ['#d7e7c4', '#7ea85a', '#f4f7ef'],
        'espresso-tonic': ['#f3ddb0', '#c47a3a', '#3b2418'],
        'sea-buckthorn-tea': ['#ffd7a4', '#ef8b34', '#fff4e4']
      };
      const [glass, liquid, top] = tones[kind] || tones['iced-matcha'];
      ctx.save();
      ctx.fillStyle = 'rgba(48, 28, 16, 0.16)';
      ctx.beginPath();
      ctx.ellipse(x, y + 168, 90, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = glass;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 58, y - 150);
      ctx.lineTo(x - 78, y + 130);
      ctx.quadraticCurveTo(x, y + 152, x + 78, y + 130);
      ctx.lineTo(x + 58, y - 150);
      ctx.closePath();
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = liquid;
      ctx.fillRect(x - 90, y - 10, 180, 180);
      ctx.fillStyle = top;
      ctx.fillRect(x - 90, y - 24, 180, 28);
      if (kind === 'iced-matcha') {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        [[-20, 20], [18, 48], [-8, 78]].forEach(([dx, dy]) => {
          ctx.fillRect(x + dx, y + dy, 34, 26);
        });
      }
      ctx.restore();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(x - 30, y - 140);
      ctx.lineTo(x - 40, y + 120);
      ctx.stroke();
      if (kind === 'espresso-tonic') {
        ctx.fillStyle = '#ef9a3a';
        ctx.beginPath();
        ctx.arc(x + 62, y + 10, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f7e2b8';
        ctx.beginPath();
        ctx.arc(x + 62, y + 10, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      if (kind === 'sea-buckthorn-tea') {
        ctx.fillStyle = '#e25b2a';
        [[-16, 40], [10, 70], [-4, 96]].forEach(([dx, dy]) => {
          ctx.beginPath();
          ctx.ellipse(x + dx, y + dy, 8, 6, 0.4, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.strokeStyle = '#4f6f47';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + 10, y - 20);
        ctx.quadraticCurveTo(x + 40, y - 70, x + 24, y - 120);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawCroissant(ctx, x, y, kind) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.5);
      const g = ctx.createLinearGradient(-160, -40, 160, 80);
      g.addColorStop(0, '#f0c27a');
      g.addColorStop(0.45, '#e0973e');
      g.addColorStop(1, '#b86a28');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-150, 30);
      ctx.bezierCurveTo(-40, -150, 120, -130, 168, 10);
      ctx.bezierCurveTo(90, -70, 10, -40, -70, 48);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(120, 62, 24, 0.45)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(-120 + i * 18, 24 - i * 4);
        ctx.quadraticCurveTo(20, -90 + i * 16, 140 - i * 8, 6);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255, 236, 210, 0.7)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-90, 8);
      ctx.quadraticCurveTo(10, -70, 120, -8);
      ctx.stroke();
      if (kind === 'croissant-almond') {
        ctx.fillStyle = '#f4e7cf';
        for (let i = 0; i < 8; i++) {
          ctx.save();
          ctx.translate(-40 + i * 22, -20 + (i % 2) * 14);
          ctx.rotate(-0.6);
          ctx.beginPath();
          ctx.ellipse(0, 0, 14, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      if (kind === 'croissant-pistachio') {
        ctx.strokeStyle = '#7d9a52';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(-30, -10);
        ctx.quadraticCurveTo(30, -40, 70, 6);
        ctx.stroke();
        ctx.fillStyle = '#c43848';
        [[20, -24], [48, -8], [8, 6]].forEach(([dx, dy]) => {
          ctx.beginPath();
          ctx.arc(dx, dy, 8, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();
    }

    function drawMacaronShell(ctx, x, y, color) {
      ctx.fillStyle = 'rgba(60,30,20,0.12)';
      ctx.beginPath();
      ctx.ellipse(x, y + 28, 46, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y + 8, 42, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x, y - 8, 40, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.ellipse(x - 10, y - 14, 14, 6, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawMacarons(ctx, x, y) {
      drawMacaronShell(ctx, x - 120, y + 10, '#e7a8b8');
      drawMacaronShell(ctx, x, y - 16, '#d9c7a4');
      drawMacaronShell(ctx, x + 120, y + 14, '#8eaa68');
      drawMacaronShell(ctx, x - 48, y + 46, '#e7c1d8');
      drawMacaronShell(ctx, x + 62, y + 52, '#c9a06a');
    }

    function drawCheesecake(ctx, x, y) {
      ctx.save();
      ctx.fillStyle = 'rgba(48,28,16,0.15)';
      ctx.beginPath();
      ctx.ellipse(x + 10, y + 130, 150, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f3e6d4';
      ctx.beginPath();
      ctx.moveTo(x - 20, y + 20);
      ctx.lineTo(x + 150, y + 70);
      ctx.lineTo(x + 120, y + 130);
      ctx.lineTo(x - 70, y + 90);
      ctx.closePath();
      ctx.fill();
      const top = ctx.createLinearGradient(x, y - 40, x + 80, y + 80);
      top.addColorStop(0, '#6b3a24');
      top.addColorStop(0.4, '#a8683c');
      top.addColorStop(1, '#3e2418');
      ctx.fillStyle = top;
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 10);
      ctx.lineTo(x + 170, y - 20);
      ctx.lineTo(x + 150, y + 70);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,220,180,0.25)';
      ctx.fillRect(x + 20, y + 8, 70, 8);
      ctx.restore();
    }

    function drawNapoleon(ctx, x, y) {
      ctx.save();
      ctx.fillStyle = 'rgba(48,28,16,0.14)';
      ctx.beginPath();
      ctx.ellipse(x, y + 120, 150, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? '#f6efe4' : '#e2b56a';
        ctx.fillRect(x - 120, y + 70 - i * 28, 240, i % 2 ? 16 : 10);
      }
      ctx.fillStyle = '#f7f1e6';
      ctx.beginPath();
      ctx.ellipse(x, y - 46, 90, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(90,60,40,0.35)';
      for (let i = 0; i < 40; i++) {
        ctx.fillRect(x - 100 + (i * 37) % 200, y - 20 + (i % 5) * 16, 2, 2);
      }
      ctx.restore();
    }


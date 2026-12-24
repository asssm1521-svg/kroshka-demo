    // ===================== THREE.JS CAFÉ STILL LIFE =====================
    function initHero3D() {
      const canvas = document.getElementById('hero3dCanvas');
      if (!canvas || !window.THREE) return;
      const stage = canvas.parentElement;

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.35 : 1.85));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
      camera.position.set(0.2, 2.6, 8.2);

      try {
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x241812);
        const addPanel = (w, h, color, x, y, z) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color }));
          m.position.set(x, y, z);
          m.lookAt(0, 0.4, 0);
          envScene.add(m);
        };
        addPanel(16, 8, 0xfff4e4, 0, 6.5, 8);
        addPanel(7, 7, 0xffb15a, 6.5, 3.2, -2);
        addPanel(6, 4, 0xd7e6ff, -6, 4, 5);
        addPanel(10, 4, 0x3a241c, 0, 1, -8);
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(envScene, 0.045).texture;
        pmrem.dispose();
      } catch (e) {}

      scene.add(new THREE.HemisphereLight(0xfff3e4, 0x3a2418, 0.72));
      const keyLight = new THREE.DirectionalLight(0xfff0dc, 2.25);
      keyLight.position.set(4.8, 8.4, 3.6);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 24;
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.bias = -0.00025;
      if ('normalBias' in keyLight.shadow) keyLight.shadow.normalBias = 0.02;
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0xd5e4f8, 0.55);
      fillLight.position.set(-5.2, 3.4, 4.2);
      scene.add(fillLight);
      const rimLight = new THREE.DirectionalLight(0xe29a45, 1.45);
      rimLight.position.set(-2.2, 4.6, -5.4);
      scene.add(rimLight);

      function canvasTex(size, draw, color) {
        const c = document.createElement('canvas');
        c.width = c.height = size;
        draw(c.getContext('2d'), size);
        const tex = new THREE.CanvasTexture(c);
        if (color) tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 8;
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        return tex;
      }

      const ceramicMap = canvasTex(512, (ctx, n) => {
        ctx.fillStyle = '#f4efe8';
        ctx.fillRect(0, 0, n, n);
        for (let i = 0; i < 2200; i++) {
          ctx.fillStyle = 'rgba(120,96,74,' + (Math.random() * 0.07) + ')';
          ctx.fillRect(Math.random() * n, Math.random() * n, 1.2, 1.2);
        }
      }, true);
      const ceramicBump = canvasTex(256, (ctx, n) => {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, n, n);
        for (let i = 0; i < 900; i++) {
          const v = 118 + Math.floor(Math.random() * 24);
          ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
          ctx.fillRect(Math.random() * n, Math.random() * n, 2, 2);
        }
      }, false);
      const woodMap = canvasTex(512, (ctx, n) => {
        ctx.fillStyle = '#6b4330';
        ctx.fillRect(0, 0, n, n);
        for (let y = 0; y < n; y++) {
          const wave = Math.sin(y * 0.045) * 10 + Math.sin(y * 0.01) * 16;
          const r = 92 + (y % 7) * 3;
          ctx.strokeStyle = 'rgba(' + r + ',' + (58 + (y % 5) * 2) + ',32,0.55)';
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(n * 0.3, y + wave, n * 0.7, y - wave * 0.4, n, y + wave * 0.2);
          ctx.stroke();
        }
        for (let i = 0; i < 30; i++) {
          ctx.strokeStyle = 'rgba(40,22,12,0.25)';
          ctx.beginPath();
          ctx.moveTo(Math.random() * n, 0);
          ctx.lineTo(Math.random() * n, n);
          ctx.stroke();
        }
      }, true);
      const linenMap = canvasTex(256, (ctx, n) => {
        ctx.fillStyle = '#f3ecdf';
        ctx.fillRect(0, 0, n, n);
        for (let y = 0; y < n; y += 2) {
          for (let x = 0; x < n; x += 2) {
            if (((x >> 2) + (y >> 2)) % 2 === 0) {
              ctx.fillStyle = 'rgba(150,120,90,0.16)';
              ctx.fillRect(x, y, 2, 2);
            }
          }
        }
      }, true);
      const beanMap = canvasTex(128, (ctx) => {
        const g = ctx.createLinearGradient(20, 10, 110, 120);
        g.addColorStop(0, '#6a3d24');
        g.addColorStop(0.55, '#3a2114');
        g.addColorStop(1, '#1a0d08');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
        ctx.strokeStyle = '#120804';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(64, 10);
        ctx.bezierCurveTo(42, 48, 86, 80, 64, 118);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,210,170,0.25)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, 30);
        ctx.quadraticCurveTo(48, 50, 36, 78);
        ctx.stroke();
      }, true);

      function makeLatteTexture(mode) {
        const c = document.createElement('canvas');
        c.width = c.height = 512;
        const ctx = c.getContext('2d');
        const cx = 256, cy = 256;
        if (mode === 'espresso') {
          const g = ctx.createRadialGradient(cx, cy, 30, cx, cy, 250);
          g.addColorStop(0, '#4a2b18');
          g.addColorStop(0.45, '#6a4124');
          g.addColorStop(0.72, '#c48a52');
          g.addColorStop(1, '#3a2416');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 512, 512);
          ctx.strokeStyle = 'rgba(90,48,24,0.35)';
          ctx.lineWidth = 3;
          for (let i = 0; i < 7; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy + 40, 40 + i * 22, Math.PI * 1.05, Math.PI * 1.95);
            ctx.stroke();
          }
        } else {
          const pal = {
            coffee: ['#b57a45', '#8a5228', '#5c3114', '#3a1e0c', '#fff8ef', '#7a4a28'],
            matcha: ['#9fbe78', '#6d9448', '#3f5e2c', '#2c4420', '#f7fbf2', '#5e843c'],
            choco: ['#6a4030', '#4a2a1c', '#2c1810', '#1a0e08', '#f0d2b4', '#3a2014']
          }[mode] || ['#b57a45', '#8a5228', '#5c3114', '#3a1e0c', '#fff8ef', '#7a4a28'];
          const g = ctx.createRadialGradient(cx - 30, cy - 36, 16, cx, cy, 250);
          g.addColorStop(0, pal[0]);
          g.addColorStop(0.5, pal[1]);
          g.addColorStop(0.82, pal[2]);
          g.addColorStop(1, pal[3]);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 512, 512);
          const heart = (x, y, size, color, alpha) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(size, size);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(0, 0.45);
            ctx.bezierCurveTo(-0.55, 0.1, -0.85, -0.35, -0.4, -0.65);
            ctx.bezierCurveTo(-0.12, -0.86, 0, -0.55, 0, -0.36);
            ctx.bezierCurveTo(0, -0.55, 0.12, -0.86, 0.4, -0.65);
            ctx.bezierCurveTo(0.85, -0.35, 0.55, 0.1, 0, 0.45);
            ctx.fill();
            ctx.restore();
          };
          heart(cx, cy + 48, 170, pal[4], 0.94);
          heart(cx, cy + 10, 112, pal[5], 0.35);
          heart(cx, cy - 8, 108, pal[4], 0.96);
          heart(cx, cy - 62, 48, '#fff', 1);
          ctx.strokeStyle = pal[2];
          ctx.globalAlpha = 0.28;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 108);
          ctx.quadraticCurveTo(cx + 6, cy, cx, cy + 130);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        for (let i = 0; i < 700; i++) {
          ctx.fillStyle = 'rgba(255,248,236,' + (Math.random() * 0.08) + ')';
          ctx.beginPath();
          ctx.arc(Math.random() * 512, Math.random() * 512, Math.random() * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        const tex = new THREE.CanvasTexture(c);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 8;
        return tex;
      }

      const porcelain = new THREE.MeshPhysicalMaterial({
        map: ceramicMap,
        bumpMap: ceramicBump,
        bumpScale: 0.012,
        color: 0xf7f2ea,
        roughness: 0.18,
        metalness: 0.02,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.05
      });
      const brass = new THREE.MeshPhysicalMaterial({
        color: 0xc6924a,
        roughness: 0.28,
        metalness: 1,
        envMapIntensity: 1.4,
        clearcoat: 0.25,
        clearcoatRoughness: 0.2
      });
      const woodMat = new THREE.MeshPhysicalMaterial({
        map: woodMap,
        color: 0x8a5a3c,
        roughness: 0.62,
        metalness: 0.02,
        clearcoat: 0.18,
        clearcoatRoughness: 0.45
      });
      const pastryMat = new THREE.MeshPhysicalMaterial({
        color: 0xc47b34,
        roughness: 0.62,
        metalness: 0.02,
        clearcoat: 0.38,
        clearcoatRoughness: 0.42
      });
      const almondMat = new THREE.MeshStandardMaterial({ color: 0xf3e6cf, roughness: 0.72 });
      const sugarMat = new THREE.MeshStandardMaterial({ color: 0xfffaf4, roughness: 0.4 });
      const beanMat = new THREE.MeshStandardMaterial({ map: beanMap, roughness: 0.42, metalness: 0.04 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x4f6f47, roughness: 0.55 });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.06,
        metalness: 0,
        transmission: 0.72,
        transparent: true,
        opacity: 0.38,
        envMapIntensity: 1.3
      });

      const group = new THREE.Group();
      scene.add(group);

      const table = new THREE.Mesh(new THREE.CylinderGeometry(3.45, 3.52, 0.18, 96), woodMat);
      table.position.y = -0.09;
      table.receiveShadow = true;
      group.add(table);
      const apronMat = woodMat.clone();
      apronMat.color = new THREE.Color(0x4e3022);
      const apron = new THREE.Mesh(new THREE.CylinderGeometry(3.52, 3.58, 0.1, 64), apronMat);
      apron.position.y = -0.2;
      apron.receiveShadow = true;
      group.add(apron);

      function shadowBlob(radius) {
        const c = document.createElement('canvas');
        c.width = c.height = 256;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
        g.addColorStop(0, 'rgba(0,0,0,0.38)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(radius, radius),
          new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.y = 0.012;
        return mesh;
      }

      function lathe(pairs, segs, mat) {
        const mesh = new THREE.Mesh(new THREE.LatheGeometry(pairs.map(p => new THREE.Vector2(p[0], p[1])), segs), mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        return mesh;
      }

      const steamWisps = [];
      function addSteam(parent, count, height) {
        const c = document.createElement('canvas');
        c.width = c.height = 128;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
        g.addColorStop(0, 'rgba(255,250,244,0.5)');
        g.addColorStop(0.45, 'rgba(255,246,236,0.16)');
        g.addColorStop(1, 'rgba(255,246,236,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
        const tex = new THREE.CanvasTexture(c);
        for (let i = 0; i < count; i++) {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false }));
          sp.userData = { phase: (i / count) * 3.2, ox: (Math.random() - 0.5) * 0.28, oz: (Math.random() - 0.5) * 0.28, sway: Math.random() * 6, h: height };
          parent.add(sp);
          steamWisps.push(sp);
        }
      }

      const mainCoffeeMat = new THREE.MeshPhysicalMaterial({
        map: makeLatteTexture('coffee'),
        roughness: 0.28,
        metalness: 0,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22
      });

      function buildCup(opts) {
        const root = new THREE.Group();
        const cupMat = porcelain.clone();
        cupMat.side = THREE.DoubleSide;
        const saucer = lathe([
          [0.00, 0.02], [0.52, 0.02], [0.62, 0.0], [0.78, 0.03],
          [1.15, 0.07], [1.32, 0.12], [1.38, 0.155], [1.32, 0.185],
          [1.05, 0.12], [0.64, 0.07], [0.0, 0.055]
        ], 72, cupMat);
        root.add(saucer);
        const rimS = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.012, 12, 80), brass);
        rimS.rotation.x = Math.PI / 2;
        rimS.position.y = 0.16;
        root.add(rimS);
        const cup = lathe([
          [0.00, 0.045], [0.40, 0.045], [0.48, 0.02], [0.54, 0.07],
          [0.50, 0.1], [0.62, 0.16], [0.74, 0.36], [0.86, 0.68],
          [0.94, 1.02], [0.99, 1.2], [1.03, 1.26], [0.98, 1.3],
          [0.93, 1.26], [0.89, 1.12], [0.82, 0.74], [0.72, 0.36],
          [0.64, 0.18], [0.00, 0.16]
        ], 80, cupMat);
        root.add(cup);
        const lip = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.016, 14, 80), brass);
        lip.rotation.x = Math.PI / 2;
        lip.position.y = 1.285;
        root.add(lip);
        const handle = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CubicBezierCurve3(
          new THREE.Vector3(0.92, 1.02, 0),
          new THREE.Vector3(1.62, 1.12, 0),
          new THREE.Vector3(1.58, 0.28, 0),
          new THREE.Vector3(0.78, 0.34, 0)
        ), 40, 0.072, 16, false), cupMat);
        handle.castShadow = true;
        root.add(handle);
        const drinkMat = opts.coffeeMat || new THREE.MeshPhysicalMaterial({
          map: makeLatteTexture(opts.drink || 'espresso'),
          roughness: opts.drink === 'espresso' ? 0.42 : 0.3,
          clearcoat: 0.4,
          clearcoatRoughness: 0.3
        });
        const coffee = new THREE.Mesh(new THREE.CircleGeometry(opts.drink === 'espresso' ? 0.8 : 0.84, 64), drinkMat);
        coffee.rotation.x = -Math.PI / 2;
        coffee.position.y = 1.1;
        root.add(coffee);
        const meniscus = new THREE.Mesh(
          new THREE.TorusGeometry(0.8, 0.012, 8, 40),
          new THREE.MeshBasicMaterial({ color: 0x3a2416, transparent: true, opacity: 0.28 })
        );
        meniscus.rotation.x = Math.PI / 2;
        meniscus.position.y = 1.105;
        root.add(meniscus);
        if (opts.spoon) {
          const spoon = new THREE.Group();
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.028, 1.15, 12), brass);
          stem.rotation.z = Math.PI / 2;
          stem.scale.z = 0.45;
          spoon.add(stem);
          const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 12), brass);
          bowl.scale.set(1.35, 0.22, 0.82);
          bowl.position.set(0.62, 0, 0);
          spoon.add(bowl);
          spoon.position.set(0.05, 0.1, 0.95);
          spoon.rotation.set(0.15, -0.35, 0.04);
          spoon.scale.setScalar(0.92);
          root.add(spoon);
        }
        if (opts.steam) addSteam(root, opts.steam, 1.2);
        root.scale.setScalar(opts.scale || 1);
        return root;
      }

      const PLACE = {
        cup: { x: 0.1, z: -0.06 },
        croissant: { x: 1.82, z: 1.32 },
        macaron: { x: -1.52, z: 1.22 },
        espresso: { x: -1.82, z: -0.82 },
        pitcher: { x: 1.02, z: -1.45 },
        bowl: { x: 2.12, z: -0.72 },
        herb: { x: -0.2, z: -1.62 }
      };

      const mainCup = buildCup({ coffeeMat: mainCoffeeMat, drink: 'coffee', spoon: true, steam: 8, scale: 1 });
      mainCup.position.set(PLACE.cup.x, 0, PLACE.cup.z);
      group.add(mainCup);
      const cupShadow = shadowBlob(2.5);
      cupShadow.position.set(PLACE.cup.x, 0.012, PLACE.cup.z);
      group.add(cupShadow);

      const espresso = buildCup({ drink: 'espresso', steam: 4, scale: 0.6 });
      espresso.position.set(PLACE.espresso.x, 0, PLACE.espresso.z);
      espresso.rotation.y = 0.8;
      group.add(espresso);

      function makeCroissant() {
        const root = new THREE.Group();
        const geo = new THREE.TorusGeometry(0.48, 0.13, 18, 64, Math.PI * 1.2);
        const pos = geo.attributes.position;
        const arc = Math.PI * 1.2;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          let u = Math.atan2(y, x);
          if (u < -0.25) u += Math.PI * 2;
          const t = Math.min(1, Math.max(0, u / arc));
          const cx = Math.cos(u) * 0.48;
          const cy = Math.sin(u) * 0.48;
          const dx = x - cx, dy = y - cy;
          const taper = 0.2 + 0.8 * Math.sin(Math.PI * t);
          const around = Math.atan2(z, Math.hypot(dx, dy) || 0.0001);
          const flake = (1 + 0.075 * Math.sin(around * 5 + t * 12)) * (1 + 0.04 * Math.sin(t * 26));
          pos.setXYZ(i, cx + dx * taper * flake, cy + dy * taper * flake, z * taper * flake);
        }
        geo.computeVertexNormals();
        const body = new THREE.Mesh(geo, pastryMat);
        body.rotation.x = -Math.PI / 2;
        body.rotation.z = 0.15;
        body.position.y = 0.16;
        body.castShadow = true;
        body.receiveShadow = true;
        root.add(body);
        for (let i = 0; i < 8; i++) {
          const a = -0.9 + i * 0.22;
          const almond = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), almondMat);
          almond.scale.set(1.7, 0.28, 0.65);
          almond.position.set(Math.sin(a) * 0.36, 0.24, Math.cos(a) * 0.16);
          almond.rotation.set(0.5, a, 0.4);
          almond.castShadow = true;
          root.add(almond);
        }
        for (let i = 0; i < 16; i++) {
          const s = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), sugarMat);
          s.position.set((Math.random() - 0.5) * 0.55, 0.22 + Math.random() * 0.06, (Math.random() - 0.5) * 0.32);
          root.add(s);
        }
        return root;
      }

      const pastryPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.74, 0.05, 48), porcelain);
      pastryPlate.position.set(PLACE.croissant.x, 0.03, PLACE.croissant.z);
      pastryPlate.castShadow = true;
      pastryPlate.receiveShadow = true;
      group.add(pastryPlate);
      const croissant = makeCroissant();
      croissant.position.set(PLACE.croissant.x, 0.05, PLACE.croissant.z);
      croissant.rotation.y = -0.6;
      group.add(croissant);
      const crossShadow = shadowBlob(1.5);
      crossShadow.position.set(PLACE.croissant.x, 0.012, PLACE.croissant.z);
      group.add(crossShadow);

      const cinnamonMat = new THREE.MeshStandardMaterial({ color: 0x8d5a32, roughness: 0.8 });
      for (let i = 0; i < 2; i++) {
        const stick = new THREE.Mesh(new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(0.025, 0.42, 4, 8) : new THREE.CylinderGeometry(0.025, 0.025, 0.48, 8), cinnamonMat);
        stick.position.set(PLACE.croissant.x + 0.55, 0.04, PLACE.croissant.z - 0.55 + i * 0.08);
        stick.rotation.set(Math.PI / 2, 0.2 + i, 0.4);
        stick.castShadow = true;
        group.add(stick);
      }

      function makeMacaron(shellHex, fillHex) {
        const gmesh = new THREE.Group();
        const shell = new THREE.MeshPhysicalMaterial({ color: shellHex, roughness: 0.5, clearcoat: 0.32, clearcoatRoughness: 0.38 });
        const ganache = new THREE.MeshPhysicalMaterial({ color: fillHex, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.18 });
        const bot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 16), shell);
        bot.scale.set(1, 0.38, 1);
        const top = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 16), shell);
        top.scale.set(1, 0.46, 1);
        top.position.y = 0.1;
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.195, 0.05, 24), shell);
        foot.position.y = 0.045;
        const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.035, 20), ganache);
        fill.position.y = 0.05;
        [bot, top, foot, fill].forEach(m => { m.castShadow = true; m.receiveShadow = true; gmesh.add(m); });
        return gmesh;
      }
      const macPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.68, 0.045, 40), porcelain);
      macPlate.position.set(PLACE.macaron.x, 0.028, PLACE.macaron.z);
      macPlate.receiveShadow = true;
      group.add(macPlate);
      const macColors = [[0xe7b4c2, 0xc46b86], [0xe7d7b8, 0xd8b07a], [0x9bb572, 0xc45b6a]];
      macColors.forEach((pair, i) => {
        const m = makeMacaron(pair[0], pair[1]);
        m.position.set(PLACE.macaron.x + (i - 1) * 0.34, 0.06, PLACE.macaron.z + (i === 1 ? -0.08 : 0.06));
        m.rotation.y = i * 0.4;
        group.add(m);
      });

      const pitcherMat = porcelain.clone();
      pitcherMat.side = THREE.DoubleSide;
      const pitcher = new THREE.Group();
      pitcher.add(lathe([
        [0.00, 0.0], [0.34, 0.0], [0.4, 0.05], [0.36, 0.14],
        [0.42, 0.55], [0.48, 0.9], [0.4, 1.02], [0.32, 0.98]
      ], 48, pitcherMat));
      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.1, 0.26, 12), pitcherMat);
      spout.position.set(0.4, 0.96, 0);
      spout.rotation.z = -1.05;
      spout.castShadow = true;
      pitcher.add(spout);
      const pHandle = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CubicBezierCurve3(
        new THREE.Vector3(-0.36, 0.86, 0),
        new THREE.Vector3(-0.78, 0.78, 0),
        new THREE.Vector3(-0.72, 0.28, 0),
        new THREE.Vector3(-0.34, 0.22, 0)
      ), 24, 0.045, 12, false), pitcherMat);
      pHandle.castShadow = true;
      pitcher.add(pHandle);
      const milk = new THREE.Mesh(new THREE.CircleGeometry(0.3, 28), new THREE.MeshPhysicalMaterial({
        color: 0xfffaf6, roughness: 0.16, clearcoat: 0.45, clearcoatRoughness: 0.2
      }));
      milk.rotation.x = -Math.PI / 2;
      milk.position.y = 0.96;
      pitcher.add(milk);
      pitcher.position.set(PLACE.pitcher.x, 0, PLACE.pitcher.z);
      pitcher.rotation.y = -0.7;
      group.add(pitcher);

      const bowlMat = woodMat.clone();
      bowlMat.color = new THREE.Color(0x6b4128);
      const bowl = lathe([
        [0.02, 0.05], [0.36, 0.06], [0.5, 0.02], [0.56, 0.1],
        [0.5, 0.24], [0.28, 0.3], [0.02, 0.3]
      ], 40, bowlMat);
      bowl.position.set(PLACE.bowl.x, 0, PLACE.bowl.z);
      group.add(bowl);
      for (let i = 0; i < 11; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), beanMat);
        b.scale.set(0.7, 0.46, 1.15);
        const inside = i < 8;
        const a = i * 1.7;
        const r = inside ? 0.05 + (i % 3) * 0.09 : 0.62;
        b.position.set(
          PLACE.bowl.x + Math.cos(a) * r,
          inside ? 0.12 + (i % 3) * 0.045 : 0.06,
          PLACE.bowl.z + Math.sin(a) * (inside ? r : 0.2 + (i % 2) * 0.08)
        );
        b.rotation.set(i, a, i * 0.3);
        b.castShadow = true;
        group.add(b);
      }

      const herb = new THREE.Group();
      const tumbler = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.46, 24, 1, true), glassMat);
      tumbler.position.y = 0.26;
      herb.add(tumbler);
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.22, 16), new THREE.MeshPhysicalMaterial({
        color: 0xd5eccf, roughness: 0.15, transparent: true, opacity: 0.55
      }));
      water.position.y = 0.16;
      herb.add(water);
      for (let i = 0; i < 4; i++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.28, 6), leafMat);
        leaf.position.set(Math.sin(i) * 0.04, 0.48 + (i % 2) * 0.08, Math.cos(i) * 0.04);
        leaf.rotation.set(0.4 * (i - 1.5), i, 0.3);
        herb.add(leaf);
      }
      herb.position.set(PLACE.herb.x, 0, PLACE.herb.z);
      group.add(herb);

      const napkin = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.82, 6, 4), new THREE.MeshStandardMaterial({
        map: linenMap, color: 0xf6f1e8, roughness: 0.9
      }));
      napkin.rotation.x = -Math.PI / 2;
      napkin.position.set(0.15, 0.02, 1.15);
      napkin.receiveShadow = true;
      group.add(napkin);

      const dustGeo = new THREE.BufferGeometry();
      const dustCount = 40;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        dustPos[i * 3] = (Math.random() - 0.5) * 6;
        dustPos[i * 3 + 1] = Math.random() * 2.4 + 0.2;
        dustPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      }
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
        color: 0xffd7a8, size: 0.035, transparent: true, opacity: 0.35, depthWrite: false
      }));
      scene.add(dust);

      const PRESETS = {
        table: { rot: -0.62, tilt: 0.18, look: [0.15, 0.45, 0.15], dist: 8.35 },
        cup: { rot: -0.28, tilt: 0.24, look: [PLACE.cup.x, 0.78, PLACE.cup.z], dist: 4.55 },
        croissant: { rot: -0.94, tilt: 0.32, look: [PLACE.croissant.x, 0.28, PLACE.croissant.z], dist: 4.15 },
        macaron: { rot: 0.9, tilt: 0.34, look: [PLACE.macaron.x, 0.28, PLACE.macaron.z], dist: 4.05 },
        espresso: { rot: 2.0, tilt: 0.3, look: [PLACE.espresso.x, 0.48, PLACE.espresso.z], dist: 3.9 },
        pitcher: { rot: -2.5, tilt: 0.22, look: [PLACE.pitcher.x, 0.62, PLACE.pitcher.z], dist: 4.35 }
      };
      const focus = { local: new THREE.Vector3(0.15, 0.45, 0.15), dist: 8.35 };
      let targetRotY = PRESETS.table.rot;
      let targetRotX = PRESETS.table.tilt;
      let spinning = true;
      let dragging = false;
      let lastX = 0, lastY = 0;
      let activeModel = 'table';

      function showModel(id) {
        const p = PRESETS[id] || PRESETS.table;
        activeModel = id;
        focus.local.set(p.look[0], p.look[1], p.look[2]);
        focus.dist = p.dist;
        targetRotY = p.rot;
        targetRotX = p.tilt;
        document.querySelectorAll('[data-model3d]').forEach(btn => {
          btn.classList.toggle('is-on', btn.getAttribute('data-model3d') === id);
        });
      }
      document.querySelectorAll('[data-model3d]').forEach(btn => {
        btn.addEventListener('click', () => showModel(btn.getAttribute('data-model3d')));
      });
      document.querySelectorAll('[data-drink3d]').forEach(btn => {
        btn.addEventListener('click', () => {
          const prev = mainCoffeeMat.map;
          mainCoffeeMat.map = makeLatteTexture(btn.getAttribute('data-drink3d'));
          mainCoffeeMat.needsUpdate = true;
          if (prev) prev.dispose();
          document.querySelectorAll('[data-drink3d]').forEach(b => b.classList.toggle('is-on', b === btn));
        });
      });

      function resize() {
        const w = stage.clientWidth || 640;
        const h = stage.clientHeight || 480;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener('resize', resize);

      canvas.addEventListener('pointerdown', e => {
        dragging = true;
        spinning = false;
        lastX = e.clientX;
        lastY = e.clientY;
        const spinBtn = document.getElementById('toggle3DSpinBtn');
        if (spinBtn) spinBtn.textContent = I18N[state.lang].btnPlay3D;
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      window.addEventListener('pointermove', e => {
        if (!dragging) return;
        targetRotY += (e.clientX - lastX) * 0.008;
        targetRotX = Math.max(-0.05, Math.min(0.62, targetRotX + (e.clientY - lastY) * 0.005));
        lastX = e.clientX;
        lastY = e.clientY;
      });
      canvas.addEventListener('wheel', e => {
        e.preventDefault();
        focus.dist = Math.max(3.1, Math.min(10, focus.dist + e.deltaY * 0.004));
      }, { passive: false });

      const spinBtn = document.getElementById('toggle3DSpinBtn');
      if (spinBtn) {
        spinBtn.addEventListener('click', () => {
          spinning = !spinning;
          spinBtn.textContent = spinning ? I18N[state.lang].btnPause3D : I18N[state.lang].btnPlay3D;
        });
      }

      const look = new THREE.Vector3();
      const desired = new THREE.Vector3();
      let camDist = focus.dist;
      const clock = new THREE.Clock();
      group.rotation.y = targetRotY;

      function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        if (spinning && !dragging && activeModel === 'table') targetRotY += 0.0024;
        group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
        group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
        camDist += (focus.dist - camDist) * 0.07;
        look.copy(focus.local);
        group.localToWorld(look);
        desired.set(look.x + 0.15, look.y + camDist * 0.32, look.z + camDist * 0.96);
        camera.position.lerp(desired, 0.08);
        camera.lookAt(look);
        dust.rotation.y = t * 0.03;
        steamWisps.forEach(sp => {
          const cycle = sp.userData.h > 1 ? 3.2 : 2.4;
          const p = (t * 0.48 + sp.userData.phase) % cycle;
          const norm = p / cycle;
          sp.position.set(
            sp.userData.ox + Math.sin(t * 1.3 + sp.userData.sway) * (0.05 + norm * 0.12),
            1.18 + norm * sp.userData.h,
            sp.userData.oz + Math.cos(t * 0.9 + sp.userData.sway) * 0.06
          );
          const sc = 0.35 + norm * 0.85;
          sp.scale.set(sc, sc, 1);
          sp.material.opacity = Math.sin(norm * Math.PI) * 0.32;
        });
        renderer.render(scene, camera);
      }
      animate();
    }


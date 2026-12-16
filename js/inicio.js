/* Loseel · página de inicio: portada con cortina azul y trabajos en ruta */
"use strict";
(() => {
  const hero = $(".hero"), heroLogo = $("#heroLogo"), logoMini = $("#logoMini");
  $(".lo", heroLogo).classList.add("le"); $(".lo", heroLogo).style.setProperty("--i", 0);

  /* ---- intro: la cortina azul se recoge en una franja y termina siendo la barra del centro del logo ---- */
  function portada() {
    const b = $(".b3d-meta", heroLogo), cort = $(".cortina", hero);
    if (QUIETO) { hero.classList.remove("pre"); return; }
    /* antes de empezar el logo ya tiene su tamaño final (solo está invisible): se mide la barra azul */
    const cr = $(".hero-fijo", hero).getBoundingClientRect(), q = b.getBoundingClientRect();
    cort.style.setProperty("--bt", (q.top - cr.top) + "px"); cort.style.setProperty("--bl", (q.left - cr.left) + "px");
    cort.style.setProperty("--br", (cr.right - q.right) + "px"); cort.style.setProperty("--bb", (cr.bottom - q.bottom) + "px");
    const tira = Math.max(26, q.width * 2.6), sl = q.left - cr.left - (tira - q.width) / 2;
    cort.style.setProperty("--sl", sl + "px"); cort.style.setProperty("--sr", (cr.width - sl - tira) + "px");
    hero.classList.remove("pre"); hero.classList.add("play");
    try { sessionStorage.setItem("intro", "1"); } catch (e) {}
  }
  const fuentes = document.fonts ? document.fonts.load("900 100px Unbounded").then(() => document.fonts.ready) : Promise.resolve();
  Promise.race([fuentes, new Promise(r => setTimeout(r, 1500))]).then(() => requestAnimationFrame(portada));

  /* ---- al bajar: se entra por la barra oscura del logo hasta que llena la pantalla de negro ---- */
  const imgs = [$(".l3a", heroLogo), $(".l3c", heroLogo), $(".l3b", heroLogo)], ZOOM = [1, 4.1602, 16.6805], NAT = [1400, 1600, 1800];
  const nom = $(".nom", heroLogo), caja3d = $(".logo3d", heroLogo);
  setTimeout(() => imgs.slice(1).forEach(i => { if (i.dataset.src) { i.src = i.dataset.src; i.removeAttribute("data-src"); } }), 2600);
  let miniOn = false, hUlt = -1, off = [], D = 300, c0x = 0, c0y = 0, sFin = 30, capa = 0, bx = 0, by = 0;
  function medirHero() {
    imgs.forEach(i => { i.style.width = i.style.height = i.style.transform = ""; });
    const r = caja3d.getBoundingClientRect(), a = imgs[0].getBoundingClientRect(), f = $(".hero-fijo", hero).getBoundingClientRect();
    off = imgs.map(i => [i.offsetLeft, i.offsetTop]); D = a.width; c0x = a.left + D / 2 - r.left; c0y = a.top + D / 2 - r.top;   /* centro de la barra oscura dentro de la caja */
    bx = r.left - f.left; by = r.top - f.top;                                   /* caja respecto a la pantalla fija */
    sFin = Math.max(f.width / (D * .161), f.height / (D * .384)) * 1.6; hUlt = -1;
  }
  medirHero(); LOSEEL.medir.push(medirHero);
  LOSEEL.cuadro.push((y, vh, now, yr = y) => {
    const m = yr > vh * .55; if (m !== miniOn) { miniOn = m; logoMini.classList.toggle("ver", m); hero.classList.toggle("fuera", m); }
    if (QUIETO) return;
    const alto = Math.max(1, hero.offsetHeight - vh), p = cl(y / alto), k = Math.round(p * 600) / 600;
    LOSEEL.fondoForzado = yr >= hero.offsetHeight - vh * .5 ? null : (k > .7 ? "negra" : (k > .02 ? "clara" : null));
    if (k === hUlt) return; hUlt = k;
    hero.classList.toggle("zoom", k > 0);
    const e = Math.pow(k, 2.3), s = 1 + e * (sFin - 1), m2 = Math.min(1, k * 1.5);
    /* la barra viaja al centro de la pantalla mientras crece */
    const fw = innerWidth, fh = vh, cx = c0x + (fw / 2 - bx - c0x) * m2, cy = c0y + (fh / 2 - by - c0y) * m2;
    const dpr = devicePixelRatio || 1, nueva = D * s / 4.1602 * dpr > NAT[1] * 1.1 ? 2 : D * s * dpr > NAT[0] * 1.1 ? 1 : 0;
    imgs.forEach((im, i) => {
      if (i > capa && i > nueva) return;
      const t = D * s / ZOOM[i];
      if (k === 0) { im.style.width = im.style.height = im.style.transform = ""; return; }
      im.style.width = im.style.height = t.toFixed(1) + "px";
      im.style.transform = `translate(${(cx - t / 2 - off[i][0]).toFixed(1)}px,${(cy - t / 2 - off[i][1]).toFixed(1)}px)`;
    });
    if (nueva !== capa) { capa = nueva; imgs[1].style.opacity = capa >= 1 ? 1 : 0; imgs[2].style.opacity = capa >= 2 ? 1 : 0; }
    /* al final la barra se funde con el negro de Trabajos: no queda ningún borde al terminar la portada */
    const fu = cl((Math.max(k, cl(yr / alto)) - .74) / .16); caja3d.style.opacity = k ? (1 - fu).toFixed(3) : "";
    nom.style.transform = k ? `translateX(${(k * 60).toFixed(2)}vw)` : ""; nom.style.opacity = k ? Math.max(0, 1 - k * 2.5).toFixed(2) : "";
  });

  /* ---- nombre de inicio: brillo y se acerca al cursor ---- */
  if (FINO && !QUIETO) { const hb = $(".barras", heroLogo), hn = $(".nom", heroLogo);
    heroLogo.addEventListener("pointermove", e => { const r = heroLogo.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      heroLogo.style.transform = `translate(${(x * 20).toFixed(1)}px,${(y * 14).toFixed(1)}px)`; hb.style.transform = `translate(${(x * 12).toFixed(1)}px,${(y * 9).toFixed(1)}px)`; hn.style.transform = `translate(${(x * 5).toFixed(1)}px,${(y * 4).toFixed(1)}px)`; });
    heroLogo.addEventListener("pointerleave", () => { [heroLogo, hb, hn].forEach(el => { el.style.transition = "transform .6s cubic-bezier(.2,1.6,.4,1)"; el.style.transform = ""; }); setTimeout(() => [heroLogo, hb, hn].forEach(el => el.style.transition = ""), 600); });
  }

  /* ---- trabajos: pantallas curvas en WebGL que pasan con el scroll ---- */
  const sec = $(".pantallas"); if (!sec) return;
  const fijo = $(".fijo", sec), cv = $(".pant-gl", sec), pants = $$(".pant", sec), num = $(".pant-num b", sec);
  const N = pants.length; sec.style.setProperty("--n", N);
  let gl = null;
  try { if (!QUIETO) gl = cv.getContext("webgl", { antialias: true, alpha: false, premultipliedAlpha: false }); } catch (e) { gl = null; }
  if (!gl) { sec.classList.add("plano"); }
  else {
    const VS = `attribute vec2 a;uniform vec4 r;uniform vec2 res;uniform float k;varying vec2 uv;varying float bord;
      void main(){uv=a;vec2 p=r.xy+a*r.zw;vec2 n=vec2(p.x/res.x*2.-1.,1.-p.y/res.y*2.);
      float ax=min(1.,res.x/res.y)*.62;float r2=n.x*n.x*ax+n.y*n.y;float f=(1.+k*r2)/(1.+k*.55);
      bord=r2;gl_Position=vec4(n*f,0.,1.);}`;
    const FS = `precision mediump float;uniform sampler2D t;uniform vec2 ta;uniform vec2 pa;uniform float vel;uniform float listo;uniform float rad;varying vec2 uv;varying float bord;
      vec2 cubre(vec2 q){float ia=ta.x/ta.y,pr=pa.x/pa.y;if(ia>pr){q.x=.5+(q.x-.5)*pr/ia;}else{q.y=q.y*ia/pr;}return q;}
      void main(){vec2 q=cubre(uv);float o=vel*.012;
      vec3 c=vec3(texture2D(t,cubre(uv+vec2(o,0.))).r,texture2D(t,q).g,texture2D(t,cubre(uv-vec2(o,0.))).b);
      c=mix(vec3(.08),c,listo);float lum=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(.03,.03,.04),.35+lum*.22);c*=1.-smoothstep(.6,1.9,bord)*.55;
      vec2 px=uv*pa;vec2 d=min(px,pa-px);float esq=1.;if(d.x<rad&&d.y<rad){esq=1.-smoothstep(rad-1.5,rad+.5,length(vec2(rad)-d));}
      gl_FragColor=vec4(c*esq+vec3(.043,.043,.047)*(1.-esq),1.);}`;
    const sh = (tipo, src) => { const o = gl.createShader(tipo); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { sec.classList.add("plano"); gl = null; }
    else {
      gl.useProgram(pr);
      /* malla de 32×32 para que la curva se vea suave */
      const M = 32, vtx = []; for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const u0 = i / M, u1 = (i + 1) / M, v0 = j / M, v1 = (j + 1) / M; vtx.push(u0, v0, u1, v0, u0, v1, u1, v0, u1, v1, u0, v1); }
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vtx), gl.STATIC_DRAW);
      const la = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
      const U = {}; ["r", "res", "k", "t", "ta", "pa", "vel", "listo", "rad"].forEach(n => U[n] = gl.getUniformLocation(pr, n));
      const texs = pants.map(() => ({ tx: gl.createTexture(), w: 16, h: 10, ok: 0, src: "" }));
      let cel = null;
      function cargar() {
        const c = innerWidth < 760; if (c === cel) return; cel = c;
        pants.forEach((p, i) => { const a = $("a", p), src = c ? a.dataset.cel : a.dataset.pc, T = texs[i]; if (T.src === src) return; T.src = src; T.ok = 0;
          const im = new Image(); im.onload = () => { if (T.src !== src) return; gl.bindTexture(gl.TEXTURE_2D, T.tx); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            T.w = im.naturalWidth; T.h = im.naturalHeight; T.ok = performance.now(); pUlt = -1; }; im.src = src; });
      }
      let W = 1, H = 1, dpr = 1, PH = 1, PW = 1, PX = 0, PASO = 1, K = .22, sTop = 0, sAlto = 1, pUlt = -1, sAnt = 0, vel = 0, visto = false;
      function medirP() {
        cargar(); const r = fijo.getBoundingClientRect(); W = r.width; H = innerHeight; dpr = Math.min(LIGERO ? 1.25 : 2, devicePixelRatio || 1);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
        const c = W < 760; PH = H * (c ? .7 : .74); PW = W * (c ? .9 : .92); PX = (W - PW) / 2; PASO = PH * 1.07; K = c ? .16 : .22;
        sec.style.setProperty("--ph", PH + "px");
        let y = $("main").getBoundingClientRect().top + scrollY; for (const s of $("main").children) { if (s === sec) break; y += s.offsetHeight; }
        sTop = y; sAlto = Math.max(1, sec.offsetHeight - H); pUlt = -1;
      }
      /* misma curva que el shader, para que los títulos queden sobre su pantalla */
      const curvaY = yc => { const n = 1 - yc / H * 2, f = (1 + K * n * n) / (1 + K * .55); return [(1 - n * f) / 2 * H, f]; };
      function dibujar(y, now) {
        const p = cl((y - sTop) / sAlto * 1.18), s = p * (N - 1) * PASO;
        vel += ((s - sAnt) / PASO * 6 - vel) * .2; sAnt = s;
        const quieto = Math.abs(vel) < .002 && p === pUlt && !texs.some(T => T.ok && now - T.ok < 700); if (quieto) return; pUlt = p;
        gl.clearColor(.043, .043, .047, 1); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(U.res, W, H); gl.uniform1f(U.k, K); gl.uniform1f(U.vel, cl(vel, -1, 1)); gl.uniform2f(U.pa, PW, PH); gl.uniform1f(U.rad, W < 760 ? 18 : 26);
        let cerca = 0, dmin = 1e9;
        pants.forEach((el, i) => {
          const yc = H / 2 + i * PASO - s, top = yc - PH / 2, T = texs[i];
          if (top < H * 1.2 && top + PH > -H * .2) {
            gl.bindTexture(gl.TEXTURE_2D, T.tx); gl.uniform1i(U.t, 0); gl.uniform2f(U.ta, T.w, T.h);
            gl.uniform1f(U.listo, T.ok ? cl((now - T.ok) / 600) : 0); gl.uniform4f(U.r, PX, top, PW, PH);
            gl.drawArrays(gl.TRIANGLES, 0, M * M * 6);
          }
          const [yy, f] = curvaY(yc); el.style.transform = `translateY(${(yy - PH / 2).toFixed(1)}px)`;
          el.style.setProperty("--ts", f.toFixed(3)); el.style.setProperty("--rgb", cl(Math.abs(vel) * 1.6, 0, .85).toFixed(2));
          const d = Math.abs(yc - H / 2); if (d < dmin) { dmin = d; cerca = i; }
        });
        if (num) num.textContent = String(cerca + 1).padStart(2, "0");
      }
      medirP(); LOSEEL.medir.push(medirP);
      LOSEEL.cuadro.push((y, vh, now) => { const dentro = y > sTop - vh * 1.2 && y < sTop + sAlto + vh; if (dentro || !visto) { visto = true; dibujar(y, now); } });
      cv.addEventListener("webglcontextlost", e => { e.preventDefault(); sec.classList.add("plano"); });
    }
  }
})();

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

  /* ---- trabajos: pantallas curvas en WebGL; cada página se ve en uso (cursor que da clic y cambia de sección) ---- */
  const sec = $(".pantallas"); if (!sec) return;
  const fijo = $(".fijo", sec), cv = $(".pant-gl", sec), pants = $$(".pant", sec), num = $(".pant-num b", sec), cur = $(".pant-cursor", sec);
  const N = pants.length; sec.style.setProperty("--n", N);
  let gl = null;
  try { if (!QUIETO) gl = cv.getContext("webgl", { antialias: true, alpha: false }); } catch (e) { gl = null; }
  const plano = () => { sec.classList.add("plano"); gl = null; };
  if (!gl) { plano(); return; }
  const VS = `attribute vec2 a;uniform vec4 r;uniform vec2 res;uniform float k;varying vec2 uv;varying float bord;
    void main(){uv=a;vec2 p=r.xy+a*r.zw;vec2 n=vec2(p.x/res.x*2.-1.,1.-p.y/res.y*2.);
    float ax=min(1.,res.x/res.y)*.62;float r2=n.x*n.x*ax+n.y*n.y;float f=(1.+k*r2)/(1.+k*.55);bord=r2;gl_Position=vec4(n*f,0.,1.);}`;
  const FS = `precision mediump float;uniform sampler2D ta;uniform sampler2D tb;uniform vec2 sa;uniform vec2 sb;uniform vec2 pa;uniform float tr;uniform float listo;uniform float rad;varying vec2 uv;varying float bord;
    vec2 cubre(vec2 q,vec2 s){float ia=s.x/s.y,pr=pa.x/pa.y;if(ia>pr){q.x=.5+(q.x-.5)*pr/ia;}else{q.y=q.y*ia/pr;}return q;}
    void main(){float y=uv.y+tr;vec3 c;
      if(y<1.){c=texture2D(ta,cubre(vec2(uv.x,y),sa)).rgb;}else{c=texture2D(tb,cubre(vec2(uv.x,y-1.),sb)).rgb;}
      float corte=abs(y-1.);c*=1.-(1.-smoothstep(0.,.04,corte))*step(.001,tr)*.35;
      c=mix(vec3(.12),c,listo);c*=1.-smoothstep(1.1,2.2,bord)*.25;
      vec2 px=uv*pa;vec2 d=min(px,pa-px);float esq=1.;if(d.x<rad&&d.y<rad){esq=1.-smoothstep(rad-1.5,rad+.5,length(vec2(rad)-d));}
      gl_FragColor=vec4(mix(vec3(.043,.043,.047),c,esq),1.);}`;
  const sh = (tipo, src) => { const o = gl.createShader(tipo); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { plano(); return; }
  gl.useProgram(pr);
  const M = 32, vtx = []; for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const u0 = i / M, u1 = (i + 1) / M, v0 = j / M, v1 = (j + 1) / M; vtx.push(u0, v0, u1, v0, u0, v1, u1, v0, u1, v1, u0, v1); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vtx), gl.STATIC_DRAW);
  const la = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ["r", "res", "k", "ta", "tb", "sa", "sb", "pa", "tr", "listo", "rad"].forEach(n => U[n] = gl.getUniformLocation(pr, n));
  gl.uniform1i(U.ta, 0); gl.uniform1i(U.tb, 1);
  /* cada proyecto tiene varias capturas: se van mostrando como si alguien navegara la página */
  const est = pants.map(() => ({ vistas: [], idx: 0, sig: 1, tr: 0, ciclo: 0 }));
  function textura(src) {
    const T = { tx: gl.createTexture(), w: 16, h: 10, ok: 0 };
    const im = new Image(); im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, T.tx); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([p, v]) => gl.texParameteri(gl.TEXTURE_2D, p, v));
      T.w = im.naturalWidth; T.h = im.naturalHeight; T.ok = performance.now(); }; im.src = src; return T;
  }
  let cel = null;
  function cargar() {
    const c = innerWidth < 760; if (c === cel) return; cel = c;
    pants.forEach((p, i) => { const a = $("a", p), E = est[i]; E.vistas = (c ? a.dataset.cel : a.dataset.pc).split(",").map(textura); E.idx = 0; E.sig = 1 % E.vistas.length; E.tr = 0; E.ciclo = 0; });
    cur.classList.toggle("dedo", c);
  }
  let W = 1, H = 1, dpr = 1, PH = 1, PW = 1, PX = 0, PASO = 1, CAP = 90, K = .2, sTop = 0, sAlto = 1, sAnt = 0, vel = 0, visto = false;
  function medirP() {
    cargar(); const r = fijo.getBoundingClientRect(); W = r.width; H = innerHeight; dpr = Math.min(LIGERO ? 1.25 : 2, devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
    const c = W < 760;
    if (c) { CAP = 118; PH = Math.min(H * .6, (W * .74) * 2.16); PW = Math.min(W * .74, PH / 1.95); K = .14; }
    else { CAP = 92; PH = Math.min(H * .64, W * .86 / 1.6); PW = PH * 1.6; K = .2; }
    PX = (W - PW) / 2; PASO = PH + CAP + H * .12;
    sec.style.setProperty("--ph", PH + "px"); sec.style.setProperty("--px", PX + "px");
    let y = $("main").getBoundingClientRect().top + scrollY; for (const s of $("main").children) { if (s === sec) break; y += s.offsetHeight; }
    sTop = y; sAlto = Math.max(1, sec.offsetHeight - H);
  }
  /* la misma curva del shader, para poner títulos y cursor sobre la pantalla */
  const curva = (x, y) => { const nx = x / W * 2 - 1, ny = 1 - y / H * 2, ax = Math.min(1, W / H) * .62, f = (1 + K * (nx * nx * ax + ny * ny)) / (1 + K * .55); return [(nx * f + 1) / 2 * W, (1 - ny * f) / 2 * H, f]; };
  const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  /* el cursor: llega a un botón, da clic y la página cambia de sección */
  let activo = -1, cx0 = 0, cy0 = 0, cx1 = 0, cy1 = 0, tCiclo = 0, clicDado = false;
  function nuevoObjetivo(E) { const c = cel; cx0 = cx1 || .5; cy0 = cy1 || .55; cx1 = c ? .3 + Math.random() * .4 : .3 + Math.random() * .45; cy1 = c ? .72 + Math.random() * .16 : .045 + Math.random() * .04; }
  function usar(i, now, top) {
    const E = est[i]; if (E.vistas.length < 2 || !E.vistas[E.sig].ok) return;
    if (activo !== i) { activo = i; tCiclo = now + 500; cx1 = .5; cy1 = .6; nuevoObjetivo(E); clicDado = false; E.tr = 0; }
    const t = now - tCiclo; let u = cx1, v = cy1;
    if (t < 0) { u = cx0; v = cy0; }
    else if (t < 1000) { const k = suave(t / 1000); u = cx0 + (cx1 - cx0) * k; v = cy0 + (cy1 - cy0) * k + Math.sin(k * Math.PI) * -.04; }
    else if (t < 1100) { if (!clicDado) { clicDado = true; cur.classList.remove("clic"); void cur.offsetWidth; cur.classList.add("clic"); } }
    else if (t < 1900) { E.tr = suave((t - 1100) / 800); }
    else { E.idx = E.sig; E.sig = (E.sig + 1) % E.vistas.length; E.tr = 0; clicDado = false; tCiclo = now + 1400; nuevoObjetivo(E); }
    const [x, y] = curva(PX + u * PW, top + v * PH); cur.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  function dibujar(y, now) {
    const p = cl((y - sTop) / sAlto * 1.18), s = p * (N - 1) * PASO;
    vel += ((s - sAnt) / PASO * 6 - vel) * .2; sAnt = s;
    gl.clearColor(.043, .043, .047, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.res, W, H); gl.uniform1f(U.k, K); gl.uniform2f(U.pa, PW, PH); gl.uniform1f(U.rad, cel ? 22 : 20);
    let cerca = 0, dmin = 1e9; const centro = H / 2 - CAP / 2;
    pants.forEach((el, i) => {
      const E = est[i], yc = centro + i * PASO - s, top = yc - PH / 2;
      if (top < H * 1.2 && top + PH > -H * .2 && E.vistas.length) {
        const A = E.vistas[E.idx], B = E.vistas[E.sig];
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.tx); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.tx);
        gl.uniform2f(U.sa, A.w, A.h); gl.uniform2f(U.sb, B.w, B.h); gl.uniform1f(U.tr, E.tr);
        gl.uniform1f(U.listo, A.ok ? cl((now - A.ok) / 500) : 0); gl.uniform4f(U.r, PX, top, PW, PH);
        gl.drawArrays(gl.TRIANGLES, 0, M * M * 6);
      }
      const [, yt, f] = curva(W / 2, top), [, yb] = curva(W / 2, top + PH);
      el.style.transform = `translateY(${yt.toFixed(1)}px)`; el.style.height = (yb - yt).toFixed(1) + "px"; el.style.setProperty("--ts", Math.min(1.08, f).toFixed(3));
      const d = Math.abs(yc - centro); if (d < dmin) { dmin = d; cerca = i; }
    });
    if (num) num.textContent = String(cerca + 1).padStart(2, "0");
    /* solo se usa la página que está quieta en el centro */
    const quieta = dmin < PH * .08 && Math.abs(vel) < .05;
    cur.classList.toggle("on", quieta);
    if (quieta) usar(cerca, now, centro + cerca * PASO - s - PH / 2); else if (activo !== -1) { est[activo].tr = 0; activo = -1; }
  }
  medirP(); LOSEEL.medir.push(medirP);
  LOSEEL.cuadro.push((y, vh, now) => { const dentro = y > sTop - vh * 1.2 && y < sTop + sAlto + vh; if (dentro || !visto) { visto = true; dibujar(y, now); } });
  cv.addEventListener("webglcontextlost", e => { e.preventDefault(); plano(); });
})();

// @ts-nocheck
// Hero 3D: logo TMT diekstrusi menjadi rak server di atas lantai data center.
// Dimuat belakangan oleh Hero.astro. Terkunci di three r128: versi lebih baru mengubah
// pengelolaan warna dan shader, jadi jangan dinaikkan tanpa memeriksa ulang tampilannya.
import * as T from 'three';

/** Mengembalikan fungsi penghenti, atau null bila WebGL tidak tersedia (gambar diam tetap tampil). */
export function mulaiHero(stage, hero, ready) {
  const mq = matchMedia('(prefers-reduced-motion:reduce)');
  let R, still = mq.matches;
  try { R = new T.WebGLRenderer({ canvas: stage, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  R.outputEncoding = T.sRGBEncoding;
  R.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60), time = { value: 0 };

  // Pantulan studio untuk bodi logam
  const env = new T.Scene();
  env.background = new T.Color('#0a3d70').convertSRGBToLinear();
  const box = (c, k, x, y, z, w, h, d) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(c).convertSRGBToLinear().multiplyScalar(k) }));
    m.position.set(x, y, z); env.add(m);
  };
  box('#ffffff', 9, 0, 9, 1, 9, .3, 5); box('#ffffff', 6, -9, 3, 3, .3, 7, 3); box('#9fd4ff', 5, 9, 3, 2, .3, 8, 2); box('#ffe98a', 2.500, 3, 1, 10, 5, .6, .3);
  scene.environment = new T.PMREMGenerator(R).fromScene(env, .03).texture;

  const key = new T.DirectionalLight('#ffffff', 1.7); key.position.set(-3, 5, 5); scene.add(key);
  const rim = new T.DirectionalLight('#8fcbff', 1.200); rim.position.set(5, 3, -3); scene.add(rim);

  // Material: panel depan digambar sebagai unit rak dengan ventilasi dan LED
  const rackMat = color => {
    const m = new T.MeshStandardMaterial({ color: new T.Color(color).convertSRGBToLinear(), metalness: .4, roughness: .36, envMapIntensity: .62 });
    m.onBeforeCompile = s => {
      s.uniforms.uT = time;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec3 vO;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vO=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform float uT;varying vec3 vP;varying vec3 vO;
        float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
        float bar(float x,float a,float b){float w=fwidth(x)*1.200+.0001;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        float face=step(.9,abs(vO.z)),side=step(.5,abs(vO.x))*(1.-face);
        float u=vP.y/.0775,row=floor(u),f=u-row;
        float groove=1.-bar(f,.06,.94);
        float vx=vP.x/.0145,slot=bar(fract(vx),.25,.75)*bar(f,.34,.7)*step(.5,fract(row*.5));
        slot*=1.-smoothstep(.35,.9,fwidth(vx));
        diffuseColor.rgb*=1.-face*(groove*.72+slot*.62)-side*groove*.4;`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec2 c=vec2(floor(vP.x/.036),row),q=vec2(fract(vP.x/.036)-.5,(f-.52)*2.15);
        float k=hs(c),lit=step(.42,k)*step(fract(row*.5),.25)*face;
        float bl=step(.28,fract(uT*(.15+k*.9)+k*7.));
        float dot_=1.-smoothstep(.2,.3,max(abs(q.x),abs(q.y)));
        vec3 lc=k>.8?vec3(1.,.8,.2):(k>.58?vec3(.45,1.,.65):vec3(.75,.92,1.));
        totalEmissiveRadiance+=lc*dot_*lit*(.25+bl*1.600);`);
    };
    return m;
  };
  const shape = p => { const s = new T.Shape(); p.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo']((x - 135.5) / 100, (155 - y) / 100)); return s; };
  const parts = [
    ['#04a04a', [[0,0],[7,25],[40,25],[40,155],[62,155],[62,25],[85,25],[131,124],[142,124],[169,66],[169,155],[190,155],[190,36],[161,36],[137,84],[96.5,0]], [0, 2.4, 0]],
    ['#1c7fe0', [[79,32],[100,78],[100,155],[79,155]], [0, 0, 2.6]],
    ['#1c7fe0', [[111,0],[135,53.5],[150,25],[208,25],[208,155],[231,155],[231,25],[261,25],[271,0]], [2.6, 0, 0]]
  ];
  const logo = new T.Group(), mirror = new T.Group(), D = .46;
  const moving = parts.map(([c, p, from]) => {
    const g = new T.ExtrudeGeometry(shape(p), { depth: D, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2 });
    g.translate(0, 0, -D / 2);
    const m = rackMat(c), a = new T.Mesh(g, m), b = new T.Mesh(g, m);
    logo.add(a); mirror.add(b);
    return { a, b, from };
  });
  mirror.scale.y = -1;
  const world = new T.Group(); world.add(logo, mirror); scene.add(world);

  // Lantai data center: ubin, bayangan kontak, dan pantulan samar
  const floor = new T.Mesh(new T.PlaneGeometry(26, 26), new T.ShaderMaterial({
    transparent: true, depthWrite: false, extensions: { derivatives: true },
    vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 p;void main(){
      float r=length(p*vec2(.8,1.));vec2 g=abs(fract(p/.62)-.5)/fwidth(p/.62);
      float l=(1.-min(min(.5/fwidth(p.x/.62)-g.x,.5/fwidth(p.y/.62)-g.y),1.));
      vec2 b=max(abs(p)-vec2(1.25,.2),0.);float sh=exp(-length(b)*3.4);
      vec3 c=mix(vec3(.0,.29,.56),vec3(.0,.08,.2),sh*.75);c=mix(c,vec3(.45,.75,1.),l*.34);
      float a=smoothstep(6.5,1.,r);gl_FragColor=vec4(c,a*mix(.62,.86,smoothstep(.4,2.2,r)));}`
  }));
  floor.rotation.x = -Math.PI / 2; floor.renderOrder = 1; world.add(floor);

  // Kabel data yang mengalirkan pulsa kuning keluar dari logo
  const cable = (pts, sp, off) => {
    const path = new T.CurvePath();
    const v = pts.map(([x, z]) => new T.Vector3(x, .016, z));
    for (let i = 1; i < v.length; i++) path.add(new T.LineCurve3(v[i - 1], v[i]));
    const m = new T.ShaderMaterial({
      transparent: true, uniforms: { t: time },
      vertexShader: 'varying vec2 u;varying vec3 p;void main(){u=uv;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float t;varying vec2 u;varying vec3 p;void main(){
        float d=fract(u.x-t*${sp.toFixed(3)}+${off.toFixed(2)});float k=smoothstep(.72,1.,d);
        vec3 c=mix(vec3(.5,.78,1.),vec3(1.,.87,.35),smoothstep(0.,.4,k));
        gl_FragColor=vec4(c,(.5+k*.5)*smoothstep(6.2,2.2,length(p.xz)));}`
    });
    const o = new T.Mesh(new T.TubeGeometry(path, 160, .013, 6), m); o.renderOrder = 2; world.add(o);
  };
  cable([[-.85,.24],[-.85,.9],[-1.6,1.65],[-6,1.65]], .13, .1);
  cable([[-.8,.24],[-.8,1.2],[-1.9,2.3],[-1.9,6]], .16, .5);
  cable([[-.46,.24],[-.46,1.5],[.3,2.26],[.3,6]], .15, .8);
  cable([[.44,.24],[.44,.8],[1.1,1.46],[1.1,6]], .17, .3);
  cable([[.8,.24],[.8,.6],[1.5,1.3],[6,1.3]], .12, .6);
  cable([[.88,.1],[2.2,.1],[3.1,-.8],[6,-.8]], .14, .95);
  cable([[-.96,.05],[-2.1,.05],[-2.9,-.75],[-6,-.75]], .15, .25);
  cable([[-.5,-.24],[-.5,-1.1],[-1.4,-2],[-6,-2]], .13, .7);
  cable([[.85,-.24],[.85,-1],[1.9,-2.05],[6,-2.05]], .14, .4);

  let W = 0, H = 0;
  const size = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w === W && h === H)) return;
    W = w; H = h;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.setSize(W, H, false);
    cam.aspect = W / H;
    const half = Math.tan(cam.fov * Math.PI / 360), dist = 3.1 / (2 * half * cam.aspect * .52);
    cam.position.set(0, dist * .2 + .35, dist); cam.lookAt(0, .7, 0); cam.updateProjectionMatrix();
  };
  let tx = 0, ty = 0, rx = 0, ry = 0, spin = 0, grab = null, on = false, t0 = 0, raf = 0, told = false;
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
  const draw = s => {
    if (!W) size(); if (!W) return;
    time.value = s;
    moving.forEach(({ a, b, from }, i) => {
      const k = still ? 0 : 1 - ease((s - i * .16) / 1.5);
      a.position.set(from[0] * k, from[1] * k, from[2] * k); b.position.copy(a.position);
    });
    if (!grab) spin *= .965;
    rx += (tx - rx) * .06; ry += (ty - ry) * .06;
    world.rotation.set(ry * .06, -.46 + rx * .22 + spin + (still ? 0 : Math.sin(s * .55) * .16), 0);
    R.render(scene, cam);
    if (!told) { told = true; ready && ready(); }
  };
  const loop = n => { t0 = t0 || n; draw((n - t0) / 1000); raf = on && !still ? requestAnimationFrame(loop) : 0; };
  const go = () => { cancelAnimationFrame(raf); raf = 0; if (still) draw(3); else if (on) raf = requestAnimationFrame(loop); };
  const off = [], L = (el, ev, f) => { el.addEventListener(ev, f); off.push(() => el.removeEventListener(ev, f)); };
  L(hero, 'pointermove', e => { if (still) return; const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; });
  L(stage, 'pointerdown', e => { grab = [e.clientX, spin]; try { stage.setPointerCapture(e.pointerId); } catch (x) {} });
  L(stage, 'pointermove', e => { if (grab) { spin = grab[1] + (e.clientX - grab[0]) * .007; if (still) draw(3); } });
  L(stage, 'pointerup', () => { grab = null; }); L(stage, 'pointercancel', () => { grab = null; });
  L(mq, 'change', () => { still = mq.matches; go(); });
  const ro = new ResizeObserver(() => { size(); if (still || !on) draw(time.value || 3); }); ro.observe(stage);
  const io = new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; if (v !== on) { on = v; go(); } }); io.observe(stage);
  if (still) draw(3);
  return () => { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); off.forEach(f => f()); R.dispose(); };
}

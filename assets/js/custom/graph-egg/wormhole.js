/* wormhole.js — 선형 보기의 웜홀 보기 (WebGL, 외부 라이브러리 없음).
 *
 * 선형 보기의 좌표를 그대로 쓴다. x 는 읽는 순서다. 열릴 때는 2D 화면과 같은 자리에서 정면으로
 * 시작해, 레인이 깔린 평면을 x 축 둘레로 말아 기둥을 만들면서 카메라를 왼쪽 끝(빅뱅) 앞에 세우고
 * 길을 따라 보게 돌린다. 닫으면 거꾸로 돌아간다.
 *
 * 벽은 Ellis 웜홀의 단면 ρ² = b² + (sℓ)² 이다. 목(ℓ = 0)을 지나기 전에는 목 너머로 벌어진 벽이
 * 앞쪽 벽에 가려지고, 목의 창으로 반대편 하늘만 보인다. 그 경계는 시선이 벽에 접하는 자리
 * ℓ* = b²/(s²L) 이다 (L 은 카메라에서 목까지의 거리). gate() 가 이 값을 낸다.
 *
 * 벽 모양·비틀림·굽이는 장식이고 자료의 뜻은 없다. 별의 크기·밝기는 그 글을 참조하는 글의 수다.
 *
 * WormholeView.open({ stage, nodes, positions, trunkY, laneGap, curves, cited, scroll: {x, y}, exit, avoid, onHover, onPick, onClose, onGone }) → { mark, close, stats }
 *   exit 는 나가기 버튼 요소, avoid 는 글 이름이 피할 요소들, curves 는 레인 선을 따라 찍은 점열 [{ id, color, points: [[x, y], …] }].
 *   별을 짚거나 누르면 onHover(id)·onPick(id) 로 알리기만 한다. 무엇을 켤지는 부모가 정해 mark() 로 돌려준다.
 */
(function () {
  'use strict';

  var FOV = 1 / Math.tan(22.5 * Math.PI / 180);   // 평면일 때의 세로 화각 45°
  var WIDE = 1.5;                                 // 웜홀 안의 화각(67°)
  var RHO = 250;                                  // 평면을 마는 기준 반지름. 단위는 선형 보기의 픽셀
  var THROAT = 165, FLARE = 0.36;                 // 벽 모양의 b 와 s
  var PACK = 0.64;                                // 길이를 줄이는 비율. 그대로 두면 먼 쪽이 한 점이 된다.
  var TWIST = 2.8;                                // 길 전체에 걸친 비틀림, rad
  var MIDDLE = 0.6;                               // 목의 위치 (길 전체에 대한 비율)
  var STAND = 800;                                // 첫 글 앞에서 카메라가 물러서는 거리
  var MOUTH = 1850;                               // 첫 글에서 빅뱅까지의 거리
  var TEMPO = 0.4;                                // 바깥 별이 일렁이는 빠르기
  var SPACE = [0.012, 0.014, 0.024];

  /* aPos = (x, 본류에서 위로 잰 높이 v, 벽에서 축 쪽으로 뜬 높이 n), aAng = 벽에서의 각.
     아래 project() 가 같은 식의 CPU 판이다. */
  var HEAD = 'attribute vec3 aPos;attribute float aAng;attribute vec4 aColor;attribute float aSize;' +
    'uniform float uT,uX0,uLen,uXT,uYaw,uPitch,uAspect,uF,uGate,uFade,uHaze;uniform vec3 uEye;uniform vec2 uBend;varying vec4 vColor;' +
    'vec4 place(vec3 q,float ang,out float d,out float seen){' +
    ' float l=(q.x-uXT)*' + PACK.toFixed(3) + ';float rho=sqrt(' + (THROAT * THROAT).toFixed(1) + '+' + (FLARE * FLARE).toFixed(5) + '*l*l);' +
    ' float n=q.z+uT*(' + RHO.toFixed(1) + '-rho);float k=uT/' + RHO.toFixed(1) + '+1e-6;' +
    ' float a=mix(q.y,(ang+' + TWIST.toFixed(2) + '*(1.-(q.x-uX0)/uLen))*' + RHO.toFixed(1) + ',uT)*k;' +
    ' float h=sin(a*.5);float v=sin(a)*(1./k-n);float c=2.*h*h/k+n*cos(a);' +
    ' float cs=cos(1.5707963*uT),sn=sin(1.5707963*uT);' +
    ' vec3 p=vec3(uX0+(q.x-uX0)*mix(1.,' + PACK.toFixed(3) + ',uT),v*cs+c*sn,c*cs-v*sn)-uEye;' +
    ' p.yz+=uBend*p.x*p.x;' +
    ' float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch);' +
    ' float r=p.x*cy-p.z*sy;float f=-p.x*sy-p.z*cy;d=f*cp+p.y*sp;' +
    ' seen=mix(1.,1.-smoothstep(uGate,uGate*1.5+40.,l),uT);' +
    ' return vec4(r*uF/uAspect,(p.y*cp-f*sp)*uF,0.,d);}';
  var POINT_VS = HEAD + 'uniform float uPx,uMax,uNear;' +
    'void main(){float d,seen;gl_Position=place(aPos,aAng,d,seen);float s=aSize*uPx*uF/max(d,1.);' +
    // 1px 보다 작은 점은 크기 대신 밝기를 줄인다. 코앞을 스치는 점은 화면을 덮지 않게 지운다.
    ' gl_PointSize=clamp(s,1.,uMax);' +
    ' vColor=vec4(aColor.rgb,aColor.a*uFade*seen*min(1.,s*s)*mix(1.,smoothstep(uNear*.15,uNear,d)*min(1.,uHaze/max(d,1.)),uT));}';
  // 별: 흰 심 + 제 색의 번짐. 번짐을 점 하나에 같이 그려서 후처리 패스가 없다.
  var STAR_FS = 'precision mediump float;varying vec4 vColor;void main(){' +
    ' float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float e=1.-r;' +
    ' float core=smoothstep(.17,.07,r);float halo=.055/(r*r+.05)*e*e;' +
    ' gl_FragColor=vec4(mix(vColor.rgb,vec3(1.),.72)*core+vColor.rgb*halo,0.)*vColor.a;}';
  var SOFT_FS = 'precision mediump float;varying vec4 vColor;void main(){' +
    ' float r=length(gl_PointCoord-.5)*2.;float e=max(0.,1.-r*r);' +
    ' gl_FragColor=vec4(vColor.rgb*vColor.a*e*e,0.);}';
  /* 웜홀 바깥의 별. 벽 밖의 공간에 떠 있고, 서로 다른 쪽으로 가는 세 물결이 자리와 밝기를 함께 흔든다.
     이웃한 별이 같이 움직여야 일렁임으로 보이므로 물결은 벽 좌표(길이 l, 각)의 함수다. */
  var FIELD_VS = HEAD + 'uniform float uPx,uMax,uNear,uWave;void main(){float l=(aPos.x-uXT)*' + PACK.toFixed(3) + ';' +
    ' float a=sin(l*.013+aAng*2.+uWave*.95);float b=sin(l*.009-aAng*3.-uWave*.75+1.3);float c=sin(l*.021+aAng-uWave*1.25+4.);' +
    ' float d,seen;gl_Position=place(aPos+vec3(34.*c+20.*a,0.,26.*a+20.*b),aAng+.055*b+.035*c,d,seen);' +
    ' float crest=clamp(.6+.42*(a+b)+.3*c,.07,1.9);float s=aSize*(.8+.3*crest)*uPx*uF/max(d,1.);gl_PointSize=clamp(s,2.,uMax);' +
    ' vColor=vec4(aColor.rgb,aColor.a*uFade*seen*crest*min(1.,s*s)*uT*smoothstep(uNear*.15,uNear,d)*min(1.,uHaze/max(d,1.)));}';
  var FIELD_FS = 'precision mediump float;varying vec4 vColor;void main(){float r=length(gl_PointCoord-.5)*2.;float e=max(0.,1.-r);' +
    ' gl_FragColor=vec4(mix(vColor.rgb,vec3(1.),.5)*exp(-r*r*22.)*(1.-smoothstep(.7,1.,r))+vColor.rgb*e*e*e*.32,0.)*vColor.a;}';
  /* 반투명한 벽. 바깥 별을 조금 가리고 옅은 제 빛을 더한다. 유리처럼 비스듬히 보이는 먼 쪽일수록 짙고,
     결은 없이 길이 방향의 은은한 윤기만 있다. 목의 창에는 벽이 없어서 반대편 하늘이 더 맑게 보인다. */
  var GLASS_VS = HEAD + 'varying float vAng;varying float vFar;void main(){float d,seen;gl_Position=place(aPos,aAng,d,seen);' +
    ' float l=(aPos.x-uXT)*' + PACK.toFixed(3) + ';float rho=sqrt(' + (THROAT * THROAT).toFixed(1) + '+' + (FLARE * FLARE).toFixed(5) + '*l*l);' +
    ' float along=(aPos.x-uX0)*' + PACK.toFixed(3) + '+uX0-uEye.x;vFar=1.-rho/sqrt(rho*rho+along*along);vAng=aAng;vColor=vec4(aColor.rgb,aColor.a*uFade*seen);}';
  var GLASS_FS = 'precision highp float;varying vec4 vColor;varying float vAng;varying float vFar;void main(){' +
    ' float sheen=pow(.5+.5*cos(vAng-.9),6.)+.6*pow(.5+.5*cos(vAng+2.1),9.);float far=clamp(vFar,0.,1.);' +
    ' float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;' +
    ' vec3 c=vColor.rgb*(.048+.17*far*far+sheen*(.045+.13*far))+grain*.006;' +
    ' gl_FragColor=vec4(max(c,0.)*vColor.a,(.30+.30*far)*vColor.a);}';
  var LINE_VS = HEAD + 'void main(){float d,seen;gl_Position=place(aPos,aAng,d,seen);' +
    ' vColor=vec4(aColor.rgb,aColor.a*uFade*seen*mix(1.,min(1.,uHaze/max(d,1.)),uT));}';
  var LINE_FS = 'precision mediump float;varying vec4 vColor;void main(){gl_FragColor=vec4(vColor.rgb*vColor.a,0.);}';
  // 반대편 하늘: 축에 대한 방향 (tan) 만 있는 먼 별. 목의 창 안에 드는 것만 보인다.
  var SKY_VS = 'attribute vec3 aPos;attribute vec4 aColor;attribute float aSize;uniform float uYaw,uPitch,uAspect,uF,uFade,uWindow,uPx,uWave;uniform vec2 uShift;varying vec4 vColor;' +
    'void main(){vec2 w=vec2(sin(aPos.y*9.+uWave*.9),sin(aPos.x*8.-uWave*.7));vec3 p=vec3(1.,aPos.xy+uShift+.014*w);float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch);' +
    ' float r=p.x*cy-p.z*sy;float f=-p.x*sy-p.z*cy;float d=f*cp+p.y*sp;gl_Position=vec4(r*uF/uAspect,(p.y*cp-f*sp)*uF,0.,d);gl_PointSize=aSize*uPx;' +
    ' vColor=vec4(aColor.rgb,aColor.a*uFade*(.8+.2*w.x*w.y)*(1.-smoothstep(uWindow*.8,uWindow*.98,length(aPos.xy))));}';
  /* 이쪽 하늘: 온 방향에 고르게 깔린 먼 별. 물결이 지나가며 이웃한 별들을 함께 밀고 밝힌다.
     목의 창 안은 반대편 하늘의 자리라 비운다. */
  var SHELL_VS = 'attribute vec3 aPos;attribute vec4 aColor;attribute float aSize;uniform float uYaw,uPitch,uAspect,uF,uFade,uWindow,uPx,uWave;uniform vec2 uShift;varying vec4 vColor;' +
    'void main(){vec3 k1=vec3(3.,9.,5.),k2=vec3(-4.,-5.,10.),k3=vec3(6.,-13.,-8.);' +
    ' float a=dot(aPos,k1)+uWave*1.1,b=dot(aPos,k2)-uWave*.9+1.7,c=dot(aPos,k3)+uWave*1.5+4.;' +
    ' vec3 p=normalize(aPos+.0030*(k1*cos(a)+k2*cos(b))+.0014*k3*cos(c));float crest=clamp(.55+.42*(sin(a)+sin(b))+.3*sin(c),.05,1.9);' +
    ' float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch);float r=p.x*cy-p.z*sy;float f=-p.x*sy-p.z*cy;float d=f*cp+p.y*sp;' +
    ' gl_Position=vec4(r*uF/uAspect,(p.y*cp-f*sp)*uF,0.,d);gl_PointSize=aSize*uPx*(.8+.25*crest);' +
    ' float off=p.x>.05?length(p.yz/p.x-uShift):9.;vColor=vec4(aColor.rgb,aColor.a*uFade*crest*smoothstep(uWindow*.95,uWindow*1.2,off));}';
  /* 화면에 바로 놓는 빛. 점 스프라이트는 GPU 마다 최대 크기가 달라(Metal 은 511px) 큰 빛은 사각형으로 그린다.
     uRing 이 0 이면 빛 덩이, 1 이면 창을 채우는 옅은 빛과 그 테두리의 고리다. */
  var GLOW_VS = 'attribute vec3 aPos;uniform vec4 uBox;varying vec2 vAt;void main(){vAt=aPos.xy;gl_Position=vec4(uBox.xy+aPos.xy*uBox.zw,0.,1.);}';
  var GLOW_FS = 'precision mediump float;uniform vec4 uTint;uniform float uRing;varying vec2 vAt;void main(){float r=length(vAt);float e=max(0.,1.-r*r);' +
    ' float q=(r-.8)/.035;float w=(r-.8)/.12;float ring=exp(-q*q)*.8+exp(-w*w)*.3+.06*(1.-smoothstep(.3,.82,r));' +
    ' gl_FragColor=vec4(uTint.rgb*uTint.a*mix(e*e*e,ring,uRing),0.);}';

  // 새로 열어도 같은 모습이 나오도록 난수는 고정 씨앗에서 뽑는다.
  function randomFrom(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rgbOf(color) {
    var c = document.createElement('canvas').getContext('2d');
    c.fillStyle = color; c.fillRect(0, 0, 1, 1);
    var d = c.getImageData(0, 0, 1, 1).data;
    return [d[0] / 255, d[1] / 255, d[2] / 255];
  }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function blend(a, b, t) { return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; }

  function open(opt) {
    var stage = opt.stage;
    var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var root = document.createElement('div');
    root.className = 'gx';
    root.innerHTML = '<canvas class="gx-sky"></canvas><div class="gx-names" aria-hidden="true"></div>';
    var canvas = root.firstChild, layer = root.childNodes[1], closeButton = opt.exit;
    root.appendChild(closeButton);
    var gl = canvas.getContext('webgl', { alpha: false, antialias: true, depth: false, powerPreference: 'low-power' });
    if (!gl) return null;                          // WebGL 이 없으면 아무 일도 일어나지 않는다.
    stage.appendChild(root);

    /* ---------- 자료 ---------- */
    var rand = randomFrom(20261213), i, k;
    function gauss() { return Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(6.2832 * rand()); }
    var most = Math.max.apply(null, opt.nodes.map(function (n) { return opt.cited[n.id] || 0; })) || 1;
    var at = {}, x0 = Infinity, x1 = -Infinity;
    var stars = opt.nodes.map(function (n) {
      var p = opt.positions[n.id], s = {
        node: n, x: p.x, v: opt.trunkY - p.y, n: 0,
        rgb: rgbOf(n.color), w: Math.sqrt((opt.cited[n.id] || 0) / most)
      };
      x0 = Math.min(x0, s.x); x1 = Math.max(x1, s.x);
      at[n.id] = s;
      return s;
    });
    var LEN = x1 - x0, XT = x0 + MIDDLE * LEN;

    /* 벽을 빈틈없이 두르는 각. 레인 수는 구간마다 달라서(왼쪽 끝은 몇 줄뿐이다) 전체 레인 폭으로
       나누면 벽 한쪽이 통째로 빈다. 그래서 그 x 둘레에서 실제로 쓰인 레인 폭이 한 바퀴가 되게 한다.
       폭은 구간 최댓값을 매끄럽게 이은 것이라 레인은 끊기지 않고 완만하게 감긴다. */
    var BIN = 40, bins = Math.ceil(LEN / BIN) + 1, lo = [], hi = [], width = [];
    for (i = 0; i < bins; i++) { lo.push(0); hi.push(0); }
    function occupy(x, v) { var b = clamp(Math.round((x - x0) / BIN), 0, bins - 1); lo[b] = Math.min(lo[b], v); hi[b] = Math.max(hi[b], v); }
    stars.forEach(function (s) { occupy(s.x, s.v); });
    opt.curves.forEach(function (c) { c.points.forEach(function (p) { occupy(p[0], opt.trunkY - p[1]); }); });
    for (i = 0; i < bins; i++) {
      var low = 0, high = 0;
      for (k = Math.max(0, i - 3); k <= Math.min(bins - 1, i + 3); k++) { low = Math.min(low, lo[k]); high = Math.max(high, hi[k]); }
      width.push(high - low + opt.laneGap);
    }
    var smooth = width.map(function (_, b) {
      var sum = 0, weight = 0;
      for (var j = -12; j <= 12; j++) {
        var g = Math.exp(-j * j / 40); sum += g * width[clamp(b + j, 0, bins - 1)]; weight += g;
      }
      return sum / weight;
    });
    function angleAt(x, v) {
      var b = clamp((x - x0) / BIN, 0, bins - 1), f = Math.floor(b), next = Math.min(bins - 1, f + 1);
      return 2 * Math.PI * v / mix(smooth[f], smooth[next], b - f);
    }
    stars.forEach(function (s) { s.ang = angleAt(s.x, s.v); });

    var STRIDE = 9;
    function buffer(rows) {
      var b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rows), gl.STATIC_DRAW);
      return { b: b, n: rows.length / STRIDE };
    }
    function vertex(out, x, v, n, ang, rgb, a, size) { out.push(x, v, n, ang, rgb[0], rgb[1], rgb[2], a, size || 0); }

    var warm = [1, 0.80, 0.58], cool = [0.48, 0.62, 1], pale = [0.80, 0.87, 1];
    // 벽에 비치는 빛: 빅뱅 쪽은 따뜻하고, 목을 지나며 식는다.
    function lit(x) { return blend(warm, cool, clamp((x - x0 + 400) / (LEN * 0.55), 0, 1)); }
    // 벽은 양쪽 입구에서 잘리지 않고 흩어지며 끝난다.
    function edge(x) { return clamp((x - A0) / 900, 0, 1) * clamp((A1 - x) / 1100, 0, 1); }
    var starRows = [], fieldRows = [], lineRows = [], wallRows = [], skyRows = [], shellRows = [], glassRows = [];
    function white() { return blend([1, 1, 1], rand() < 0.25 ? warm : cool, rand() * 0.55); }
    // 벽에서 바깥으로 멀수록 성기다. 대부분은 잔별이고 몇 개만 크다.
    function outside(x, rgb, tiny) {
      vertex(fieldRows, x, 0, -(45 + 620 * Math.pow(rand(), 1.5)), 6.2832 * rand(), rgb,
        tiny ? 0.22 + 0.4 * rand() : 0.45 + 0.55 * rand(), tiny ? 2.6 + 2 * rand() : 5 + 9 * Math.pow(rand(), 4));
    }
    stars.forEach(function (s) {
      vertex(starRows, s.x, s.v, 3, s.ang, s.rgb, 0.7 + 0.3 * s.w, 34 + 52 * s.w);
      // 바깥 별의 일부는 안쪽 글의 과목 색을 옅게 띤다.
      for (i = 0; i < 5; i++) outside(s.x + gauss() * 130, blend(white(), s.rgb, 0.5));
    });
    // 벽의 눈금: 둘레를 온전히 도는 고리와 벽을 따라가는 선. 고리는 목에서 가장 밝다.
    var A0 = x0 - (MOUTH * 0.8) / PACK, A1 = x1 + 620 / PACK, RINGS = 100, AROUND = 72, SPOKES = 20;
    for (i = 0; i <= RINGS; i++) {
      var rx = mix(A0, A1, i / RINGS), near = Math.exp(-Math.pow((rx - XT) * PACK / 130, 2)), ink = blend(lit(rx), pale, near * 0.6), glow = (0.075 + 0.30 * near) * edge(rx);
      for (k = 0; k < AROUND; k++) {
        vertex(wallRows, rx, 0, 0, 6.2832 * k / AROUND, ink, glow); vertex(wallRows, rx, 0, 0, 6.2832 * (k + 1) / AROUND, ink, glow);
      }
    }
    for (k = 0; k < SPOKES; k++) for (i = 0; i < 90; i++) {
      var ax = mix(A0, A1, i / 90), bx = mix(A0, A1, (i + 1) / 90);
      vertex(wallRows, ax, 0, 0, 6.2832 * k / SPOKES, lit(ax), 0.06 * edge(ax)); vertex(wallRows, bx, 0, 0, 6.2832 * k / SPOKES, lit(bx), 0.06 * edge(bx));
    }
    for (i = 0; i < 15000; i++) outside(mix(A0 - 400, A1 + 2600, rand()), white(), i % 2 > 0);
    var COLS = 132, ROWS = 40;
    function pane(c, r) { var px = mix(A0, A1, c / COLS); vertex(glassRows, px, 0, -1, 6.2832 * r / ROWS, blend(lit(px), [0.46, 0.56, 1], 0.6), edge(px)); }
    for (i = 0; i < COLS; i++) for (k = 0; k < ROWS; k++) {
      pane(i, k); pane(i + 1, k); pane(i, k + 1); pane(i, k + 1); pane(i + 1, k); pane(i + 1, k + 1);
    }
    for (i = 0; i < 900; i++) {                    // 반대편 하늘
      var tr = 1.7 * Math.pow(rand(), 0.85), ta = 6.2832 * rand();
      vertex(skyRows, tr * Math.cos(ta), tr * Math.sin(ta), 0, 0, blend(pale, rand() < 0.2 ? warm : cool, rand() * 0.6), 0.45 + 0.55 * rand(), 2 + 3.2 * Math.pow(rand(), 5));
    }
    for (i = 0; i < 11000; i++) {                  // 이쪽 하늘
      var up = 2 * rand() - 1, round = 6.2832 * rand(), flat = Math.sqrt(1 - up * up), big = Math.pow(rand(), 6);
      vertex(shellRows, up, flat * Math.cos(round), flat * Math.sin(round), 0, white(), 0.28 + 0.34 * rand() + 0.38 * big, 1.5 + 2.6 * big);
    }
    opt.curves.forEach(function (curve) {
      var rgb = rgbOf(curve.color), p = curve.points;
      for (var j = 1; j < p.length; j++) [p[j - 1], p[j]].forEach(function (q) {
        var v = opt.trunkY - q[1]; vertex(lineRows, q[0], v, 1, angleAt(q[0], v), rgb, 0.6);
      });
    });
    var along = {};                                // 레인 선으로 그려진 링크의 점열
    opt.curves.forEach(function (curve) { along[curve.id] = curve.points; });
    var bufs = {
      stars: buffer(starRows), field: buffer(fieldRows), lines: buffer(lineRows), wall: buffer(wallRows),
      glass: buffer(glassRows), sky: buffer(skyRows), shell: buffer(shellRows), hot: buffer([]),
      quad: buffer([-1, -1, 1, -1, -1, 1, 1, 1].reduce(function (out, c, j, all) { if (j % 2) vertex(out, all[j - 1], c, 0, 0, warm, 1); return out; }, []))
    };

    var paint = window.EggMarks.stars(gl, bufs.stars.b, starRows, STRIDE, 4), names = window.EggMarks.names(layer, [closeButton].concat(opt.avoid || []));

    /* ---------- 프로그램 ---------- */
    var UNIFORMS = ['uT', 'uX0', 'uLen', 'uXT', 'uYaw', 'uPitch', 'uAspect', 'uF', 'uGate', 'uFade', 'uHaze', 'uEye', 'uBend', 'uPx', 'uMax', 'uNear', 'uWindow', 'uShift', 'uBox', 'uTint', 'uRing', 'uWave'];
    var ATTRS = [['aPos', 3, 0], ['aAng', 1, 12], ['aColor', 4, 16], ['aSize', 1, 32]];
    function program(vs, fs) {
      var p = gl.createProgram();
      [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (pair) {
        var sh = gl.createShader(pair[0]);
        gl.shaderSource(sh, pair[1]);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
        gl.attachShader(p, sh);
      });
      ATTRS.forEach(function (a, j) { gl.bindAttribLocation(p, j, a[0]); });
      gl.linkProgram(p);
      var u = {};
      UNIFORMS.forEach(function (name) { u[name] = gl.getUniformLocation(p, name); });
      return { p: p, u: u };
    }
    var starP = program(POINT_VS, STAR_FS), lineP = program(LINE_VS, LINE_FS), fieldP = program(FIELD_VS, FIELD_FS), glassP = program(GLASS_VS, GLASS_FS);
    var skyP = program(SKY_VS, SOFT_FS), shellP = program(SHELL_VS, SOFT_FS), glowP = program(GLOW_VS, GLOW_FS);
    var maxPoint = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];
    gl.clearColor(SPACE[0], SPACE[1], SPACE[2], 1);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    ATTRS.forEach(function (_, j) { gl.enableVertexAttribArray(j); });

    /* ---------- 카메라 ---------- */
    var W = 1, H = 1, dpr = 1, quality = 2;        // 2: 전부 · 1: DPR 1 · 0: 바깥 별을 절반만
    var travel = 0, mid = 0, goal = 0, lookX = 0, lookY = 0, clock = 0, wave = 0, glaze = 0, alive = !still;        // glaze: 벽이 나타난 정도
    var open01 = 0, opening = 1, closing = false, scroll = opt.scroll;
    var camera = { eye: [0, 0, 0], bend: [0, 0], shift: [0, 0] };
    function size() {
      W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight);
      dpr = quality >= 2 ? Math.min(1.5, window.devicePixelRatio || 1) : 1;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      wake();
    }
    function radiusAt(l) { return Math.sqrt(THROAT * THROAT + FLARE * FLARE * l * l); }
    /* 목 너머에서 어디까지 보이는지(gate)와 그때 창의 자리·크기(reach, window: tan).
       목에 다가가면 접하는 자리가 벽의 끝을 넘어가므로, 그때부터는 벽의 끝이 창의 가장자리다.
       테두리 고리(ring)는 벽에 접해 보이는 동안의 빛이라 그 전에 다 옅어진다. */
    function gate(eyeX) {
      var L = (x0 + (XT - x0) * PACK) - eyeX;
      camera.gate = L > 1 ? THROAT * THROAT / (FLARE * FLARE * L) : 1e6;
      var rim = Math.min(camera.gate, (A1 - XT) * PACK), near = clamp((L - 190) / 520, 0, 1);
      camera.reach = Math.max(60, L + rim);
      camera.window = Math.min(2, radiusAt(rim) / camera.reach);
      camera.ring = near * near * (3 - 2 * near);
    }
    function aim() {
      var t = ease(open01), sway = alive ? t : 0;
      camera.t = t; camera.f = mix(FOV, WIDE, t);
      // 평면일 때는 화면 1px 이 좌표 1 이 되는 거리에서 정면으로 본다.
      camera.eye = [
        mix(scroll.x + W / 2, x0 - STAND + travel, t),
        mix(opt.trunkY - (scroll.y + H / 2), RHO, t) + sway * 12 * Math.sin(clock * 0.31),
        H / 2 * FOV * (1 - t) + sway * 16 * Math.sin(clock * 0.23)
      ];
      camera.yaw = t * (-Math.PI / 2 + lookX); camera.pitch = t * lookY;
      // 카메라에서 멀어질수록 휘는 굽이. 카메라 자리에서는 기울기가 0 이라 어디로 가도 벽 안에 있다.
      var turn = 0.7 + clock * 0.06 + travel * 0.0022, curl = 8.5e-5 * t * t;
      camera.bend = [curl * Math.sin(turn) * 0.7, curl * Math.cos(turn)];
      gate(camera.eye[0]);
      camera.shift = [camera.bend[0] * camera.reach + (RHO - camera.eye[1]) / camera.reach, camera.bend[1] * camera.reach - camera.eye[2] / camera.reach];
    }
    /* 고른 글을 따라가기. 글보다 조금 앞에 서서 그쪽으로 고개를 돌린다. 손으로 돌아보거나 움직이면 놓아준다.
       chase: 'follow' 따라가는 중 · 'home' 고개를 앞으로 되돌리는 중 · '' 손에 맡김 */
    var chase = '', target = null, turned = 0;
    function follow(s, room) {
      var reach = clamp(radiusAt((s.x - XT) * PACK) * 1.75, 380, 700) + (room || 0);
      target = s; chase = 'follow'; turned = 0;
      goal = clamp((s.x - x0) * PACK + STAND - reach, 0, FAREND);
    }
    function gaze(step) {                          // 아직 고개가 움직이는 중이면 true
      if (!chase) return false;
      var toX = 0, toY = 0;
      if (chase === 'follow') {
        var l = (target.x - XT) * PACK, n = target.n + RHO - radiusAt(l), a = target.ang + TWIST * (1 - (target.x - x0) / LEN);
        // 지나온 글을 고르면 뒤로 물러나는 동안 고개를 돌리지 않고, 앞에 들어온 뒤에 돌아본다.
        var px = Math.max(220, x0 + (target.x - x0) * PACK - camera.eye[0]), bow = px * px;
        var py = RHO - (RHO - n) * Math.cos(a) - camera.eye[1] + camera.bend[0] * bow, pz = -(RHO - n) * Math.sin(a) - camera.eye[2] + camera.bend[1] * bow;
        toX = 0.72 * Math.atan2(-pz, px); toY = 0.72 * Math.atan2(py, Math.hypot(px, pz));
      }
      turned = still ? 1 : Math.min(1, turned + step / 0.9);       // 처음에는 천천히 돌기 시작한다
      var share = still ? 1 : 1 - Math.exp(-step * 3.4 * turned);
      lookX += (toX - lookX) * share; lookY += (toY - lookY) * share;
      if (Math.abs(toX - lookX) + Math.abs(toY - lookY) > 0.002) return true;
      if (chase === 'home') chase = '';
      return false;
    }
    function view(px, py, pz) {
      var cy = Math.cos(camera.yaw), sy = Math.sin(camera.yaw), cp = Math.cos(camera.pitch), sp = Math.sin(camera.pitch);
      var r = px * cy - pz * sy, f = -px * sy - pz * cy, d = f * cp + py * sp;
      return { x: W / 2 + r * camera.f / d * H / 2, y: H / 2 - (py * cp - f * sp) * camera.f / d * H / 2, d: d };
    }
    function project(s) {
      var t = camera.t, l = (s.x - XT) * PACK, n = s.n + t * (RHO - radiusAt(l)), q = t / RHO + 1e-6;
      var a = mix(s.v, (s.ang + TWIST * (1 - (s.x - x0) / LEN)) * RHO, t) * q;
      var h = Math.sin(a / 2), v = Math.sin(a) * (1 / q - n), c = 2 * h * h / q + n * Math.cos(a);
      var cs = Math.cos(Math.PI / 2 * t), sn = Math.sin(Math.PI / 2 * t);
      var px = x0 + (s.x - x0) * mix(1, PACK, t) - camera.eye[0];
      var p = view(px, v * cs + c * sn - camera.eye[1] + camera.bend[0] * px * px, c * cs - v * sn - camera.eye[2] + camera.bend[1] * px * px);
      p.hidden = t === 1 && l > camera.gate * 1.25 + 20;
      return p;
    }

    /* ---------- 그리기 ---------- */
    function bind(prog, buf) {
      gl.useProgram(prog.p); gl.bindBuffer(gl.ARRAY_BUFFER, buf.b);
      ATTRS.forEach(function (a, j) { gl.vertexAttribPointer(j, a[1], gl.FLOAT, false, STRIDE * 4, a[2]); });
      return prog.u;
    }
    function use(prog, buf, mode, fade, near, haze, part) {
      var u = bind(prog, buf);
      gl.uniform1f(u.uT, camera.t); gl.uniform1f(u.uX0, x0); gl.uniform1f(u.uLen, LEN); gl.uniform1f(u.uXT, XT);
      gl.uniform1f(u.uYaw, camera.yaw); gl.uniform1f(u.uPitch, camera.pitch); gl.uniform3fv(u.uEye, camera.eye); gl.uniform2fv(u.uBend, camera.bend);
      gl.uniform1f(u.uAspect, W / H); gl.uniform1f(u.uF, camera.f); gl.uniform1f(u.uGate, camera.gate);
      gl.uniform1f(u.uFade, fade); gl.uniform1f(u.uHaze, haze || 700);
      gl.uniform1f(u.uPx, canvas.height / 2); gl.uniform1f(u.uMax, maxPoint); gl.uniform1f(u.uNear, near || 1);
      gl.uniform1f(u.uWave, wave);
      gl.drawArrays(mode, 0, Math.round(buf.n * (part || 1)));
    }
    function heaven(prog, buf, fade, hole, part) {
      var u = bind(prog, buf);
      gl.uniform1f(u.uYaw, camera.yaw); gl.uniform1f(u.uPitch, camera.pitch); gl.uniform1f(u.uAspect, W / H); gl.uniform1f(u.uF, camera.f);
      gl.uniform1f(u.uFade, fade); gl.uniform1f(u.uWindow, hole); gl.uniform2fv(u.uShift, camera.shift);
      gl.uniform1f(u.uPx, dpr * 1.4); gl.uniform1f(u.uWave, wave);
      gl.drawArrays(gl.POINTS, 0, Math.round(buf.n * part));
    }
    function light(p, radius, rgb, alpha, ring) {  // p 는 화면 좌표, radius 는 그 깊이에서의 반지름
      if (p.d < 1 || alpha <= 0) return;
      var u = bind(glowP, bufs.quad), half = radius * camera.f / p.d;
      gl.uniform4f(u.uBox, p.x / W * 2 - 1, 1 - p.y / H * 2, half * H / W, half);
      gl.uniform4f(u.uTint, rgb[0], rgb[1], rgb[2], alpha); gl.uniform1f(u.uRing, ring ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    function render() {
      aim();
      var t = camera.t, t2 = t * t, dim = shade, calm = 0.35 + 0.65 * shade;      // calm: 하늘과 벽은 덜 낮춘다
      gl.clear(gl.COLOR_BUFFER_BIT);
      // 빅뱅은 등 뒤에 있다. 끌어서 돌아보면 보인다.
      var bang = view(x0 - MOUTH - camera.eye[0], 0, 0);
      light(bang, 2300, [0.60, 0.36, 0.62], 0.30 * t2); light(bang, 1170, [1, 0.62, 0.34], 0.62 * t2); light(bang, 510, [1, 0.94, 0.84], 1.5 * t2);
      heaven(shellP, bufs.shell, t2 * calm, camera.window, quality > 0 ? 1 : 0.5);
      use(fieldP, bufs.field, gl.POINTS, t2 * calm, 150, 1300, quality > 0 ? 1 : 0.5);
      // 벽은 바깥 별 위에 덮고, 나머지는 벽 안쪽이라 그 뒤에 그린다. 기둥이 말려 닫히기 전에는 틈이 보이므로 다 닫힌 뒤에 나타난다.
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      use(glassP, bufs.glass, gl.TRIANGLES, glaze * calm);
      gl.blendFunc(gl.ONE, gl.ONE);
      heaven(skyP, bufs.sky, t2 * dim, camera.window * (1.5 - 0.5 * camera.ring), 1);
      // 창의 테두리 고리
      light(view(1, camera.shift[0], camera.shift[1]), camera.window / 0.8, pale, 0.55 * t2 * dim * camera.ring, true);
      use(lineP, bufs.wall, gl.LINES, t2 * calm, 0, 1100);
      use(lineP, bufs.lines, gl.LINES, mix(0.85, 1, t) * dim, 0, 1000);
      if (bufs.hot.n) use(lineP, bufs.hot, gl.LINES, 1, 0, 1500);
      use(starP, bufs.stars, gl.POINTS, mix(0.6, 1, t), 90);
      names.place(function (id) { return project(at[id]); }, W, H);
    }

    /* 프레임 간격으로 화질을 정한다. 셰이더 컴파일이 끼는 첫 프레임들은 재지 않고, 서른 장의
       중앙값을 본다 — 평균은 한 번 걸린 긴 프레임에 끌려간다. 화질을 다 낮춰도 느리면
       저절로 움직이는 것을 멈추고, 그 뒤로는 손을 댈 때만 그린다. */
    var raf = 0, last = 0, skip = 15, slow = 0, gaps = [], stats = { quality: quality, alive: alive, draw: render };
    function pace(dt) {
      if (skip > 0) { skip -= 1; return; }
      gaps.push(dt);
      if (gaps.length < 30) return;
      var median = gaps.sort(function (a, b) { return a - b; })[15];
      gaps = []; stats.median = median;
      slow = median < 26 ? 0 : slow + 1;
      if (slow < 2) return;                        // 펼쳐지는 동안 잠깐 느린 것은 넘긴다
      slow = 0;
      if (quality > 0) { quality -= 1; stats.quality = quality; skip = 5; size(); }
      else if (median > 45) { alive = false; stats.alive = false; }
    }
    function moving() { return open01 !== opening || (open01 === 1 && glaze < 1) || Math.abs(goal - travel) > 0.5 || restless || alive || coast.busy(); }
    function frame(now) {
      raf = 0;
      var dt = last ? now - last : 16; last = now;
      pace(dt);
      var step = Math.min(dt, 50) / 1000;
      if (open01 !== opening) {
        var d = still ? 1 : step / (closing ? 1.3 : 3);
        open01 = opening > open01 ? Math.min(opening, open01 + d) : Math.max(opening, open01 - d);
        if (closing && open01 === 0) { render(); return finish(); }
      }
      glaze = closing ? Math.max(0, glaze - step / 0.12) : open01 < 1 ? 0 : still ? 1 : Math.min(1, glaze + step / 0.8);
      var slip = coast.step(step);
      if (slip) swing(slip[0], slip[1]);
      if (alive) wave += step * TEMPO;
      if (!hot && !drag) clock += step;          // 짚거나 끄는 동안 기둥은 서 있다
      // 목표를 두 번 거쳐 따라가서 움직임이 부드럽게 시작하고 부드럽게 멎는다. 고른 글로 갈 때는 더 느긋하다.
      var pull = 1 - Math.exp(-step * (chase === 'follow' ? 4 : 10));
      mid = still ? goal : mid + (goal - mid) * pull;
      travel = still ? goal : travel + (mid - travel) * pull;
      // 강조가 바뀌면 별의 밝기와 벽의 밝기가 함께 옮겨 간다.
      var share = still ? 1 : 1 - Math.exp(-step * 9), toShade = marks && marks.focus ? 0.4 : 1;
      shade += (toShade - shade) * share;
      restless = [paint.step(share), gaze(step), Math.abs(toShade - shade) > 0.005].some(Boolean);
      render();
      if (moving() && !document.hidden) wake(); else last = 0;   // 프레임은 wake() 로만 잡는다. 겹쳐 잡으면 같은 장면을 두 번 그린다
    }
    function wake() { if (!raf && !dead) raf = requestAnimationFrame(frame); }

    /* ---------- 짚기 · 움직이기 ---------- */
    var coast = window.EggMarks.drift(still);
    function swing(dx, dy) { lookX += dx * 0.0032; lookY = clamp(lookY + dy * 0.0026, -0.9, 0.9); }
    var hot = null, drag = null, pinch = 0, dead = false, pointers = {}, marks = null, shade = 1, restless = false;
    var FAREND = STAND + LEN * PACK - 560;         // 마지막 글들이 아직 앞에 보이는 데까지
    // 목 둘레에는 먼 별이 몰려 있으므로, 비슷하게 가까우면 앞의 별을 고른다.
    function nearest(x, y, span) {
      var best = null, score = span;
      stars.forEach(function (s) {
        var p = project(s);
        if (p.d < 30 || p.hidden) return;
        var away = Math.hypot(p.x - x, p.y - y) - 5 * s.w + p.d * 0.0015;
        if (away < score) { score = away; best = s; }
      });
      return best;
    }
    function setHot(s) {
      if (s === hot) return;
      hot = s;
      canvas.style.cursor = s ? 'pointer' : '';
      opt.onHover(s ? s.node.id : null);
      wake();
    }
    /* 부모가 정한 강조를 받는다. 고른 글이 바뀌면 그 글 앞으로 가고, 짝을 골랐으면 둘 중 앞선 글에서
       경로를 내다보게 선다. */
    function mark(next) {
      var was = marks ? marks.selected + '|' + marks.pair : 'null|null', rows = [];
      marks = next;
      next.links.forEach(function (link) {
        var ink = window.EggMarks.ink(link.kind), a = at[link.a], b = at[link.b], points = along[link.id], j;
        if (!a || !b) return;
        if (points) {                              // 레인 선이 있으면 그 위에 겹쳐 그린다
          for (j = 1; j < points.length; j++) [points[j - 1], points[j]].forEach(function (q) {
            var v = opt.trunkY - q[1]; vertex(rows, q[0], v, 2, angleAt(q[0], v), ink[0], ink[1]);
          });
          return;
        }
        // 곧은 선은 벽을 뚫고 지나가므로 잘게 나눠, 두 글 사이의 짧은 쪽으로 벽을 따라가게 한다.
        var parts = 28, gap = b.ang - a.ang;
        gap -= 2 * Math.PI * Math.round(gap / (2 * Math.PI));
        function spotAt(f) { vertex(rows, mix(a.x, b.x, f), mix(a.v, b.v, f), 2, a.ang + gap * f, ink[0], ink[1]); }
        for (j = 0; j < parts; j++) { spotAt(j / parts); spotAt((j + 1) / parts); }
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs.hot.b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rows), gl.DYNAMIC_DRAW);
      bufs.hot.n = rows.length / STRIDE;
      paint.set(opt.nodes, next);
      names.set(next.names, W < 600 ? 6 : 14);
      if (was !== next.selected + '|' + next.pair) {
        var one = at[next.selected], two = at[next.pair];
        coast.hold();
        if (one) follow(two && two.x < one.x ? two : one, two ? 160 : 0);
        else if (chase === 'follow') { chase = 'home'; turned = 0; goal = mid = travel; }
      }
      wake();
    }
    function go(amount) {
      if (open01 !== 1) return;                    // 열자마자 남은 휠 관성은 흘려보낸다.
      setHot(null); chase = ''; coast.hold();
      goal = clamp(goal + amount, 0, FAREND); wake();
    }
    function spot(e) { var b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
    function apart() {
      var ids = Object.keys(pointers);
      return ids.length < 2 ? 0 : Math.hypot(pointers[ids[0]][0] - pointers[ids[1]][0], pointers[ids[0]][1] - pointers[ids[1]][1]);
    }
    canvas.addEventListener('pointerdown', function (e) {
      var p = spot(e);
      pointers[e.pointerId] = p; canvas.setPointerCapture(e.pointerId); pinch = apart(); coast.hold();
      drag = { x: p[0], y: p[1], moved: pinch > 0 };
    });
    canvas.addEventListener('pointermove', function (e) {
      var p = spot(e);
      if (!drag) { if (e.pointerType !== 'touch') setHot(nearest(p[0], p[1], 16)); return; }
      pointers[e.pointerId] = p;
      var now = apart();
      if (now) { if (pinch) go((now - pinch) * 4); pinch = now; drag.moved = true; return; }
      if (!drag.moved && Math.hypot(p[0] - drag.x, p[1] - drag.y) < 5) return;
      drag.moved = true; setHot(null); chase = '';
      swing(p[0] - drag.x, p[1] - drag.y); coast.move(p[0] - drag.x, p[1] - drag.y, e.timeStamp);
      drag.x = p[0]; drag.y = p[1]; wake();
    });
    function release(e) {
      var was = drag;
      delete pointers[e.pointerId]; pinch = apart();
      if (Object.keys(pointers).length) return;
      drag = null; wake();
      if (was && was.moved && e.type === 'pointerup') coast.let(e.timeStamp);
      if (!was || was.moved || e.type !== 'pointerup') return;
      var p = spot(e), s = nearest(p[0], p[1], e.pointerType === 'touch' ? 24 : 16);
      opt.onPick(s ? s.node.id : null);            // 빈 곳을 누르면 선택이 풀린다
    }
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerleave', function () { if (!drag) setHot(null); });
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      // 세로 휠은 위로 굴리면 앞으로, 가로 휠은 선형 보기의 방향 그대로 오간다.
      go(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : -e.deltaY);
    }, { passive: false });

    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowUp') go(160);
      else if (e.key === 'ArrowDown') go(-160);
      else return;
      e.preventDefault();
    }
    function onVisible() { last = 0; if (!document.hidden) wake(); }
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisible);
    closeButton.addEventListener('click', function () { close(); });
    var watcher = window.ResizeObserver ? new ResizeObserver(size) : null;

    function close() {
      if (closing) return;
      closing = true; hot = null; coast.hold();
      lookX -= 2 * Math.PI * Math.round(lookX / (2 * Math.PI));
      // 지금 앞에 보이는 자리(고른 글을 보고 있었으면 그 글)가 2D 화면 가운데에 오도록 부모가 스크롤을 맞춘다.
      var ahead = chase === 'follow' && marks.selected ? at[marks.selected].x : x0 + Math.max(0, travel - STAND + 200) / PACK;
      scroll = opt.onClose ? opt.onClose(ahead) : scroll;
      chase = ''; goal = mid = travel; opening = 0; root.classList.add('leaving'); wake();
    }
    function finish() {
      dead = true;
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisible);
      if (watcher) watcher.disconnect();
      root.classList.add('gone');
      window.setTimeout(function () {
        root.remove();
        if (opt.onGone) opt.onGone();
        var lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
      }, 350);
    }

    size();
    if (watcher) watcher.observe(stage);
    root.offsetWidth; root.classList.add('show');
    wake();
    return {
      mark: mark, close: close, stats: stats,
      // 시험용: 별 하나의 화면 좌표, 지금 이동한 거리
      locate: function (id) { aim(); return project(at[id]); },
      where: function () { return { travel: travel, length: LEN * PACK, open: open01, gate: camera.gate, window: camera.window }; }
    };
  }

  window.WormholeView = { open: open };
}());

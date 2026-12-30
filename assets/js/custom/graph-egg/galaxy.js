/* galaxy.js — 의존성 그래프의 은하 보기 (WebGL, 외부 라이브러리 없음).
 *
 * 힘 기반 보기의 배치를 그대로 원반으로 쓴다. 열릴 때는 2D 화면과 같은 자리에서 정면으로
 * 시작해, 원반을 기울이면서 안쪽과 바깥쪽의 회전각을 벌려 나선팔을 만든다. 닫으면 거꾸로 돌아간다.
 * 나선팔과 먼지 띠, 원반의 두께는 장식이고 자료의 뜻은 없다. 별의 크기·밝기는 그 글을 참조하는 글의 수다.
 *
 * GalaxyView.open({ stage, nodes, links, cited, view: {x, y, k}, exit, avoid, onHover, onPick, onClose, onGone }) → { mark, close, stats }
 *   view 는 2D 화면 가운데의 그래프 좌표와 배율, exit 는 나가기 버튼 요소, avoid 는 글 이름이 피할 요소들.
 *   별을 짚거나 누르면 onHover(id)·onPick(id) 로 알리기만 한다. 무엇을 켤지는 부모가 정해 mark() 로 돌려준다.
 */
(function () {
  'use strict';

  var FOV = 1 / Math.tan(22.5 * Math.PI / 180);   // 세로 화각 45°
  var WIND = 2.3;                               // 나선이 감기는 정도
  var TILT = 60 * Math.PI / 180, ROLL = -0.2;     // 기울기와 화면 안에서의 비스듬함
  var EXTENT = 1.75;                              // 원반 그림이 덮는 반지름. 글의 95%가 반지름 1 안에 있다.
  var ARMS = 3.4;                                 // 나선팔이 글의 배치보다 더 감기는 정도
  var SPIN = 0.035;                               // 자동 회전, rad/s
  var SPACE = [0.016, 0.018, 0.027];

  // 위치 변환은 세 프로그램이 같이 쓴다. 아래 project() 가 같은 식의 CPU 판이다.
  var TRANSFORM =
    'uniform float uWind,uYaw,uPitch,uRoll,uDist,uAspect,uF;uniform vec2 uOff;uniform vec3 uAim;uniform float uThick;' +
    'vec4 place(vec3 q,out float d){q.z*=uThick;' +
    ' float a=uYaw-uWind*log(1.+3.*length(q.xy));float c=cos(a),s=sin(a);' +
    ' vec2 p=vec2(c*q.x-s*q.y,s*q.x+c*q.y);float cp=cos(uPitch),sp=sin(uPitch);' +
    ' float y=p.y*cp+q.z*sp;float z=q.z*cp-p.y*sp;d=uDist-z+uAim.z;' +
    ' float cr=cos(uRoll),sr=sin(uRoll);return vec4((p.x*cr-y*sr-uAim.x)*uF/uAspect+uOff.x*d,(p.x*sr+y*cr-uAim.y)*uF+uOff.y*d,0.,d);}';
  var POINT_VS = 'attribute vec3 aPos;attribute vec4 aColor;attribute float aSize;' +
    'uniform float uPx,uMax,uFade,uNear;varying vec4 vColor;' + TRANSFORM +
    'void main(){float d;gl_Position=place(aPos,d);float s=aSize*uPx*uF/max(d,.05);' +
    // 1px 보다 작은 점은 크기 대신 밝기를 줄인다. 크기만 줄이면 회전할 때 깜박인다. 코앞의 점은 화면을 덮지 않게 지운다.
    ' gl_PointSize=clamp(s,1.,uMax);vColor=vec4(aColor.rgb,aColor.a*uFade*min(1.,s*s)*smoothstep(uNear*.3,uNear+.0001,d));}';
  // 별: 흰 심 + 제 색의 번짐. 번짐을 점 하나에 같이 그려서 후처리 패스가 없다.
  var STAR_FS = 'precision mediump float;varying vec4 vColor;void main(){' +
    ' float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float e=1.-r;' +
    ' float core=smoothstep(.15,.05,r);float halo=.042/(r*r+.04)*e*e;' +
    ' vec2 q=abs(gl_PointCoord-.5)*2.;float ray=(exp(-q.x*46.)*exp(-q.y*5.)+exp(-q.y*46.)*exp(-q.x*5.))*e*smoothstep(.62,.95,vColor.a);' +
    ' gl_FragColor=vec4(mix(vColor.rgb,vec3(1.),.75)*(core+.5*ray)+vColor.rgb*halo,0.)*vColor.a;}';
  var SOFT_FS = 'precision mediump float;varying vec4 vColor;void main(){' +
    ' float r=length(gl_PointCoord-.5)*2.;float e=max(0.,1.-r*r);' +
    ' gl_FragColor=vec4(vColor.rgb*vColor.a*e*e,0.);}';
  var LINE_VS = 'attribute vec3 aPos;attribute vec4 aColor;uniform float uFade;varying vec4 vColor;' + TRANSFORM +
    'void main(){float d;gl_Position=place(aPos,d);vColor=vec4(aColor.rgb,aColor.a*uFade);}';
  var LINE_FS = 'precision mediump float;varying vec4 vColor;void main(){gl_FragColor=vec4(vColor.rgb*vColor.a,0.);}';

  /* 원반 그림. 감기 전의 좌표로 한 번만 구워 두고, 매 프레임에는 감긴 그물에 입히기만 한다.
     잡음은 다 감긴 뒤의 자리(w)에서 뽑아야 결이 한쪽으로 늘어지지 않는다. uTone 은 글이 모인 자리의 과목 색이다. */
  var BAKE_VS = 'attribute vec3 aPos;varying vec2 vAt;void main(){vAt=aPos.xy;gl_Position=vec4(aPos.xy,0.,1.);}';
  var BAKE_FS = 'precision highp float;varying vec2 vAt;uniform sampler2D uTone;' +
    'float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}' +
    'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}' +
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return v;}' +
    'void main(){vec2 q=vAt*' + EXTENT.toFixed(2) + ';float r=length(q);float turn=log(1.+3.*r);' +
    ' float g=-' + WIND.toFixed(2) + '*turn;vec2 w=vec2(cos(g)*q.x-sin(g)*q.y,sin(g)*q.x+cos(g)*q.y);' +
    ' vec2 bend=vec2(fbm(w*2.6+3.),fbm(w*2.6+19.))-.5;float cloud=fbm(w*5.+bend*2.4);float fine=fbm(w*15.+bend*3.);' +
    ' float phase=2.*atan(q.y,q.x)-' + ARMS.toFixed(2) + '*turn+2.6*bend.x;' +
    ' float arm=pow(.5+.5*cos(phase),3.2);float spur=pow(.5+.5*cos(phase*2.+2.6+2.*bend.y),6.)*.3;' +
    // 먼지 띠는 팔의 안쪽 가장자리를 따라간다.
    ' float lane=pow(.5+.5*cos(phase+1.05+1.6*bend.y),7.)+.6*smoothstep(.54,.74,fbm(w*7.+31.+bend*3.));' +
    ' float disk=exp(-r*1.9)*(1.-smoothstep(1.05,1.7,r+bend.x*.5));float core=exp(-r*r*26.);float bulge=exp(-r*5.2);' +
    ' vec4 tone=texture2D(uTone,vAt*.5+.5);vec3 hue=tone.rgb/max(.001,max(tone.r,max(tone.g,tone.b)));' +
    ' vec3 cold=mix(vec3(.50,.64,1.),hue,.62*tone.a);' +
    ' vec3 c=cold*disk*smoothstep(.02,.3,r)*(.17+.42*cloud*cloud)+cold*(disk+.10*exp(-r*.9)*smoothstep(1.7,1.2,r))*(arm+spur)*smoothstep(.08,.42,r)*(.22+1.9*smoothstep(.25,.75,cloud)*(.35+1.2*fine))*1.35;' +
    // 별이 태어나는 자리: 팔 위에 드문드문 맺히는 분홍빛
    ' float knot=smoothstep(.60,.78,fbm(w*23.+57.))*arm*smoothstep(.12,.3,r);c+=vec3(1.,.36,.50)*knot*disk*1.5;' +
    ' c+=vec3(1.,.80,.56)*bulge*.50+vec3(1.,.88,.70)*core*.42;' +
    ' c*=1.-clamp(lane*smoothstep(.05,.2,r)*(.5+.7*fine),0.,1.)*vec3(.66,.76,.84);' +
    ' gl_FragColor=vec4(sqrt(clamp(c*.95,0.,1.)),1.);}';                        // 제곱근으로 담아 어두운 쪽의 계조를 살린다
  var DISC_VS = 'attribute vec3 aPos;varying vec2 vAt;' + TRANSFORM + 'void main(){float d;vAt=aPos.xy/' + EXTENT.toFixed(2) + '*.5+.5;gl_Position=place(aPos,d);}';
  var DISC_FS = 'precision mediump float;varying vec2 vAt;uniform sampler2D uTone;uniform float uFade;void main(){vec3 c=texture2D(uTone,vAt).rgb;gl_FragColor=vec4(c*c*uFade,0.);}';

  // 새로 열어도 같은 은하가 나오도록 난수는 고정 씨앗에서 뽑는다.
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

  function open(opt) {
    var stage = opt.stage;
    var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var root = document.createElement('div');
    root.className = 'gx';
    root.innerHTML = '<canvas class="gx-sky"></canvas><div class="gx-names" aria-hidden="true"></div>';
    var canvas = root.firstChild, layer = root.childNodes[1], closeButton = opt.exit;
    root.appendChild(closeButton);
    var gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return null;                          // WebGL 이 없으면 아무 일도 일어나지 않는다.
    stage.appendChild(root);

    /* ---------- 자료 → 원반 좌표 ---------- */
    var nodes = opt.nodes, rand = randomFrom(20261213);
    function gauss() { return Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(6.2832 * rand()); }
    var cx = 0, cy = 0;
    nodes.forEach(function (n) { cx += n.x; cy += n.y; });
    cx /= nodes.length; cy /= nodes.length;
    var radii = nodes.map(function (n) { return Math.hypot(n.x - cx, n.y - cy); }).sort(function (a, b) { return a - b; });
    var R = radii[Math.floor(radii.length * 0.95)] || 1;
    var most = Math.max.apply(null, nodes.map(function (n) { return opt.cited[n.id] || 0; })) || 1;
    var at = {}, stars = nodes.map(function (n) {
      var x = (n.x - cx) / R, y = -(n.y - cy) / R, r2 = x * x + y * y;
      var s = {
        node: n, x: x, y: y, z: gauss() * (0.025 + 0.11 * Math.exp(-r2 * 5)),
        rgb: rgbOf(n.color), w: Math.sqrt((opt.cited[n.id] || 0) / most)
      };
      at[n.id] = s;
      return s;
    });

    function buffer(rows, stride) {
      var b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rows), gl.STATIC_DRAW);
      return { b: b, n: rows.length / stride };
    }
    function point(out, x, y, z, rgb, a, size) { out.push(x, y, z, rgb[0], rgb[1], rgb[2], a, size); }

    var starRows = [], dustRows = [], glowRows = [], lineRows = [], discRows = [];
    function starSize(s) { return 0.042 + 0.19 * Math.pow(s.w, 1.3); }
    stars.forEach(function (s) {
      point(starRows, s.x, s.y, s.z, s.rgb, 0.5 + 0.5 * s.w, starSize(s));
      // 글 둘레의 잔별은 그 과목의 색을 띤다.
      var r = Math.hypot(s.x, s.y), th = Math.atan2(s.y, s.x), i, q, a;
      for (i = 0; i < 12; i++) {
        q = Math.abs(r + gauss() * 0.07); a = th + gauss() * 0.13 / Math.max(0.2, r);
        point(dustRows, q * Math.cos(a), q * Math.sin(a), s.z + gauss() * 0.02,
          [0, 1, 2].map(function (k) { return s.rgb[k] * 0.75 + 0.25; }), 0.10 + 0.32 * rand() * rand(), 0.004 + 0.005 * rand());
      }
    });
    // 나선팔을 따라 흩어진 별. 팔의 자리는 원반 그림과 같은 식이다.
    var warm = [1, 0.87, 0.7], cold = [0.68, 0.79, 1], rose = [1, 0.62, 0.68], i, k;
    for (i = 0; i < 8500; i++) {
      var far = 0.14 + 1.1 * Math.pow(rand(), 0.95), turn = Math.PI * (i % 2) + ARMS / 2 * Math.log(1 + 3 * far) + gauss() * (i % 3 ? 0.15 + 0.12 * far : 1.1);
      point(dustRows, far * Math.cos(turn), far * Math.sin(turn), gauss() * 0.022, rand() < 0.07 ? rose : rand() < 0.25 ? warm : cold,
        (0.18 + 0.7 * Math.pow(rand(), 3)) * clamp((far - 0.08) / 0.36, 0.15, 1) * clamp((1.3 - far) / 0.6, 0.1, 1), 0.0045 + 0.006 * Math.pow(rand(), 3));
    }
    // 가운데 팽대부
    for (i = 0; i < 700; i++) point(dustRows, gauss() * 0.12, gauss() * 0.12, gauss() * 0.06, warm, 0.06 + 0.16 * rand(), 0.004 + 0.004 * rand());
    point(glowRows, 0, 0, 0, [0.52, 0.56, 0.95], 0.10, 2.6);
    point(glowRows, 0, 0, 0, warm, 0.09, 0.9);
    point(glowRows, 0, 0, 0, [1, 0.92, 0.78], 0.26, 0.26);
    // 원반 그림을 입힐 그물. 안쪽일수록 많이 감기므로 고리를 촘촘히 둔다.
    var RINGS = 44, SIDES = 72;
    function knot(ring, side) {
      var kr = EXTENT * 0.99 * Math.pow(ring / RINGS, 1.5), ka = 6.2832 * side / SIDES;
      point(discRows, kr * Math.cos(ka), kr * Math.sin(ka), 0, warm, 1, 0);
    }
    for (i = 0; i < RINGS; i++) for (k = 0; k < SIDES; k++) {
      knot(i, k); knot(i + 1, k); knot(i, k + 1); knot(i, k + 1); knot(i + 1, k); knot(i + 1, k + 1);
    }

    function line(out, a, b, rgb, alpha) {
      [a, b].forEach(function (s) { out.push(s.x, s.y, s.z, rgb[0], rgb[1], rgb[2], alpha); });
    }
    opt.links.forEach(function (l) {
      var s = at[l.source.id || l.source], t = at[l.target.id || l.target];
      if (!s || !t) return;
      line(lineRows, s, t, t.rgb, l.relation === 'required' ? 0.10 : 0.04);
    });
    // 은하 바깥의 먼 별: 방향만 있고, 은하와 함께 돈다.
    var farRows = [];
    for (i = 0; i < 9000; i++) {
      var up = 2 * rand() - 1, round = 6.2832 * rand(), flat = Math.sqrt(1 - up * up), faint = Math.pow(rand(), 5);
      point(farRows, flat * Math.cos(round), flat * Math.sin(round), up, rand() < 0.2 ? warm : [0.8, 0.87, 1], 0.28 + 0.72 * faint, 1.6 + 2.4 * faint);
    }

    var bufs = {
      stars: buffer(starRows, 8), dust: buffer(dustRows, 8), glow: buffer(glowRows, 8), disc: buffer(discRows, 8),
      quad: buffer([-1, -1, 1, -1, -1, 1, 1, 1].reduce(function (out, c, j, all) { if (j % 2) point(out, all[j - 1], c, 0, warm, 1, 0); return out; }, []), 8),
      far: buffer(farRows, 8), lines: buffer(lineRows, 7), hot: buffer([0, 0, 0, 0, 0, 0, 0], 7)
    };
    bufs.hot.n = 0;
    var paint = window.EggMarks.stars(gl, bufs.stars.b, starRows, 8, 3), names = window.EggMarks.names(layer, [closeButton].concat(opt.avoid || []));

    /* ---------- 프로그램 ---------- */
    function program(vs, fs) {
      var p = gl.createProgram();
      [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (pair) {
        var sh = gl.createShader(pair[0]);
        gl.shaderSource(sh, pair[1]);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
        gl.attachShader(p, sh);
      });
      ['aPos', 'aColor', 'aSize'].forEach(function (name, k) { gl.bindAttribLocation(p, k, name); });
      gl.linkProgram(p);
      var u = {};
      ['uWind', 'uYaw', 'uPitch', 'uRoll', 'uDist', 'uAspect', 'uF', 'uOff', 'uAim', 'uThick', 'uNear', 'uPx', 'uMax', 'uFade', 'uTone', 'uWave'].forEach(function (name) {
        u[name] = gl.getUniformLocation(p, name);
      });
      return { p: p, u: u };
    }
    var FAR_VS = 'attribute vec3 aPos;attribute vec4 aColor;attribute float aSize;uniform float uYaw,uPitch,uRoll,uAspect,uF,uPx,uFade,uWave;varying vec4 vColor;' +
      'void main(){float c=cos(uYaw),s=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch),cr=cos(uRoll),sr=sin(uRoll);' +
      ' vec2 p=vec2(c*aPos.x-s*aPos.y,s*aPos.x+c*aPos.y);float y=p.y*cp+aPos.z*sp;float d=p.y*sp-aPos.z*cp;' +
      ' gl_Position=vec4((p.x*cr-y*sr)*uF/uAspect,(p.x*sr+y*cr)*uF,0.,d);gl_PointSize=aSize*uPx;' +
      ' vColor=vec4(aColor.rgb,aColor.a*uFade*(.78+.22*sin(uWave*(.7+aColor.a)+aPos.x*90.)));}';
    var starP = program(POINT_VS, STAR_FS), softP = program(POINT_VS, SOFT_FS);
    var lineP = program(LINE_VS, LINE_FS), farP = program(FAR_VS, SOFT_FS), discP = program(DISC_VS, DISC_FS);
    var maxPoint = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(SPACE[0], SPACE[1], SPACE[2], 1);

    /* ---------- 원반 그림 굽기 ---------- */
    function texture(side, pixels) {
      var tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, side, side, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]
        .forEach(function (pair) { gl.texParameteri(gl.TEXTURE_2D, pair[0], pair[1]); });
      return tex;
    }
    // 글이 모인 자리의 과목 색. 알파는 얼마나 모였는지다.
    function tones() {
      var side = 64, out = new Uint8Array(side * side * 4);
      for (var row = 0; row < side; row++) for (var col = 0; col < side; col++) {
        var tx = ((col + 0.5) / side * 2 - 1) * EXTENT, ty = ((row + 0.5) / side * 2 - 1) * EXTENT, sum = [0, 0, 0], mass = 1e-6;
        stars.forEach(function (s) {
          var g = Math.exp(-((s.x - tx) * (s.x - tx) + (s.y - ty) * (s.y - ty)) / 0.018);
          sum[0] += s.rgb[0] * g; sum[1] += s.rgb[1] * g; sum[2] += s.rgb[2] * g; mass += g;
        });
        for (var c = 0; c < 3; c++) out[(row * side + col) * 4 + c] = 255 * sum[c] / mass;
        out[(row * side + col) * 4 + 3] = 255 * (1 - Math.exp(-mass * 0.8));
      }
      return out;
    }
    var disc = (function () {
      var side = 1024, tone = texture(64, tones()), tex = texture(side, null), frame = gl.createFramebuffer(), bake = program(BAKE_VS, BAKE_FS);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.viewport(0, 0, side, side); gl.disable(gl.BLEND);
      gl.useProgram(bake.p); gl.bindTexture(gl.TEXTURE_2D, tone); gl.uniform1i(bake.u.uTone, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs.quad.b);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.enable(gl.BLEND);
      gl.deleteFramebuffer(frame); gl.deleteTexture(tone); gl.deleteProgram(bake.p);
      // 기울여 보면 세로로 눌리므로 밉맵이 있어야 자글거리지 않는다.
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      return tex;
    }());

    /* ---------- 카메라 ---------- */
    var W = 1, H = 1, dpr = 1, quality = 2;        // 2: 전부 · 1: DPR 1 · 0: 잔별을 절반만
    var yaw = 0, pitch = TILT, spin = !still, wave = 0;
    var open01 = 0, opening = 1, closing = false, startDist = 3, startOff = [0, 0];
    var camera = { aim: [0, 0, 0] };
    /* 바라보는 자리와 거리. 자리는 다 감긴 원반의 좌표라 은하가 돌아도 고른 글을 따라간다.
       목표를 두 번 거쳐 따라가서 움직임이 부드럽게 시작하고 부드럽게 멎는다. */
    var AWAY = 2.2, home = AWAY, look = { now: [0, 0, 0, Math.log(AWAY)], mid: [0, 0, 0, Math.log(AWAY)], goal: [0, 0, 0, Math.log(AWAY)] };
    function wound(s) {
      var a = -WIND * Math.log(1 + 3 * Math.hypot(s.x, s.y)), c = Math.cos(a), n = Math.sin(a);
      return [c * s.x - n * s.y, n * s.x + c * s.y, s.z];
    }
    function zoom(factor, soft) {                  // 손가락으로 벌린 거리는 바로, 휠은 칸마다 끊기지 않게 부드럽게 따른다
      var to = clamp((soft ? look.goal : look.now)[3] + Math.log(factor), Math.log(0.45), Math.log(6));
      look.mid[3] = look.goal[3] = to;
      if (!soft) look.now[3] = to;
      if (!marks || !marks.selected) home = Math.exp(to);
      wake();
    }
    function glide(step) {                         // 아직 움직이는 중이면 true
      var share = still ? 1 : 1 - Math.exp(-step * 5.5), far = 0;
      for (var j = 0; j < 4; j++) {
        look.mid[j] += (look.goal[j] - look.mid[j]) * share;
        look.now[j] += (look.mid[j] - look.now[j]) * share;
        far = Math.max(far, Math.abs(look.goal[j] - look.now[j]));
      }
      if (far < 0.0005) { look.mid = look.goal.slice(); look.now = look.goal.slice(); return false; }
      return true;
    }
    function size() {
      W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight);
      dpr = quality >= 2 ? Math.min(1.5, window.devicePixelRatio || 1) : 1;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      wake();
    }
    // 2D 화면과 겹치는 정면 자리: 배율 k 에서 원반 반지름 1 은 화면 R·k 픽셀이다.
    function anchor(view) {
      startDist = (H / 2) * FOV / (R * view.k);
      startOff = [(cx - view.x) * view.k / (W / 2), -(cy - view.y) * view.k / (H / 2)];
    }
    function aim() {
      var t = ease(open01);
      camera.wind = WIND * t; camera.pitch = pitch * t; camera.roll = ROLL * t; camera.yaw = yaw * (closing ? t : 1);
      // 거리는 로그로 섞어야 멀리서 다가오는 속도가 고르게 보인다.
      camera.dist = Math.exp(Math.log(startDist) * (1 - t) + (look.now[3] + Math.log(Math.max(1, 1.15 * H / W))) * t);
      /* 바라보는 자리를 지금의 감김으로 옮긴다. 펼치고 접는 동안에도 그 자리가 화면 가운데(aim)에서
         2D 화면의 제자리(startOff)로 곧게 이어진다. */
      var to = look.now, coil = Math.log(1 + 3 * Math.hypot(to[0], to[1])), a = camera.yaw + (WIND - camera.wind) * coil, c = Math.cos(a), n = Math.sin(a);
      var fc = Math.cos(WIND * coil), fn = Math.sin(WIND * coil), flat = [fc * to[0] - fn * to[1], fn * to[0] + fc * to[1]];   // 평평할 때의 자리
      var px = c * to[0] - n * to[1], py = n * to[0] + c * to[1], pz = to[2] * t;
      var cp = Math.cos(camera.pitch), sp = Math.sin(camera.pitch), y = py * cp + pz * sp, cr = Math.cos(camera.roll), sr = Math.sin(camera.roll);
      camera.aim = [px * cr - y * sr, px * sr + y * cr, pz * cp - py * sp];
      camera.ox = (startOff[0] + flat[0] * FOV * H / W / startDist) * (1 - t);
      camera.oy = (startOff[1] + flat[1] * FOV / startDist) * (1 - t);
      camera.near = 0.22 * t; camera.thick = t;                                // 원반의 두께도 펼치면서 생긴다
      camera.fade = 0.35 + 0.65 * t;
    }
    function project(s) {
      var z = s.z * camera.thick;
      var a = camera.yaw - camera.wind * Math.log(1 + 3 * Math.hypot(s.x, s.y));
      var c = Math.cos(a), n = Math.sin(a), px = c * s.x - n * s.y, py = n * s.x + c * s.y;
      var cp = Math.cos(camera.pitch), sp = Math.sin(camera.pitch);
      var d = camera.dist - (z * cp - py * sp) + camera.aim[2];
      var y = py * cp + z * sp, cr = Math.cos(camera.roll), sr = Math.sin(camera.roll);
      return { x: ((px * cr - y * sr - camera.aim[0]) * FOV * H / W / d + camera.ox + 1) * W / 2, y: (1 - (px * sr + y * cr - camera.aim[1]) * FOV / d - camera.oy) * H / 2, d: d };
    }

    /* ---------- 그리기 ---------- */
    function use(prog, buf, stride) {
      gl.useProgram(prog.p); gl.bindBuffer(gl.ARRAY_BUFFER, buf.b);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride * 4, 0);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, stride * 4, 12);
      if (stride === 8) { gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 32, 28); }
      else gl.disableVertexAttribArray(2);
      var u = prog.u;
      gl.uniform1f(u.uWind, camera.wind); gl.uniform1f(u.uYaw, camera.yaw); gl.uniform1f(u.uPitch, camera.pitch); gl.uniform1f(u.uRoll, camera.roll);
      gl.uniform1f(u.uDist, camera.dist); gl.uniform1f(u.uAspect, W / H); gl.uniform1f(u.uF, FOV);
      gl.uniform2f(u.uOff, camera.ox, camera.oy); gl.uniform3fv(u.uAim, camera.aim); gl.uniform1f(u.uThick, camera.thick); gl.uniform1f(u.uNear, camera.near); gl.uniform1f(u.uPx, canvas.height / 2);
      gl.uniform1f(u.uMax, maxPoint); gl.uniform1f(u.uFade, camera.fade);
    }
    function render() {
      aim();
      gl.clear(gl.COLOR_BUFFER_BIT);
      use(farP, bufs.far, 8); gl.uniform1f(farP.u.uPx, dpr); gl.uniform1f(farP.u.uFade, open01); gl.uniform1f(farP.u.uWave, wave);
      gl.drawArrays(gl.POINTS, 0, bufs.far.n);
      var dim = shade, full = open01 * open01 * dim;
      use(discP, bufs.disc, 8); gl.uniform1i(discP.u.uTone, 0); gl.uniform1f(discP.u.uFade, full); gl.drawArrays(gl.TRIANGLES, 0, bufs.disc.n);
      use(softP, bufs.glow, 8); gl.uniform1f(softP.u.uFade, full); gl.drawArrays(gl.POINTS, 0, bufs.glow.n);
      use(softP, bufs.dust, 8); gl.uniform1f(softP.u.uFade, open01 * dim); gl.drawArrays(gl.POINTS, 0, quality > 0 ? bufs.dust.n : bufs.dust.n >> 1);
      use(lineP, bufs.lines, 7); gl.uniform1f(lineP.u.uFade, (1.6 - 1.1 * open01) * dim); gl.drawArrays(gl.LINES, 0, bufs.lines.n);
      if (bufs.hot.n) { use(lineP, bufs.hot, 7); gl.uniform1f(lineP.u.uFade, 1); gl.drawArrays(gl.LINES, 0, bufs.hot.n); }
      // 다가가도 별은 거리만큼 다 커지지는 않는다. 다 커지면 원반이 공처럼 보인다.
      var swell = Math.pow(clamp(camera.dist / 1.8, 0.1, 1), 0.6 * ease(open01));
      use(starP, bufs.stars, 8); gl.uniform1f(starP.u.uPx, canvas.height / 2 * swell);
      gl.drawArrays(gl.POINTS, 0, bufs.stars.n);
      names.place(function (id) {
        var p = project(at[id]);
        p.r = Math.min(14, 0.12 * starSize(at[id]) * H / 2 * swell * FOV / Math.max(p.d, 0.05));   // 눈에 띄는 빛은 점 크기의 일부다
        return p;
      }, W, H);
    }

    /* 프레임 간격으로 화질을 정한다. 셰이더 컴파일이 끼는 첫 프레임들은 재지 않고, 서른 장의
       중앙값을 본다 — 평균은 한 번 걸린 긴 프레임에 끌려간다. 화질을 다 낮춰도 느리면
       자동 회전을 멈추고, 그 뒤로는 손을 댈 때만 그린다. */
    var raf = 0, last = 0, skip = 15, slow = 0, gaps = [], stats = { quality: quality, spin: spin, draw: render };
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
      else if (median > 45) { spin = false; stats.spin = false; }
    }
    function moving() { return open01 !== opening || restless || (spin && !hot && !drag) || coast.busy(); }
    function frame(now) {
      raf = 0;
      var dt = last ? now - last : 16; last = now;
      pace(dt);
      var step = Math.min(dt, 50) / 1000;
      if (open01 !== opening) {
        var d = still ? 1 : step / (closing ? 1.1 : 2.4);
        open01 = opening > open01 ? Math.min(opening, open01 + d) : Math.max(opening, open01 - d);
        if (closing && open01 === 0) { render(); return finish(); }
      }
      // 강조가 바뀌면 별의 밝기·구름의 밝기·카메라가 함께 옮겨 간다.
      var share = still ? 1 : 1 - Math.exp(-step * 9), toShade = marks && marks.selected ? 0.5 : marks && marks.focus ? 0.55 : 1;
      shade += (toShade - shade) * share;
      restless = [paint.step(share), glide(step), Math.abs(toShade - shade) > 0.005].some(Boolean);
      var slip = coast.step(step);
      if (slip) swing(slip[0], slip[1]);
      if (spin) wave += step;
      if (spin && !hot && !drag) yaw += SPIN * step * open01;
      render();
      if (moving() && !document.hidden) wake(); else last = 0;   // 프레임은 wake() 로만 잡는다. 겹쳐 잡으면 같은 장면을 두 번 그린다
    }
    function wake() { if (!raf && !dead) raf = requestAnimationFrame(frame); }

    /* ---------- 짚기 · 돌리기 ---------- */
    var coast = window.EggMarks.drift(still);
    function swing(dx, dy) { yaw += dx * 0.006; pitch = clamp(pitch + dy * 0.005, 0, 1.45); }
    var hot = null, drag = null, pinch = 0, dead = false, pointers = {}, marks = null, shade = 1, restless = false;
    function nearest(x, y, reach) {
      var best = null, score = reach;
      stars.forEach(function (s) {
        var p = project(s), far = Math.hypot(p.x - x, p.y - y) - 5 * s.w;
        if (far < score) { score = far; best = s; }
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
    /* 부모가 정한 강조를 받는다. 고른 글이 바뀌면 그 글로 다가가 이어진 글들이 들어올 만큼 확대하고,
       짝을 골랐으면 경로 전체가 들어오게 한다. */
    function mark(next) {
      var was = marks ? marks.selected + '|' + marks.pair : 'null|null', rows = [];
      marks = next;
      next.links.forEach(function (l) {
        var ink = window.EggMarks.ink(l.kind);
        if (at[l.a] && at[l.b]) line(rows, at[l.a], at[l.b], ink[0], ink[1]);
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs.hot.b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rows), gl.DYNAMIC_DRAW);
      bufs.hot.n = rows.length / 7;
      paint.set(nodes, next);
      names.set(next.names, W < 600 ? 7 : 16, next.links);
      if (was !== next.selected + '|' + next.pair) {
        if (!next.selected) look.goal = [0, 0, 0, Math.log(home)];
        else {
          var near = Array.from(next.lit).map(function (id) { return wound(at[id]); }), from = wound(at[next.selected]);
          if (next.pair) from = [0, 1, 2].map(function (k) {
            var all = near.map(function (q) { return q[k]; });
            return (Math.min.apply(null, all) + Math.max.apply(null, all)) / 2;
          });
          var gaps = near.map(function (q) { return Math.hypot(q[0] - from[0], q[1] - from[1]); }).sort(function (a, b) { return a - b; });
          // 이웃 몇 편이 아주 멀리 있어도 물러나지 않게, 하나만 고르면 가까운 일곱 할만 본다.
          var reach = gaps[Math.floor((gaps.length - 1) * (next.pair ? 1 : 0.7))] || 0;
          look.goal = from.concat(Math.log(clamp(reach * 1.7, 0.62, next.pair ? 2.2 : 1.15)));
        }
      }
      wake();
    }
    function spot(e) { var b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
    function spread() {
      var ids = Object.keys(pointers);
      return ids.length < 2 ? 0 : Math.hypot(pointers[ids[0]][0] - pointers[ids[1]][0], pointers[ids[0]][1] - pointers[ids[1]][1]);
    }
    canvas.addEventListener('pointerdown', function (e) {
      var p = spot(e);
      pointers[e.pointerId] = p; canvas.setPointerCapture(e.pointerId); pinch = spread(); coast.hold();
      drag = { x: p[0], y: p[1], moved: pinch > 0 };
    });
    canvas.addEventListener('pointermove', function (e) {
      var p = spot(e);
      if (!drag) { if (e.pointerType !== 'touch') setHot(nearest(p[0], p[1], 16)); return; }
      pointers[e.pointerId] = p;
      var now = spread();
      if (now) { if (pinch) zoom(pinch / now); pinch = now; drag.moved = true; return; }
      if (!drag.moved && Math.hypot(p[0] - drag.x, p[1] - drag.y) < 5) return;
      drag.moved = true; setHot(null);
      swing(p[0] - drag.x, p[1] - drag.y); coast.move(p[0] - drag.x, p[1] - drag.y, e.timeStamp);
      drag.x = p[0]; drag.y = p[1]; wake();
    });
    function release(e) {
      var was = drag;
      delete pointers[e.pointerId]; pinch = spread();
      if (Object.keys(pointers).length) return;
      drag = null; wake();
      if (was && was.moved && e.type === 'pointerup') coast.let(e.timeStamp);
      if (!was || was.moved || e.type !== 'pointerup') return;
      var p = spot(e), s = nearest(p[0], p[1], e.pointerType === 'touch' ? 24 : 16);
      opt.onPick(s ? s.node.id : null);            // 빈 하늘을 누르면 선택이 풀린다
    }
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerleave', function () { if (!drag) setHot(null); });
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      // 열자마자 남은 휠 관성이 은하를 밀어내지 않게, 다 펼쳐진 뒤부터 받는다.
      if (open01 === 1) zoom(Math.exp(clamp(e.deltaY, -60, 60) * 0.0025), true);
    }, { passive: false });

    function onKey(e) { if (e.key === 'Escape') close(); }
    function onVisible() { last = 0; if (!document.hidden) wake(); }
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisible);
    closeButton.addEventListener('click', function () { close(); });
    var watcher = window.ResizeObserver ? new ResizeObserver(size) : null;

    function close() {
      if (closing) return;
      closing = true; hot = null; coast.hold();
      yaw = yaw % 6.2832; if (yaw > Math.PI) yaw -= 6.2832; if (yaw < -Math.PI) yaw += 6.2832;
      if (opt.onClose) anchor(opt.onClose());      // 부모가 2D 화면을 맞추고 그 자리를 돌려준다.
      opening = 0; root.classList.add('leaving'); wake();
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

    size(); anchor(opt.view);
    if (watcher) watcher.observe(stage);
    root.offsetWidth; root.classList.add('show');
    wake();
    return {
      mark: mark, close: close, stats: stats,
      // 시험용: 별 하나의 화면 좌표
      locate: function (id) { aim(); return project(at[id]); }
    };
  }

  window.GalaxyView = { open: open };
}());

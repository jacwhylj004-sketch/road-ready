// A small 3D renderer (WebGL 2, no libraries). World axes: x and y are the ground, z is up, 1 unit = 1 metre.
'use strict';
const M4 = {
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2), o = new Float32Array(16); o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; },
  ortho(w, h, n, f) { const o = new Float32Array(16); o[0] = 2 / w; o[5] = 2 / h; o[10] = -2 / (f - n); o[14] = -(f + n) / (f - n); o[15] = 1; return o; },
  look(e, t, u) {
    let z = norm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x = norm(cross(u, z)), y = cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  },
  // place an object: position, turn about z, then optional tilt about its own y axis, and size
  place(x, y, z, h = 0, tilt = 0, s = 1) {
    const c = Math.cos(h), n = Math.sin(h), a = Math.cos(tilt), b = Math.sin(tilt);
    return new Float32Array([c * a * s, n * a * s, -b * s, 0, -n * s, c * s, 0, 0, c * b * s, n * b * s, a * s, 0, x, y, z, 1]);
  },
  rotX(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  inv(m) {
    const o = new Float32Array(16), a = m, s = [], c = [];
    s[0] = a[0] * a[5] - a[4] * a[1]; s[1] = a[0] * a[6] - a[4] * a[2]; s[2] = a[0] * a[7] - a[4] * a[3]; s[3] = a[1] * a[6] - a[5] * a[2]; s[4] = a[1] * a[7] - a[5] * a[3]; s[5] = a[2] * a[7] - a[6] * a[3];
    c[5] = a[10] * a[15] - a[14] * a[11]; c[4] = a[9] * a[15] - a[13] * a[11]; c[3] = a[9] * a[14] - a[13] * a[10]; c[2] = a[8] * a[15] - a[12] * a[11]; c[1] = a[8] * a[14] - a[12] * a[10]; c[0] = a[8] * a[13] - a[12] * a[9];
    const d = 1 / (s[0] * c[5] - s[1] * c[4] + s[2] * c[3] + s[3] * c[2] - s[4] * c[1] + s[5] * c[0]);
    o[0] = (a[5] * c[5] - a[6] * c[4] + a[7] * c[3]) * d; o[1] = (-a[1] * c[5] + a[2] * c[4] - a[3] * c[3]) * d; o[2] = (a[13] * s[5] - a[14] * s[4] + a[15] * s[3]) * d; o[3] = (-a[9] * s[5] + a[10] * s[4] - a[11] * s[3]) * d;
    o[4] = (-a[4] * c[5] + a[6] * c[2] - a[7] * c[1]) * d; o[5] = (a[0] * c[5] - a[2] * c[2] + a[3] * c[1]) * d; o[6] = (-a[12] * s[5] + a[14] * s[2] - a[15] * s[1]) * d; o[7] = (a[8] * s[5] - a[10] * s[2] + a[11] * s[1]) * d;
    o[8] = (a[4] * c[4] - a[5] * c[2] + a[7] * c[0]) * d; o[9] = (-a[0] * c[4] + a[1] * c[2] - a[3] * c[0]) * d; o[10] = (a[12] * s[4] - a[13] * s[2] + a[15] * s[0]) * d; o[11] = (-a[8] * s[4] + a[9] * s[2] - a[11] * s[0]) * d;
    o[12] = (-a[4] * c[3] + a[5] * c[1] - a[6] * c[0]) * d; o[13] = (a[0] * c[3] - a[1] * c[1] + a[2] * c[0]) * d; o[14] = (-a[12] * s[3] + a[13] * s[1] - a[14] * s[0]) * d; o[15] = (a[8] * s[3] - a[9] * s[1] + a[10] * s[0]) * d;
    return o;
  }
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const rgb = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];

// Surface kinds, read by the shader.
const MAT = { plain: 0, asphalt: 1, grass: 2, brick: 3, glass: 4, glow: 5, leaf: 6, slab: 7, tile: 8, tree: 9, brake: 10, left: 11, right: 12, head: 13, rev: 14, paint: 15, skin2: 16 };

// Collects triangles. Colours are "#rrggbb".
class Geo {
  constructor() { this.d = []; }
  get count() { return this.d.length / 10; }
  v(p, n, c, m) { this.d.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], m); }
  tri(a, b, c, col, m = 0, n) { const k = typeof col === 'string' ? rgb(col) : col; n = n || norm(cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]])); this.v(a, n, k, m); this.v(b, n, k, m); this.v(c, n, k, m); }
  quad(a, b, c, d, col, m = 0, n) { this.tri(a, b, c, col, m, n); this.tri(a, c, d, col, m, n); }
  // a box centred on (x, y) with its base at z, turned by h
  box(x, y, z, l, w, t, col, m = 0, h = 0) {
    const c = Math.cos(h), s = Math.sin(h), P = (a, b, q) => [x + a * c - b * s, y + a * s + b * c, z + q], a = l / 2, b = w / 2;
    const p = [P(-a, -b, 0), P(a, -b, 0), P(a, b, 0), P(-a, b, 0), P(-a, -b, t), P(a, -b, t), P(a, b, t), P(-a, b, t)];
    this.quad(p[4], p[5], p[6], p[7], col, m); this.quad(p[0], p[1], p[5], p[4], col, m); this.quad(p[1], p[2], p[6], p[5], col, m);
    this.quad(p[2], p[3], p[7], p[6], col, m); this.quad(p[3], p[0], p[4], p[7], col, m); return this;
  }
  // upright tube or cone: r0 at the base, r1 at the top
  tube(x, y, z, r0, r1, t, col, m = 0, n = 10) {
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, A = [Math.cos(a), Math.sin(a)], B = [Math.cos(b), Math.sin(b)];
      this.quad([x + A[0] * r0, y + A[1] * r0, z], [x + B[0] * r0, y + B[1] * r0, z], [x + B[0] * r1, y + B[1] * r1, z + t], [x + A[0] * r1, y + A[1] * r1, z + t], col, m);
      if (r1 > 0) this.tri([x, y, z + t], [x + A[0] * r1, y + A[1] * r1, z + t], [x + B[0] * r1, y + B[1] * r1, z + t], col, m, [0, 0, 1]);
    } return this;
  }
  // a wheel: a disc lying across the y axis
  wheel(x, y, z, r, w, col = '#17191b', hub = '#9aa0a5', n = 16) {
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, A = [Math.cos(a) * r, Math.sin(a) * r], B = [Math.cos(b) * r, Math.sin(b) * r];
      this.quad([x + A[0], y - w / 2, z + A[1]], [x + B[0], y - w / 2, z + B[1]], [x + B[0], y + w / 2, z + B[1]], [x + A[0], y + w / 2, z + A[1]], col);
      for (const s of [-1, 1]) { const Y = y + s * w / 2; this.tri([x, Y, z], [x + A[0], Y, z + A[1]], [x + B[0], Y, z + B[1]], col, 0, [0, s, 0]); const k = .6, H = Y + s * .006; this.tri([x, H, z], [x + A[0] * k, H, z + A[1] * k], [x + B[0] * k, H, z + B[1] * k], i % 4 ? hub : '#4d5256', 0, [0, s, 0]); }
    } return this;
  }
  ball(x, y, z, r, col, m = 0, n = 8, squash = 1) {
    const P = (i, j) => { const a = i / n * 6.2832, b = j / (n / 2) * 3.1416 - 1.5708; return [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]; }, k = rgb(col);
    for (let i = 0; i < n; i++) for (let j = 0; j < n / 2; j++) {
      const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], w = q.map(p => [x + p[0] * r, y + p[1] * r, z + p[2] * r * squash]);
      for (const t of [[0, 1, 2], [0, 2, 3]]) for (const e of t) this.v(w[e], q[e], k, m);
    } return this;
  }
  // a thin bar between two points
  bar(a, b, r, col, m = 0) {
    const d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), u = norm(cross(d, Math.abs(d[2]) > .9 ? [1, 0, 0] : [0, 0, 1])), v = cross(d, u), C = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(q => [0, 1, 2].map(i => (u[i] * q[0] + v[i] * q[1]) * r));
    for (let i = 0; i < 4; i++) { const p = C[i], q = C[(i + 1) % 4]; this.quad([a[0] + p[0], a[1] + p[1], a[2] + p[2]], [a[0] + q[0], a[1] + q[1], a[2] + q[2]], [b[0] + q[0], b[1] + q[1], b[2] + q[2]], [b[0] + p[0], b[1] + p[1], b[2] + p[2]], col, m); } return this;
  }
}

const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec4 c;
uniform mat4 uVP, uM, uSun; out vec3 vP, vN; out vec4 vS; out vec3 vC; flat out int vT;
void main(){ vec4 w = uM*vec4(p,1.); vP = w.xyz; vN = mat3(uM)*n; vC = c.rgb; vT = int(c.a+.5); vS = uSun*vec4(w.xyz+normalize(vN)*.05,1.); gl_Position = uVP*w; }`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vP, vN, vC; in vec4 vS; flat in int vT; out vec4 o;
uniform vec3 uEye, uDir, uFogC, uPaint, uLampP, uLampD; uniform float uFog, uNight, uWet, uCloud, uSat, uL[5]; uniform sampler2DShadow uShadow;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec3 N = normalize(vN), V = normalize(uEye-vP), c = vC; if (vT==9 && ns(vP.xy*8.+vP.zz*vec2(6.3,-4.1)) > abs(dot(N,V))*1.7+.12) discard; if (dot(N,V) < 0.) N = -N;
  float far = length(uEye-vP), glow = 0., near = clamp(1.-far/45.,0.,1.);
  if (vT==1) { c *= .93 + .10*ns(vP.xy*.35) + near*.10*(h(floor(vP.xy*28.))-.5); c *= 1.-uWet*.35; }
  else if (vT==2) { c *= .82 + .22*ns(vP.xy*.4) + .16*ns(vP.xy*2.7)+ near*.14*(h(floor(vP.xy*9.))-.5); }
  else if (vT==3) { vec2 u = vec2(abs(N.x)>abs(N.y) ? vP.y : vP.x, vP.z)*vec2(4.4,13.); u.x += .5*mod(floor(u.y),2.); vec2 f = fract(u); float j = step(.05,f.x)*step(.12,f.y); c = mix(c, mix(c*1.28, c*(.9+.2*h(floor(u))), j), clamp(1.-far/60.,0.,1.)); }
  else if (vT==6) { vec2 q = vP.xy+vP.zz*vec2(.83,-.61); c *= .62 + .35*ns(q*3.) + .35*mix(.5,ns(q*14.),clamp(1.-far/50.,0.,1.)); }
  else if (vT==9) { vec2 q = vP.xy+vP.zz*vec2(.83,-.61); float k = mix(.5, ns(q*9.)*.55+ns(q*21.)*.45, clamp(1.-far/90.,0.,1.)); c *= .5 + .55*k + .3*ns(q*2.3) + .12*N.z; }
  else if (vT==8) { vec2 u = vec2(abs(N.x)>abs(N.y) ? vP.y : vP.x, vP.z)*vec2(3.2,4.2); u.x += .5*mod(floor(u.y),2.); c *= mix(1., (.78+.22*smoothstep(0.,.35,fract(u.y)))*(.88+.24*h(floor(u))), clamp(1.-far/90.,0.,1.)); }
  else if (vT==7) { vec2 f = fract(vP.xy/.9); c *= mix(1., .88+.12*step(.03,f.x)*step(.03,f.y), clamp(1.-far/30.,0.,1.)); c *= .96+.06*ns(vP.xy); }
  else if (vT==15 ) c = uPaint; else if (vT==16) c = uPaint*.8;
  else if (vT==5) glow = 1.;
  else if (vT>=10 && vT<=14) { glow = uL[vT-10]; c = mix(c*.55, vT==10?vec3(1.,.12,.08): vT==13||vT==14?vec3(1.,.98,.9):vec3(1.,.62,.05), glow); }
  vec3 s = vS.xyz/vS.w*.5+.5; float sh = 1.;
  if (s.x>0. && s.x<1. && s.y>0. && s.y<1. && s.z<1.) { sh = 0.; float e = 1./2048.; for (int i=0;i<4;i++) sh += texture(uShadow, vec3(s.xy+e*vec2(i%2==0?-.7:.7, i<2?-.7:.7), s.z-.0012)); sh *= .25; }
  float d = max(dot(N,uDir),0.)*mix(1.,sh,1.-uWet*.6);
  vec3 sky = mix(mix(vec3(.56,.62,.70),vec3(.62,.63,.65),uCloud), vec3(.40,.38,.35), .5-.5*N.z), lit = c*(sky*(.95+.18*uCloud) + vec3(1.,.95+.03*uCloud,.86+.1*uCloud)*d*(.78-.35*max(uWet,uCloud*.9)));
  if (vT==4) { vec3 R = reflect(-V,N); float k = .12+.6*pow(1.-max(dot(N,V),0.),3.); lit = mix(lit, mix(vec3(.5,.55,.6),vec3(.75,.85,.95),clamp(R.z*1.4,0.,1.)), k); }
  if (vT==15) { vec3 H = normalize(V+uDir); lit += .35*pow(max(dot(N,H),0.),40.)*sh + .10*pow(1.-max(dot(N,V),0.),3.); }
  if (uWet>0. && (vT==1||vT==7) && uNight<.5) { float k = pow(1.-max(dot(N,V),0.),4.)*(.55+.35*ns(vP.xy*.22)); lit = mix(lit, uFogC*(.9+.1*ns(vP.xy*1.7)), uWet*k*.75); }
  if (uNight>0.) {
    vec3 q = vP-uLampP; float r = length(q), a = dot(q/r,uLampD); float beam = smoothstep(.86,.985,a)*clamp(1.-r/58.,0.,1.)*1.5;
    lit = mix(lit, c*(vec3(.10,.12,.18) + vec3(1.,.95,.8)*beam*(.35+.65*max(dot(N,-q/r),.25))), uNight);
  }
  lit = mix(lit, c, glow); float f = 1.-exp(-pow(far*uFog,1.6)); lit = mix(lit, uFogC, f*(1.-glow*.5)); o = vec4(mix(vec3(dot(lit,vec3(.3,.59,.11))), lit, mix(uSat,1.,glow)), 1.);
}`;
const SKY_VS = `#version 300 es
void main(){ vec2 p = vec2(gl_VertexID==1?3.:-1., gl_VertexID==2?3.:-1.); gl_Position = vec4(p,1.,1.); }`;
const SKY_FS = `#version 300 es
precision highp float; out vec4 o; uniform mat4 uInv; uniform vec4 uBox; uniform vec3 uFogC, uDir; uniform float uNight, uWet, uCloud;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){ vec2 q = (gl_FragCoord.xy-uBox.xy)/uBox.zw*2.-1.; vec4 a = uInv*vec4(q,-1.,1.), b = uInv*vec4(q,1.,1.); vec3 d = normalize(b.xyz/b.w-a.xyz/a.w);
  float z = max(d.z,0.); vec3 c = mix(uFogC, mix(vec3(.30,.52,.80), vec3(.60,.66,.72), uCloud*.9), pow(clamp(z*1.5,0.,1.),.55));
  vec2 u = d.xy/(z+.12)*1.3; float k = ns(u)*.55+ns(u*2.1)*.28+ns(u*4.3)*.17; float e = mix(.48,.2,uCloud); c = mix(c, mix(vec3(.97), mix(vec3(.95),vec3(.70,.73,.77),ns(u*1.6+4.)*.7+k*.3), uCloud), smoothstep(e,e+.3,k)*smoothstep(.02,.25,z)*.9);
  c = mix(c, uFogC*(1.-.12*k), uWet); c = mix(c, mix(uFogC, vec3(.015,.022,.05), pow(z,.4)) + step(.9985,h(floor(d.xy/(z+.3)*260.)))*step(.1,z)*.7, uNight); o = vec4(c,1.); }`;

class Renderer {
  constructor() {
    this.canvas = document.createElement('canvas'); this.canvas.className = 'gl';
    const gl = this.gl = this.canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) { this.failed = true; return; }
    this.setup();
    this.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; });
    this.canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.gen = (this.gen || 0) + 1; this.setup(); });
  }
  setup() {
    const gl = this.gl;
    const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p, u }; };
    this.main = prog(VS, FS); this.sky = prog(SKY_VS, SKY_FS);
    this.depth = prog(`#version 300 es\nlayout(location=0) in vec3 p; uniform mat4 uVP, uM; void main(){ gl_Position = uVP*uM*vec4(p,1.); }`, `#version 300 es\nprecision mediump float; void main(){}`);
    this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, 2048, 2048, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.tex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.empty = gl.createVertexArray();
  }
  // Sends a shape to the graphics chip, once (again if the chip was reset).
  up(geo) {
    if (geo.vao && geo.gen === this.gen) return geo;
    const gl = this.gl; if (geo.d) { geo.data = new Float32Array(geo.d); geo.n = geo.data.length / 10; geo.d = null; }
    geo.gen = this.gen; geo.vao = gl.createVertexArray(); geo.buf = gl.createBuffer(); gl.bindVertexArray(geo.vao); gl.bindBuffer(gl.ARRAY_BUFFER, geo.buf); gl.bufferData(gl.ARRAY_BUFFER, geo.data, gl.STATIC_DRAW);
    for (const [i, n, o] of [[0, 3, 0], [1, 3, 12], [2, 4, 24]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 40, o); }
    gl.bindVertexArray(null); return geo;
  }
  free(geo) { if (geo && geo.vao && geo.gen === this.gen) { this.gl.deleteVertexArray(geo.vao); this.gl.deleteBuffer(geo.buf); geo.vao = null; } }
  size(w, h, dpr) { const W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; } }
  /* scene: { ground, solid, env:{night,wet,fog,fogC}, lamp:{p,d}, focus:[x,y], span }
     items: [{ geo, m, paint, lights:[brake,left,right,head,rev], hide:'view name' }]
     views: [{ box:[x,y,w,h] in pixels from the top left, proj, view, eye, name }] */
  draw(scene, items, views) {
    if (this.failed || this.lost) return; const gl = this.gl, I = M4.place(0, 0, 0), env = scene.env || {};
    const sun = norm(env.sun || [.45, -.35, .82]), f = scene.focus || [0, 0], sp = scene.span || 70;
    const sunVP = M4.mul(M4.ortho(sp, sp, 1, 260), M4.look([f[0] + sun[0] * 120, f[1] + sun[1] * 120, sun[2] * 120], [f[0], f[1], 0], [0, 1, 0.01]));
    this.up(scene.ground); this.up(scene.solid); for (const i of items) this.up(i.geo);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, 2048, 2048); gl.disable(gl.SCISSOR_TEST); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(this.depth.p); gl.uniformMatrix4fv(this.depth.u.uVP, false, sunVP); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
    const put = (geo, m, u) => { if (!geo.n) return; gl.uniformMatrix4fv(u.uM, false, m); gl.bindVertexArray(geo.vao); gl.drawArrays(gl.TRIANGLES, 0, geo.n); };
    if (!env.night) { put(scene.solid, I, this.depth.u); for (const i of items) if (!i.noShadow) put(i.geo, i.m, this.depth.u); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.enable(gl.SCISSOR_TEST);
    const H = this.canvas.height, fogC = env.fogC || [.78, .84, .90], lamp = scene.lamp || { p: [0, 0, 0], d: [1, 0, 0] };
    for (const v of views) {
      const [x, y, w, h] = v.box.map(Math.round), b = H - y - h; gl.viewport(x, b, w, h); gl.scissor(x, b, w, h); gl.clear(gl.DEPTH_BUFFER_BIT);
      const vp = M4.mul(v.proj, v.view);
      gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.useProgram(this.sky.p); let u = this.sky.u;
      gl.uniformMatrix4fv(u.uInv, false, M4.inv(vp)); gl.uniform4f(u.uBox, x, b, w, h); gl.uniform3fv(u.uFogC, fogC); gl.uniform1f(u.uNight, env.night || 0); gl.uniform1f(u.uWet, env.wet || 0); gl.uniform1f(u.uCloud, env.cloud || 0); gl.bindVertexArray(this.empty); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(this.main.p); u = this.main.u; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.uniform1i(u.uShadow, 0);
      gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniformMatrix4fv(u.uSun, false, sunVP); gl.uniform3fv(u.uEye, v.eye); gl.uniform3fv(u.uDir, sun); gl.uniform3fv(u.uFogC, fogC);
      gl.uniform1f(u.uFog, v.flat ? 0 : (env.fog || .0035)); gl.uniform1f(u.uNight, env.night || 0); gl.uniform1f(u.uWet, env.wet || 0); gl.uniform1f(u.uCloud, env.cloud || 0); gl.uniform1f(u.uSat, env.sat || 1); gl.uniform3fv(u.uLampP, lamp.p); gl.uniform3fv(u.uLampD, lamp.d);
      gl.uniform1fv(u.uL, [0, 0, 0, 0, 0]); gl.uniform3f(u.uPaint, .6, .6, .6);
      put(scene.ground, I, u); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); put(scene.solid, I, u);
      for (const i of items) { if (i.only ? !i.only.includes(v.name) : i.hide && i.hide.includes(v.name)) continue; gl.uniform3fv(u.uPaint, i.paint || [.6, .6, .6]); gl.uniform1fv(u.uL, i.lights || [0, 0, 0, env.night ? 1 : 0, 0]); put(i.geo, i.m, u); }
    }
    gl.bindVertexArray(null);
  }
}
let theRenderer; const renderer = () => theRenderer || (theRenderer = new Renderer());

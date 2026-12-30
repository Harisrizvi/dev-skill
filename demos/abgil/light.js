// Small helpers for drawing light. One plain WebGL2 wrapper and the three pictures that use it.
const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;
const HEAD = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R;
// the eight-point star of the screen: a square and a diamond together
float star(vec2 p, float r){ p = abs(p); return min(max(p.x, p.y), (p.x + p.y) * .7071) - r; }
float grain(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x) - .5; }
`;

function Paint(canvas, frag, maxDpr) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const compile = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const pr = gl.createProgram();
  gl.attachShader(pr, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, HEAD + frag));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = {}; const loc = n => at[n] ?? (at[n] = gl.getUniformLocation(pr, n));
  let lost = false;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; canvas.style.visibility = 'hidden'; });
  return {
    gl, get lost() { return lost; },
    texture(src) {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      return t;
    },
    free(t) { gl.deleteTexture(t); },
    size() {
      const d = Math.min(devicePixelRatio || 1, maxDpr || 1.5), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    },
    draw(u, tex) {
      if (lost || !canvas.width) return;
      gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(loc('R'), canvas.width, canvas.height);
      for (const k in u) { const v = u[k]; Array.isArray(v) ? gl['uniform' + v.length + 'fv'](loc(k), v) : gl.uniform1f(loc(k), v); }
      Object.keys(tex).forEach((k, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[k]); gl.uniform1i(loc(k), i); });
      gl.activeTexture(gl.TEXTURE0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}
const picture = async url => { const r = await fetch(url); if (!r.ok) throw new Error(url); return createImageBitmap(await r.blob()); };

/* The day: true renders only. Between two of them the shader moves the light along a small motion map. */
const DAY = `
uniform sampler2D A, B, F; uniform vec4 box; uniform vec4 fa, fb; uniform float t; uniform vec2 px;
vec2 mv(vec4 c, vec2 u){ return (texture(F, c.xy + clamp(u, .012, .988) * c.zw).xy * 255. - 128.) / 127. * .08; }
vec3 crisp(sampler2D s, vec2 u){ vec3 c = texture(s, u).rgb;
  vec3 n = texture(s, u + vec2(px.x, 0.)).rgb + texture(s, u - vec2(px.x, 0.)).rgb + texture(s, u + vec2(0., px.y)).rgb + texture(s, u - vec2(0., px.y)).rgb;
  return c + (c - n * .25) * .55; }
void main(){
  vec2 s = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y), u = (s - box.xy) / box.zw; float asp = box.z / box.w;
  vec2 f = mv(fa, u) * vec2(1., asp), b = mv(fb, u) * vec2(1., asp);
  vec3 c = t < .002 ? crisp(A, u) : mix(crisp(A, u - f * t), crisp(B, u - b * (1. - t)), t);
  o = vec4(c + grain(s) * .016, 1.);
}`;

/* What you will smell: a word cut into the screen. The lower the sun, the longer it falls across the wall. */
const WORDS = `
uniform sampler2D W, T; uniform vec2 c, s; uniform vec4 word; uniform float skew, soft, sunlit, phase; uniform vec3 tint; uniform vec2 st; uniform float gold; uniform vec2 drift;
float cut(vec2 p){
  vec2 q = p - c; q.x -= q.y * skew; q /= s;
  if (abs(q.y) < .60) { vec2 u = vec2(q.x / word.x + .5, .5 - q.y / 1.2); if (u.x < 0. || u.x > 1.) return 0.; return smoothstep(.35, .65, texture(T, vec2(u.x * word.w, (u.y + word.y) / 3.)).r); }
  vec2 g = vec2(q.x * s.x / st.x, (abs(q.y) - .62) * s.y / st.y - .48); vec2 f = fract(g + vec2(.5, .5)) - .5, h = fract(g) - .5;
  return .46 * max(step(star(f, .315), 0.), step(abs(h.x) + abs(h.y), .215) * step(-.2, g.y));
}
void main(){
  vec2 p = (gl_FragCoord.xy - .5 * R) / R.y; float a = 0., spin = 6.283 * (grain(gl_FragCoord.xy) + .5);
  for (int i = 0; i < 24; i++) { float k = float(i) + .5, r = sqrt(k / 24.) * soft, th = k * 2.39996 + spin; a += cut(p + r * vec2(cos(th), sin(th))); }
  a = a / 24. * sunlit;
  float m = max(R.x / R.y, 1.); vec3 w = texture(W, vec2(p.x / m + .5, .5 - p.y / m) + drift * .01).rgb;
  vec3 shade = w * w * vec3(.10, .24, .25) + vec3(.004, .022, .024);
  float g = dot(w, vec3(.3, .59, .11)); vec3 lit = mix(pow(w, vec3(.82)) * tint, pow(g, .7) * tint * vec3(1.10, .96, .74), gold) * 1.26;
  vec3 col = mix(shade, lit, a); col *= 1. - .35 * smoothstep(.35, 1.1, length(p / vec2(m, 1.)) );
  o = vec4(col + grain(gl_FragCoord.xy) * .02, 1.);
}`;

/* The long ledge: the same picture lit through the screen and lit by open sun, joined by one travelling star. */
const LEDGE = `
uniform sampler2D A, B; uniform float x, view, warm; uniform vec2 at; uniform float r, turn;
void main(){
  vec2 u = vec2(gl_FragCoord.x / R.x * view + x, 1. - gl_FragCoord.y / R.y);
  vec2 p = (gl_FragCoord.xy - at * R) / R.y; float cs = cos(turn), sn = sin(turn); p = mat2(cs, sn, -sn, cs) * p;
  float m = smoothstep(.022, -.022, star(p, r));
  vec3 a = texture(A, u).rgb, b = texture(B, u).rgb;
  vec3 col = mix(a * vec3(.74, .80, .82), b * vec3(1.10, 1.05, .98), m);
  col *= mix(vec3(1.), vec3(1.10, .90, .70), warm);
  o = vec4(col + grain(gl_FragCoord.xy) * .016, 1.);
}`;

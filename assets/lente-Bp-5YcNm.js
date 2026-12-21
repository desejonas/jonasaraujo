import"./modulepreload-polyfill-P2Xu9kJm.js";var e=document.getElementById(`palco`),t=document.getElementById(`lenteCanvas`),n=document.getElementById(`repetir`),r=[...document.querySelectorAll(`[data-cena]`)].filter(e=>e.tagName===`BUTTON`),i=`M135 0 L270 132 L227 178 L181 132 L135 178 L89 132 L43 178 L0 132 Z`,a=270,o=178,s={amarelo:{fundo:`#feb903`,tinta:`#2b2b2b`},papel:{fundo:`#f8f4ef`,tinta:`#241e17`}},c=`amarelo`,l=3.3,u=document.createElement(`canvas`),d=u.getContext(`2d`),f=new Path2D(i);function p(e,t){u.width=e,u.height=t;let{fundo:n,tinta:r}=s[c];d.fillStyle=n,d.fillRect(0,0,e,t);let i=Math.min(e,t)*.54/a;d.save(),d.translate(e/2-a/2*i,t/2-o/2*i),d.scale(i,i),d.fillStyle=r,d.fill(f),d.restore()}var m=`
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,h=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_centro;
uniform float u_raio;
uniform float u_canto;
uniform float u_gota;
uniform float u_vidro;
uniform float u_mag;
uniform float u_curva;
uniform float u_aberra;
uniform float u_estica;
uniform vec2 u_luz;

float caixa(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 px = vec2(v_uv.x, 1.0 - v_uv.y) * u_res;
  vec3 cor = texture2D(u_tex, v_uv).rgb;

  vec2 p = px - u_centro;
  float dCaixa = caixa(p, vec2(u_raio), u_canto);
  float dGota = length(vec2(p.x, p.y / max(u_estica, 0.001))) - u_raio;
  float d = mix(dCaixa, dGota, u_gota);

  // a sombra suave que o vidro projeta na cena, logo fora da borda
  float sombra = (1.0 - smoothstep(0.0, 30.0, d)) * step(0.0, d);
  cor *= 1.0 - 0.15 * u_vidro * sombra;

  float dentro = 1.0 - smoothstep(-1.5, 1.5, d);
  if (dentro > 0.001 && u_vidro > 0.001) {
    vec2 n = p / max(u_raio, 1.0);
    float r2 = clamp(dot(n, n), 0.0, 1.6);
    // a refração: a ampliação segura a marca grande contra a borda; a curvatura
    // (o barril) aperta a imagem ao se aproximar do aro
    float barril = 1.0 + u_curva * 0.42 * smoothstep(0.10, 1.0, r2);
    vec2 amostra = u_centro + p * (barril / u_mag);
    vec2 aUv = clamp(vec2(amostra.x / u_res.x, 1.0 - amostra.y / u_res.y), 0.001, 0.999);
    // a aberração cromática: os canais se abrem na direção radial, mais fortes na borda
    vec2 dir = dot(p, p) > 0.01 ? normalize(p) : vec2(0.0);
    vec2 desl = dir * (u_aberra * (0.2 + r2)) / u_res;
    desl.y = -desl.y;
    vec3 refr;
    refr.r = texture2D(u_tex, clamp(aUv + desl, 0.001, 0.999)).r;
    refr.g = texture2D(u_tex, aUv).g;
    refr.b = texture2D(u_tex, clamp(aUv - desl, 0.001, 0.999)).b;
    // o vidro em si: um véu clarinho, o brilho que varre e o aro luminoso da borda
    float brilho = pow(clamp(1.0 - length(n - u_luz) * 0.72, 0.0, 1.0), 3.0) * 0.16;
    float aro = (1.0 - smoothstep(0.0, 16.0, abs(d + 3.0))) * 0.10;
    refr = mix(refr, vec3(1.0), 0.045);
    refr += (brilho + aro) * u_vidro;
    cor = mix(cor, refr, dentro * u_vidro);
  }
  gl_FragColor = vec4(cor, 1.0);
}
`,g=null,_={},v=null,y=!0,b=0,x=0,S=-1;function C(e,t){let n=g.createShader(e);if(g.shaderSource(n,t),g.compileShader(n),!g.getShaderParameter(n,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(n));return n}function w(){if(g=t.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!g)return!1;let e=g.createProgram();if(g.attachShader(e,C(g.VERTEX_SHADER,m)),g.attachShader(e,C(g.FRAGMENT_SHADER,h)),g.linkProgram(e),!g.getProgramParameter(e,g.LINK_STATUS))return!1;g.useProgram(e);let n=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,n),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);let r=g.getAttribLocation(e,`a_pos`);g.enableVertexAttribArray(r),g.vertexAttribPointer(r,2,g.FLOAT,!1,0,0);for(let t of[`u_tex`,`u_res`,`u_centro`,`u_raio`,`u_canto`,`u_gota`,`u_vidro`,`u_mag`,`u_curva`,`u_aberra`,`u_estica`,`u_luz`])_[t]=g.getUniformLocation(e,t);return v=g.createTexture(),g.bindTexture(g.TEXTURE_2D,v),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,!0),g.uniform1i(_.u_tex,0),!0}function T(){g.bindTexture(g.TEXTURE_2D,v),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,u),y=!1}var E=e=>Math.min(1,Math.max(0,e)),D=(e,t,n)=>e+(t-e)*n,O=e=>(e=E(e),e*e*(3-2*e)),k=e=>1-(1-E(e))**3,A=e=>(e=E(e),1+2.1*(e-1)**3+1.1*(e-1)**2);function j(e){let t=Math.min(b,x),n={x:b/2,y:x/2},r=.36*t,i=.085*t,a=.3*r,o={centro:n,raio:r,canto:a,gota:0,vidro:0,mag:1,curva:0,aberra:0,estica:1,luz:{x:-.4,y:-.6}};if(e<0||e>l)return o;if(e<.6){let r=E(e/.6);return{centro:{x:n.x,y:n.y+D(-.58*t,0,r*r)},raio:i,canto:0,gota:1,vidro:1,mag:2.1,curva:.35,aberra:2.5,estica:1+.45*Math.sin(r*Math.PI),luz:{x:-.35,y:-.5}}}if(e<1.55){let t=E((e-.6)/.95),o=k(t);return{centro:n,raio:D(i,r,A(t)),canto:a*o,gota:1-O(t),vidro:1,mag:D(2.1,1.55,o),curva:D(.35,1,o),aberra:D(2.5,7,o),estica:D(.82,1,o),luz:{x:-.55,y:-.7}}}if(e<2.35){let t=O((e-1.55)/.8);return{centro:n,raio:r,canto:a,gota:0,vidro:1,mag:D(1.55,1.5,t),curva:1,aberra:7,estica:1,luz:{x:D(-.55,.65,t),y:D(-.7,-.4,t)}}}let s=O((e-2.35)/.85);return{centro:n,raio:r*D(1,.97,s),canto:a,gota:0,vidro:1-s,mag:D(1.5,1,s),curva:1-s,aberra:7*(1-s),estica:1,luz:{x:.65,y:-.4}}}function M(e){if(!g)return;S=e,y&&T();let t=j(e);g.viewport(0,0,b,x),g.uniform2f(_.u_res,b,x),g.uniform2f(_.u_centro,t.centro.x,t.centro.y),g.uniform1f(_.u_raio,t.raio),g.uniform1f(_.u_canto,t.canto),g.uniform1f(_.u_gota,t.gota),g.uniform1f(_.u_vidro,t.vidro),g.uniform1f(_.u_mag,t.mag),g.uniform1f(_.u_curva,t.curva),g.uniform1f(_.u_aberra,t.aberra),g.uniform1f(_.u_estica,t.estica),g.uniform2f(_.u_luz,t.luz.x,t.luz.y),g.drawArrays(g.TRIANGLES,0,3)}var N=window.matchMedia(`(prefers-reduced-motion: reduce)`),P=0,F=0;function I(){P&&cancelAnimationFrame(P),P=0}function L(){if(I(),N.matches){M(-1);return}F=performance.now();let e=t=>{let n=(t-F)/1e3;M(n),P=n<=l?requestAnimationFrame(e):0};P=requestAnimationFrame(e)}function R(e){I(),M(e/1e3)}function z(t){if(s[t]){c=t,e.dataset.cena=t;for(let e of r){let n=e.dataset.cena===t;e.classList.toggle(`pilula--tinta`,n),e.setAttribute(`aria-pressed`,String(n))}g&&(p(b,x),y=!0,M(S))}}function B(){let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,2);b=Math.max(2,Math.round(n.width*r)),x=Math.max(2,Math.round(n.height*r)),t.width=b,t.height=x,g&&(p(b,x),y=!0,M(S))}var V=!1;try{V=w()}catch{V=!1}V?(e.classList.add(`lente__palco--webgl`),B(),new ResizeObserver(()=>B()).observe(e),L(),e.addEventListener(`pointerdown`,()=>L()),n.addEventListener(`click`,()=>L())):n.disabled=!0;for(let e of r)e.addEventListener(`click`,()=>z(e.dataset.cena));window.__lente={tocar:L,buscar:R,cena:z};
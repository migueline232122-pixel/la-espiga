(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18891,a=>{"use strict";var b=a.i(43476),c=a.i(75056),d=a.i(98903),e=a.i(71645),f=a.i(90072);let g=`
  uniform float uTime; uniform vec2 uMouse; uniform float uPixel;
  attribute float aSeed; attribute float aSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime * (0.05 + aSeed * 0.08);
    p.y = mod(p.y + t * 3.0 + 4.0, 8.0) - 4.0;
    p.x += sin(uTime * 0.3 + aSeed * 12.0) * 0.35 + uMouse.x * 0.25 * aSeed;
    p.z += cos(uTime * 0.25 + aSeed * 7.0) * 0.3;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixel * (6.0 / -mv.z);
    vAlpha = smoothstep(-4.0, -1.5, p.y) * (1.0 - smoothstep(2.5, 4.0, p.y)) * (0.35 + aSeed * 0.65);
  }`,h=`
  uniform vec3 uColor; varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, a * a * vAlpha);
  }`;function i({count:a,color:c,reduce:j}){let k=(0,e.useRef)(null),[l,m,n]=(0,e.useMemo)(()=>{let b=new Float32Array(3*a),c=new Float32Array(a),d=new Float32Array(a);for(let e=0;e<a;e++)b[3*e]=(Math.random()-.5)*12,b[3*e+1]=(Math.random()-.5)*8,b[3*e+2]=(Math.random()-.5)*6,c[e]=Math.random(),d[e]=.6+2.2*Math.random();return[b,c,d]},[a]),o=(0,e.useMemo)(()=>({uTime:{value:12},uMouse:{value:new f.wq},uPixel:{value:1},uColor:{value:new f.Es(c)}}),[c]);return(0,d.f)(({clock:a,pointer:b,gl:c})=>{!k.current||(k.current.uniforms.uPixel.value=c.getPixelRatio(),j||(k.current.uniforms.uTime.value=12+a.elapsedTime,k.current.uniforms.uMouse.value.lerp(b,.04)))}),(0,b.jsxs)("points",{children:[(0,b.jsxs)("bufferGeometry",{children:[(0,b.jsx)("bufferAttribute",{attach:"attributes-position",args:[l,3]}),(0,b.jsx)("bufferAttribute",{attach:"attributes-aSeed",args:[m,1]}),(0,b.jsx)("bufferAttribute",{attach:"attributes-aSize",args:[n,1]})]}),(0,b.jsx)("shaderMaterial",{ref:k,vertexShader:g,fragmentShader:h,uniforms:o,transparent:!0,depthWrite:!1,blending:f.tq})]})}a.s(["default",0,function({color:a="#ffd9b0",count:d=900}){let e=matchMedia("(prefers-reduced-motion: reduce)").matches,f=innerWidth<700?Math.round(.45*d):d;return(0,b.jsx)(c.f,{className:"!absolute inset-0",camera:{position:[0,0,6],fov:55},dpr:[1,1.75],gl:{antialias:!1,alpha:!0,powerPreference:"low-power"},frameloop:e?"demand":"always","aria-hidden":!0,children:(0,b.jsx)(i,{count:f,color:a,reduce:e})})}])},33324,function(a){a.n(a.i(18891))}]);
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,54042,a=>{"use strict";var b=a.i(43476),c=a.i(75056),d=a.i(98903),e=a.i(71645),f=a.i(90072);let g=e.forwardRef(({children:a,enabled:b=!0,speed:c=1,rotationIntensity:g=1,floatIntensity:h=1,floatingRange:i=[-.1,.1],autoInvalidate:j=!1,...k},l)=>{let m=e.useRef(null);e.useImperativeHandle(l,()=>m.current,[]);let n=e.useRef(1e4*Math.random());return(0,d.f)(a=>{var d,e;if(!b||0===c)return;j&&a.invalidate();let k=n.current+a.clock.elapsedTime;m.current.rotation.x=Math.cos(k/4*c)/8*g,m.current.rotation.y=Math.sin(k/4*c)/8*g,m.current.rotation.z=Math.sin(k/4*c)/20*g;let l=Math.sin(k/4*c)/10;l=f.rB.mapLinear(l,-.1,.1,null!=(d=null==i?void 0:i[0])?d:-.1,null!=(e=null==i?void 0:i[1])?e:.1),m.current.position.y=l*h,m.current.updateMatrix()}),e.createElement("group",k,e.createElement("group",{ref:m,matrixAutoUpdate:!1},a))});var h=a.i(30353),h=h,i=h;let j=a=>a===Object(a)&&!Array.isArray(a)&&"function"!=typeof a;function k(a,b){let c=(0,h.D)(a=>a.gl),d=(0,i.H)(f.H5,j(a)?Object.values(a):a);return(0,e.useLayoutEffect)(()=>{null==b||b(d)},[b]),(0,e.useEffect)(()=>{if("initTexture"in c){let a=[];Array.isArray(d)?a=d:d instanceof f.Sk?a=[d]:j(d)&&(a=Object.values(d)),a.forEach(a=>{a instanceof f.Sk&&c.initTexture(a)})}},[c,d]),(0,e.useMemo)(()=>{if(!j(a))return d;{let b={},c=0;for(let e in a)b[e]=d[c++];return b}},[a,d])}function l(){return(l=Object.assign.bind()).apply(null,arguments)}k.preload=a=>i.H.preload(f.H5,a),k.clear=a=>i.H.clear(f.H5,a);var h=h;let m={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},n={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},o=e.forwardRef(({scale:a=10,frames:b=1/0,opacity:c=1,width:g=1,height:i=1,blur:j=1,near:k=0,far:o=10,resolution:p=512,smooth:q=!0,color:r="#000000",depthWrite:s=!1,renderOrder:t,...u},v)=>{let w,x,y=e.useRef(null),z=(0,h.D)(a=>a.scene),A=(0,h.D)(a=>a.gl),B=e.useRef(null);g*=Array.isArray(a)?a[0]:a||1,i*=Array.isArray(a)?a[1]:a||1;let[C,D,E,F,G,H,I]=e.useMemo(()=>{let a=new f.qL(p,p),b=new f.qL(p,p);b.texture.generateMipmaps=a.texture.generateMipmaps=!1;let c=new f.CQ(g,i).rotateX(Math.PI/2),d=new f.kE(c),e=new f.QQ;e.depthTest=e.depthWrite=!1,e.onBeforeCompile=a=>{a.uniforms={...a.uniforms,ucolor:{value:new f.Es(r)}},a.fragmentShader=a.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),a.fragmentShader=a.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};let h=new f.Zg(m),j=new f.Zg(n);return j.depthTest=h.depthTest=!1,[a,c,e,d,h,j,b]},[p,g,i,a,r]),J=a=>{F.visible=!0,F.material=G,G.uniforms.tDiffuse.value=C.texture,G.uniforms.h.value=a/256,A.setRenderTarget(I),A.render(F,B.current),F.material=H,H.uniforms.tDiffuse.value=I.texture,H.uniforms.v.value=a/256,A.setRenderTarget(C),A.render(F,B.current),F.visible=!1},K=0;return(0,d.f)(()=>{B.current&&(1/0===b||K<b)&&(K++,w=z.background,x=z.overrideMaterial,y.current.visible=!1,z.background=null,z.overrideMaterial=E,A.setRenderTarget(C),A.render(z,B.current),J(j),q&&J(.4*j),A.setRenderTarget(null),y.current.visible=!0,z.overrideMaterial=x,z.background=w)}),e.useImperativeHandle(v,()=>y.current,[]),e.createElement("group",l({"rotation-x":Math.PI/2},u,{ref:y}),e.createElement("mesh",{renderOrder:t,geometry:D,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},e.createElement("meshBasicMaterial",{transparent:!0,map:C.texture,opacity:c,depthWrite:s})),e.createElement("orthographicCamera",{ref:B,args:[-g/2,g/2,i/2,-i/2,k,o]}))});function p(){let a=k("/img/canilla.webp");a.colorSpace=f.nj;let c=(0,e.useRef)(null);return(0,d.f)(({pointer:a})=>{c.current&&(c.current.rotation.y=f.rB.lerp(c.current.rotation.y,.45*a.x,.05),c.current.rotation.x=f.rB.lerp(c.current.rotation.x,-(.25*a.y),.05))}),(0,b.jsxs)("group",{ref:c,children:[(0,b.jsx)(g,{speed:1.4,rotationIntensity:.35,floatIntensity:.8,children:(0,b.jsxs)("mesh",{rotation:[0,0,-.32],children:[(0,b.jsx)("planeGeometry",{args:[6.2,930/1400*6.2]}),(0,b.jsx)("meshBasicMaterial",{map:a,transparent:!0,toneMapped:!1,side:f.Vs})]})}),(0,b.jsx)(o,{position:[0,-2.4,0],opacity:.35,scale:10,blur:2.8,far:4,color:"#3a2414"})]})}a.s(["default",0,function({onReady:a}){let d=matchMedia("(prefers-reduced-motion: reduce)").matches;return(0,b.jsx)(c.f,{className:"!absolute inset-0",camera:{position:[0,0,7],fov:45},dpr:[1,1.75],frameloop:d?"demand":"always",onCreated:()=>setTimeout(()=>a?.(),300),"aria-hidden":!0,children:(0,b.jsx)(p,{})})}],54042)},89192,function(a){a.n(a.i(54042))}]);
import{n as e,r as t,t as n}from"./react-Bw-NiJ2T.js";import{t as F}from"./three-webgl-DmSkxDUI.js";import{C as i,D as a,E as o,F as s,Gt as c,I as l,K as u,N as d,P as f,W as p,X as m,a as h,an as g,at as _,bn as v,c as y,d as b,dt as x,g as S,it as C,j as w,l as T,nn as E,nt as D,o as O,on as k,q as A,r as j,rn as M,xn as ee,y as te,yn as N}from"./three-core-ClZZNmnO.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var P=t(),r=e(),I={camera:{fov:36,near:.1,far:100},maxPixelRatio:2,maxDeltaSeconds:.05,antialias:!0},L={seed:251226,height:4.55,radius:1.64,tiers:19,needleDensity:305,ballCount:94,lampCount:490,starY:4.89,starRadius:.39,lod:{far:.46,normal:.73,near:1},bloom:1,dust:440,glints:46,sweepSeconds:16,light:{key:2.05,fill:.76,rim:3.4,environment:.86}},R={focusY:2.44,cameraY:1.95,distance:9.73,widthFit:6.38},z={condense:.93,point:1.7,draw:1.86,outline:4.12,gather:4.3,ignite:5.4,pullBack:5.72,end:6,sourceY:2.26,seed:1225,shellRatio:.9,starRatio:.025,quality:{ULTRA:{particles:42e3,glow:1,snow:830},HIGH:{particles:28e3,glow:.9,snow:540},PERFORMANCE:{particles:12e3,glow:.52,snow:270}}},B={idleDelay:8,idleSpeed:.058,dragScale:6.4,damping:13,minDistance:3.22,ground:.42,minPitch:-.36,maxPitch:.55,maxZoomOut:1.32,tapRadius:7},V=[{title:`冬夜微光`,file:`audio/winter.mp3`},{title:`星雪圆舞曲`,file:`audio/waltz.mp3`},{title:`炉边爵士`,file:`audio/cocoa.mp3`}];function H(e,t,n){let r=e.getContext(`webgl2`,{alpha:!0,antialias:I.antialias});if(!r)return n(`unsupported`),{dispose(){}};let i=new F({canvas:e,context:r,alpha:!0});i.toneMapping=4,i.debug.onShaderError=(e,t,n,r)=>{throw Error([`Shader link failed`,e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)].join(`
`))};let a=new E,{fov:o,near:s,far:c}=I.camera,l=new D(o,e.clientWidth/(e.clientHeight||1),s,c),u,d=new URLSearchParams(location.search).has(`inspect`),f=!1,p=!1,m=0,h,g=!0,_=0,v=!1,y=new ResizeObserver(x);function b(){let e=Math.min(window.devicePixelRatio,I.maxPixelRatio);return u.pixelRatio?.(e)??e}function x(){if(f||p)return;let{clientWidth:t,clientHeight:n}=e;(v=t>0&&n>0)?(_=b(),i.setDrawingBufferSize(t,n,_),l.aspect=t/n,l.updateProjectionMatrix(),u.resize(l.aspect,e.height)):h=void 0}function S(e){if(!(f||p||document.hidden))try{if(_!==b()&&x(),v){g&&(u.beforeWarmup?.(),i.compile(a,l),i.render(a,l),u.afterWarmup?.());let t=h===void 0?0:(e-h)/1e3;h=g?void 0:e,u.update(Math.min(t,I.maxDeltaSeconds),t),i.render(a,l),g&&!i.getContext().isContextLost()&&(g=!1,n(`ready`))}m=requestAnimationFrame(S)}catch(e){console.error(e),O(),n(`error`)}}function C(){cancelAnimationFrame(m),h=void 0,f||document.hidden||p||(m=requestAnimationFrame(S))}function w(e){e.preventDefault(),p=!0,C(),n(`lost`)}function T(){p=!1,g=!0,x(),C()}function O(){f||(f=!0,cancelAnimationFrame(m),y.disconnect(),document.removeEventListener(`visibilitychange`,C),e.removeEventListener(`webglcontextlost`,w),e.removeEventListener(`webglcontextrestored`,T),d&&Reflect.deleteProperty(e,`inspection`),u?.dispose(),a.clear(),i.dispose())}try{return u=t({canvas:e,scene:a,camera:l}),x(),d&&Object.assign(e,{inspection:{content:u,camera:l,scene:a,renderer:i}}),y.observe(e),document.addEventListener(`visibilitychange`,C),e.addEventListener(`webglcontextlost`,w),e.addEventListener(`webglcontextrestored`,T),C(),{dispose:O}}catch(e){throw O(),e}}var U=[{scale:1,cap:2,dust:1,snow:1,detail:2,bloom:1,distant:!1},{scale:1,cap:2,dust:.6,snow:.74,detail:1,bloom:.92,distant:!1},{scale:.94,cap:1.75,dust:.42,snow:.58,detail:1,bloom:.85,distant:!1},{scale:.87,cap:1.5,dust:.32,snow:.5,detail:0,bloom:.76,distant:!0},{scale:.8,cap:1.25,dust:.22,snow:.4,detail:0,bloom:.65,distant:!0}],W={...U[3],scale:1,snow:1},ne={minEstimateHz:50,targetHz:90,window:120,checkMs:500,ignoreMs:100,settleMs:900,downRatio:1.06,upRatio:.84,downChecks:3,upChecks:10,coolDownMs:3500,coolUpMs:8e3,last:U.length-1},G=e=>p.clamp(e,0,1),re=`
uniform float reveal, lights, star, sky, air, bloom, clock, height;
uniform vec4 palette;
uniform float intensity, detail, haloQuality;
vec3 lampTint(vec3 p, vec3 warm, vec3 cool) {
  if (palette.y+palette.z < .0001) return warm;
  if(palette.z < .0001) return mix(warm,cool,palette.y);
  float hue = dot(p,vec3(.52,.33,.23)) + clock*.039;
  vec3 spectrum = .035+.965*pow(.5+.5*cos(6.28318*(hue+vec3(0.,.667,.333))),vec3(2.));
  return (palette.x+palette.w)*warm + palette.y*cool + palette.z*spectrum;
}
float powerAt(float y) {
  float phase = clamp(1.0 - y / height, 0., 1.) * .9;
  return intensity * smoothstep(phase, phase + .1, lights);
}
float minimumReveal(float y) {
  return .84 * y / (height + .8);
}
float revealThreshold(vec3 p) {
  float grain = fract(sin(dot(floor(p * 42.),vec3(3.749,7.43,2.13))) * 4758.54);
  return clamp(minimumReveal(p.y) + .16 * grain, .0001, .9999);
}
float emergence(vec3 p) {
  return reveal - revealThreshold(p);
}
`;function K(e,t,n=`plain`){let r=new m(t);return r.customProgramCacheKey=()=>`tree-`+n,r.onBeforeCompile=t=>{Object.assign(t.uniforms,e);let r=`varying vec3 localPoint; varying vec2 vCoord;
`;t.vertexShader=r+t.vertexShader.replace(`#include <project_vertex>`,`
      vec4 lp = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        lp = instanceMatrix * lp;
      #endif
      localPoint = lp.xyz;
      vCoord = uv;
      #include <project_vertex>`),t.fragmentShader=r+re+t.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
        #include <clipping_planes_fragment>
        if (reveal < 1. && emergence(localPoint) < 0.) discard;`).replace(`#include <color_fragment>`,`
        #include <color_fragment>
        ${n===`etched`?`
  float stripe = abs(vCoord.y - .5);
  float lace = abs(stripe - .077 - .038 * cos(vCoord.x * 75.3982));
  float band = min(lace, abs(stripe - .158));
  float mark = 1. - smoothstep(.004,.008 + fwidth(band),band);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.98,.59,.17), mark);
  totalEmissiveRadiance += mark * vec3(.17,.065,.009);
`:``}
        ${n===`ribbon`?`
          float travel = fract(clock / ${L.sweepSeconds.toFixed(1)}) * 1.16 - .08;
          float delta = (vCoord.x - travel + vCoord.y * .0015);
          float gleam = exp(-delta*delta*4900.) * .32 + exp(-delta*delta*235000.) * .74;
          totalEmissiveRadiance += vec3(1.,.62,.21)*gleam*air*powerAt(localPoint.y);
        `:``}
        ${n===`star`?`
          float glow = exp(-16. * length(localPoint.xy - vec2(0., ${L.starY})));
          totalEmissiveRadiance *= intensity * star * (.73 + glow * 12.);
        `:``}
        ${n===`lamp`?`
          float core = max(0.,dot(normalize(vViewPosition),normalize(vNormal)));
          totalEmissiveRadiance = 3.8 * lampTint(localPoint, totalEmissiveRadiance/3.8, vec3(.074,.43,1.))
            * powerAt(localPoint.y)*(.13+core*core);
        `:``}
      `)},r}function q(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}var J=Math.PI*2,Y=e=>new v(Math.sin(e),0,Math.cos(e));function X(e,t){let n=t*(e.length-1),r=Math.min(Math.floor(n),e.length-2);return e[r].clone().lerp(e[r+1],n-r)}function ie({base:e,axis:t},n){let r=new Float32Array(20480),i=new Uint32Array(n);for(let n=0;n<i.length;n++){let a=n*3,o=e[a]+t[a],s=e[a+1]+t[a+1],c=e[a+2]+t[a+2],l=Math.floor((Math.atan2(o,c)/J+.5)*160)%160+160*Math.min(127,Math.max(0,Math.floor(s*118/L.height)));i[n]=l,r[l]=Math.max(r[l],Math.sqrt(o*o+c*c))}let a=0;for(let n=0;n<i.length;n++){let o=n*3,s=e[o]+t[o],c=e[o+2]+t[o+2];Math.sqrt(s*s+c*c)>=r[i[n]]-.054&&(i[a++]=n)}return i.slice(0,a)}var ae=class{positions=[];colors=[];indices=[];add(e,t,n,r,i,a=!1){let o=new v,s=new v(1,0,0),c=new v,l=this.positions.length/3;for(let u=0;u<e.length;u++){let d=e[u];o.subVectors(e[Math.min(u+1,e.length-1)],e[Math.max(u-1,0)]).normalize(),Math.abs(s.dot(o))>.999&&s.set(0,0,1),c.crossVectors(o,s).normalize(),s.crossVectors(c,o);let f=t+(n-t)*u/(e.length-1);for(let e=0;e<r;e++){let t=J*e/r,n=a?.5+.5*Math.sin(t*17+u*.07)*Math.cos(t*9-u*.13):1,o=f*Math.cos(t)*(.91+.09*n),p=f*Math.sin(t)*(.91+.09*n);this.positions.push(d.x+o*s.x+p*c.x,d.y+o*s.y+p*c.y,d.z+o*s.z+p*c.z),this.colors.push(i.r*n,i.g*n,i.b*n);let m=l+u*r+e,h=l+u*r+(e+1)%r;u&&this.indices.push(m-r,h-r,m,m,h-r,h)}}}build(){let e=new O;return e.setAttribute(`position`,new o(this.positions,3)),e.setAttribute(`color`,new o(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}},Z=new v(0,L.starY,0),Q=new b(0xfed186),oe=new b(0xffffff);function se(e,t,n=!1){let r=[],i=[],a=q(L.seed+51);if(n)for(let e=0;e<L.dust;e++){let e=Y(a()*J).multiplyScalar(2.5+4.4*a());r.push(e.x,.04+7*a(),e.z),i.push(.011+.041*a()**4+.23*a()**24,2,a())}else{for(let{center:t,size:n}of e.lamps)r.push(t.x,t.y,t.z),i.push(n*21,0,a());for(let t=0;t<L.glints&&e.lamps.length;t++){let t=e.lamps[Math.floor(a()*e.lamps.length)].point;r.push(t.x*1.08,t.y,t.z*1.08),i.push(.055+.036*a(),3,a())}r.push(Z.x,Z.y,Z.z),i.push(2.28,1,1)}let o=new C,c=new s;c.setIndex(o.index),c.setAttribute(`position`,o.attributes.position),c.setAttribute(`centerPoint`,new f(new Float32Array(r),3)),c.setAttribute(`info`,new f(new Float32Array(i),3)),c.instanceCount=i.length/3;let l=new A(c,new M({uniforms:{...t},vertexShader:re+`attribute vec3 centerPoint, info;
varying vec2 uvHalo;
varying vec3 params, glowTint;
void main() {
  float kind = info.y;
  float seed = info.z;
  vec3 p = centerPoint;
  float strength;
  if(kind > 2.5) {
    float life = fract(seed + clock*(.089 + seed*.051));
    p.y += .22*life;
    p.x += .07*sin(6.28*life+seed*12.);
    strength = air * bloom * powerAt(p.y) * pow(sin(life*3.14159),4.) * .86;
    strength *= smoothstep(0.,.08,emergence(p));
  } else if(kind > 1.5) {
    p.x += .18*sin(seed*70. + clock*.25);
    p.y += .22*cos(seed*32. + clock*.32);
    strength = air * (.11 + .44*seed) * (.77 + .23*sin(seed*43.+clock*1.7));
  } else {
    strength = bloom * (kind > .5 ? star*intensity : powerAt(p.y));
    strength *= smoothstep(0.,.06,emergence(p));
    strength *= .86+.14*sin(clock*1.85+seed*46.);
  }
  if(strength<.001) {
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec4 mv = modelViewMatrix*vec4(p,1.);
  float width = kind<.5 ? haloQuality : 1.;
  mv.xy += position.xy*info.x*width;
  if(kind < 1.5) mv.z += kind > .5 ? -.16 : info.x*.072;
  else strength *= smoothstep(1.,4.,-mv.z);
  uvHalo = position.xy*2.;
  vec3 warm = vec3(1.,.555,.152);
  glowTint = kind < .5 ? lampTint(centerPoint,warm,vec3(.18,.65,1.)) : warm;
  if(kind<.5 && detail<2.) seed=min(seed,.90);
  params = vec3(kind,seed,strength);
  gl_Position = projectionMatrix*mv;
}
`,fragmentShader:`varying vec2 uvHalo;
varying vec3 params, glowTint;
void main(){
  vec2 q = abs(uvHalo);
  float r2 = dot(q,q);
  float r = sqrt(r2);
  float light;
  if(params.x > 2.5) {
    light = .38*exp(-6.*r2) + exp(-85.*r2) + .82*exp(-min(q.x,q.y)*22.-r*3.);
  } else if(params.x > 1.5) {
    light = .65*exp(-3.8*r2) + .21*exp(-44.*r2);
  } else {
    light = .20*exp(-3.6*r2) + .45*exp(-19.*r2) + .53*exp(-90.*r2);
    float ray = min(q.x,q.y);
    float crossLight = exp(-ray*94.)*exp(-r*4.);
    if (params.x > .5) light = .86*light + crossLight*1.4 + .13*exp(-r2*5.);
    else if(params.y > .91) light += crossLight*.84;
  }
  gl_FragColor = vec4(glowTint*light*params.z,1.);
}
`,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1}));return l.frustumCulled=!1,l}function ce({scene:e,camera:t},n){let r=performance.now(),c=new w;c.name=`TreeRoot`;let p={detail:{value:2},haloQuality:{value:1},palette:{value:new ee(1,0,0,0)},intensity:{value:1},reveal:{value:1},lights:{value:1},star:{value:1},sky:{value:1},air:{value:1},bloom:{value:Number(L.bloom)},clock:{value:0},height:{value:L.height}},m=n.tree,h=function(e,t,n,r){let{base:i,axis:a,wing:c,tint:l,total:u}=e,d=new v,p=new v,m=new v,h=new v,g=new s;g.setAttribute(`position`,new o([-1,0,0,1,0,0,0,1,0,0,0,.62],3)),g.setIndex([0,1,2,0,3,2,3,1,2]),g.setAttribute(`base`,new f(i,3)),g.setAttribute(`axis`,new f(a,3)),g.setAttribute(`wing`,new f(c,3)),g.setAttribute(`tint`,new f(l,4,!0));let _={value:1},y=new A(g,new M({side:2,uniforms:{...t,breadth:_},vertexShader:re+`attribute vec3 base, axis, wing;
attribute vec4 tint;
varying vec3 shade, point;
uniform float breadth;
void main() {
  // This whole blade is above the sweep, even allowing for the widest LOD.
  if (reveal < 1. && reveal < minimumReveal(base.y + min(0.,axis.y) - .012)) {
    gl_Position = vec4(2.,2.,2.,1.);
    return;
  }
  vec3 ridge = normalize(cross(axis,wing));
  point = base + axis * position.y + wing * position.x * breadth + ridge * position.z * length(wing);
  vec4 viewPoint=modelViewMatrix*vec4(point,1.);
  gl_Position=projectionMatrix*viewPoint;
  // At close range entire sprays can lie outside the frame. Leave a guard
  // band wider than a blade (including its wing and the off-axis projection).
  vec2 guard=.12*(vec2(projectionMatrix[0][0],projectionMatrix[1][1])+abs(projectionMatrix[2].xy)+1.);
  if(any(greaterThan(abs(gl_Position.xy),vec2(gl_Position.w)+guard))) return;
  vec3 n = normalize(mat3(modelMatrix) * (ridge + normalize(wing) * position.x * .67));
  float sheen = abs(dot(n, normalize(vec3(-.62,.77,.3))));
  float face = min(1.,abs(dot(mat3(viewMatrix)*n,normalize(viewPoint.xyz))));
  float edge = 1.-face;
  float rim = edge*edge*edge * (1. - .6 * n.y*n.y);
  vec3 color = mix(vec3(.012,.062,.043),vec3(.069,.194,.098),tint.x);
  shade = color * tint.y * (.34 + .92 * sheen) * (.46 + position.y*1.3) * (1. + .65*position.z);
  shade += tint.y * rim * vec3(.048,.097,.074);
  shade += powerAt(base.y) * (.30 * lampTint(base,vec3(1.,.3733,.03667),vec3(.055,.34,1.))) * tint.z * (.35 + .85*sheen);
}
`,fragmentShader:re+`varying vec3 shade, point;
void main() {
  if (reveal < 1. && emergence(point) < 0.) discard;
  gl_FragColor = vec4(shade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`}));y.name=`Needles`,y.frustumCulled=!1;let b;function x(e){b=void 0,g.setDrawRange(e===`near`?3:0,e===`near`?6:3),g.instanceCount=Math.round(u*L.lod[e]),_.value=1/L.lod[e]**.84}return x(r),b=n,{mesh:y,setLOD:x,total:u,sample:function(t,n,r=!0){if(!Number.isSafeInteger(t)||t<0)throw RangeError(`Invalid sample count`);let o=q(n);if(t&&!g.instanceCount)throw RangeError(`No needles in this LOD`);r&&(b??=ie(e,g.instanceCount));let s=new Float32Array(3*t),l=new Float32Array(3*t),u=new Uint32Array(t);for(let e=0;e<t;e++){let t,n;do t=r?b[Math.floor(o()*b.length)]:Math.floor(o()*g.instanceCount),d.fromArray(i,t*3),p.fromArray(a,t*3),m.fromArray(c,t*3),n=p.length()*m.length()/34e-5;while(o()>n);let f=Math.sqrt(o()),v=2*o()-1;if(d.addScaledVector(p,1-f).addScaledVector(m,_.value*f*v),h.crossVectors(p,m).normalize(),g.drawRange.start===3){let e=.62*m.length();d.addScaledVector(h,e*f*(1-Math.abs(v))),h.addScaledVector(m,Math.sign(v)*.62/m.length()).addScaledVector(p,e/p.lengthSq()).normalize()}d.toArray(s,e*3),h.toArray(l,e*3),u[e]=t}return{positions:s,normals:l,ids:u}},bytes:i.byteLength*3+l.byteLength}}(n.blades,p,n.shell,n.level),g=new A(n.wood,K(p,{vertexColors:!0,roughness:.91})),_=new w;g.name=`Wood`,_.name=`Spruce`,_.add(g,h.mesh);let y=function(e,t,n){let r=new ae,i=new u,a=new l(new S(.2,.25,.23,24),K(n,{color:0xffce74,metalness:.81,roughness:.29}),t.balls.length),s=new l(new S(.0038,.0038,1,7),K(n,{color:Q,metalness:.8,roughness:.24}),t.balls.length),c=[];a.name=`Caps`,s.name=`Cords`,t.balls.forEach(({point:e,center:t,size:n},r)=>{let o=t.clone();o.y+=n*1.085,a.setMatrixAt(r,i.makeScale(n,n,n).setPosition(o)),s.setMatrixAt(r,i.makeScale(1,e.y-o.y,1).setPosition(o.lerp(e,.5)))}),e.add(a,s);let d=new k(1,48,32),f=[[K(n,{color:0xffc357,metalness:.96,roughness:.155}),0],[K(n,{color:0x9d101b,metalness:.69,roughness:.215},`etched`),1],[K(n,{color:0xffe6c0,metalness:.71,roughness:.32}),2],[K(n,{color:0xd59335,metalness:.88,roughness:.28},`etched`),3]];for(let[n,r]of f){let a=t.balls.filter((e,t)=>t%f.length===r),o=new l(d,n,a.length);a.forEach(({center:e,size:t},n)=>o.setMatrixAt(n,i.makeScale(t,t,t).setPosition(e))),o.name=`Baubles`+r,c.push(o),e.add(o)}let p=new l(new k(1,14,10),K(n,{color:6435859,emissive:0xff9620,emissiveIntensity:3.8},`lamp`),t.lamps.length);t.lamps.forEach(({center:e,point:t,size:n},a)=>{p.setMatrixAt(a,i.makeScale(n,n*1.19,n).setPosition(e)),r.add([t,e],n*.37,n*.28,5,Q)}),e.add(p);let m=new S(.34,.405,.285,192,6);m.translate(0,.143,0);let h=m.getAttribute(`position`);for(let e=0;e<h.count;e++){let t=Math.atan2(h.getX(e),h.getZ(e)),n=1+.017*Math.cos(t*48);h.setXYZ(e,h.getX(e)*n,h.getY(e),h.getZ(e)*n)}m.computeVertexNormals(),e.add(new A(m,K(n,{color:3614233,metalness:.88,roughness:.34})));for(let e of[.016,.26,.284]){let t=Array.from({length:97},(t,n)=>{let r=Y(n/96*J).multiplyScalar(.41-e*.23);return r.y=e,r});r.add(t,.009,.009,7,Q)}(function(e,t,n){let r=[],i=[],a=Array.from({length:10},(e,t)=>{let n=t*J/10;return new v(Math.sin(n),Math.cos(n),0).multiplyScalar(L.starRadius*(t%2?.445:1))});function s(e,t,n,a){for(let o of[e,t,n])r.push(o.x,o.y+L.starY,o.z),i.push(a.r,a.g,a.b)}for(let e of[-1,1]){let t=new v(0,0,.145*e),r=a.map(t=>new v(t.x,t.y,.014*e));for(let e=0;e<10;++e){let i=r[e],o=r[(e+1)%10];s(t,i,o,new b(e%2?0xffce65:0xb55b12)),s(i,o,a[e],Q),s(o,a[(e+1)%10],a[e],Q),n.add([i.clone().add(Z),o.clone().add(Z)],.006,.006,7,Q),e%2||n.add([t.clone().add(Z),i.clone().add(Z)],.004,.002,6,oe)}}n.add([new v(0,L.height-.055,0),Z],.024,.017,16,Q);let c=new O;c.setAttribute(`position`,new o(r,3)),c.setAttribute(`color`,new o(i,3)),c.computeVertexNormals();let l=new A(c,K(t,{vertexColors:!0,metalness:.76,roughness:.24,side:2,emissive:0xff9d20,emissiveIntensity:.34},`star`));l.name=`Finial`,e.add(l)})(e,n,r),function(e,t,n,r){if(!t.lamps.length)return;let i=[],a=[],s=[],c=[];for(let e=0;e<=28;e++){let n=3.95-e*.111,r=Y(e*.97+1.35).multiplyScalar(.19+L.radius*(1-n/L.height));r.y=n;let i=t.lamps[0].point;for(let{point:e}of t.lamps)e.distanceToSquared(r)<i.distanceToSquared(r)&&(i=e);c.push(i)}for(let e=1;e<c.length;e++){let n=c[e-1],o=c[e],l=[],u=[],d=n.distanceTo(o);for(let r=0;r<=32;r++){let f=r/32,p=4*f*(1-f),m=n.clone().lerp(o,f),h=new v(m.x,0,m.z).normalize();m.addScaledVector(h,p*(.053+.19*d)),m.y-=p*(.073+.15*d);let g=Math.sin((e+f)*4.35)*1.05,_=.018+e*5e-4;for(let e of t.balls){let t=m.clone().sub(e.center),n=t.length(),i=e.size+_+.008;n<i&&r!==0&&r!==32&&m.addScaledVector(t.normalize(),i-n)}let y=h.multiplyScalar(Math.sin(g)*_);y.y=Math.cos(g)*_;let b=m.clone().add(y),x=m.clone().sub(y);l.push(b),u.push(x);let S=i.length/3,C=(e-1+f)/(c.length-1);s.push(C,0,C,1),i.push(b.x,b.y,b.z,x.x,x.y,x.z),r&&a.push(S-2,S-1,S,S,S-1,S+1)}r.add(l,.0028,.0028,4,Q),r.add(u,.0028,.0028,4,Q)}let l=new O;l.setAttribute(`position`,new o(i,3)),l.setAttribute(`uv`,new o(s,2)),l.setIndex(a),l.computeVertexNormals(),e.add(new A(l,K(n,{color:0xb77a39,metalness:.68,roughness:.39,side:2},`ribbon`)))}(e,t,n,r),e.add(new A(r.build(),K(n,{vertexColors:!0,metalness:.8,roughness:.24})));let g=new v,_=new u;function y(e,t,n,r,a){i.makeScale(n,r,n).setPosition(0,a,0).premultiply(_),e.setMatrixAt(t,i),e.instanceMatrix.needsUpdate=!0}return(e,n)=>{let{point:r,center:i,size:o}=t.balls[e],l=r.y-i.y,u=l-o*1.085;g.set(r.x,0,r.z).normalize(),_.makeRotationAxis(g,n).setPosition(r),y(c[e%c.length],Math.floor(e/c.length),o,o,-l),y(a,e,o,o,-u),y(s,e,1,u,-u/2)}}(_,m,p);c.add(_);let T=se(m,p),E=se(m,p,!0),D=function(e,t){let n=function(){let e=new Float32Array(524288),t=q(L.seed+4);for(let t=0;t<256;t++){let n=t/256;for(let r=0;r<512;r++){let i=r/512*J,a=Math.max(0,Math.cos(i*5+.34))**23,o=.024+.39*n*n+.17*(1+Math.sin(3*i))*n,s=a*(n>.43&&n<.78?9:.32)+3.9*Math.exp(-1600*(n-.76)**2)+.68*Math.exp(-220*(n-.28)**2),c=(t*512+r)*4;e[c]=o*.78+s,e[c+1]=o+s*.88,e[c+2]=o*.94+s*.69,e[c+3]=1}}for(let n=0;n<155;n++){let n=Math.floor(t()*507)+2,r=Math.floor((.18+.6*t())*256);for(let t=-2;t<=2;t++)for(let i=-2;i<=2;i++){let a=38*Math.exp(-.55*(t*t+i*i)),o=((r+i)*512+n+t)*4;e[o]=a,e[o+1]=a*.53,e[o+2]=a*.13}}let n=new te(e,512,256,x,a);return n.mapping=303,n.needsUpdate=!0,n}();e.environment=n,e.environmentIntensity=L.light.environment;let r=new i(0xffe1b4,L.light.key);r.position.set(-4,6,4);let o=new i(0xabdad5,L.light.fill);o.position.set(5,3,2);let s=new i(0xffde99,L.light.rim);s.position.set(1,5,-4);let c=new d(0xfff0ce,3753522,.39),l=new A(new C(2,2),new M({uniforms:{...t},depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray = vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],(position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.) * mat3(viewMatrix);
        gl_Position = vec4(position.xy,1.,1.);
      }`,fragmentShader:re+`varying vec3 ray;
float noise(vec2 p) {
  vec3 a = fract(p.xyx * .1031);
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y)*a.z);
}
void main() {
  vec3 d = normalize(ray);
  vec3 axis = normalize(vec3(0.,2.6,0.) - cameraPosition);
  float r = length(d-axis);
  float fog = exp(-13.*r*r);
  float dust = noise(gl_FragCoord.xy);
  vec3 col = vec3(.001,.003,.003) + vec3(.014,.061,.049)*fog;
  col += vec3(.023,.017,.004) * exp(-70.*pow(abs(d.y-axis.y-.19),2.))*fog;
  if (d.y < -.001 && reveal>0.) {
    vec3 p = cameraPosition - d * (cameraPosition.y/d.y);
    if(dot(p.xz,p.xz)<81.) {
      float radius = length(p.xz);
      float x = dot(p.xz,normalize(vec2(cameraPosition.z,-cameraPosition.x)));
      float grain = detail>0. ? noise(floor(p.xz * vec2(155.,370.))) : .5;
      float ripple = (grain-.5)*.12 + (detail>1. ? .025*sin(p.z*47.) : 0.);
      float rim = exp(-1.5*abs(radius-1.7));
      float reflected = pow(abs(sin(8.*x+ripple*4.)*cos(4.7*x+ripple)),4.);
      vec3 floorColor = vec3(.007,.014,.014) + vec3(.026,.061,.054)*rim;
      floorColor += (.19*lampTint(p,vec3(1.,.484,.095),vec3(.09,.46,1.)))*(.15+reflected)*(.68+.28*grain)*exp(-.54*x*x-.31*radius)*lights*intensity;
      floorColor *= detail>0. ? smoothstep(.34,1.76,radius) : clamp((radius-.34)*.704,0.,1.);
      float line = min(abs(radius-1.82),abs(radius-1.86));
      floorColor += vec3(.34,.202,.063)*(1.-smoothstep(.002,.003+fwidth(radius),line))*(.6+.4*grain);
      col = mix(col,floorColor,smoothstep(0.,.22,reveal)*(1.-smoothstep(2.6,9.,radius)));
    }
  }
  gl_FragColor = vec4(col*sky,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (dust-.5)*.011*sky;
}
`}));return l.frustumCulled=!1,l.renderOrder=-100,e.add(r,o,s,c,l),()=>{e.remove(r,o,s,c,l),l.geometry.dispose(),l.material.dispose(),e.environment=null,n.dispose()}}(e,p);c.add(T),e.add(c,E);let N=new j;for(let e of m.branches)for(let t of e.path)N.expandByPoint(t);N.expandByScalar(.1),N.max.y=L.starY+L.starRadius;for(let{center:e,size:t}of m.balls)N.expandByPoint(e.clone().addScalar(t)),N.expandByPoint(e.clone().subScalar(t));let P=matchMedia(`(prefers-reduced-motion: reduce)`),F=n.preparationMs+performance.now()-r,I=n.level,z=`HIGH`,B=null,V=!1,H=new v;function U(){V=!1,H.set(0,R.focusY,0);let e=Math.max(R.distance,R.widthFit/t.aspect);t.position.set(0,R.cameraY,e),t.lookAt(H),W()}function W(){let e=t.position.distanceTo(H)/t.zoom,n=B??(z===`ULTRA`?`near`:z===`PERFORMANCE`&&e>8?`far`:e<(I===`near`?6.7:6.1)?`near`:e>(I===`far`?11.5:12.3)?`far`:`normal`);n!==I&&(I=n,h.setLOD(I))}return{root:c,bounds:N,swing:y,attachments:m.balls,lamps:m.lamps,sampleBranch:function(e,t){let n=m.branches[e]?.path;if(!n)throw RangeError(`Unknown branch`);return X(n,G(t))},branchInfo(e){let t=m.branches[e];if(!t)throw RangeError(`Unknown branch`);return{parent:t.parent,order:t.order,radius:t.radius}},sampleSurface:(e,t)=>h.sample(e,t),sampleNeedles:(e,t)=>h.sample(e,t,!1),setReveal(e){p.reveal.value=G(e)},palette:p.palette.value,setIntensity(e){p.intensity.value=G(e)},setLights(e){p.lights.value=G(e)},setStar(e){p.star.value=G(e)},setEnvironment(e){p.sky.value=G(e),p.air.value=G(e)},setAir(e){p.air.value=G(e)},setClock(e){p.clock.value=e},get environment(){return p.air.value},beforeWarmup(){_.visible=T.visible=E.visible=!0},setBloom(e){p.bloom.value=G(e)},setQuality(e,t){z=t.distant?`PERFORMANCE`:e,p.detail.value=t.detail,p.haloQuality.value=t.bloom,E.geometry.instanceCount=Math.round(L.dust*t.dust),W()},setLOD(e){B=e,W()},setCamera:function(e,n){V=!0,t.position.copy(e),H.copy(n),t.lookAt(H),W()},frameTree:U,stats(){return{generationMs:F,branches:m.branches.length,needles:h.total,visibleNeedles:h.mesh.geometry.instanceCount,needleBytes:h.bytes,balls:m.balls.length,lamps:m.lamps.length,level:I}},resize(){V||U()},update(e){P.matches||(p.clock.value+=e),_.visible=p.reveal.value>0,T.visible=p.intensity.value>0&&p.bloom.value>0&&p.reveal.value>0&&(p.star.value>0||p.lights.value>0),E.visible=p.air.value>0,W()},dispose(){D(),e.remove(c,E);let t=new Set,n=new Set;function r(e){e instanceof A&&(t.add(e.geometry),n.add(e.material),e instanceof l&&e.dispose())}c.traverse(r),r(E),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),c.clear()}}}var le=`varying vec3 light;
varying float strength;
void main() {
  vec2 uv = 2.*gl_PointCoord-1.;
  float rr = dot(uv,uv);
  float halo = exp(-4.6*rr);
  float core = exp(-18.*rr);
  gl_FragColor = vec4(light * (halo*.45 + core*1.4),strength);
}
`;function ue(e,{scene:t},n){let r=z.quality.ULTRA,i=q(z.seed+1),a=e=>{let t=new Float32Array(e);for(let n=0;n<e;n++)t[n]=i();return t},o={value:1},s={value:0},c={value:0},l={value:0},u={value:0},d={value:0},f={value:1},m={value:0},g={value:0},b=function(e,t){let n=q(z.seed),r=Math.floor(t*z.shellRatio),i=new Float32Array(3*t);i.set(e.sampleSurface(r,z.seed).positions);let a=e.root.getObjectByName(`Finial`);if(!(a instanceof A))throw Error(`Finial geometry missing`);let o=a.geometry.getAttribute(`position`),s=new v,c=new v,l=new v,u=e.lamps.length?e.lamps:e.attachments;for(let a=r;a<t;a++)if(a<t*(1-z.starRatio)&&u.length){let t=u[Math.floor(n()*u.length)];e.sampleBranch(t.branch,.55+.45*n()).toArray(i,a*3)}else{let e=Math.floor(n()*o.count/9)*9,t=Math.sqrt(n()),r=n();s.fromBufferAttribute(o,e).multiplyScalar(1-t).addScaledVector(c.fromBufferAttribute(o,e+1),t*(1-r)).addScaledVector(l.fromBufferAttribute(o,e+2),t*r).toArray(i,a*3)}return i}(e,r.particles),x=function(e){let t=[.52,1.19,1.86,2.51,3.11,3.7],n=Math.floor(e.length/3*z.shellRatio);function r(r){let i=t.map(t=>{let i=.12;for(let a=0;a<n*3;a+=3)Math.abs(e[a+1]-t)<.145&&(i=Math.max(i,r*e[a]));return new v(r*(i+.035),t,0)});return i.flatMap((e,t)=>{let n=i[t+1]??new v(0,4.5,0),a=e.clone().lerp(n,.55);a.x+=r*.017;let o=new v(n.x*.78,n.y+.095,.04);return t===i.length-1?[e,a]:[e,a,o]})}let{starY:i,starRadius:a}=L,o=Array.from({length:11},(e,t)=>{let n=(t-5)*Math.PI/5,r=a*(t%2?1:.455);return new v(Math.sin(n)*r,i+Math.cos(n)*r,.02)}),s=r(-1),c=r(1).reverse(),l=new v(0,.38,.35),u=[l,new v(-.93,.41,.28),...s,new v(-.065,4.5,0),...o,new v(.065,4.5,0),...c,new v(.93,.41,.28),l],d=new T([new v(0,z.sourceY,0),new v(.38,1.85,.16),new v(.51,1.03,.34),l]),f=new T(u,!1,`catmullrom`,.18);f.arcLengthDivisions=1500;let p=[...d.getSpacedPoints(180).slice(0,-1),...f.getSpacedPoints(1800)],m=p.length-1,h=Array.from({length:2},()=>Array.from({length:108},()=>[]));for(let e=180;e<=m;e++){let t=p[e];h[+(t.x>0)][Math.round(t.y*20)].push(e)}let g=new Float32Array(e.length);for(let t=0;t<e.length;t+=3){let n=h[+(e[t]>0)],r=Math.min(105,Math.max(8,Math.round(e[t+1]*20)));for(;r>8&&!n[r].length;)r--;let i=n[r];p[i[t*71%i.length]??180].toArray(g,t)}return{at:function(e,t){let n=e*m,r=Math.min(m-1,Math.floor(n));return t.lerpVectors(p[r],p[r+1],n-r)},starts:g,lead:180/m}}(b),{title:S,glyphs:w,mask:E}=function(e,t,n,r){let i=document.createElement(`canvas`);i.width=2048,i.height=512;let a=i.getContext(`2d`);a.font=`256px "Great Vibes", Georgia, serif`;let o=`Merry  Christmas`,s=a.measureText(o),c=Math.min(1940/(s.actualBoundingBoxLeft+s.actualBoundingBoxRight),450/(s.actualBoundingBoxAscent+s.actualBoundingBoxDescent));a.translate(1024,256),a.scale(c,c),a.fillStyle=`white`,a.fillText(o,(s.actualBoundingBoxLeft-s.actualBoundingBoxRight)/2,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2);let l=a.getImageData(0,0,2048,512).data,u=[];for(let e=3;e<l.length;e+=4)l[e]>96&&u.push(e>>2);let d=q(z.seed+3),f=new Float32Array(e*2);for(let t=0;t<e;t++){let e=u[Math.floor(d()*u.length)]??0;f[t*2]=(e%2048+.5)/2048-.5,f[t*2+1]=(.5-(Math.floor(e/2048)+.5)/512)*.25}let p=new y(i),m=new A(new C(1,.25),new M({transparent:!0,depthWrite:!1,toneMapped:!1,blending:2,uniforms:{fold:t,width:n,seconds:r,mask:{value:p}},vertexShader:`
      varying vec2 vUv;
      uniform float width;
      void main(){
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position*width,1.);
      }`,fragmentShader:`
      uniform sampler2D mask;
      uniform float fold, seconds;
      varying vec2 vUv;
      void main(){
        float ink=texture2D(mask,vUv).a;
        float fade=smoothstep(0.,.21,fold-.16*(1.-abs(vUv.x-.5)*2.));
        vec3 gold=mix(vec3(1.,.56,.22),vec3(1.,.94,.75),smoothstep(.16,.63,vUv.y));
        float sweep=vUv.x-.95*seconds-.09*(vUv.y-.5);
        gold+=vec3(.2,.34,.50)*exp(-120.*sweep*sweep);
        gl_FragColor=vec4(gold,ink*(1.-fade)*(.28+.72*smoothstep(0.,.32,seconds)));
      }`}));return m.name=`Greeting`,m.position.y=z.sourceY,{title:m,glyphs:f,mask:p}}(r.particles,d,f,s),D={fold:d,width:f,cursor:m,pulse:g,lead:{value:x.lead},seconds:s,scale:o,reveal:c,height:{value:L.height},gain:{value:Number(r.glow)},sourceY:{value:z.sourceY},gather:{value:z.gather}},k={transparent:!0,depthWrite:!1,toneMapped:!1,blending:2},j=new O;j.setAttribute(`position`,new h(b,3)),j.setAttribute(`glyph`,new h(w,2)),j.setAttribute(`edgePoint`,new h(x.starts,3)),j.setAttribute(`seed`,new h(a(r.particles*4),4));let ee=new Uint16Array(r.particles),te=0,N=Math.floor(r.particles*z.shellRatio),P=Math.floor(r.particles*(1-z.starRatio));for(let e=0;e<ee.length;e++){let t=(e%40+.5)/40;ee[e]=t<z.shellRatio?te++:t<1-z.starRatio?N++:P++}j.setIndex(new h(ee,1));let F=new _(j,new M({...k,uniforms:D,vertexShader:re+`attribute vec4 seed;
attribute vec2 glyph;
attribute vec3 edgePoint;
uniform float seconds, fold, width, gather, sourceY, scale, gain;
varying vec3 light;
varying float strength;

void main() {
  vec3 p;
  float life;
  if(seconds < gather-.35) {
    float local=fold-.16*(1.-abs(glyph.x)*2.);
    float t=smoothstep(.045,.76+.08*seed.x,local);
    vec2 xy=glyph*width;
    float lift=sin(3.14159*t);
    xy*=1.-t;
    xy.y+=lift*(.13*glyph.x+(.38*seed.z-.19));
    xy.x+=lift*(seed.y-.5)*.35;
    p=vec3(xy.x,sourceY+xy.y,lift*(seed.w-.5)*.95);
    life=smoothstep(0.,.18,local)*(1.-smoothstep(.55,.98,t))*.62;
  } else {
    float edge=revealThreshold(position);
    float travel=smoothstep(gather-.25+.14*seed.w,gather+.06+.19*seed.y+.28*edge*seed.z,seconds);
    p=mix(edgePoint,position,travel);
    p+=sin(travel*3.14159)*vec3(seed.xy-.5,seed.z-.5)*.20;
    life=smoothstep(gather-.24,gather+.13,seconds)*(1.-smoothstep(-.025,.095,reveal-edge));
    life*=1.-smoothstep(.95,1.,reveal);
  }
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  light=mix(vec3(1.,.37,.056),vec3(1.,.86,.51),fract(seed.y*5.35));
  float twinkle=.79+.21*sin(9.*seconds + 47.*seed.x);
  strength=gain*life*twinkle*(.21+.70*seed.w)*mix(.5,1.,smoothstep(-1.45,.75,p.z));
  float size=2.25+2.55*seed.w+10.*pow(fract(seed.y*13.7),22.);
  gl_PointSize=max(1.25,scale*size*clamp(8.5/-mv.z,.4,1.65));
}\r
`,fragmentShader:le}));F.name=`Gather`;let B=new A(new C(3.35,3.35),new M({...k,uniforms:D,vertexShader:`
      varying vec2 coord;
      void main(){
        coord = uv*2.-1.;
        vec4 mv = modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy += position.xy;
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`varying vec2 coord;
uniform float seconds, pulse, gain;
void main() {
  vec2 p = abs(coord);
  float r = length(p);
  float breath = .89 + .11*sin(seconds*12. - 1.);
  float dist = r / (.62 + pulse*.24);
  float center = exp(-dist*dist*4000.);
  float spread = .22*exp(-dist*dist*5.) + .55*exp(-dist*dist*75.);
  float streak = exp(-p.y*286.-p.x*4.) + .77*exp(-p.x*155.-p.y*6.);
  float spikes = .38*exp(-abs(p.x-p.y)*184.-r*13.);
  vec3 color = vec3(1.,.49,.105)*(spread + streak + spikes) * gain;
  color += vec3(1.,.79,.4)*(1.35*exp(-dist*28.)+center*2.);
  gl_FragColor = vec4(color*pulse*breath*(1.-smoothstep(.73,1.,r)),1.);
}\r
`}));B.name=`FirstLight`;let V=new O,H=12e3,U=new Float32Array(H*3),W=new Float32Array(H),ne=new v;for(let e=0;e<H;e++){let t=e%4e3/3999;W[e]=t,x.at(t,ne).toArray(U,e*3)}V.setAttribute(`position`,new h(U,3)),V.setAttribute(`arrival`,new h(W,1)),V.setAttribute(`seed`,new h(a(H*4),4));let G=new _(V,new M({...k,uniforms:D,vertexShader:`attribute vec4 seed;
attribute float arrival;
uniform float seconds, cursor, scale, lead, gain, gather;
varying vec3 light;
varying float strength;

void main() {
  float age=cursor-arrival;
  float fade=1.-smoothstep(gather,gather+.54,seconds);
  if (arrival < lead) fade*=1.-smoothstep(.015,.13,age);
  if(age<0. || fade<.001) {
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    return;
  }
  float hot=exp(-age*30.);
  float flicker=.66+.34*sin(seed.y*70.+seconds*6.);
  bool core=gl_VertexID<4000;
  float haze=core ? 0. : pow(seed.z,3.);
  float spread=(.004+.14*haze)*smoothstep(0.,.031,age);
  vec3 p=position+spread*(vec3(seed.xy,seed.w)*2.-1.);
  p.y+=spread*sin(7.*seconds+seed.x*44.)*.54;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  light=mix(vec3(1.,.40,.065),vec3(1.,.86,.46),seed.w);
  strength=(.28+.35*hot)*fade*flicker*gain*(.72+haze);
  if(core) strength=fade*(.52+.5*hot)*(.85+.15*flicker);
  gl_PointSize=core ? max(1.75,scale*2.7) : max(1.55,scale*(2.5+seed.y*2.8+12.*pow(seed.x,23.))*(1.+hot*.52));
}\r
`,fragmentShader:le}));G.name=`Stroke`,e.root.add(F,B,S,G);let K=new O,J=a(r.snow*3);for(let e=0;e<J.length;e+=3)J[e]=(J[e]-.5)*19,J[e+1]=J[e+1]*7.8,J[e+2]=(J[e+2]-.5)*13;K.setAttribute(`position`,new h(J,3)),K.setAttribute(`drift`,new h(a(r.snow*2),2));let Y=new _(K,new M({...k,uniforms:{scale:o,amount:l,seconds:u},vertexShader:`attribute vec2 drift;
uniform float seconds, scale, amount;
varying float brightness;
void main() {
  vec3 p = position;
  p.y = mod(p.y - seconds*(.19+.31*drift.x), 7.8);
  p.x += .33*sin(seconds*.51 + drift.y*39.) + .12*sin(seconds + drift.x*19.);
  vec4 mv = modelViewMatrix * vec4(p,1.);
  float perspective = clamp(9./max(.1,-mv.z),.5,2.7);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.45,scale*perspective*(2.2 + 5.*drift.y*drift.y));
  brightness = amount * (.19+.48*drift.x) * smoothstep(.2,1.,p.y)
      * (1.-smoothstep(6.8,7.8,p.y)) * smoothstep(.7,3.,-mv.z);
}
`,fragmentShader:`
      varying float brightness;
      void main() {
        vec2 p = gl_PointCoord*2.-1.;
        gl_FragColor = vec4(.89,.96,1.,brightness*exp(-4.6*dot(p,p)));
      }`}));function X(e,t=1){let n=z.quality[e];j.setDrawRange(0,n.particles),V.setDrawRange(0,e===`PERFORMANCE`?8e3:H),K.setDrawRange(0,Math.round(n.snow*t)),D.gain.value=n.glow}Y.name=`Snow`,t.add(Y),X(n);let ie=[B,F,Y,S,G];for(let e of ie)e.frustumCulled=!1;function ae(e){let t=p.smoothstep;d.value=p.clamp((e-z.condense)/(z.point-z.condense),0,1);let n=p.clamp((e-z.draw)/(z.outline-z.draw),0,1);m.value=n*.82+.18*t(n,0,1),x.at(m.value,B.position),g.value=t(d.value,.68,1)*(1-t(e,z.outline,z.gather+.12)),S.visible=d.value<.38,B.visible=g.value>0,G.visible=e>z.draw&&e<z.gather+.62,F.visible=e>z.condense&&e<z.point||e>z.outline-.06&&e<z.ignite}return{setQuality:X,resize(e,t){f.value=Math.min(5.65,.88*e*Math.max(R.distance,R.widthFit/e)*.81*2*Math.tan(I.camera.fov*Math.PI/360)),o.value=Math.min(2.8,t/900)},warmup(){for(let e of ie)e.visible=!0},finishWarmup(){ae(s.value)},seek(e,t){s.value=e,c.value=t,ae(e),u.value=Math.max(0,e-z.pullBack)},updateSnow(t,n=1){l.value=e.environment*n,Y.visible=l.value>0,u.value+=t},dispose(){E.dispose();for(let e of ie)e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}}}var{clamp:de,damp:et}=p,tt=Math.PI*2;function nt({canvas:e,camera:t},n,r,i,a){let o=new AbortController,s={signal:o.signal},c=new Map,l=new v,u=new v(0,R.focusY,0),d=0,f=0,p=0,m=0,h=0,g=0,_=0,y=0,b=!1,x=0,S=0,C=!1,w=1,T=1,E=1,D=0,O=()=>{y=0};function k(){for(let t of c.keys())e.hasPointerCapture(t)&&e.releasePointerCapture(t);c.clear(),_=0,O()}function A(e){h=de(h+e,-Math.log(B.maxZoomOut),Math.log(d/B.minDistance)),C=!0,O()}function j(t){let n=c.get(t.pointerId);if(n){if(c.delete(t.pointerId),(t.type!==`pointerup`||t.timeStamp-n.time>80)&&(_=0),!b&&t.type===`pointerup`&&r()&&Math.hypot(t.clientX-x,t.clientY-S)<B.tapRadius){let n=e.getBoundingClientRect();i(2*(t.clientX-n.left)/w-1,1-2*(t.clientY-n.top)/T,t.pointerType===`touch`)}b=!0,O()}}e.addEventListener(`pointerdown`,function(t){t.defaultPrevented||!r()||t.button!==0||c.size>=2||(e.setPointerCapture(t.pointerId),e.focus({preventScroll:!0}),c.set(t.pointerId,{x:t.clientX,y:t.clientY,time:t.timeStamp}),x=t.clientX,S=t.clientY,b=c.size>1,_=0,g=n.root.rotation.y,O())},s),e.addEventListener(`pointermove`,function(e){let t=c.get(e.pointerId);if(!t||!r())return;let n=e.clientX,i=e.clientY;if(!(!b&&Math.hypot(n-x,i-S)<B.tapRadius)){if(b=!0,c.size===2){for(let e of c.values())if(e!==t){let r=Math.max(8,Math.hypot(e.x-t.x,e.y-t.y));A(Math.log(Math.max(8,Math.hypot(e.x-n,e.y-i))/r))}}else{let r=(n-t.x)*B.dragScale/Math.min(w,T);g+=r,_=de(.55*_+.45*r*1e3/Math.max(8,e.timeStamp-t.time),-4,4),p=de(p+(i-t.y)*1.35/T,B.minPitch,B.maxPitch),C=!0}t.x=n,t.y=i,t.time=e.timeStamp,O()}},s);for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,j,s);return window.addEventListener(`blur`,k,s),document.addEventListener(`visibilitychange`,k,s),e.addEventListener(`webglcontextlost`,k,s),e.addEventListener(`wheel`,e=>{r()&&!e.ctrlKey&&(e.preventDefault(),A(-de(e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?T:1)*.00125,-.38,.38)))},{...s,passive:!1}),e.addEventListener(`keydown`,e=>{if(!(!r()||e.ctrlKey||e.altKey||e.metaKey)){switch(e.key){case`ArrowLeft`:g-=tt/16;break;case`ArrowRight`:g+=tt/16;break;case`ArrowUp`:p=Math.min(B.maxPitch,p+.08);break;case`ArrowDown`:p=Math.max(B.minPitch,p-.08);break;case`+`:case`=`:A(.15);break;case`-`:A(-.15);break;case`l`:case`L`:e.repeat||a();break;default:return}e.preventDefault(),O(),C=!0}},s),{reset:function(e=!1){k(),p=h=0;let t=n.root.rotation.y;g=t-Math.atan2(Math.sin(t),Math.cos(t)),C=!e,e&&(f=m=g=n.root.rotation.y=0)},resize:function(){w=e.clientWidth,T=e.clientHeight;let n=e.parentElement.querySelector(`footer`)?.getBoundingClientRect().top??T,r=Math.max(R.distance,R.widthFit/t.aspect);d=Math.hypot(r,R.cameraY-R.focusY);let i=e.parentElement.querySelector(`header`),a=w/T<.82?Math.max(i?.getBoundingClientRect().bottom??0,Math.min(80,T*.103)):0,o=Math.max(.35,(n-a)/T);E=Math.min(1.02,o*r/R.distance),D=(a+n-T*E)*.5,h=Math.min(h,Math.log(d/B.minDistance)),(f||m)&&(C=!0)},project:function(e){let n=1+(E-1)*e;t.setViewOffset(w*n,T*n,w*(n-1)*.5,-D*e,w,T)},activity:O,cancel:k,update(e,t){if(c.size||(y+=e,_=t?0:_*Math.exp(-6*e),g+=_*e,!t&&y>B.idleDelay&&(g+=B.idleSpeed*e*Math.min(1,y-B.idleDelay),C=!0)),!C)return;let r=n.root.rotation.y;n.root.rotation.y=t?g:et(r,g,c.size?28:B.damping,e),f=t?p:et(f,p,B.damping,e),m=t?h:et(m,h,B.damping,e);let i=Math.max(B.minDistance,d*Math.exp(-m)),a=f+Math.asin((R.cameraY-R.focusY)/d);l.set(0,Math.max(B.ground,R.focusY+Math.sin(a)*i),Math.cos(a)*i),n.setCamera(l,u),!c.size&&y<B.idleDelay&&Math.abs(_)<1e-4&&Math.abs(g-n.root.rotation.y)+Math.abs(p-f)+Math.abs(h-m)<1e-5&&(C=!1,n.root.rotation.y=g,!h&&!p&&n.frameTree())},dispose(){k(),o.abort()}}}function rt(e,t,n,r,i=`AUTO`){let a=ce(e,t),{camera:s}=e,l=matchMedia(`(prefers-reduced-motion: reduce)`),d=t.level,f=e=>e===`AUTO`?s.aspect<.8?`PERFORMANCE`:`HIGH`:e,m=f(i);a.setLOD(d);let h=function(e){let t=new Float64Array(e.window),n=new Float64Array(e.window),r=0,i=0,a=e.checkMs,o=e.settleMs,s=0,c=0,l=0,u=0,d=0,f=1/0,p=0,m=0,h=()=>Math.max(1e3/e.targetHz,f);function g(t=!1){r=i=c=l=0,a=e.checkMs,o=e.settleMs,t&&(u=0,s=0)}return{sample:function(_,v){if(!(_>0)||_>e.ignoreMs)return g(),!1;if(o>0)return o-=_,!1;if(t[r]=_,r=(r+1)%t.length,i=Math.min(i+1,t.length),s=Math.max(0,s-_),(a-=_)>0||i<t.length)return!1;a=e.checkMs,n.set(t),n.sort();let y=n[Math.floor(i*.1)];if(f=Math.min(f,1e3/e.minEstimateHz,y<=11.2?Math.min(y,1e3/e.targetHz):y),!v||s>0)return!1;let b=h(),x=0;for(let e=0;e<i;e++)x+=Math.min(n[e],n[i-3]);p=x/i,m=n[Math.floor(i*.95)];let S=p>b*e.downRatio||m>b*1.32,C=p<b*e.upRatio&&m<b,w=f>=1e3/e.targetHz&&m<=b*1.025&&p<=b*1.015;if(c=S?c+1:0,l=!S&&(C||w)?l+1:0,c>=e.downChecks&&u<e.last)u++,s=e.coolDownMs;else if(l>=e.upChecks&&u>0)u--,s=e.coolUpMs;else return!1;return d++,g(),!0},reset:g,get level(){return u},stats:()=>({level:u,changes:d,average:p,p95:m,targetHz:Number.isFinite(f)?1e3/h():null,cooldown:s})}}(ne),y=U[0],b=ue(a,e,m),x=new v,S=new v,{smoothstep:C,lerp:w}=p,T=-1,E=!0,D=!0,k=1,A=1,j=new ee(1,0,0,0),te=0,P=()=>{E=!E},F=function(e,t,n,r){let i=new c,a=new N,s=new u,l=new v,d=new v,f=new g(Z,L.starRadius),p=e.attachments.map(e=>new g(e.center,e.size*1.12)),m=e.lamps.map(e=>new g(e.point,.21)),h=new Map,y=q(1212),b=new O,x=[];for(let e=0;e<80;e++){let e=y()*Math.PI*2,t=y()*2-1,n=Math.sqrt(1-t*t);x.push(n*Math.cos(e),t,n*Math.sin(e))}b.setAttribute(`position`,new o(x,3)),b.setAttribute(`seed`,new o(x.map(()=>y()),3));let S=Array.from({length:3},()=>{let t=new M({transparent:!0,blending:2,depthWrite:!1,toneMapped:!1,uniforms:{age:{value:1},reach:{value:1},scale:{value:1}},vertexShader:`uniform float age, reach, scale;
attribute vec3 seed;
varying float glow;
void main() {
  float t=clamp((age-.07*seed.x)*1.12,0.,1.);
  vec3 p=position*reach*(.2+.8*seed.y)*(1.-pow(1.-t,3.));
  p.y-=.29*t*t*reach;
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  gl_PointSize=scale*clamp(8./max(1.,-v.z),.75,1.8)*(5.+seed.z*13.);
  glow=smoothstep(0.,.105,t)*(1.-smoothstep(.24,1.,t))*(.5+.5*seed.y);
  if(reach<.5 && seed.x>.32) glow=0.;
}
`,fragmentShader:`varying float glow;
void main() {
  vec2 q=abs(gl_PointCoord*2.-1.);
  float r=dot(q,q);
  float star=exp(-r*3.5-21.*min(q.x,q.y));
  gl_FragColor=vec4(vec3(1.,.68,.21)*(star+.77*exp(-r*9.)),glow);
}
`}),n=new _(b,t);return n.name=`Sparks`,n.frustumCulled=!1,n.visible=!1,e.root.add(n),n}),C=0;function w(e,t){let n=S[C];C=(C+1)%S.length,n.position.copy(e),n.material.uniforms.age.value=0,n.material.uniforms.reach.value=t,n.visible=!0}function T(){for(let t of h.keys())e.swing(t,0);h.clear();for(let e of S)e.visible=!1}return{tap:function(o,c,u,g){e.root.updateMatrixWorld(),i.setFromCamera(a.set(o,c),t);let _=i.ray.applyMatrix4(s.copy(e.root.matrixWorld).invert());if(_.intersectSphere(f,l)){w(l,u?.12:.94);return}let v=-1,y=1/0;for(let e=0;e<p.length;e++){if(!_.intersectSphere(p[e],l))continue;let t=l.distanceTo(_.origin);t<y&&(y=t,v=e)}let b=1/0;for(let e of m){if(!_.intersectSphere(e,l))continue;let t=l.distanceTo(_.origin);t<b&&(b=t,d.copy(l))}let x=n.clientWidth,S=n.clientHeight,C=g?12:6,T=!1;for(let n of e.lamps){let r=_.origin.distanceTo(n.center);if(r>b+.47||r>y+.06||(l.copy(n.center).applyMatrix4(e.root.matrixWorld).project(t),l.z<-1||l.z>1))continue;let i=Math.hypot((l.x-o)*x,(l.y-c)*S)*.5;i<C&&(C=i,T=!0)}T&&(v<0||y>b+.25||C<3)?r():v>=0&&y<b+.25?u?w(p[v].center,.16):h.set(v,0):b<1/0&&w(d,u?.1:.3)},clear:T,resize(e){for(let t of S)t.material.uniforms.scale.value=Math.min(2.5,e/800)},warmup(){for(let e of S)e.visible=!0},update(t){if(h.size)for(let[n,r]of h){let i=r+t;if(i>=2.6)h.delete(n),e.swing(n,0);else{h.set(n,i);let t=e.attachments[n].size+.08;e.swing(n,.36*Math.sin(Math.sqrt(9.81/t)*i)*Math.exp(-1.92*i))}}for(let e of S)if(e.visible){let n=e.material.uniforms.age;n.value+=t,n.value>=1&&(e.visible=!1)}},dispose(){T(),b.dispose();for(let e of S)e.removeFromParent(),e.material.dispose()}}}(a,s,e.canvas,P),I=nt(e,a,()=>G.phase===`INTERACTIVE`&&!G.paused&&e.canvas.parentElement?.dataset.status===`ready`,(e,t,n)=>F.tap(e,t,l.matches,n),P);function B(){let e=f(i);y=i===`AUTO`?U[h.level]:i===`PERFORMANCE`?W:U[0],b.setQuality(e,y.snow),a.setQuality(e,y)}B();let V={setQuality:function(e){i=e,h.reset(!0),B(),I.activity()},activity:I.activity,reset:()=>I.reset(),lights(e){E=e},snow(e){D=e},mode(e){j.set(+(e===`gold`),+(e===`ice`),+(e===`rainbow`),+(e===`breath`))}};function H(e){e<z.end&&(a.palette.copy(j),A=+E,a.setIntensity(A)),I.project(C(e,z.gather,z.end));let t=C(e,z.point,z.draw+.34),n=C(e,z.pullBack,z.end),i=C(e,z.pullBack,z.end-.03),o=Math.max(R.distance,R.widthFit/s.aspect),c=C(e,z.gather,z.ignite);if(a.setReveal(c),a.setStar(C(e,z.ignite,z.ignite+.16)),a.setLights(C(e,z.ignite+.07,z.pullBack)),a.setEnvironment(.093+.4*t+.33*c+.177*n),a.setAir(i),a.setClock(e),b.seek(e,c),T!==i&&(T=i,r(i)),e<z.end){a.setLOD(d);let e=w(.81,.934,t),r=o*w(w(e,.96,C(1-s.aspect,.28,.5)),1,n);x.set(0,w(z.sourceY,R.cameraY,t),r),S.set(0,w(w(z.sourceY,2.67,t),R.focusY,n),0),a.setCamera(x,S)}else a.frameTree(),a.setLOD(null)}let G=function(e,t,n){let r=`LOADING`,i=n.matches?z.end:0,a=!1;function o(e){r!==e&&(r=e,t(r))}function s(t,n=!1){r!==`DISPOSED`&&Number.isFinite(t)&&(i=Math.max(0,Math.min(t,z.end)),r!==`LOADING`||n)&&(e(i),o(i===z.end?`INTERACTIVE`:i<z.gather?`INTRO`:`TRANSITION`))}function c(){r!==`INTERACTIVE`&&r!==`DISPOSED`&&(a=!1,s(z.end))}function l(){n.matches&&c()}return n.addEventListener(`change`,l),{get phase(){return r},get elapsed(){return i},get paused(){return a},update(e){r===`LOADING`?s(i,!0):a||r!==`INTRO`&&r!==`TRANSITION`||s(i+Math.max(0,e))},skip:c,replay(){r!==`DISPOSED`&&(a=!1,s(0))},pause(){r!==`DISPOSED`&&(a=!0)},resume(){r!==`DISPOSED`&&(a=!1)},restore(e){s(e)},dispose(){n.removeEventListener(`change`,l),o(`DISPOSED`)}}}(H,e=>{(e===`INTRO`||e===`TRANSITION`)&&(I.reset(!0),F.clear()),n(e)},l);return{...a,timeline:G,commands:V,qualityStats:()=>({mode:i,preset:f(i),budget:y,...h.stats()}),pixelRatio:e=>Math.min(e*y.scale,y.cap),get environment(){return a.environment},beforeWarmup(){a.beforeWarmup(),b.warmup(),F.warmup()},afterWarmup(){b.finishWarmup(),F.update(0)},resize(e,t){h.reset(),i===`AUTO`&&B(),I.resize(),F.resize(t),b.resize(e,t),G.phase===`INTERACTIVE`||G.phase===`LOADING`?(a.resize(),G.phase===`INTERACTIVE`&&I.project(1)):H(G.elapsed)},update(e,t=e){let n=G.phase===`INTERACTIVE`&&!G.paused&&!l.matches;if(i===`AUTO`&&!G.paused&&h.sample(t*1e3,G.phase===`INTERACTIVE`)&&B(),G.update(t),G.phase===`INTERACTIVE`&&!G.paused){I.update(e,l.matches),F.update(e),n&&(te+=e);let t=l.matches?1:1-Math.exp(-8*e);a.palette.lerp(j,t),A+=(+E-A)*t,k+=(+D-k)*t,Math.abs(+D-k)<.001&&(k=+D),Math.abs(+E-A)<.001&&(A=+E);let r=l.matches?1:.56+.44*Math.cos(te*1.68);a.setIntensity(A*(1-(1-r)*a.palette.w))}a.update(n?e:0),b.updateSnow(n?e:0,k)},dispose(){F.dispose(),I.dispose(),G.dispose(),b.dispose(),a.dispose()}}}function it({buffers:e,balls:t,lamps:n,level:r}){let i=[],a=e.paths,o=0;for(;o<a.length;){let e=a[o++],t=a[o++],n=a[o++],r=a[o++],s=[];for(let e=0;e<r;e++)s.push(new v().fromArray(a,o)),o+=3;i.push({id:i.length,parent:e,order:t,radius:n,path:s})}function s(e){return{...e,point:new v().copy(e.point),center:new v().copy(e.center)}}let c=new O;for(let t of[`position`,`normal`,`color`])c.setAttribute(t,new h(e[t],3));c.setIndex(new h(e.index,1));let{base:l,axis:u,wing:d,tint:f}=e;return{tree:{branches:i,balls:t.map(s),lamps:n.map(s)},blades:{base:l,axis:u,wing:d,tint:f,total:l.length/3},wood:c,shell:e.shell,level:r}}async function at(e,t){let n=e<.52?`far`:`normal`,r=performance.now(),i,a=()=>{},o=null,s=0;try{let e=new Worker(new URL(new URL(`model.worker-Bab3GzFW.js`,import.meta.url).href,``+import.meta.url),{type:`module`});i=e,o=await new Promise(r=>{a=()=>r(null),t.addEventListener(`abort`,a,{once:!0}),s=window.setTimeout(a,15e3),e.onmessage=e=>r(e.data),e.onmessageerror=a,e.onerror=e=>{e.preventDefault(),a()},e.postMessage(n)})}catch{}finally{clearTimeout(s),i?.terminate(),t.removeEventListener(`abort`,a)}return t.aborted?null:{...o?it(o):function(e){let t=function(e){let t=q(e),n=()=>t()-.5,r=[],i=[],a=Array.from({length:65},(e,t)=>{let n=t/64;return new v(.026*Math.sin(n*J),L.height*n,.019*Math.sin(n*J*2))});r.push({id:0,parent:-1,path:a,radius:.105,order:0});function o(e,t,a,o,s,c,l){let u=l===1?12:l===2?5:2,d=n()*o*.28,f=Array.from({length:u+1},(e,n)=>{let r=n/u,i=4*r*(1-r),l=t.clone().addScaledVector(Y(a),r*o);return l.addScaledVector(Y(a+Math.PI/2),d*i),l.y+=s*r-c*i,l}),p=l===1?.009+o*.013:l===2?.005:.0019,m={id:r.length,parent:e,path:f,radius:p,order:l};return r.push(m),l<3&&i.push(m),m}for(let e=0;e<L.tiers;e++){let r=e/L.tiers,i=Math.round(15-10*r+n()*3),s=e*2.4+n();for(let e=0;e<i;e++){let c=s+(e+.44*n())*J/i,l=X(a,.164+r*.79+.026*n()),u=L.radius*(1-r)**.83*(.91+n()*.24),d=o(0,l,c,u,-.19+r*.44+n()*.25,.11+t()*.12,1),f=Math.round(8+u*8);for(let e=0;e<f;e++){let i=.13+.84*(e+.6*t())/f,a=c+(e%2?-1:1)*(.55+t()*.63),s=(.09+.29*u)*(1-.62*i)*(.73+t()*.54),l=o(d.id,X(d.path,i),a,s,.035+n()*.18+.112*r,s*(.08+.21*t()),2),p=Math.round(3+15*s);for(let e=0;e<p;e++){let i=.1+.85*(e+t())/p,c=a+(e%2?-1:1)*(.52+t()*.65);o(l.id,X(l.path,i),c,(.05+.35*s)*(.6+t()*.65),.045+n()*.14+.038*r,.011,3)}}}}for(let e=0;e<30;e++){let t=e/30;o(0,X(a,.898+.09*t),e*2.4,.155-.12*t,.12,.016,2)}let s=function(e){let t=new Map,n=(e,t,n)=>e*65536+t*256+n,r=e=>Math.floor(e*5);for(let i of e)for(let e=1;e<i.path.length;e++){let a=i.path[e-1],o=i.path[e],s=o.clone().sub(a),c=i.radius*(1-.71*(e-1)/(i.path.length-1)),l={a,axis:s,radius:c,invLengthSq:1/s.lengthSq()};for(let e=r(Math.min(a.x,o.x)-c);e<=r(Math.max(a.x,o.x)+c);e++)for(let i=r(Math.min(a.y,o.y)-c);i<=r(Math.max(a.y,o.y)+c);i++)for(let s=r(Math.min(a.z,o.z)-c);s<=r(Math.max(a.z,o.z)+c);s++){let r=n(e,i,s);t.has(r)||t.set(r,[]),t.get(r).push(l)}}let i=new v;return(e,a)=>{for(let o=r(e.x-a);o<=r(e.x+a);o++)for(let s=r(e.y-a);s<=r(e.y+a);s++)for(let c=r(e.z-a);c<=r(e.z+a);c++){let r=t.get(n(o,s,c));if(r)for(let t of r){i.subVectors(e,t.a);let n=Math.min(1,Math.max(0,i.dot(t.axis)*t.invLengthSq));if(i.addScaledVector(t.axis,-n).lengthSq()<(a+t.radius)**2)return!0}}return!1}}(r),c=q(e+231),l=[],u=[],d=i.map(e=>{let t=e.path.at(-1),n=Math.hypot(t.x,t.z);return{point:t,branch:e.id,score:n/(.05+L.radius*Math.max(.02,1-t.y/L.height)**.86)+c()*.34}}).sort((e,t)=>t.score-e.score);for(let{point:e,branch:t}of d){if(l.length>=L.ballCount)break;let n=e.clone().addScaledVector(new v(e.x,0,e.z).normalize(),.079),i=(.067+c()*.063)*(1-.45*n.y/L.height),a=n.clone();a.y-=i+.052+c()*.055,a.y<.36||a.y>4.14||l.some(e=>e.center.distanceTo(a)<i+e.size+.172)||s(a,i+.009)||(r[t].path.push(n),l.push({point:n,branch:t,center:a,size:i}))}let f=r.filter(e=>e.order>=2).map(e=>{let t=e.path.at(-1),n=Math.hypot(t.x,t.z),r=.11+L.radius*Math.max(.01,1-t.y/L.height)**.88;return{point:t,branch:e.id,score:n/r+.28*c()}}).sort((e,t)=>t.score-e.score);for(let{point:e,branch:t}of f){if(u.length>=L.lampCount)break;if(e.y>L.height||l.some(t=>t.center.distanceTo(e)<t.size+.045)||u.some(t=>t.center.distanceTo(e)<.142))continue;let n=e.clone().addScaledVector(new v(e.x,.75,e.z).normalize(),.029);u.push({point:e,branch:t,center:n,size:.011+c()*.009})}return{branches:r,balls:l,lamps:u}}(L.seed),n=function(e){let t=q(L.seed+2),n=e.branches.map(e=>{if(!e.order)return 0;let n=0;for(let t=1;t<e.path.length;t++)n+=e.path[t].distanceTo(e.path[t-1]);return Math.ceil(n*L.needleDensity*(.68+.54*t())*(e.order===1?.24:1))}),r=n.reduce((e,t)=>e+t,0),i=new Float32Array(3*r),a=new Float32Array(3*r),o=new Float32Array(3*r),s=new Uint8Array(4*r),c=new v,l=new v,u=new v,d=new v,f=new v,p=new v,m=new v(0,1,0),h=new Uint32Array(r);for(let e=0;e<r;e++)h[e]=e;for(let e=r-1;e>0;--e){let n=Math.floor(t()*(e+1)),r=h[e];h[e]=h[n],h[n]=r}let g=Math.round(r*L.lod.far),_=Math.round(r*L.lod.normal),y=0,b=g,x=_,S=0;for(let r of e.branches){if(!r.order)continue;let C=n[r.id],w=X(r.path,.6),T=e.lamps[0]?.center??new v(0,-100,0);for(let t of e.lamps)w.distanceToSquared(t.center)<w.distanceToSquared(T)&&(T=t.center);let E=G(Math.hypot(w.x,w.z)/(.115+L.radius*(1-w.y/L.height))),D=r.path[0],O=r.path.at(-1),k=Math.max(w.distanceTo(D),w.distanceTo(O))+.11,A=e.balls.filter(e=>w.distanceToSquared(e.center)<(e.size+k)**2),j=t()*.55,M=t()*J,ee=-1;for(let e=0;e<C;e++){let n=h[S++],v=n<g?y++:n<_?b++:x++,w=(e+t())/C,D=w*(r.path.length-1),O=Math.floor(D);c.lerpVectors(r.path[O],r.path[O+1],D-O),O!==ee&&(ee=O,l.subVectors(r.path[O+1],r.path[O]).normalize(),u.crossVectors(l,m).normalize(),d.crossVectors(u,l));let k=M+e*2.4+t()*.48;f.copy(u).multiplyScalar(Math.cos(k)).addScaledVector(d,Math.sin(k)),f.addScaledVector(l,.28+.85*t()+w*w*.66),f.y+=.26,f.normalize(),p.crossVectors(l,f).normalize().multiplyScalar(.002+.0016*t());let te=(.037+.047*t())*(1.12-.27*w);for(let e of A){let t=c.distanceTo(e.center)-e.size-.005;t<te&&(te=Math.max(.003,t))}c.toArray(i,v*3),f.multiplyScalar(te).toArray(a,v*3),p.toArray(o,v*3),s[v*4]=255*(j+.33*t()+.11*w),s[v*4+1]=255*G((.23+.77*E**1.9)*(.42+.55*t()+.21*w)),s[v*4+2]=255*(.36+.64*t())*Math.exp(-c.distanceToSquared(T)*127)}}return{base:i,axis:a,wing:o,tint:s,total:r}}(t),r=Math.round(n.total*L.lod[e]);return{tree:t,blades:n,level:e,wood:function(e){let t=new ae,n=[new b(8409655),new b(5847333),new b(4337437),new b(3748377)];for(let r of e)t.add(r.path,r.radius,r.order===0?.007:r.radius*.29,[72,9,5,3][r.order],n[r.order],r.order===0);return t.build()}(t.branches),shell:ie(n,r)}}(n),preparationMs:performance.now()-r}}function ot(){let e=new Audio;e.loop=!0;let t=new AudioContext,n=t.createGain(),r=t.createMediaElementSource(e);r.connect(n).connect(t.destination),n.gain.value=0;let i=0,a=!1,o=.46,s=!1,c=``,l=0;function u(e){let r=t.currentTime;n.gain.cancelScheduledValues(r),n.gain.setTargetAtTime(e,r,.08)}return{async play(r,d){let f=++l;if(clearTimeout(i),a=r,r){d!==c&&(n.gain.cancelScheduledValues(t.currentTime),n.gain.value=0,e.src=d,c=d);try{await Promise.all([t.resume(),e.play()]),a&&!s&&l===f&&u(o)}catch(t){if(a&&!s&&l===f)throw a=!1,c=``,e.pause(),t}}else u(0),i=window.setTimeout(()=>e.pause(),500)},setVolume(e){o=e,a&&u(e)},dispose(){s=!0,clearTimeout(i),e.pause(),e.removeAttribute(`src`),e.load(),r.disconnect(),n.disconnect(),t.close()}}}var $=n(),st={settings:`M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z`,close:`M6 6l12 12M6 18 18 6`,play:`M7 4v16l13-8Z`,pause:`M8 5v14m8-14v14`,snow:`M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.34 7l17.32 10M3.6 10l4.1-.5L6.3 5M17.7 19l-1.4-4.5 4.1-.5M3.34 17 20.66 7M3.6 14l4.1.5L6.3 19M17.7 5l-1.4 4.5 4.1.5`,full:`M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5`,exit:`M8 4v5H3m18 0h-5V4m0 16v-5h5M3 15h5v5`,skip:`m5 5 10 7L5 19Zm13 0v14`,sound:`M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14`};function ct({name:e}){return $.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:$.jsx(`path`,{d:st[e]})})}var lt={gold:`暖金`,ice:`冰蓝`,rainbow:`彩虹`,breath:`呼吸灯`},ut={AUTO:`自动`,ULTRA:`极致`,HIGH:`高清`,PERFORMANCE:`流畅`};function dt({scene:e,enabled:t,fps:n}){let[r,i]=P.useState(0),[a,o]=P.useState(`gold`),[s,c]=P.useState(!0),[l,u]=P.useState(`AUTO`),[d,f]=P.useState(!1),[p,m]=P.useState(!1),[h,g]=P.useState(46),[_,v]=P.useState(!1),[y,b]=P.useState(``),x=P.useRef(null),S=P.useRef(null),C=P.useRef(null),w=()=>e.current.commands;P.useEffect(()=>{let e=()=>v(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,e),()=>{document.removeEventListener(`fullscreenchange`,e),x.current?.dispose(),x.current=null}},[]),P.useEffect(()=>{if(!y)return;let e=setTimeout(()=>b(``),3e3);return()=>clearTimeout(e)},[y]),P.useEffect(()=>{if(t||f(!1),!d)return;let e=e=>{!S.current?.contains(e.target)&&!e.target.closest?.(`.record`)&&(e.type===`pointerdown`&&e.target instanceof HTMLCanvasElement&&e.preventDefault(),f(!1))},n=e=>{e.key===`Escape`&&(f(!1),C.current?.focus())};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,n),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,n)}},[t,d]);async function T(e=r,t=!p){i(e),w().activity(),m(t);try{x.current??=ot(),x.current.setVolume(h/100),await x.current.play(t,V[e].file)}catch{m(!1),b(`音乐暂时无法播放`)}}function E(e,t,n){return Object.keys(e).map(r=>$.jsxs(`button`,{type:`button`,"aria-pressed":r===t,onClick:()=>n(r),children:[e===lt&&$.jsx(`i`,{className:`swatch `+r}),e[r]]},r))}return $.jsxs($.Fragment,{children:[$.jsxs(`div`,{className:`readout`,"aria-label":`渲染状态`,children:[$.jsx(`i`,{"aria-hidden":`true`}),$.jsx(`span`,{ref:n,children:`–`}),` FPS `,$.jsx(`b`,{}),l]}),$.jsxs(`button`,{type:`button`,className:`record`,"aria-label":`音乐`,"data-tool":`music`,title:p?`暂停音乐`:`播放音乐`,disabled:!t,"aria-pressed":p,onClick:()=>T(),children:[$.jsx(`i`,{}),$.jsx(ct,{name:p?`pause`:`play`})]}),$.jsxs(`aside`,{ref:S,inert:!t,onPointerDown:()=>w().activity(),children:[$.jsx(`button`,{type:`button`,className:`handle glass`,"aria-label":`场景设置`,title:`场景设置`,"aria-controls":`settings`,"aria-expanded":d,ref:C,onClick:()=>f(!d),children:$.jsx(ct,{name:d?`close`:`settings`})}),$.jsxs(`section`,{className:`sheet glass`,id:`settings`,"aria-label":`场景设置`,inert:!d,children:[$.jsx(`h2`,{children:`灯光模式`}),$.jsx(`div`,{className:`choices`,role:`group`,"aria-label":`选择灯光模式`,children:E(lt,a,e=>{o(e),w().mode(e),w().lights(!0)})}),$.jsx(`h2`,{children:`画质`}),$.jsx(`div`,{className:`choices`,role:`group`,"aria-label":`选择画质`,children:E(ut,l,e=>{u(e),w().setQuality(e)})}),$.jsx(`h2`,{children:`音乐列表`}),$.jsx(`div`,{role:`group`,className:`playlist`,"aria-label":`音乐列表`,children:V.map(({title:e},t)=>$.jsxs(`button`,{"aria-pressed":t===r,onClick:()=>T(t,t!==r||!p),children:[$.jsxs(`small`,{"aria-hidden":`true`,children:[`0`,t+1]}),e,$.jsx(ct,{name:p&&r===t?`pause`:`play`})]},e))}),$.jsxs(`label`,{className:`volume`,children:[$.jsx(ct,{name:`sound`}),$.jsx(`input`,{type:`range`,"aria-label":`音量`,min:`0`,max:`100`,value:h,onChange:e=>{let t=Number(e.target.value);g(t),x.current?.setVolume(t/100)}}),h,`%`]}),$.jsxs(`div`,{className:`extras`,children:[$.jsxs(`button`,{"aria-pressed":s,onClick:()=>{c(!s),w().snow(!s)},children:[$.jsx(ct,{name:`snow`}),`雪花`]}),document.fullscreenEnabled&&$.jsxs(`button`,{onClick:async function(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{b(`浏览器未允许全屏`)}},children:[$.jsx(ct,{name:_?`exit`:`full`}),_?`退出全屏`:`全屏`]})]})]})]}),$.jsxs(`footer`,{inert:!t,children:[$.jsxs(`div`,{className:`wish`,lang:`en`,children:[$.jsx(`i`,{}),`Merry Christmas for Candice`,$.jsx(`i`,{})]}),$.jsxs(`div`,{className:`hint`,children:[$.jsx(`span`,{children:`拖动旋转 · 滚轮缩放`}),$.jsx(`span`,{children:`单指旋转 · 双指缩放`}),` · 点灯切换明暗`]}),y&&$.jsx(`div`,{className:`notice`,role:`alert`,children:y})]})]})}function en({report:e,status:t}){let n=P.useRef(null),r=P.useRef(null),i=P.useRef(null),[a,o]=P.useState(`LOADING`);P.useEffect(()=>{let t=new AbortController,a=!0,s;return queueMicrotask(async()=>{if(a&&n.current)try{let c=n.current;if(!c.getContext(`webgl2`,{alpha:!0,antialias:I.antialias})){e(`unsupported`);return}let[l]=await Promise.all([at(c.clientWidth/Math.max(1,c.clientHeight),t.signal),document.fonts.load(`100px "Great Vibes"`).catch(()=>[])]);if(!a||!l)return;s=H(c,e=>{let t=rt(e,l,e=>{a&&o(e)},e=>c.parentElement?.style.setProperty(`--ui`,String(e)));r.current=t;let n=0,s=0,u=t.update;return t.update=(e,t=e)=>{u(e,t),t===0?(n=0,s=0):(n+=t,s++,n>=.65&&(i.current&&(i.current.textContent=String(Math.round(s/n))),n=s=0))},t},e)}catch(t){console.error(t),e(`error`)}}),()=>{a=!1,t.abort(),s?.dispose(),r.current=null}},[e]);let s=a===`INTERACTIVE`;return $.jsxs($.Fragment,{children:[$.jsx(`canvas`,{ref:n,"data-phase":a,tabIndex:s?0:-1,"aria-label":`三维圣诞树，方向键旋转和调整视角，加减键缩放，按 L 或点击装饰灯切换灯光`}),$.jsx(dt,{scene:r,enabled:s&&t===`ready`,fps:i}),!s&&$.jsxs(`button`,{className:`playback`,type:`button`,onClick:()=>r.current?.timeline.skip(),children:[$.jsx(ct,{name:`skip`}),`跳过动画`]})]})}var tn={starting:`正在初始化渲染器`,ready:`WebGL 2.0`,lost:`图形上下文丢失，等待恢复`,unsupported:`无法使用 WebGL 2，请检查浏览器硬件加速设置`,error:`渲染失败，请刷新后重试`};r.createRoot(document.getElementById(`root`)).render($.jsx(P.StrictMode,{children:$.jsx(function(){let[e,t]=P.useState(`starting`);return $.jsxs(`main`,{"data-status":e,children:[$.jsx(en,{report:t,status:e}),$.jsx(`header`,{lang:`en`,children:$.jsxs(`h1`,{children:[$.jsx(`small`,{children:`Christmas`}),`Eternal `,$.jsx(`em`,{children:`Glow`})]})}),e!==`ready`&&e!==`starting`&&$.jsx(`p`,{role:`status`,children:tn[e]})]})},{})}));
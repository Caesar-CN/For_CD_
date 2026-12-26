import{n as e,r as t,t as n}from"./react-Bw-NiJ2T.js";import{t as L}from"./three-webgl-C30AFvwP.js";import{$t as i,A as a,E as o,F as s,G as c,K as l,M as u,N as d,P as f,S as p,T as m,U as h,Wt as g,Y as _,a as v,an as y,bn as b,c as x,h as S,in as C,it as w,nn as T,o as E,r as D,rt as O,sn as k,tn as A,tt as j,u as M,ut as N,v as P,xn as ee,yn as F}from"./three-core-D6L067UM.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var I=t(),r=e(),R={camera:{fov:36,near:.1,far:100},maxPixelRatio:2,maxDeltaSeconds:.05,antialias:!0},z={seed:251226,height:4.55,radius:1.64,tiers:19,needleDensity:305,ballCount:94,lampCount:490,starY:4.89,starRadius:.39,lod:{far:.46,normal:.73,near:1},bloom:1,dust:440,glints:46,motes:320,sweepSeconds:16,light:{key:2.05,fill:.76,rim:3.4,environment:.86}},B={focusY:2.66,cameraY:1.95,distance:9.73,widthFit:6.38},V={rate:.75,turns:4,arms:3,condense:.93,point:1.7,draw:1.86,landing:4.12,gather:4.3,ignite:5.4,pullBack:5.72,end:6,sourceY:2.26,seed:1225,shellRatio:.9,starRatio:.025,quality:{ULTRA:{particles:42e3,glow:1,snow:830},HIGH:{particles:28e3,glow:.9,snow:540},PERFORMANCE:{particles:12e3,glow:.52,snow:270}}},H={idleDelay:8,idleSpeed:.058,dragScale:6.4,damping:13,minDistance:3.22,ground:.42,minPitch:-.36,maxPitch:.55,maxZoomOut:1.32,tapRadius:7},U={api:`https://keyvalue.immanuel.co/api/KeyVal`,app:`lsmoefen`,index:`winter-notes-index`,prefix:`winter-note-`,max:40},W=[{title:`Last Christmas`},{title:`This Christmas`},{title:`冬夜微光`,file:`audio/winter.mp3`},{title:`星雪圆舞曲`,file:`audio/waltz.mp3`},{title:`炉边爵士`,file:`audio/cocoa.mp3`}];function te(e,t,n){let r=e.getContext(`webgl2`,{alpha:!0,antialias:R.antialias});if(!r)return n(`unsupported`),{dispose(){}};let i=new L({canvas:e,context:r,alpha:!0});i.toneMapping=4,i.debug.onShaderError=(e,t,n,r)=>{throw Error([`Shader link failed`,e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)].join(`
`))};let a=new A,{fov:o,near:s,far:c}=R.camera,l=new j(o,e.clientWidth/(e.clientHeight||1),s,c),u,d=new URLSearchParams(location.search).has(`inspect`),f=!1,p=!1,m=0,h,g=!0,_=0,v=!1,y=new ResizeObserver(x);function b(){let e=Math.min(window.devicePixelRatio,R.maxPixelRatio);return u.pixelRatio?.(e)??e}function x(){if(f||p)return;let{clientWidth:t,clientHeight:n}=e;(v=t>0&&n>0)?(_=b(),i.setDrawingBufferSize(t,n,_),l.aspect=t/n,l.updateProjectionMatrix(),u.resize(l.aspect,e.height)):h=void 0}function S(e){if(!(f||p||document.hidden))try{if(_!==b()&&x(),v){g&&(u.beforeWarmup?.(),i.compile(a,l),i.render(a,l),u.afterWarmup?.());let t=h===void 0?0:(e-h)/1e3;h=g?void 0:e,u.update(Math.min(t,R.maxDeltaSeconds),t),i.render(a,l),g&&!i.getContext().isContextLost()&&(g=!1,n(`ready`))}m=requestAnimationFrame(S)}catch(e){console.error(e),E(),n(`error`)}}function C(){cancelAnimationFrame(m),h=void 0,f||document.hidden||p||(m=requestAnimationFrame(S))}function w(e){e.preventDefault(),p=!0,C(),n(`lost`)}function T(){p=!1,g=!0,x(),C()}function E(){f||(f=!0,cancelAnimationFrame(m),y.disconnect(),document.removeEventListener(`visibilitychange`,C),e.removeEventListener(`webglcontextlost`,w),e.removeEventListener(`webglcontextrestored`,T),d&&Reflect.deleteProperty(e,`inspection`),u?.dispose(),a.clear(),i.dispose())}try{return u=t({canvas:e,scene:a,camera:l}),x(),d&&Object.assign(e,{inspection:{content:u,camera:l,scene:a,renderer:i}}),y.observe(e),document.addEventListener(`visibilitychange`,C),e.addEventListener(`webglcontextlost`,w),e.addEventListener(`webglcontextrestored`,T),C(),{dispose:E}}catch(e){throw E(),e}}var G=[{scale:1,cap:2,dust:1,snow:1,detail:2,bloom:1,distant:!1},{scale:1,cap:2,dust:.6,snow:.74,detail:1,bloom:.92,distant:!1},{scale:.94,cap:1.75,dust:.42,snow:.58,detail:1,bloom:.85,distant:!1},{scale:.87,cap:1.5,dust:.32,snow:.5,detail:0,bloom:.76,distant:!0},{scale:.8,cap:1.25,dust:.22,snow:.4,detail:0,bloom:.65,distant:!0}],ne={...G[3],scale:1,snow:1},K={minEstimateHz:50,targetHz:90,window:120,checkMs:500,ignoreMs:100,settleMs:900,downRatio:1.06,upRatio:.84,downChecks:3,upChecks:10,coolDownMs:3500,coolUpMs:8e3,last:G.length-1},q=e=>h.clamp(e,0,1),re=`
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
  return .84 * (1. - y / (height + .8));
}
float revealThreshold(vec3 p) {
  float grain = fract(sin(dot(floor(p * 42.),vec3(3.749,7.43,2.13))) * 4758.54);
  return clamp(minimumReveal(p.y) + .16 * grain, .0001, .9999);
}
float emergence(vec3 p) {
  return reveal - revealThreshold(p);
}
`;function J(e,t,n=`plain`){let r=new _(t);return r.customProgramCacheKey=()=>`tree-`+n,r.onBeforeCompile=t=>{Object.assign(t.uniforms,e);let r=`varying vec3 localPoint; varying vec2 vCoord;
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
          float travel = fract(clock / ${z.sweepSeconds.toFixed(1)}) * 1.16 - .08;
          float delta = (vCoord.x - travel + vCoord.y * .0015);
          float gleam = exp(-delta*delta*4900.) * .32 + exp(-delta*delta*235000.) * .74;
          totalEmissiveRadiance += vec3(1.,.62,.21)*gleam*air*powerAt(localPoint.y);
        `:``}
        ${n===`star`?`
          float glow = exp(-16. * length(localPoint.xy - vec2(0., ${z.starY})));
          totalEmissiveRadiance *= intensity * star * (.73 + glow * 12.);
        `:``}
        ${n===`lamp`?`
          float core = max(0.,dot(normalize(vViewPosition),normalize(vNormal)));
          totalEmissiveRadiance = 3.8 * lampTint(localPoint, totalEmissiveRadiance/3.8, vec3(.074,.43,1.))
            * powerAt(localPoint.y)*(.13+core*core);
        `:``}
      `)},r}function Y(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}var X=Math.PI*2,ie=e=>new b(Math.sin(e),0,Math.cos(e));function Z(e,t){let n=t*(e.length-1),r=Math.min(Math.floor(n),e.length-2);return e[r].clone().lerp(e[r+1],n-r)}function ae({base:e,axis:t},n){let r=new Float32Array(20480),i=new Uint32Array(n);for(let n=0;n<i.length;n++){let a=n*3,o=e[a]+t[a],s=e[a+1]+t[a+1],c=e[a+2]+t[a+2],l=Math.floor((Math.atan2(o,c)/X+.5)*160)%160+160*Math.min(127,Math.max(0,Math.floor(s*118/z.height)));i[n]=l,r[l]=Math.max(r[l],Math.sqrt(o*o+c*c))}let a=0;for(let n=0;n<i.length;n++){let o=n*3,s=e[o]+t[o],c=e[o+2]+t[o+2];Math.sqrt(s*s+c*c)>=r[i[n]]-.054&&(i[a++]=n)}return i.slice(0,a)}var oe=class{positions=[];colors=[];indices=[];add(e,t,n,r,i,a=!1){let o=new b,s=new b(1,0,0),c=new b,l=this.positions.length/3;for(let u=0;u<e.length;u++){let d=e[u];o.subVectors(e[Math.min(u+1,e.length-1)],e[Math.max(u-1,0)]).normalize(),Math.abs(s.dot(o))>.999&&s.set(0,0,1),c.crossVectors(o,s).normalize(),s.crossVectors(c,o);let f=t+(n-t)*u/(e.length-1);for(let e=0;e<r;e++){let t=X*e/r,n=a?.5+.5*Math.sin(t*17+u*.07)*Math.cos(t*9-u*.13):1,o=f*Math.cos(t)*(.91+.09*n),p=f*Math.sin(t)*(.91+.09*n);this.positions.push(d.x+o*s.x+p*c.x,d.y+o*s.y+p*c.y,d.z+o*s.z+p*c.z),this.colors.push(i.r*n,i.g*n,i.b*n);let m=l+u*r+e,h=l+u*r+(e+1)%r;u&&this.indices.push(m-r,h-r,m,m,h-r,h)}}}build(){let e=new E;return e.setAttribute(`position`,new m(this.positions,3)),e.setAttribute(`color`,new m(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}},Q=new b(0,z.starY,0),se=new M(0xfed186),ce=new M(0xffffff);function le(e,t,n=!1){let r=[],i=[],a=Y(z.seed+51);if(n)for(let e=0;e<z.dust;e++){let e=ie(a()*X).multiplyScalar(2.5+4.4*a());r.push(e.x,.04+7*a(),e.z),i.push(.011+.041*a()**4+.23*a()**24,2,a())}else{for(let{center:t,size:n}of e.lamps)r.push(t.x,t.y,t.z),i.push(n*21,0,a());for(let t=0;t<z.glints&&e.lamps.length;t++){let t=e.lamps[Math.floor(a()*e.lamps.length)].point;r.push(t.x*1.08,t.y,t.z*1.08),i.push(.055+.036*a(),3,a())}r.push(Q.x,Q.y,Q.z),i.push(2.28,1,1)}let o=new O,s=new f;s.setIndex(o.index),s.setAttribute(`position`,o.attributes.position),s.setAttribute(`centerPoint`,new d(new Float32Array(r),3)),s.setAttribute(`info`,new d(new Float32Array(i),3)),s.instanceCount=i.length/3;let c=new l(s,new T({uniforms:{...t},vertexShader:re+`attribute vec3 centerPoint, info;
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
`,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1}));return c.frustumCulled=!1,c}function ue({scene:e,camera:t},n){let r=performance.now(),h=new a;h.name=`TreeRoot`;let g={detail:{value:2},haloQuality:{value:1},palette:{value:new ee(1,0,0,0)},intensity:{value:1},reveal:{value:1},lights:{value:1},star:{value:1},sky:{value:1},air:{value:1},bloom:{value:Number(z.bloom)},clock:{value:0},height:{value:z.height},backdrop:{value:0},backdropMap:{value:null}},_=n.tree,v=function(e,t,n,r){let{base:i,axis:a,wing:o,tint:s,total:c}=e,u=new b,p=new b,h=new b,g=new b,_=new f;_.setAttribute(`position`,new m([-1,0,0,1,0,0,0,1,0,0,0,.62],3)),_.setIndex([0,1,2,0,3,2,3,1,2]),_.setAttribute(`base`,new d(i,3)),_.setAttribute(`axis`,new d(a,3)),_.setAttribute(`wing`,new d(o,3)),_.setAttribute(`tint`,new d(s,4,!0));let v={value:1},y=new l(_,new T({side:2,uniforms:{...t,breadth:v},vertexShader:re+`attribute vec3 base, axis, wing;
attribute vec4 tint;
varying vec3 shade, point;
uniform float breadth;
void main() {
  // This whole blade is below the descending sweep, even allowing for the widest LOD.
  if (reveal < 1. && reveal < minimumReveal(base.y + max(0.,axis.y) + .012)) {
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
}\r
`,fragmentShader:re+`varying vec3 shade, point;
void main() {
  if (reveal < 1. && emergence(point) < 0.) discard;
  gl_FragColor = vec4(shade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`}));y.name=`Needles`,y.frustumCulled=!1;let x;function S(e){x=void 0,_.setDrawRange(e===`near`?3:0,e===`near`?6:3),_.instanceCount=Math.round(c*z.lod[e]),v.value=1/z.lod[e]**.84}return S(r),x=n,{mesh:y,setLOD:S,total:c,sample:function(t,n,r=!0){if(!Number.isSafeInteger(t)||t<0)throw RangeError(`Invalid sample count`);let s=Y(n);if(t&&!_.instanceCount)throw RangeError(`No needles in this LOD`);r&&(x??=ae(e,_.instanceCount));let c=new Float32Array(3*t),l=new Float32Array(3*t),d=new Uint32Array(t);for(let e=0;e<t;e++){let t,n;do t=r?x[Math.floor(s()*x.length)]:Math.floor(s()*_.instanceCount),u.fromArray(i,t*3),p.fromArray(a,t*3),h.fromArray(o,t*3),n=p.length()*h.length()/34e-5;while(s()>n);let f=Math.sqrt(s()),m=2*s()-1;if(u.addScaledVector(p,1-f).addScaledVector(h,v.value*f*m),g.crossVectors(p,h).normalize(),_.drawRange.start===3){let e=.62*h.length();u.addScaledVector(g,e*f*(1-Math.abs(m))),g.addScaledVector(h,Math.sign(m)*.62/h.length()).addScaledVector(p,e/p.lengthSq()).normalize()}u.toArray(c,e*3),g.toArray(l,e*3),d[e]=t}return{positions:c,normals:l,ids:d}},bytes:i.byteLength*3+s.byteLength}}(n.blades,g,n.shell,n.level),x=new l(n.wood,J(g,{vertexColors:!0,roughness:.91})),C=new a;x.name=`Wood`,C.name=`Spruce`,C.add(x,v.mesh);let w=function(e,t,n){let r=new oe,i=new c,a=new s(new S(.2,.25,.23,24),J(n,{color:0xffce74,metalness:.81,roughness:.29}),t.balls.length),o=new s(new S(.0038,.0038,1,7),J(n,{color:se,metalness:.8,roughness:.24}),t.balls.length),u=[];a.name=`Caps`,o.name=`Cords`,t.balls.forEach(({point:e,center:t,size:n},r)=>{let s=t.clone();s.y+=n*1.085,a.setMatrixAt(r,i.makeScale(n,n,n).setPosition(s)),o.setMatrixAt(r,i.makeScale(1,e.y-s.y,1).setPosition(s.lerp(e,.5)))}),e.add(a,o);let d=new y(1,48,32),f=[[J(n,{color:0xffc357,metalness:.96,roughness:.155}),0],[J(n,{color:0x9d101b,metalness:.69,roughness:.215},`etched`),1],[J(n,{color:0xffe6c0,metalness:.71,roughness:.32}),2],[J(n,{color:0xd59335,metalness:.88,roughness:.28},`etched`),3]];for(let[n,r]of f){let a=t.balls.filter((e,t)=>t%f.length===r),o=new s(d,n,a.length);a.forEach(({center:e,size:t},n)=>o.setMatrixAt(n,i.makeScale(t,t,t).setPosition(e))),o.name=`Baubles`+r,u.push(o),e.add(o)}let p=new s(new y(1,14,10),J(n,{color:6435859,emissive:0xff9620,emissiveIntensity:3.8},`lamp`),t.lamps.length);t.lamps.forEach(({center:e,point:t,size:n},a)=>{p.setMatrixAt(a,i.makeScale(n,n*1.19,n).setPosition(e)),r.add([t,e],n*.37,n*.28,5,se)}),e.add(p),function(e,t,n){let r=[],i=[],a=Array.from({length:10},(e,t)=>{let n=t*X/10;return new b(Math.sin(n),Math.cos(n),0).multiplyScalar(z.starRadius*(t%2?.445:1))});function o(e,t,n,a){for(let o of[e,t,n])r.push(o.x,o.y+z.starY,o.z),i.push(a.r,a.g,a.b)}for(let e of[-1,1]){let t=new b(0,0,.145*e),r=a.map(t=>new b(t.x,t.y,.014*e));for(let e=0;e<10;++e){let i=r[e],s=r[(e+1)%10];o(t,i,s,new M(e%2?0xffce65:0xb55b12)),o(i,s,a[e],se),o(s,a[(e+1)%10],a[e],se),n.add([i.clone().add(Q),s.clone().add(Q)],.006,.006,7,se),e%2||n.add([t.clone().add(Q),i.clone().add(Q)],.004,.002,6,ce)}}n.add([new b(0,z.height-.055,0),Q],.024,.017,16,se);let s=new E;s.setAttribute(`position`,new m(r,3)),s.setAttribute(`color`,new m(i,3)),s.computeVertexNormals();let c=new l(s,J(t,{vertexColors:!0,metalness:.76,roughness:.24,side:2,emissive:0xff9d20,emissiveIntensity:.34},`star`));c.name=`Finial`,e.add(c)}(e,n,r),function(e,t,n,r){if(!t.lamps.length)return;let i=[],a=[],o=[],s=[];for(let e=0;e<=28;e++){let n=3.95-e*.111,r=ie(e*.97+1.35).multiplyScalar(.19+z.radius*(1-n/z.height));r.y=n;let i=t.lamps[0].point;for(let{point:e}of t.lamps)e.distanceToSquared(r)<i.distanceToSquared(r)&&(i=e);s.push(i)}for(let e=1;e<s.length;e++){let n=s[e-1],c=s[e],l=[],u=[],d=n.distanceTo(c);for(let r=0;r<=32;r++){let f=r/32,p=4*f*(1-f),m=n.clone().lerp(c,f),h=new b(m.x,0,m.z).normalize();m.addScaledVector(h,p*(.053+.19*d)),m.y-=p*(.073+.15*d);let g=Math.sin((e+f)*4.35)*1.05,_=.018+e*5e-4;for(let e of t.balls){let t=m.clone().sub(e.center),n=t.length(),i=e.size+_+.008;n<i&&r!==0&&r!==32&&m.addScaledVector(t.normalize(),i-n)}let v=h.multiplyScalar(Math.sin(g)*_);v.y=Math.cos(g)*_;let y=m.clone().add(v),x=m.clone().sub(v);l.push(y),u.push(x);let S=i.length/3,C=(e-1+f)/(s.length-1);o.push(C,0,C,1),i.push(y.x,y.y,y.z,x.x,x.y,x.z),r&&a.push(S-2,S-1,S,S,S-1,S+1)}r.add(l,.0028,.0028,4,se),r.add(u,.0028,.0028,4,se)}let c=new E;c.setAttribute(`position`,new m(i,3)),c.setAttribute(`uv`,new m(o,2)),c.setIndex(a),c.computeVertexNormals(),e.add(new l(c,J(n,{color:0xb77a39,metalness:.68,roughness:.39,side:2},`ribbon`)))}(e,t,n,r),e.add(new l(r.build(),J(n,{vertexColors:!0,metalness:.8,roughness:.24})));let h=new b,g=new c;function _(e,t,n,r,a){i.makeScale(n,r,n).setPosition(0,a,0).premultiply(g),e.setMatrixAt(t,i),e.instanceMatrix.needsUpdate=!0}return(e,n)=>{let{point:r,center:i,size:s}=t.balls[e],c=r.y-i.y,l=c-s*1.085;h.set(r.x,0,r.z).normalize(),g.makeRotationAxis(h,n).setPosition(r),_(u[e%u.length],Math.floor(e/u.length),s,s,-c),_(a,e,s,s,-l),_(o,e,1,l,-l/2)}}(C,_,g);h.add(C);let A=le(_,g),j=le(_,g,!0),F=function(e){let t=[],n=[],r=Y(z.seed+97);for(let e=0;e<z.motes;e++){let e=.4+5*r(),i=.55+2.25*Math.sqrt(r())*(1-.28*e/5.4),a=ie(r()*X).multiplyScalar(i);t.push(a.x,e,a.z),n.push(.055+.09*r()**2,0,r())}let i=new O,a=new f;a.setIndex(i.index),a.setAttribute(`position`,i.attributes.position),a.setAttribute(`uv`,i.attributes.uv),a.setAttribute(`centerPoint`,new d(new Float32Array(t),3)),a.setAttribute(`info`,new d(new Float32Array(n),3)),a.instanceCount=z.motes;let o=new l(a,new T({uniforms:{...e},vertexShader:re+`attribute vec3 centerPoint, info;
varying vec2 uvMote;
varying vec3 glowTint;
varying float strength;
void main() {
  float seed = info.z;
  vec3 p = centerPoint;
  float t = clock;
  p.y = mod(p.y + t*(.06 + .12*seed), 5.5);
  float angle = t*(.10 + .22*fract(seed*7.13)) + seed*37.;
  float radius = length(p.xz);
  p.xz = vec2(cos(angle), sin(angle)) * radius;
  p.x += .16*sin(t*.7 + seed*19.);
  p.z += .16*cos(t*.63 + seed*27.);
  p.y += .12*sin(t*.85 + seed*11.);
  float life = smoothstep(0.,.5,p.y) * (1. - smoothstep(5.0,5.5,p.y));
  float twinkle = .35 + .65*pow(.5 + .5*sin(t*(1.3 + seed*2.7) + seed*61.), 2.);
  strength = air * bloom * life * twinkle;
  if (strength < .001) { gl_Position = vec4(2.,2.,2.,1.); return; }
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  mv.xy += position.xy * info.x;
  gl_Position = projectionMatrix * mv;
  uvMote = uv;
  glowTint = lampTint(p, vec3(1.,.66,.26), vec3(.58,.82,1.));
}
`,fragmentShader:`varying vec2 uvMote;
varying vec3 glowTint;
varying float strength;
void main() {
  vec2 q = uvMote*2. - 1.;
  float r = length(q);
  float r2 = dot(q, q);
  float glow = exp(-3.2*r2);
  float rays = exp(-abs(q.x)*26. - abs(q.y)*3.) + exp(-abs(q.y)*26. - abs(q.x)*3.);
  float light = glow*.45 + rays*exp(-2.6*r2)*.28 + exp(-r2*24.)*.35;
  light *= 1. - smoothstep(.7,1.,r);
  gl_FragColor = vec4(glowTint*light, strength);
}
`,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1}));return o.name=`Motes`,o.frustumCulled=!1,o}(g),I=function(e,t){let n=function(){let e=new Float32Array(524288),t=Y(z.seed+4);for(let t=0;t<256;t++){let n=t/256;for(let r=0;r<512;r++){let i=r/512*X,a=Math.max(0,Math.cos(i*5+.34))**23,o=.024+.39*n*n+.17*(1+Math.sin(3*i))*n,s=a*(n>.43&&n<.78?9:.32)+3.9*Math.exp(-1600*(n-.76)**2)+.68*Math.exp(-220*(n-.28)**2),c=(t*512+r)*4;e[c]=o*.78+s,e[c+1]=o+s*.88,e[c+2]=o*.94+s*.69,e[c+3]=1}}for(let n=0;n<155;n++){let n=Math.floor(t()*507)+2,r=Math.floor((.18+.6*t())*256);for(let t=-2;t<=2;t++)for(let i=-2;i<=2;i++){let a=38*Math.exp(-.55*(t*t+i*i)),o=((r+i)*512+n+t)*4;e[o]=a,e[o+1]=a*.53,e[o+2]=a*.13}}let n=new P(e,512,256,N,o);return n.mapping=303,n.needsUpdate=!0,n}();e.environment=n,e.environmentIntensity=z.light.environment;let r=new p(0xffe1b4,z.light.key);r.position.set(-4,6,4);let a=new p(0xabdad5,z.light.fill);a.position.set(5,3,2);let s=new p(0xffde99,z.light.rim);s.position.set(1,5,-4);let c=new u(0xfff0ce,3753522,.39),d=new l(new O(2,2),new T({uniforms:{...t},depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 ray;
      varying vec2 vUv;
      varying float screenAspect;
      void main(){
        vUv = position.xy*.5+.5;
        screenAspect = projectionMatrix[1][1] / projectionMatrix[0][0];
        ray = vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],(position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.) * mat3(viewMatrix);
        gl_Position = vec4(position.xy,1.,1.);
      }`,fragmentShader:re+`uniform sampler2D backdropMap;
uniform float backdrop;
varying vec3 ray;
varying vec2 vUv;
varying float screenAspect;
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
  vec3 col = (vec3(.004,.013,.036) + vec3(.036,.095,.155)*fog) * sky;
  col += vec3(.023,.017,.004) * exp(-70.*pow(abs(d.y-axis.y-.19),2.))*fog*sky;
  {
    // Cover-fit the photo and fade it in from the dark procedural sky.
    const float imageAspect = 4096.0/2320.0;
    vec2 uv = vUv;
    float s = screenAspect / imageAspect;
    if (s > 1.0) uv.y = (uv.y-.5)/s + .5;
    else uv.x = (uv.x-.5)*s + .5;
    // Keep the aurora behind the moving gold. Lift the exposure as the
    // needles replace the trails and leave a quiet area for the inscription.
    vec2 q = vUv-.5;
    float border = 1.-.66*smoothstep(.14,.49,dot(q,q));
    float center = smoothstep(0.,.39,abs(q.x)*min(screenAspect,1.25));
    float foot = smoothstep(.025,.34,vUv.y);
    float exposure = mix(.082,.46,reveal)*mix(.46,1.,center);
    vec3 landscape = texture2D(backdropMap,uv).rgb*vec3(.78,.93,1.08);
    landscape = landscape*exposure*border*mix(.08,1.,foot) + vec3(.002,.007,.017);
    // Echo the lock screen behind the title without competing with the ink.
    col = mix(col,landscape*sky,.52+.48*backdrop);
    if (backdrop < 1.) {
      vec2 grid = (vUv-.5)*vec2(screenAspect,1.)*13.;
      vec2 cell = floor(grid);
      float id = noise(cell);
      vec2 delta = fract(grid)-.2-.6*vec2(noise(cell+7.),noise(cell-5.));
      float dist = dot(delta,delta);
      float twinkle = .55+.45*cos(clock*3.+id*120.);
      float point = exp(-2900.*dist)+.09*exp(-140.*dist);
      col += vec3(.16,.125,.08)*point*twinkle*smoothstep(.72,1.,id)*(1.-backdrop);
    }
  }
  if (d.y < -.001 && reveal>0.) {
    vec3 p = cameraPosition - d * (cameraPosition.y/d.y);
    if(dot(p.xz,p.xz)<81.) {
      float radius = length(p.xz);
      float x = dot(p.xz,normalize(vec2(cameraPosition.z,-cameraPosition.x)));
      // Soft, camera-correct snow contact. Only the patch below the spruce
      // receives reflected lamp light, with no hard horizon against the photo.
      float grain = detail>0. ? noise(floor(p.xz * vec2(115.,280.))) : .5;
      float drift = radius + (grain-.5)*.08;
      float pool = 1.-smoothstep(.78,2.42,drift);
      float shadow = smoothstep(.12,1.16,drift);
      float glimmer = pow(abs(sin(x*8.+grain*.34)*cos(x*4.7)),4.);
      vec3 snow = mix(vec3(.004,.009,.018),vec3(.049,.104,.17),shadow);
      vec3 tint = lampTint(p,vec3(1.,.48,.12),vec3(.15,.57,1.));
      snow += tint * (.038+.07*glimmer)*shadow*lights*intensity;
      snow *= (.80+.11*grain)*sky;
      col = mix(col,snow,pool*.85*smoothstep(.65,1.,reveal));
    }
  }
  gl_FragColor = vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (dust-.5)*.011*sky;
}
`})),f=new k().load(new URL(`background.jpg`,document.baseURI).href);return f.colorSpace=i,t.backdropMap.value=f,d.frustumCulled=!1,d.renderOrder=-100,e.add(r,a,s,c,d),()=>{e.remove(r,a,s,c,d),d.geometry.dispose(),d.material.dispose(),e.environment=null,n.dispose(),f.dispose(),t.backdropMap.value=null}}(e,g);h.add(A,F),e.add(h,j);let L=new D;for(let e of _.branches)for(let t of e.path)L.expandByPoint(t);L.expandByScalar(.1),L.max.y=z.starY+z.starRadius;for(let{center:e,size:t}of _.balls)L.expandByPoint(e.clone().addScalar(t)),L.expandByPoint(e.clone().subScalar(t));let R=matchMedia(`(prefers-reduced-motion: reduce)`),V=n.preparationMs+performance.now()-r,H=n.level,U=`HIGH`,W=null,te=!1,G=new b;function ne(){te=!1,G.set(0,B.focusY,0);let e=Math.max(B.distance,B.widthFit/t.aspect);t.position.set(0,B.cameraY,e),t.lookAt(G),K()}function K(){let e=t.position.distanceTo(G)/t.zoom,n=W??(U===`ULTRA`?`near`:U===`PERFORMANCE`&&e>8?`far`:e<(H===`near`?6.7:6.1)?`near`:e>(H===`far`?11.5:12.3)?`far`:`normal`);n!==H&&(H=n,v.setLOD(H))}return{root:h,bounds:L,swing:w,attachments:_.balls,lamps:_.lamps,sampleBranch:function(e,t){let n=_.branches[e]?.path;if(!n)throw RangeError(`Unknown branch`);return Z(n,q(t))},branchInfo(e){let t=_.branches[e];if(!t)throw RangeError(`Unknown branch`);return{parent:t.parent,order:t.order,radius:t.radius}},sampleSurface:(e,t)=>v.sample(e,t),sampleNeedles:(e,t)=>v.sample(e,t,!1),setReveal(e){g.reveal.value=q(e)},palette:g.palette.value,setIntensity(e){g.intensity.value=q(e)},setLights(e){g.lights.value=q(e)},setStar(e){g.star.value=q(e)},setEnvironment(e){g.sky.value=q(e),g.air.value=q(e)},setAir(e){g.air.value=q(e)},setBackdrop(e){g.backdrop.value=q(e)},setClock(e){g.clock.value=e},get environment(){return g.air.value},beforeWarmup(){C.visible=A.visible=j.visible=!0},setBloom(e){g.bloom.value=q(e)},setQuality(e,t){U=t.distant?`PERFORMANCE`:e,g.detail.value=t.detail,g.haloQuality.value=t.bloom,j.geometry.instanceCount=Math.round(z.dust*t.dust),F.geometry.instanceCount=Math.round(z.motes*Math.max(.5,t.dust)),K()},setLOD(e){W=e,K()},setCamera:function(e,n){te=!0,t.position.copy(e),G.copy(n),t.lookAt(G),K()},frameTree:ne,stats(){return{generationMs:V,branches:_.branches.length,needles:v.total,visibleNeedles:v.mesh.geometry.instanceCount,needleBytes:v.bytes,balls:_.balls.length,lamps:_.lamps.length,level:H}},resize(){te||ne()},update(e){R.matches||(g.clock.value+=e),C.visible=g.reveal.value>0,A.visible=g.intensity.value>0&&g.bloom.value>0&&g.reveal.value>0&&(g.star.value>0||g.lights.value>0),j.visible=g.air.value>0,F.visible=g.air.value>0,K()},dispose(){I(),e.remove(h,j);let t=new Set,n=new Set;function r(e){e instanceof l&&(t.add(e.geometry),n.add(e.material),e instanceof s&&e.dispose())}h.traverse(r),r(j),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),h.clear()}}}function de(e,{scene:t},n){let r=V.quality.ULTRA,i=Y(V.seed+1),a=e=>{let t=new Float32Array(e);for(let n=0;n<e;n++)t[n]=i();return t},o={value:1},s={value:0},c={value:0},u={value:0},d={value:0},f={value:0},p={value:1},m={value:0},g={value:0},_=function(e,t){let n=Y(V.seed),r=Math.floor(t*V.shellRatio),i=new Float32Array(3*t);i.set(e.sampleSurface(r,V.seed).positions);let a=e.root.getObjectByName(`Finial`);if(!(a instanceof l))throw Error(`Finial geometry missing`);let o=a.geometry.getAttribute(`position`),s=new b,c=new b,u=new b,d=e.lamps.length?e.lamps:e.attachments;for(let a=r;a<t;a++)if(a<t*(1-V.starRatio)&&d.length){let t=d[Math.floor(n()*d.length)];e.sampleBranch(t.branch,.55+.45*n()).toArray(i,a*3)}else{let e=Math.floor(n()*o.count/9)*9,t=Math.sqrt(n()),r=n();s.fromBufferAttribute(o,e).multiplyScalar(1-t).addScaledVector(c.fromBufferAttribute(o,e+1),t*(1-r)).addScaledVector(u.fromBufferAttribute(o,e+2),t*r).toArray(i,a*3)}return i}(e,r.particles),y=function(e){let{starY:t}=z,n=t-.52,r=new Float32Array(33),i=Math.floor(e.length/3*V.shellRatio);for(let a=0;a<i*3;a+=3){let i=Math.round(h.clamp((t-e[a+1])/n,0,1)*32);r[i]=Math.max(r[i],Math.hypot(e[a],e[a+2]))}let a=e=>r[h.clamp(e,0,32)],o=Array.from(r,(e,t)=>(a(t-2)+2*a(t-1)+3*e+2*a(t+1)+a(t+2))/9+.055),s=2*Math.PI,c=V.arms;function l(e,r,i=0){let a=e*s*V.turns+i*s/c,l=e*32,u=Math.min(31,Math.floor(l)),d=h.lerp(o[u],o[u+1],l-u)*h.smoothstep(e,0,.095);return r.set(d*Math.sin(a),t-e*n,d*Math.cos(a))}let u=new Float32Array(e.length/3*4),d=new b;for(let r=0;r<e.length;r+=3){let i=h.clamp((t-e[r+1])/n,0,1),a=Math.atan2(e[r],e[r+2])/s,o=0,f=0,p=1/0;for(let e=0;e<c;e++){let t=a-e/c,n=(Math.round(i*V.turns-t)+t)/V.turns,r=Math.abs(n-i);r<p&&(p=r,o=e,f=n)}let m=h.clamp(h.lerp(i,f,.85),0,1),g=r/3*4;l(m,d,o).toArray(u,g),u[g+3]=m}return{at:l,starts:u}}(_),{title:S,glyphs:C,mask:D}=function(e,t,n,r){let i=document.createElement(`canvas`);i.width=2048,i.height=512;let a=i.getContext(`2d`);a.font=`256px "Great Vibes", Georgia, serif`;let o=`Merry  Christmas`,s=a.measureText(o),c=Math.min(1940/(s.actualBoundingBoxLeft+s.actualBoundingBoxRight),450/(s.actualBoundingBoxAscent+s.actualBoundingBoxDescent));a.translate(1024,256),a.scale(c,c),a.fillStyle=`white`,a.fillText(o,(s.actualBoundingBoxLeft-s.actualBoundingBoxRight)/2,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2);let u=a.getImageData(0,0,2048,512).data,d=[];for(let e=3;e<u.length;e+=4)u[e]>96&&d.push(e>>2);let f=Y(V.seed+3),p=new Float32Array(e*2);for(let t=0;t<e;t++){let e=d[Math.floor(f()*d.length)]??0;p[t*2]=(e%2048+.5)/2048-.5,p[t*2+1]=(.5-(Math.floor(e/2048)+.5)/512)*.25}let m=new x(i),h=new l(new O(1,.25),new T({transparent:!0,depthWrite:!1,toneMapped:!1,blending:2,uniforms:{fold:t,width:n,seconds:r,mask:{value:m}},vertexShader:`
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
        gold+=vec3(.12,.24,.32)*exp(-145.*sweep*sweep);
        gl_FragColor=vec4(gold,ink*(1.-fade)*(.28+.72*smoothstep(0.,.32,seconds)));
      }`}));return h.name=`Greeting`,h.position.y=V.sourceY,{title:h,glyphs:p,mask:m}}(r.particles,f,p,s),k={fold:f,width:p,cursor:m,pulse:g,apex:{value:z.starY},seconds:s,scale:o,reveal:c,height:{value:z.height},gain:{value:Number(r.glow)},sourceY:{value:V.sourceY},gather:{value:V.gather}},A={transparent:!0,depthWrite:!1,toneMapped:!1,blending:2},j=new E;j.setAttribute(`position`,new v(_,3)),j.setAttribute(`glyph`,new v(C,2)),j.setAttribute(`helixPoint`,new v(y.starts,4)),j.setAttribute(`seed`,new v(a(r.particles*4),4));let M=new Uint16Array(r.particles),N=0,P=Math.floor(r.particles*V.shellRatio),ee=Math.floor(r.particles*(1-V.starRatio));for(let e=0;e<M.length;e++){let t=(e%40+.5)/40;M[e]=t<V.shellRatio?N++:t<1-V.starRatio?P++:ee++}j.setIndex(new v(M,1));let F=new w(j,new T({...A,uniforms:k,vertexShader:re+`attribute vec4 seed;
attribute vec2 glyph;
attribute vec4 helixPoint;
uniform float seconds, fold, width, gather, sourceY, apex, cursor, scale, gain;
varying vec3 light;
varying float strength;

void main() {
  vec3 p;
  float life;
  if(fold < 1.) {
    float local=fold-.16*(1.-abs(glyph.x)*2.);
    float t=smoothstep(.045,.76+.08*seed.x,local);
    vec2 xy=glyph*width;
    float lift=sin(3.14159*t);
    xy*=1.-t;
    // Two curling streams carry the handwriting to the same apex.
    float roll=t*4.2+glyph.x*2.5+seed.w*.5;
    xy.y+=lift*(glyph.x*sin(roll)*1.26+(.29*seed.z-.145));
    xy.x+=lift*((seed.y-.5)*.38+glyph.x*cos(roll)*.64);
    float center=mix(sourceY,apex,smoothstep(.12,1.,fold));
    p=vec3(xy.x,center+xy.y,lift*(seed.w-.5)*.95);
    life=smoothstep(0.,.18,local)*(1.-smoothstep(.46,.98,t))*.52;
  } else {
    float edge=revealThreshold(position);
    float age=cursor-helixPoint.w;
    float drift=smoothstep(.01,.24,age);
    float gatherTime=smoothstep(gather-.18+.11*seed.w,gather+.045+.16*seed.y+.28*edge*seed.z,seconds);
    float travel=mix(drift*.39,1.,gatherTime);
    p=mix(helixPoint.xyz,position,travel);
    p+=sin(travel*3.14159)*vec3(seed.xy-.5,seed.z-.5)*.20;
    float wake=smoothstep(.002,.09,age)*(.037+.22*step(.89,seed.x));
    life=mix(wake,.72,smoothstep(gather-.24,gather+.21,seconds));
    life*=1.-smoothstep(-.025,.095,reveal-edge);
    life*=1.-smoothstep(.95,1.,reveal);
  }
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  light=mix(vec3(1.,.37,.056),vec3(1.,.86,.51),fract(seed.y*5.35));
  float twinkle=.79+.21*sin(9.*seconds + 47.*seed.x);
  strength=gain*life*twinkle*(.21+.70*seed.w)*mix(.5,1.,smoothstep(-1.45,.75,p.z));
  float size=2.25+2.55*seed.w+10.*pow(fract(seed.y*13.7),22.);
  gl_PointSize=max(1.25,scale*size*clamp(8.5/-mv.z,.4,1.65));
}
`,fragmentShader:`varying vec3 light;
varying float strength;
void main() {
  vec2 uv = 2.*gl_PointCoord-1.;
  float rr = dot(uv,uv);
  float halo = exp(-4.6*rr);
  float core = exp(-18.*rr);
  gl_FragColor = vec4(light * (halo*.45 + core*1.4),strength);
}
`}));F.name=`Gather`;let I=new O(3.35,3.35),L=new T({...A,uniforms:k,vertexShader:`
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
`}),H=Array.from({length:V.arms},(e,t)=>{let n=new l(I,L);return n.name=t===0?`FirstLight`:`FirstLight`+(t+1),n}),U=new E,W=4e3*V.arms,te=new Float32Array(W*3),G=new Float32Array(W),ne=new b;for(let e=0;e<W;e++){let t=Math.floor(e/4e3),n=e%4e3/3999;G[e]=n,y.at(n,ne,t).toArray(te,e*3)}U.setAttribute(`position`,new v(te,3)),U.setAttribute(`arrival`,new v(G,1)),U.setAttribute(`seed`,new v(a(W*4),4));let K=new w(U,new T({...A,uniforms:k,vertexShader:`attribute vec4 seed;
attribute float arrival;
uniform float seconds, cursor, scale, gain, gather;
varying vec3 light;
varying float strength;

void main() {
  float age=cursor-arrival;
  float fade=1.-smoothstep(gather,gather+.54,seconds);
  if(age<0. || fade<.001) {
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    return;
  }
  // Depth, focus and warmth separate the near and far arcs even before reveal.
  float front=.5+.5*position.z/max(.05,length(position.xz));
  float hot=exp(-age*30.);
  float flicker=.66+.34*sin(seed.y*70.+seconds*6.);
  // A tight filament surrounded by looser, slower sparks.
  float haze=pow(seed.z,2.);
  float spread=(.005+.115*haze)*smoothstep(0.,.052,age);
  vec3 p=position+spread*(vec3(seed.xy,seed.w)*2.-1.);
  p.y+=spread*sin(7.*seconds+seed.x*44.)*.54;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  light=mix(vec3(1.,.47,.095),vec3(1.,.89,.57),seed.w);
  strength=(.28+.22*hot)*fade*flicker*mix(.76,1.,gain)*(.64+.48*haze);
  strength*=mix(.25,1.24,front)*(.38+.62*smoothstep(0.,.22,arrival));
  light*=mix(vec3(.87,.62,.53),vec3(1.),front);
  gl_PointSize=max(2.6,scale*(3.2+seed.y*4.4)*(1.+hot*.8));
  gl_PointSize*=mix(.9,1.22,front);
}
`,fragmentShader:`varying vec3 light;
varying float strength;
void main() {
  vec2 uv = 2.*gl_PointCoord-1.;
  float rr = dot(uv,uv);
  float glow = exp(-2.6*rr) * (1.-smoothstep(.7,1.,rr));
  gl_FragColor = vec4(light*(glow+.85*exp(-18.*rr)), strength);
}
`}));K.name=`Stroke`,e.root.add(F,...H,S,K);let q=new E,J=a(r.snow*3);for(let e=0;e<J.length;e+=3)J[e]=(J[e]-.5)*19,J[e+1]=J[e+1]*7.8,J[e+2]=(J[e+2]-.5)*13;q.setAttribute(`position`,new v(J,3)),q.setAttribute(`drift`,new v(a(r.snow*3),3));let X=new w(q,new T({...A,uniforms:{scale:o,amount:u,seconds:d},vertexShader:`attribute vec3 drift;
uniform float seconds, scale, amount;
varying float brightness;
varying float depth;
void main() {
  vec3 p = position;
  float d = drift.z;                                     // depth: 0 far, 1 near
  float fall = (.09 + .40*drift.x) * (.72 + .55*d);      // near flakes fall a bit faster
  p.y = mod(p.y - seconds*fall, 7.8);
  // Horizontal sway plus a slow global gust for a more organic drift.
  float gust = .32*sin(seconds*.29) + .18*sin(seconds*.71 + 1.7);
  p.x += (.28 + .55*d)*sin(seconds*(.38+.28*d) + drift.y*39.)
       + .14*sin(seconds + drift.x*19.) + gust*drift.x;
  p.z += .16*sin(seconds*.41 + drift.y*23.);
  vec4 mv = modelViewMatrix * vec4(p,1.);
  float perspective = clamp(9./max(.1,-mv.z),.5,2.7);
  gl_Position = projectionMatrix * mv;
  float size = (1.6 + 5.5*drift.y*drift.y) * (.6 + 1.1*d); // near flakes larger
  gl_PointSize = max(1.5, scale*perspective*size);
  brightness = amount * (.16+.58*drift.x) * (.5+.85*d)
      * smoothstep(.2,1.,p.y) * (1.-smoothstep(6.8,7.8,p.y)) * smoothstep(.7,3.,-mv.z);
  depth = d;
}
`,fragmentShader:`
      varying float brightness;
      varying float depth;
      void main() {
        vec2 p = gl_PointCoord*2.-1.;
        float r = length(p);
        float a = atan(p.y, p.x);
        float arms = pow(abs(cos(3.0*a)), 6.0);
        float core = exp(-r*r*22.0);
        float body = exp(-r*r*4.4);
        float flare = arms * exp(-r*r*1.8);
        float crisp = body + .22*flare + .30*core;
        float soft = exp(-r*r*2.2);
        float shape = mix(crisp, soft, depth) * (1.-smoothstep(.78,1.,r));
        gl_FragColor = vec4(.90,.96,1., brightness * clamp(shape, 0., 1.));
      }`}));function ie(e,t=1){let n=V.quality[e];j.setDrawRange(0,n.particles),U.setDrawRange(0,W),q.setDrawRange(0,Math.round(n.snow*t)),k.gain.value=n.glow}X.name=`Snow`,t.add(X),ie(n);let Z=[...H,F,X,S,K];for(let e of Z)e.frustumCulled=!1;function ae(e){let t=h.smoothstep;f.value=h.clamp((e-V.condense)/(V.point-V.condense),0,1);let n=h.clamp((e-V.draw)/(V.landing-V.draw),0,1);m.value=n*.58+.42*t(n,0,1);let r=e>=V.draw;for(let n=0;n<V.arms;n++){let r=H[n];y.at(m.value,r.position,n),e<V.point&&(r.position.y=h.lerp(V.sourceY,z.starY,t(f.value,.12,1))),r.visible=!1}g.value=t(f.value,.68,1)*(1-t(e,V.landing,V.gather+.12)),S.visible=f.value<.38,g.value*=r?h.lerp(1/V.arms,.54,t(m.value,0,.11)):1;for(let e=0;e<(r?V.arms:1);e++)H[e].visible=g.value>0;K.visible=e>V.draw&&e<V.gather+.62,F.visible=e>V.condense&&e<V.point||e>V.draw&&e<V.ignite}return{setQuality:ie,get cursor(){return m.value},resize(e,t){p.value=Math.min(5.65,.88*e*Math.max(B.distance,B.widthFit/e)*.81*2*Math.tan(R.camera.fov*Math.PI/360)),o.value=Math.min(2.8,t/900)},warmup(){for(let e of Z)e.visible=!0},finishWarmup(){ae(s.value)},seek(e,t){s.value=e,c.value=t,ae(e),d.value=Math.max(0,e-V.pullBack)},updateSnow(t,n=1){u.value=e.environment*n,X.visible=u.value>0,d.value+=t},dispose(){D.dispose();for(let e of Z)e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}}}var{clamp:et,damp:tt}=h,nt=Math.PI*2;function rt({canvas:e,camera:t},n,r,i,a){let o=new AbortController,s={signal:o.signal},c=new Map,l=new b,u=new b(0,B.focusY,0),d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=!1,x=0,S=0,C=!1,w=1,T=1,E=1,D=0,O=()=>{v=0};function k(){for(let t of c.keys())e.hasPointerCapture(t)&&e.releasePointerCapture(t);c.clear(),_=0,O()}function A(e){h=et(h+e,-Math.log(H.maxZoomOut),Math.log(d/H.minDistance)),C=!0,O()}function j(t){let n=c.get(t.pointerId);if(n){if(c.delete(t.pointerId),(t.type!==`pointerup`||t.timeStamp-n.time>80)&&(_=0),!y&&t.type===`pointerup`&&r()&&Math.hypot(t.clientX-x,t.clientY-S)<H.tapRadius){let n=e.getBoundingClientRect();i(2*(t.clientX-n.left)/w-1,1-2*(t.clientY-n.top)/T,t.pointerType===`touch`)}y=!0,O()}}e.addEventListener(`pointerdown`,function(t){t.defaultPrevented||!r()||t.button!==0||c.size>=2||(e.setPointerCapture(t.pointerId),e.focus({preventScroll:!0}),c.set(t.pointerId,{x:t.clientX,y:t.clientY,time:t.timeStamp}),x=t.clientX,S=t.clientY,y=c.size>1,_=0,g=n.root.rotation.y,O())},s),e.addEventListener(`pointermove`,function(e){let t=c.get(e.pointerId);if(!t||!r())return;let n=e.clientX,i=e.clientY;if(!(!y&&Math.hypot(n-x,i-S)<H.tapRadius)){if(y=!0,c.size===2){for(let e of c.values())if(e!==t){let r=Math.max(8,Math.hypot(e.x-t.x,e.y-t.y));A(Math.log(Math.max(8,Math.hypot(e.x-n,e.y-i))/r))}}else{let r=(n-t.x)*H.dragScale/Math.min(w,T);g+=r,_=et(.55*_+.45*r*1e3/Math.max(8,e.timeStamp-t.time),-4,4),p=et(p+(i-t.y)*1.35/T,H.minPitch,H.maxPitch),C=!0}t.x=n,t.y=i,t.time=e.timeStamp,O()}},s);for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,j,s);return window.addEventListener(`blur`,k,s),document.addEventListener(`visibilitychange`,k,s),e.addEventListener(`webglcontextlost`,k,s),e.addEventListener(`wheel`,e=>{r()&&!e.ctrlKey&&(e.preventDefault(),A(-et(e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?T:1)*.00125,-.38,.38)))},{...s,passive:!1}),e.addEventListener(`keydown`,e=>{if(!(!r()||e.ctrlKey||e.altKey||e.metaKey)){switch(e.key){case`ArrowLeft`:g-=nt/16;break;case`ArrowRight`:g+=nt/16;break;case`ArrowUp`:p=Math.min(H.maxPitch,p+.08);break;case`ArrowDown`:p=Math.max(H.minPitch,p-.08);break;case`+`:case`=`:A(.15);break;case`-`:A(-.15);break;case`l`:case`L`:e.repeat||a();break;default:return}e.preventDefault(),O(),C=!0}},s),{reset:function(e=!1){k(),p=h=0;let t=n.root.rotation.y;g=t-Math.atan2(Math.sin(t),Math.cos(t)),C=!e,e&&(f=m=g=n.root.rotation.y=0)},resize:function(){w=e.clientWidth,T=e.clientHeight;let n=e.parentElement.querySelector(`footer`)?.getBoundingClientRect().top??T,r=Math.max(B.distance,B.widthFit/t.aspect);d=Math.hypot(r,B.cameraY-B.focusY);let i=e.parentElement.querySelector(`header`),a=w/T<.82?Math.max(i?.getBoundingClientRect().bottom??0,Math.min(80,T*.103)):0,o=Math.max(.35,(n-a)/T);E=Math.min(1.02,o*r/B.distance),D=(a+n-T*E)*.5,h=Math.min(h,Math.log(d/H.minDistance)),(f||m)&&(C=!0)},project:function(e){let n=1+(E-1)*e;t.setViewOffset(w*n,T*n,w*(n-1)*.5,-D*e,w,T)},activity:O,cancel:k,update(e,t){if(c.size||(v+=e,_=t?0:_*Math.exp(-6*e),g+=_*e,!t&&v>H.idleDelay&&(g+=H.idleSpeed*e*Math.min(1,v-H.idleDelay),C=!0)),!C)return;let r=n.root.rotation.y;n.root.rotation.y=t?g:tt(r,g,c.size?28:H.damping,e),f=t?p:tt(f,p,H.damping,e),m=t?h:tt(m,h,H.damping,e);let i=Math.max(H.minDistance,d*Math.exp(-m)),a=f+Math.asin((B.cameraY-B.focusY)/d);l.set(0,Math.max(H.ground,B.focusY+Math.sin(a)*i),Math.cos(a)*i),n.setCamera(l,u),!c.size&&v<H.idleDelay&&Math.abs(_)<1e-4&&Math.abs(g-n.root.rotation.y)+Math.abs(p-f)+Math.abs(h-m)<1e-5&&(C=!1,n.root.rotation.y=g,!h&&!p&&n.frameTree())},dispose(){k(),o.abort()}}}function it(e,t,n,r,i=`AUTO`){let a=ue(e,t),{camera:o}=e,s=matchMedia(`(prefers-reduced-motion: reduce)`),l=t.level,u=e=>e===`AUTO`?o.aspect<.8?`PERFORMANCE`:`HIGH`:e,d=u(i);a.setLOD(l);let f=function(e){let t=new Float64Array(e.window),n=new Float64Array(e.window),r=0,i=0,a=e.checkMs,o=e.settleMs,s=0,c=0,l=0,u=0,d=0,f=1/0,p=0,m=0,h=()=>Math.max(1e3/e.targetHz,f);function g(t=!1){r=i=c=l=0,a=e.checkMs,o=e.settleMs,t&&(u=0,s=0)}return{sample:function(_,v){if(!(_>0)||_>e.ignoreMs)return g(),!1;if(o>0)return o-=_,!1;if(t[r]=_,r=(r+1)%t.length,i=Math.min(i+1,t.length),s=Math.max(0,s-_),(a-=_)>0||i<t.length)return!1;a=e.checkMs,n.set(t),n.sort();let y=n[Math.floor(i*.1)];if(f=Math.min(f,1e3/e.minEstimateHz,y<=11.2?Math.min(y,1e3/e.targetHz):y),!v||s>0)return!1;let b=h(),x=0;for(let e=0;e<i;e++)x+=Math.min(n[e],n[i-3]);p=x/i,m=n[Math.floor(i*.95)];let S=p>b*e.downRatio||m>b*1.32,C=p<b*e.upRatio&&m<b,w=f>=1e3/e.targetHz&&m<=b*1.025&&p<=b*1.015;if(c=S?c+1:0,l=!S&&(C||w)?l+1:0,c>=e.downChecks&&u<e.last)u++,s=e.coolDownMs;else if(l>=e.upChecks&&u>0)u--,s=e.coolUpMs;else return!1;return d++,g(),!0},reset:g,get level(){return u},stats:()=>({level:u,changes:d,average:p,p95:m,targetHz:Number.isFinite(f)?1e3/h():null,cooldown:s})}}(K),p=G[0],_=de(a,e,d),v=new b,y=new b,{smoothstep:x,lerp:S}=h,D=-1,O=!0,k=!0,A=1,j=1,M=new ee(1,0,0,0),N=0,P=()=>{O=!O},I=function(e,t,n,r){let i=new g,a=new F,o=new c,s=new b,l=new b,u=new C(Q,z.starRadius),d=e.attachments.map(e=>new C(e.center,e.size*1.12)),f=e.lamps.map(e=>new C(e.point,.21)),p=new Map,h=Y(1212),_=new E,v=[];for(let e=0;e<80;e++){let e=h()*Math.PI*2,t=h()*2-1,n=Math.sqrt(1-t*t);v.push(n*Math.cos(e),t,n*Math.sin(e))}_.setAttribute(`position`,new m(v,3)),_.setAttribute(`seed`,new m(v.map(()=>h()),3));let y=Array.from({length:3},()=>{let t=new T({transparent:!0,blending:2,depthWrite:!1,toneMapped:!1,uniforms:{age:{value:1},reach:{value:1},scale:{value:1}},vertexShader:`uniform float age, reach, scale;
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
`}),n=new w(_,t);return n.name=`Sparks`,n.frustumCulled=!1,n.visible=!1,e.root.add(n),n}),x=0;function S(e,t){let n=y[x];x=(x+1)%y.length,n.position.copy(e),n.material.uniforms.age.value=0,n.material.uniforms.reach.value=t,n.visible=!0}function D(){for(let t of p.keys())e.swing(t,0);p.clear();for(let e of y)e.visible=!1}return{tap:function(c,m,h,g){e.root.updateMatrixWorld(),i.setFromCamera(a.set(c,m),t);let _=i.ray.applyMatrix4(o.copy(e.root.matrixWorld).invert());if(_.intersectSphere(u,s)){S(s,h?.12:.94);return}let v=-1,y=1/0;for(let e=0;e<d.length;e++){if(!_.intersectSphere(d[e],s))continue;let t=s.distanceTo(_.origin);t<y&&(y=t,v=e)}let b=1/0;for(let e of f){if(!_.intersectSphere(e,s))continue;let t=s.distanceTo(_.origin);t<b&&(b=t,l.copy(s))}let x=n.clientWidth,C=n.clientHeight,w=g?12:6,T=!1;for(let n of e.lamps){let r=_.origin.distanceTo(n.center);if(r>b+.47||r>y+.06||(s.copy(n.center).applyMatrix4(e.root.matrixWorld).project(t),s.z<-1||s.z>1))continue;let i=Math.hypot((s.x-c)*x,(s.y-m)*C)*.5;i<w&&(w=i,T=!0)}T&&(v<0||y>b+.25||w<3)?r():v>=0&&y<b+.25?h?S(d[v].center,.16):p.set(v,0):b<1/0&&S(l,h?.1:.3)},clear:D,resize(e){for(let t of y)t.material.uniforms.scale.value=Math.min(2.5,e/800)},warmup(){for(let e of y)e.visible=!0},update(t){if(p.size)for(let[n,r]of p){let i=r+t;if(i>=2.6)p.delete(n),e.swing(n,0);else{p.set(n,i);let t=e.attachments[n].size+.08;e.swing(n,.36*Math.sin(Math.sqrt(9.81/t)*i)*Math.exp(-1.92*i))}}for(let e of y)if(e.visible){let n=e.material.uniforms.age;n.value+=t,n.value>=1&&(e.visible=!1)}},dispose(){D(),_.dispose();for(let e of y)e.removeFromParent(),e.material.dispose()}}}(a,o,e.canvas,P),L=rt(e,a,()=>U.phase===`INTERACTIVE`&&!U.paused&&e.canvas.parentElement?.dataset.status===`ready`,(e,t,n)=>I.tap(e,t,s.matches,n),P);function R(){let e=u(i);p=i===`AUTO`?G[f.level]:i===`PERFORMANCE`?ne:G[0],_.setQuality(e,p.snow),a.setQuality(e,p)}R();let H={setQuality:function(e){i=e,f.reset(!0),R(),L.activity()},activity:L.activity,reset:()=>L.reset(),lights(e){O=e},snow(e){k=e},mode(e){M.set(+(e===`gold`),+(e===`ice`),+(e===`rainbow`),+(e===`breath`))}},U=function(e,t,n){let r=V.end/V.rate,i=`LOADING`,a=n.matches?r:0,o=!1;function s(e){i!==e&&(i=e,t(i))}function c(t,n=!1){if(i===`DISPOSED`||!Number.isFinite(t)||(a=Math.max(0,Math.min(t,r)),i===`LOADING`&&!n))return;let o=a*V.rate;e(o),s(a===r?`INTERACTIVE`:o<V.gather?`INTRO`:`TRANSITION`)}function l(){i!==`INTERACTIVE`&&i!==`DISPOSED`&&(o=!1,c(r))}function u(){n.matches&&l()}return n.addEventListener(`change`,u),{get phase(){return i},get elapsed(){return a},get paused(){return o},update(e){i===`LOADING`?c(a,!0):o||i!==`INTRO`&&i!==`TRANSITION`||c(a+Math.max(0,e))},skip:l,replay(){i!==`DISPOSED`&&(o=!1,c(0))},pause(){i!==`DISPOSED`&&(o=!0)},resume(){i!==`DISPOSED`&&(o=!1)},restore(e){c(e)},dispose(){n.removeEventListener(`change`,u),s(`DISPOSED`)}}}(function(e){e<V.end&&(a.palette.copy(M),j=+O,a.setIntensity(j)),L.project(x(e,V.gather,V.end));let t=x(e,V.condense+.1,V.point),n=x(e,V.pullBack,V.end),i=x(e,V.pullBack,V.end-.03),s=Math.max(B.distance,B.widthFit/o.aspect),c=x(e,V.gather,V.ignite);if(a.setReveal(c),a.setStar(x(e,V.ignite,V.ignite+.16)),a.setLights(x(e,V.ignite+.07,V.pullBack)),a.setEnvironment(.093+.4*t+.33*c+.177*n),a.setAir(i),a.setClock(e),_.seek(e,c),a.setBackdrop(_.cursor),D!==i&&(D=i,r(i)),e<V.end){a.setLOD(l);let r=S(.81,.97,t),i=s*S(S(r,.985,x(1-o.aspect,.28,.5)),1,n),c=t*(1-x(e,V.landing,V.ignite));v.set(0,S(V.sourceY,B.cameraY,t)+c*2.1,i),y.set(0,S(S(V.sourceY,2.57,t),B.focusY,n),0),a.setCamera(v,y)}else a.frameTree(),a.setLOD(null)},e=>{(e===`INTRO`||e===`TRANSITION`)&&(L.reset(!0),I.clear()),n(e)},s);return{...a,timeline:U,commands:H,qualityStats:()=>({mode:i,preset:u(i),budget:p,...f.stats()}),pixelRatio:e=>Math.min(e*p.scale,p.cap),get environment(){return a.environment},beforeWarmup(){a.beforeWarmup(),_.warmup(),I.warmup()},afterWarmup(){_.finishWarmup(),I.update(0)},resize(e,t){f.reset(),i===`AUTO`&&R(),L.resize(),I.resize(t),_.resize(e,t),U.phase===`INTERACTIVE`||U.phase===`LOADING`?(a.resize(),U.phase===`INTERACTIVE`&&L.project(1)):U.restore(U.elapsed)},update(e,t=e){let n=U.phase===`INTERACTIVE`&&!U.paused&&!s.matches;if(i===`AUTO`&&!U.paused&&f.sample(t*1e3,U.phase===`INTERACTIVE`)&&R(),U.update(t),U.phase===`INTERACTIVE`&&!U.paused){L.update(e,s.matches),I.update(e),n&&(N+=e);let t=s.matches?1:1-Math.exp(-8*e);a.palette.lerp(M,t),j+=(+O-j)*t,A+=(+k-A)*t,Math.abs(+k-A)<.001&&(A=+k),Math.abs(+O-j)<.001&&(j=+O);let r=s.matches?1:.56+.44*Math.cos(N*1.68);a.setIntensity(j*(1-(1-r)*a.palette.w))}a.update(n?e:0),_.updateSnow(n?e:0,A)},dispose(){I.dispose(),L.dispose(),U.dispose(),_.dispose(),a.dispose()}}}function at({buffers:e,balls:t,lamps:n,level:r}){let i=[],a=e.paths,o=0;for(;o<a.length;){let e=a[o++],t=a[o++],n=a[o++],r=a[o++],s=[];for(let e=0;e<r;e++)s.push(new b().fromArray(a,o)),o+=3;i.push({id:i.length,parent:e,order:t,radius:n,path:s})}function s(e){return{...e,point:new b().copy(e.point),center:new b().copy(e.center)}}let c=new E;for(let t of[`position`,`normal`,`color`])c.setAttribute(t,new v(e[t],3));c.setIndex(new v(e.index,1));let{base:l,axis:u,wing:d,tint:f}=e;return{tree:{branches:i,balls:t.map(s),lamps:n.map(s)},blades:{base:l,axis:u,wing:d,tint:f,total:l.length/3},wood:c,shell:e.shell,level:r}}async function ot(e,t){let n=e<.52?`far`:`normal`,r=performance.now(),i,a=()=>{},o=null,s=0;try{let e=new Worker(new URL(new URL(`model.worker-uN45bSgz.js`,import.meta.url).href,``+import.meta.url),{type:`module`});i=e,o=await new Promise(r=>{a=()=>r(null),t.addEventListener(`abort`,a,{once:!0}),s=window.setTimeout(a,15e3),e.onmessage=e=>r(e.data),e.onmessageerror=a,e.onerror=e=>{e.preventDefault(),a()},e.postMessage(n)})}catch{}finally{clearTimeout(s),i?.terminate(),t.removeEventListener(`abort`,a)}return t.aborted?null:{...o?at(o):function(e){let t=function(e){let t=Y(e),n=()=>t()-.5,r=[],i=[],a=Array.from({length:65},(e,t)=>{let n=t/64;return new b(.026*Math.sin(n*X),z.height*n,.019*Math.sin(n*X*2))});r.push({id:0,parent:-1,path:a,radius:.105,order:0});function o(e,t,a,o,s,c,l){let u=l===1?12:l===2?5:2,d=n()*o*.28,f=Array.from({length:u+1},(e,n)=>{let r=n/u,i=4*r*(1-r),l=t.clone().addScaledVector(ie(a),r*o);return l.addScaledVector(ie(a+Math.PI/2),d*i),l.y+=s*r-c*i,l}),p=l===1?.009+o*.013:l===2?.005:.0019,m={id:r.length,parent:e,path:f,radius:p,order:l};return r.push(m),l<3&&i.push(m),m}for(let e=0;e<z.tiers;e++){let r=e/z.tiers,i=Math.round(15-10*r+n()*3),s=e*2.4+n();for(let e=0;e<i;e++){let c=s+(e+.44*n())*X/i,l=Z(a,.164+r*.79+.026*n()),u=z.radius*(1-r)**.83*(.91+n()*.24),d=o(0,l,c,u,-.19+r*.44+n()*.25,.11+t()*.12,1),f=Math.round(8+u*8);for(let e=0;e<f;e++){let i=.13+.84*(e+.6*t())/f,a=c+(e%2?-1:1)*(.55+t()*.63),s=(.09+.29*u)*(1-.62*i)*(.73+t()*.54),l=o(d.id,Z(d.path,i),a,s,.035+n()*.18+.112*r,s*(.08+.21*t()),2),p=Math.round(3+15*s);for(let e=0;e<p;e++){let i=.1+.85*(e+t())/p,c=a+(e%2?-1:1)*(.52+t()*.65);o(l.id,Z(l.path,i),c,(.05+.35*s)*(.6+t()*.65),.045+n()*.14+.038*r,.011,3)}}}}for(let e=0;e<30;e++){let t=e/30;o(0,Z(a,.898+.09*t),e*2.4,.155-.12*t,.12,.016,2)}let s=function(e){let t=new Map,n=(e,t,n)=>e*65536+t*256+n,r=e=>Math.floor(e*5);for(let i of e)for(let e=1;e<i.path.length;e++){let a=i.path[e-1],o=i.path[e],s=o.clone().sub(a),c=i.radius*(1-.71*(e-1)/(i.path.length-1)),l={a,axis:s,radius:c,invLengthSq:1/s.lengthSq()};for(let e=r(Math.min(a.x,o.x)-c);e<=r(Math.max(a.x,o.x)+c);e++)for(let i=r(Math.min(a.y,o.y)-c);i<=r(Math.max(a.y,o.y)+c);i++)for(let s=r(Math.min(a.z,o.z)-c);s<=r(Math.max(a.z,o.z)+c);s++){let r=n(e,i,s);t.has(r)||t.set(r,[]),t.get(r).push(l)}}let i=new b;return(e,a)=>{for(let o=r(e.x-a);o<=r(e.x+a);o++)for(let s=r(e.y-a);s<=r(e.y+a);s++)for(let c=r(e.z-a);c<=r(e.z+a);c++){let r=t.get(n(o,s,c));if(r)for(let t of r){i.subVectors(e,t.a);let n=Math.min(1,Math.max(0,i.dot(t.axis)*t.invLengthSq));if(i.addScaledVector(t.axis,-n).lengthSq()<(a+t.radius)**2)return!0}}return!1}}(r),c=Y(e+231),l=[],u=[],d=i.map(e=>{let t=e.path.at(-1),n=Math.hypot(t.x,t.z);return{point:t,branch:e.id,score:n/(.05+z.radius*Math.max(.02,1-t.y/z.height)**.86)+c()*.34}}).sort((e,t)=>t.score-e.score);for(let{point:e,branch:t}of d){if(l.length>=z.ballCount)break;let n=e.clone().addScaledVector(new b(e.x,0,e.z).normalize(),.079),i=(.067+c()*.063)*(1-.45*n.y/z.height),a=n.clone();a.y-=i+.052+c()*.055,a.y<.36||a.y>4.14||l.some(e=>e.center.distanceTo(a)<i+e.size+.172)||s(a,i+.009)||(r[t].path.push(n),l.push({point:n,branch:t,center:a,size:i}))}let f=r.filter(e=>e.order>=2).map(e=>{let t=e.path.at(-1),n=Math.hypot(t.x,t.z),r=.11+z.radius*Math.max(.01,1-t.y/z.height)**.88;return{point:t,branch:e.id,score:n/r+.28*c()}}).sort((e,t)=>t.score-e.score);for(let{point:e,branch:t}of f){if(u.length>=z.lampCount)break;if(e.y>z.height||l.some(t=>t.center.distanceTo(e)<t.size+.045)||u.some(t=>t.center.distanceTo(e)<.142))continue;let n=e.clone().addScaledVector(new b(e.x,.75,e.z).normalize(),.029);u.push({point:e,branch:t,center:n,size:.011+c()*.009})}return{branches:r,balls:l,lamps:u}}(z.seed),n=function(e){let t=Y(z.seed+2),n=e.branches.map(e=>{if(!e.order)return 0;let n=0;for(let t=1;t<e.path.length;t++)n+=e.path[t].distanceTo(e.path[t-1]);return Math.ceil(n*z.needleDensity*(.68+.54*t())*(e.order===1?.24:1))}),r=n.reduce((e,t)=>e+t,0),i=new Float32Array(3*r),a=new Float32Array(3*r),o=new Float32Array(3*r),s=new Uint8Array(4*r),c=new b,l=new b,u=new b,d=new b,f=new b,p=new b,m=new b(0,1,0),h=new Uint32Array(r);for(let e=0;e<r;e++)h[e]=e;for(let e=r-1;e>0;--e){let n=Math.floor(t()*(e+1)),r=h[e];h[e]=h[n],h[n]=r}let g=Math.round(r*z.lod.far),_=Math.round(r*z.lod.normal),v=0,y=g,x=_,S=0;for(let r of e.branches){if(!r.order)continue;let C=n[r.id],w=Z(r.path,.6),T=e.lamps[0]?.center??new b(0,-100,0);for(let t of e.lamps)w.distanceToSquared(t.center)<w.distanceToSquared(T)&&(T=t.center);let E=q(Math.hypot(w.x,w.z)/(.115+z.radius*(1-w.y/z.height))),D=r.path[0],O=r.path.at(-1),k=Math.max(w.distanceTo(D),w.distanceTo(O))+.11,A=e.balls.filter(e=>w.distanceToSquared(e.center)<(e.size+k)**2),j=t()*.55,M=t()*X,N=-1;for(let e=0;e<C;e++){let n=h[S++],b=n<g?v++:n<_?y++:x++,w=(e+t())/C,D=w*(r.path.length-1),O=Math.floor(D);c.lerpVectors(r.path[O],r.path[O+1],D-O),O!==N&&(N=O,l.subVectors(r.path[O+1],r.path[O]).normalize(),u.crossVectors(l,m).normalize(),d.crossVectors(u,l));let k=M+e*2.4+t()*.48;f.copy(u).multiplyScalar(Math.cos(k)).addScaledVector(d,Math.sin(k)),f.addScaledVector(l,.28+.85*t()+w*w*.66),f.y+=.26,f.normalize(),p.crossVectors(l,f).normalize().multiplyScalar(.002+.0016*t());let P=(.037+.047*t())*(1.12-.27*w);for(let e of A){let t=c.distanceTo(e.center)-e.size-.005;t<P&&(P=Math.max(.003,t))}c.toArray(i,b*3),f.multiplyScalar(P).toArray(a,b*3),p.toArray(o,b*3),s[b*4]=255*(j+.33*t()+.11*w),s[b*4+1]=255*q((.23+.77*E**1.9)*(.42+.55*t()+.21*w)),s[b*4+2]=255*(.36+.64*t())*Math.exp(-c.distanceToSquared(T)*127)}}return{base:i,axis:a,wing:o,tint:s,total:r}}(t),r=Math.round(n.total*z.lod[e]);return{tree:t,blades:n,level:e,wood:function(e){let t=new oe,n=[new M(8409655),new M(5847333),new M(4337437),new M(3748377)];for(let r of e)t.add(r.path,r.radius,r.order===0?.007:r.radius*.29,[72,9,5,3][r.order],n[r.order],r.order===0);return t.build()}(t.branches),shell:ae(n,r)}}(n),preparationMs:performance.now()-r}}function st(){let e=new Audio;e.loop=!0;let t=new AudioContext,n=t.createGain(),r=t.createMediaElementSource(e);r.connect(n).connect(t.destination),n.gain.value=0;let i=0,a=!1,o=.46,s=!1,c=``,l=0;function u(e){let r=t.currentTime;n.gain.cancelScheduledValues(r),n.gain.setTargetAtTime(e,r,.08)}return{async play(r,d){let f=++l;if(clearTimeout(i),a=r,r){d!==c&&(n.gain.cancelScheduledValues(t.currentTime),n.gain.value=0,e.src=d,c=d);try{await Promise.all([t.resume(),e.play()]),a&&!s&&l===f&&u(o)}catch(t){if(a&&!s&&l===f)throw a=!1,c=``,e.pause(),t}}else u(0),i=window.setTimeout(()=>e.pause(),500)},setVolume(e){o=e,a&&u(e)},dispose(){s=!0,clearTimeout(i),e.pause(),e.removeAttribute(`src`),e.load(),r.disconnect(),n.disconnect(),t.close()}}}var ct=new TextEncoder,lt=new TextDecoder;function ut(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=t+`=`.repeat((4-t.length%4)%4),r=atob(n),i=Uint8Array.from(r,e=>e.charCodeAt(0));return lt.decode(i)}async function dt(e){let t=await fetch(`${U.api}/GetValue/${U.app}/${e}`,{cache:`no-store`});if(!t.ok)throw Error(`guestbook read ${t.status}`);let n=(await t.text()).trim();if(!n)return``;try{return String(JSON.parse(n)??``)}catch{return n.replace(/^"|"$/g,``)}}async function en(e,t){let n=await fetch(`${U.api}/UpdateValue/${U.app}/${e}/${encodeURIComponent(function(e){let t=``;for(let n of ct.encode(e))t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}(t))}`,{method:`POST`});if(!n.ok)throw Error(`guestbook write ${n.status}`)}async function tn(){let e=await dt(U.index);if(!e)return[];let t=[];try{t=JSON.parse(ut(e))}catch{return[]}return Array.isArray(t)?(await Promise.all(t.slice(0,U.max).map(async e=>{if(typeof e!=`string`||!e)return null;try{let t=await dt(U.prefix+e);if(!t)return null;let n=JSON.parse(ut(t));return!n||typeof n.text!=`string`||typeof n.at!=`number`?null:{text:n.text.slice(0,120),at:n.at}}catch{return null}}))).filter(e=>e!==null):[]}async function nn(e){let t=e.trim().slice(0,120);if(!t)return;let n=Date.now().toString(36)+Math.random().toString(36).slice(2,8);await en(U.prefix+n,JSON.stringify({text:t,at:Date.now()}));let r=await dt(U.index),i=[];if(r)try{let e=JSON.parse(ut(r));Array.isArray(e)&&(i=e.filter(e=>typeof e==`string`))}catch{i=[]}let a=[n,...i.filter(e=>e!==n)].slice(0,U.max);await en(U.index,JSON.stringify(a))}var $=n(),rn={settings:`M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z`,close:`M6 6l12 12M6 18 18 6`,play:`M7 4v16l13-8Z`,pause:`M8 5v14m8-14v14`,snow:`M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.34 7l17.32 10M3.6 10l4.1-.5L6.3 5M17.7 19l-1.4-4.5 4.1-.5M3.34 17 20.66 7M3.6 14l4.1.5L6.3 19M17.7 5l-1.4 4.5 4.1.5`,full:`M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5`,exit:`M8 4v5H3m18 0h-5V4m0 16v-5h5M3 15h5v5`,skip:`m5 5 10 7L5 19Zm13 0v14`,sound:`M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14`};function an({name:e}){return $.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:$.jsx(`path`,{d:rn[e]})})}var on={gold:`暖金`,ice:`冰蓝`,rainbow:`彩虹`,breath:`呼吸灯`},sn={AUTO:`自动`,ULTRA:`极致`,HIGH:`高清`,PERFORMANCE:`流畅`},cn=`christmas-board-cache`;function ln({scene:e,enabled:t}){let[n,r]=I.useState(3),[i,a]=I.useState({}),o=I.useRef(new Map),s=I.useRef(null),c=I.useRef(0),[l,u]=I.useState(`gold`),[d,f]=I.useState(!0),[p,m]=I.useState(`AUTO`),[h,g]=I.useState(!1),[_,v]=I.useState(!1),[y,b]=I.useState(46),[x,S]=I.useState(!1),[C,w]=I.useState(``),[T,E]=I.useState(()=>{try{let e=localStorage.getItem(cn);return e?JSON.parse(e):[]}catch{return[]}}),[D,O]=I.useState(``),[k,A]=I.useState(`loading`),[j,M]=I.useState(!1),N=I.useRef(null),P=I.useRef(null),ee=I.useRef(null),F=()=>e.current.commands;async function L(e=!0){e&&A(`loading`);try{let e=await tn();E(e),A(`ready`);try{localStorage.setItem(cn,JSON.stringify(e))}catch{}}catch{A(`error`)}}I.useEffect(()=>{if(!h)return;L();let e=window.setInterval(()=>void L(!1),15e3);return()=>window.clearInterval(e)},[h]),I.useEffect(()=>{let e=o.current,t=()=>S(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,t),()=>{document.removeEventListener(`fullscreenchange`,t),N.current?.dispose(),N.current=null;for(let t of e.values())URL.revokeObjectURL(t);e.clear()}},[]),I.useEffect(()=>{if(!C)return;let e=setTimeout(()=>w(``),3e3);return()=>clearTimeout(e)},[C]),I.useEffect(()=>{if(t||g(!1),!h)return;let e=e=>{!P.current?.contains(e.target)&&!e.target.closest?.(`.record`)&&(e.type===`pointerdown`&&e.target instanceof HTMLCanvasElement&&e.preventDefault(),g(!1))},n=e=>{e.key===`Escape`&&(g(!1),ee.current?.focus())};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,n),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,n)}},[t,h]);let R=e=>W[e].file??i[e];function z(e){c.current=e,s.current?.click()}async function B(e=n,t=!_,i=R(e)){if(!i)g(!0);else{r(e),F().activity(),v(t);try{N.current??=st(),N.current.setVolume(y/100),await N.current.play(t,i)}catch{v(!1),w(`音乐暂时无法播放，请检查文件格式`)}}}function V(e){R(e)?B(e,e!==n||!_):z(e)}function H(e,t,n){return Object.keys(e).map(r=>$.jsxs(`button`,{type:`button`,"aria-pressed":r===t,onClick:()=>n(r),children:[e===on&&$.jsx(`i`,{className:`swatch `+r}),e[r]]},r))}return $.jsxs($.Fragment,{children:[$.jsx(`input`,{ref:s,type:`file`,hidden:!0,accept:`audio/*,.mp3,.m4a,.ogg,.aac,.flac,.wav`,onChange:e=>{let t=e.target.files?.[0];e.target.value=``,t&&function(e){let t=c.current;if(!e.size||!e.type.startsWith(`audio/`)&&!/\.(mp3|m4a|ogg|aac|flac|wav)$/i.test(e.name)){w(`请选择音频文件`);return}let n=URL.createObjectURL(e),r=o.current.get(t);o.current.set(t,n),a(e=>({...e,[t]:n})),B(t,!0,n),r&&URL.revokeObjectURL(r)}(t)}}),$.jsxs(`button`,{type:`button`,className:`record`,"aria-label":`音乐`,"data-tool":`music`,title:R(n)?_?`暂停音乐`:`播放音乐`:`选择音乐或导入 Last Christmas`,disabled:!t,"aria-pressed":_,onClick:()=>V(n),children:[$.jsx(`i`,{}),$.jsx(an,{name:_?`pause`:`play`})]}),$.jsxs(`aside`,{ref:P,inert:!t,onPointerDown:()=>F().activity(),children:[$.jsx(`button`,{type:`button`,className:`handle glass`,"aria-label":`场景设置`,title:`场景设置`,"aria-controls":`settings`,"aria-expanded":h,ref:ee,onClick:()=>g(!h),children:$.jsx(an,{name:h?`close`:`settings`})}),$.jsxs(`section`,{className:`sheet glass`,id:`settings`,"aria-label":`场景设置`,inert:!h,children:[$.jsx(`h2`,{children:`灯光模式`}),$.jsx(`div`,{className:`choices`,role:`group`,"aria-label":`选择灯光模式`,children:H(on,l,e=>{u(e),F().mode(e),F().lights(!0)})}),$.jsx(`h2`,{children:`画质`}),$.jsx(`div`,{className:`choices`,role:`group`,"aria-label":`选择画质`,children:H(sn,p,e=>{m(e),F().setQuality(e)})}),$.jsx(`h2`,{children:`音乐列表`}),$.jsxs(`div`,{role:`group`,className:`playlist`,"aria-label":`音乐列表`,children:[W.map(({title:e,file:t},r)=>$.jsxs(`div`,{className:`song`,children:[$.jsxs(`button`,{"aria-pressed":r===n,onClick:()=>V(r),children:[$.jsxs(`small`,{"aria-hidden":`true`,children:[`0`,r+1]}),e,$.jsx(an,{name:_&&n===r?`pause`:`play`})]}),!t&&i[r]?$.jsx(`button`,{className:`replace`,"aria-label":`更换 `+e,onClick:()=>z(r),children:`更换`}):null]},e)),$.jsx(`div`,{className:`local-note`,children:`无内置音源的曲目可导入自己的音频文件`})]}),$.jsxs(`label`,{className:`volume`,children:[$.jsx(an,{name:`sound`}),$.jsx(`input`,{type:`range`,"aria-label":`音量`,min:`0`,max:`100`,value:y,onChange:e=>{let t=Number(e.target.value);b(t),N.current?.setVolume(t/100)}}),y,`%`]}),$.jsxs(`div`,{className:`extras`,children:[$.jsxs(`button`,{"aria-pressed":d,onClick:()=>{f(!d),F().snow(!d)},children:[$.jsx(an,{name:`snow`}),`雪花`]}),document.fullscreenEnabled&&$.jsxs(`button`,{onClick:async function(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{w(`浏览器未允许全屏`)}},children:[$.jsx(an,{name:x?`exit`:`full`}),x?`退出全屏`:`全屏`]})]}),$.jsx(`h2`,{children:`留言板`}),$.jsxs(`div`,{className:`notes`,children:[T.length?$.jsx(`ul`,{"aria-label":`留言列表`,children:T.map((e,t)=>$.jsxs(`li`,{children:[e.text,$.jsx(`small`,{children:new Date(e.at).toLocaleString(`zh-CN`)})]},e.at+`-`+t))}):$.jsx(`p`,{className:`empty`,children:k===`loading`?`正在读取留言…`:k===`error`?`留言暂时读取失败，可点下方刷新重试`:`还没有留言，写下第一句祝福吧。`}),$.jsxs(`form`,{onSubmit:async function(e){e.preventDefault();let t=D.trim();if(t&&!j){M(!0);try{await nn(t),O(``);let e=await tn();E(e),A(`ready`);try{localStorage.setItem(cn,JSON.stringify(e))}catch{}}catch{w(`留言发送失败，请稍后重试`)}finally{M(!1)}}},children:[$.jsx(`input`,{type:`text`,"aria-label":`留言内容`,placeholder:`写下你的祝福…`,maxLength:120,value:D,onChange:e=>O(e.target.value),disabled:j}),$.jsx(`button`,{type:`submit`,disabled:!D.trim()||j,children:j?`发送中…`:`发送`})]}),$.jsxs(`div`,{className:`notes-foot`,children:[$.jsx(`span`,{children:`所有人可见`}),$.jsx(`button`,{type:`button`,onClick:()=>void L(),children:`刷新`})]})]})]})]}),$.jsxs(`footer`,{inert:!t,children:[$.jsxs(`div`,{className:`wish`,lang:`en`,children:[$.jsx(`i`,{}),`Merry Christmas To you`,$.jsx(`i`,{})]}),$.jsx(`div`,{className:`hint`,lang:`en`,children:`To the radiant u`}),$.jsx(`div`,{className:`blessing`,lang:`zh-CN`,children:`历尽千帆，归来仍是少年`}),C&&$.jsx(`div`,{className:`notice`,role:`alert`,children:C})]})]})}function un({report:e,status:t}){let n=I.useRef(null),r=I.useRef(null),[i,a]=I.useState(`LOADING`);I.useEffect(()=>{let t=new AbortController,i=!0,o;return queueMicrotask(async()=>{if(i&&n.current)try{let s=n.current;if(!s.getContext(`webgl2`,{alpha:!0,antialias:R.antialias})){e(`unsupported`);return}let[c]=await Promise.all([ot(s.clientWidth/Math.max(1,s.clientHeight),t.signal),document.fonts.load(`100px "Great Vibes"`).catch(()=>[])]);if(!i||!c)return;o=te(s,e=>{let t=it(e,c,e=>{i&&a(e)},e=>s.parentElement?.style.setProperty(`--ui`,String(e)));return r.current=t,t},e)}catch(t){console.error(t),e(`error`)}}),()=>{i=!1,t.abort(),o?.dispose(),r.current=null}},[e]);let o=i===`INTERACTIVE`;return $.jsxs($.Fragment,{children:[$.jsx(`canvas`,{ref:n,"data-phase":i,tabIndex:o?0:-1,"aria-label":`三维圣诞树，方向键旋转和调整视角，加减键缩放，按 L 或点击装饰灯切换灯光`}),$.jsx(ln,{scene:r,enabled:o&&t===`ready`}),!o&&$.jsxs(`button`,{className:`playback`,type:`button`,onClick:()=>r.current?.timeline.skip(),children:[$.jsx(an,{name:`skip`}),`跳过动画`]})]})}function dn({onUnlock:e}){let[t,n]=I.useState(``),[r,i]=I.useState(!1);return $.jsx(`main`,{className:`gate`,"data-status":`locked`,style:{backgroundImage:`url(${new URL(`background.jpg`,document.baseURI).href})`},children:$.jsxs(`form`,{onSubmit:function(r){r.preventDefault(),t===`040628`?e():(i(!0),n(``))},children:[$.jsx(`h1`,{children:`From Winter`}),$.jsx(`p`,{children:`请输入访问密码`}),$.jsx(`input`,{type:`password`,inputMode:`numeric`,autoComplete:`off`,"aria-label":`访问密码`,value:t,placeholder:`······`,autoFocus:!0,onChange:e=>{n(e.target.value),i(!1)}}),r&&$.jsx(`span`,{role:`alert`,className:`wrong`,children:`密码不对，再试一次`}),$.jsx(`button`,{type:`submit`,children:`进入`})]})})}var er={starting:`正在初始化渲染器`,ready:`WebGL 2.0`,lost:`图形上下文丢失，等待恢复`,unsupported:`无法使用 WebGL 2，请检查浏览器硬件加速设置`,error:`渲染失败，请刷新后重试`};r.createRoot(document.getElementById(`root`)).render($.jsx(I.StrictMode,{children:$.jsx(function(){let[e,t]=I.useState(`starting`),[n,r]=I.useState(()=>new URLSearchParams(location.search).has(`inspect`));return n?$.jsxs(`main`,{"data-status":e,children:[$.jsx(un,{report:t,status:e}),$.jsx(`header`,{lang:`en`,children:$.jsxs(`h1`,{children:[`From `,$.jsx(`em`,{children:`Winter`})]})}),e!==`ready`&&e!==`starting`&&$.jsx(`p`,{role:`status`,children:er[e]})]}):$.jsx(dn,{onUnlock:()=>r(!0)})},{})}));
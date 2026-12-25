import{n as e,r as t,t as n}from"./react-Bw-NiJ2T.js";import{t as P}from"./three-webgl-xiuIPJ4n.js";import{G as i,H as a,J as o,M as s,N as c,P as l,T as u,Ut as d,W as f,_ as p,_n as m,a as h,en as g,et as _,in as v,j as y,k as b,l as x,lt as S,m as C,nt as w,o as T,r as E,rn as D,rt as O,tn as k,vn as A,w as j,x as M,yn as ee}from"./three-core-Dl8rB8bK.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var N=t(),r=e(),F={camera:{fov:36,near:.1,far:100},maxPixelRatio:2,maxDeltaSeconds:.05,antialias:!0},I={seed:251226,height:4.55,radius:1.64,tiers:19,needleDensity:305,ballCount:94,lampCount:490,starY:4.89,starRadius:.39,lod:{far:.46,normal:.73,near:1},bloom:1,dust:440,glints:46,sweepSeconds:16,light:{key:2.05,fill:.76,rim:3.4,environment:.86}},L={focusY:2.44,cameraY:1.95,distance:9.73,widthFit:6.38},R={split:.6,rise:1.5,gather:2.5,ignite:3.5,pullBack:4,end:4.5,sourceY:2.26,seed:1225,shellRatio:.9,starRatio:.025,quality:{ULTRA:{particles:42e3,glow:1,snow:830},HIGH:{particles:28e3,glow:.9,snow:540},PERFORMANCE:{particles:12e3,glow:.52,snow:270}}},z={idleDelay:8,idleSpeed:.058,dragScale:6.4,damping:13,minDistance:3.22,ground:.42,minPitch:-.36,maxPitch:.55,maxZoomOut:1.32,tapRadius:7,audio:`audio/winter.mp3`};function B(e,t,n){let r=e.getContext(`webgl2`,{alpha:!0,antialias:F.antialias});if(!r)return n(`unsupported`),{dispose(){}};let i=new P({canvas:e,context:r,alpha:!0});i.toneMapping=4,i.debug.onShaderError=(e,t,n,r)=>{throw Error([`Shader link failed`,e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)].join(`
`))};let a=new g,{fov:o,near:s,far:c}=F.camera,l=new _(o,e.clientWidth/(e.clientHeight||1),s,c),u,d=new URLSearchParams(location.search).has(`inspect`),f=!1,p=!1,m=0,h,v=!0,y=0,b=!1,x=new ResizeObserver(C);function S(){let e=Math.min(window.devicePixelRatio,F.maxPixelRatio);return u.pixelRatio?.(e)??e}function C(){if(f||p)return;let{clientWidth:t,clientHeight:n}=e;(b=t>0&&n>0)?(y=S(),i.setDrawingBufferSize(t,n,y),l.aspect=t/n,l.updateProjectionMatrix(),u.resize(l.aspect,e.height)):h=void 0}function w(e){if(!(f||p||document.hidden))try{if(y!==S()&&C(),b){v&&(u.beforeWarmup?.(),i.compile(a,l),i.render(a,l),u.afterWarmup?.());let t=h===void 0?0:(e-h)/1e3;h=v?void 0:e,u.update(Math.min(t,F.maxDeltaSeconds),t),i.render(a,l),v&&!i.getContext().isContextLost()&&(v=!1,n(`ready`))}m=requestAnimationFrame(w)}catch(e){console.error(e),O(),n(`error`)}}function T(){cancelAnimationFrame(m),h=void 0,f||document.hidden||p||(m=requestAnimationFrame(w))}function E(e){e.preventDefault(),p=!0,T(),n(`lost`)}function D(){p=!1,v=!0,C(),T()}function O(){f||(f=!0,cancelAnimationFrame(m),x.disconnect(),document.removeEventListener(`visibilitychange`,T),e.removeEventListener(`webglcontextlost`,E),e.removeEventListener(`webglcontextrestored`,D),d&&Reflect.deleteProperty(e,`inspection`),u?.dispose(),a.clear(),i.dispose())}try{return u=t({canvas:e,scene:a,camera:l}),C(),d&&Object.assign(e,{inspection:{content:u,camera:l,scene:a,renderer:i}}),x.observe(e),document.addEventListener(`visibilitychange`,T),e.addEventListener(`webglcontextlost`,E),e.addEventListener(`webglcontextrestored`,D),T(),{dispose:O}}catch(e){throw O(),e}}var V=[{scale:1,cap:2,dust:1,snow:1,detail:2,bloom:1,distant:!1},{scale:1,cap:2,dust:.6,snow:.74,detail:1,bloom:.92,distant:!1},{scale:.94,cap:1.75,dust:.42,snow:.58,detail:1,bloom:.85,distant:!1},{scale:.87,cap:1.5,dust:.32,snow:.5,detail:0,bloom:.76,distant:!0},{scale:.8,cap:1.25,dust:.22,snow:.4,detail:0,bloom:.65,distant:!0}],te={...V[3],scale:1,snow:1},H={minEstimateHz:50,targetHz:90,window:120,checkMs:500,ignoreMs:100,settleMs:900,downRatio:1.06,upRatio:.84,downChecks:3,upChecks:10,coolDownMs:3500,coolUpMs:8e3,last:V.length-1},U=e=>a.clamp(e,0,1),W=`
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
`;function G(e,t,n=`plain`){let r=new o(t);return r.customProgramCacheKey=()=>`tree-`+n,r.onBeforeCompile=t=>{Object.assign(t.uniforms,e);let r=`varying vec3 localPoint; varying vec2 vCoord;
`;t.vertexShader=r+t.vertexShader.replace(`#include <project_vertex>`,`
      vec4 lp = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        lp = instanceMatrix * lp;
      #endif
      localPoint = lp.xyz;
      vCoord = uv;
      #include <project_vertex>`),t.fragmentShader=r+W+t.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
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
          float travel = fract(clock / ${I.sweepSeconds.toFixed(1)}) * 1.16 - .08;
          float delta = (vCoord.x - travel + vCoord.y * .0015);
          float gleam = exp(-delta*delta*4900.) * .32 + exp(-delta*delta*235000.) * .74;
          totalEmissiveRadiance += vec3(1.,.62,.21)*gleam*air*powerAt(localPoint.y);
        `:``}
        ${n===`star`?`
          float glow = exp(-16. * length(localPoint.xy - vec2(0., ${I.starY})));
          totalEmissiveRadiance *= intensity * star * (.73 + glow * 12.);
        `:``}
        ${n===`lamp`?`
          float core = max(0.,dot(normalize(vViewPosition),normalize(vNormal)));
          totalEmissiveRadiance = 3.8 * lampTint(localPoint, totalEmissiveRadiance/3.8, vec3(.074,.43,1.))
            * powerAt(localPoint.y)*(.13+core*core);
        `:``}
      `)},r}function K(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}var q=Math.PI*2,J=e=>new A(Math.sin(e),0,Math.cos(e));function Y(e,t){let n=t*(e.length-1),r=Math.min(Math.floor(n),e.length-2);return e[r].clone().lerp(e[r+1],n-r)}function ne({base:e,axis:t},n){let r=new Float32Array(20480),i=new Uint32Array(n);for(let n=0;n<i.length;n++){let a=n*3,o=e[a]+t[a],s=e[a+1]+t[a+1],c=e[a+2]+t[a+2],l=Math.floor((Math.atan2(o,c)/q+.5)*160)%160+160*Math.min(127,Math.max(0,Math.floor(s*118/I.height)));i[n]=l,r[l]=Math.max(r[l],Math.sqrt(o*o+c*c))}let a=0;for(let n=0;n<i.length;n++){let o=n*3,s=e[o]+t[o],c=e[o+2]+t[o+2];Math.sqrt(s*s+c*c)>=r[i[n]]-.054&&(i[a++]=n)}return i.slice(0,a)}var re=class{positions=[];colors=[];indices=[];add(e,t,n,r,i,a=!1){let o=new A,s=new A(1,0,0),c=new A,l=this.positions.length/3;for(let u=0;u<e.length;u++){let d=e[u];o.subVectors(e[Math.min(u+1,e.length-1)],e[Math.max(u-1,0)]).normalize(),Math.abs(s.dot(o))>.999&&s.set(0,0,1),c.crossVectors(o,s).normalize(),s.crossVectors(c,o);let f=t+(n-t)*u/(e.length-1);for(let e=0;e<r;e++){let t=q*e/r,n=a?.5+.5*Math.sin(t*17+u*.07)*Math.cos(t*9-u*.13):1,o=f*Math.cos(t)*(.91+.09*n),p=f*Math.sin(t)*(.91+.09*n);this.positions.push(d.x+o*s.x+p*c.x,d.y+o*s.y+p*c.y,d.z+o*s.z+p*c.z),this.colors.push(i.r*n,i.g*n,i.b*n);let m=l+u*r+e,h=l+u*r+(e+1)%r;u&&this.indices.push(m-r,h-r,m,m,h-r,h)}}}build(){let e=new T;return e.setAttribute(`position`,new j(this.positions,3)),e.setAttribute(`color`,new j(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}},X=new A(0,I.starY,0),Z=new x(0xfed186),ie=new x(0xffffff);function ae(e,t,n=!1){let r=[],a=[],o=K(I.seed+51);if(n)for(let e=0;e<I.dust;e++){let e=J(o()*q).multiplyScalar(2.5+4.4*o());r.push(e.x,.04+7*o(),e.z),a.push(.011+.041*o()**4+.23*o()**24,2,o())}else{for(let{center:t,size:n}of e.lamps)r.push(t.x,t.y,t.z),a.push(n*21,0,o());for(let t=0;t<I.glints&&e.lamps.length;t++){let t=e.lamps[Math.floor(o()*e.lamps.length)].point;r.push(t.x*1.08,t.y,t.z*1.08),a.push(.055+.036*o(),3,o())}r.push(X.x,X.y,X.z),a.push(2.28,1,1)}let l=new w,u=new c;u.setIndex(l.index),u.setAttribute(`position`,l.attributes.position),u.setAttribute(`centerPoint`,new s(new Float32Array(r),3)),u.setAttribute(`info`,new s(new Float32Array(a),3)),u.instanceCount=a.length/3;let d=new i(u,new k({uniforms:{...t},vertexShader:W+`attribute vec3 centerPoint, info;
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
`,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1}));return d.frustumCulled=!1,d}function oe({scene:e,camera:t},n){let r=performance.now(),a=new b;a.name=`TreeRoot`;let o={detail:{value:2},haloQuality:{value:1},palette:{value:new ee(1,0,0,0)},intensity:{value:1},reveal:{value:1},lights:{value:1},star:{value:1},sky:{value:1},air:{value:1},bloom:{value:Number(I.bloom)},clock:{value:0},height:{value:I.height}},d=n.tree,m=function(e,t,n,r){let{base:a,axis:o,wing:l,tint:u,total:d}=e,f=new A,p=new A,m=new A,h=new A,g=new c;g.setAttribute(`position`,new j([-1,0,0,1,0,0,0,1,0,0,0,.62],3)),g.setIndex([0,1,2,0,3,2,3,1,2]),g.setAttribute(`base`,new s(a,3)),g.setAttribute(`axis`,new s(o,3)),g.setAttribute(`wing`,new s(l,3)),g.setAttribute(`tint`,new s(u,4,!0));let _={value:1},v=new i(g,new k({side:2,uniforms:{...t,breadth:_},vertexShader:W+`attribute vec3 base, axis, wing;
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
`,fragmentShader:W+`varying vec3 shade, point;
void main() {
  if (reveal < 1. && emergence(point) < 0.) discard;
  gl_FragColor = vec4(shade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`}));v.name=`Needles`,v.frustumCulled=!1;let y;function b(e){y=void 0,g.setDrawRange(e===`near`?3:0,e===`near`?6:3),g.instanceCount=Math.round(d*I.lod[e]),_.value=1/I.lod[e]**.84}return b(r),y=n,{mesh:v,setLOD:b,total:d,sample:function(t,n,r=!0){if(!Number.isSafeInteger(t)||t<0)throw RangeError(`Invalid sample count`);let i=K(n);if(t&&!g.instanceCount)throw RangeError(`No needles in this LOD`);r&&(y??=ne(e,g.instanceCount));let s=new Float32Array(3*t),c=new Float32Array(3*t),u=new Uint32Array(t);for(let e=0;e<t;e++){let t,n;do t=r?y[Math.floor(i()*y.length)]:Math.floor(i()*g.instanceCount),f.fromArray(a,t*3),p.fromArray(o,t*3),m.fromArray(l,t*3),n=p.length()*m.length()/34e-5;while(i()>n);let d=Math.sqrt(i()),v=2*i()-1;if(f.addScaledVector(p,1-d).addScaledVector(m,_.value*d*v),h.crossVectors(p,m).normalize(),g.drawRange.start===3){let e=.62*m.length();f.addScaledVector(h,e*d*(1-Math.abs(v))),h.addScaledVector(m,Math.sign(v)*.62/m.length()).addScaledVector(p,e/p.lengthSq()).normalize()}f.toArray(s,e*3),h.toArray(c,e*3),u[e]=t}return{positions:s,normals:c,ids:u}},bytes:a.byteLength*3+u.byteLength}}(n.blades,o,n.shell,n.level),h=new i(n.wood,G(o,{vertexColors:!0,roughness:.91})),g=new b;h.name=`Wood`,g.name=`Spruce`,g.add(h,m.mesh);let _=function(e,t,n){let r=new re,a=new f,o=new l(new C(.2,.25,.23,24),G(n,{color:0xffce74,metalness:.81,roughness:.29}),t.balls.length),s=new l(new C(.0038,.0038,1,7),G(n,{color:Z,metalness:.8,roughness:.24}),t.balls.length),c=[];o.name=`Caps`,s.name=`Cords`,t.balls.forEach(({point:e,center:t,size:n},r)=>{let i=t.clone();i.y+=n*1.085,o.setMatrixAt(r,a.makeScale(n,n,n).setPosition(i)),s.setMatrixAt(r,a.makeScale(1,e.y-i.y,1).setPosition(i.lerp(e,.5)))}),e.add(o,s);let u=new v(1,48,32),d=[[G(n,{color:0xffc357,metalness:.96,roughness:.155}),0],[G(n,{color:0x9d101b,metalness:.69,roughness:.215},`etched`),1],[G(n,{color:0xffe6c0,metalness:.71,roughness:.32}),2],[G(n,{color:0xd59335,metalness:.88,roughness:.28},`etched`),3]];for(let[n,r]of d){let i=t.balls.filter((e,t)=>t%d.length===r),o=new l(u,n,i.length);i.forEach(({center:e,size:t},n)=>o.setMatrixAt(n,a.makeScale(t,t,t).setPosition(e))),o.name=`Baubles`+r,c.push(o),e.add(o)}let p=new l(new v(1,14,10),G(n,{color:6435859,emissive:0xff9620,emissiveIntensity:3.8},`lamp`),t.lamps.length);t.lamps.forEach(({center:e,point:t,size:n},i)=>{p.setMatrixAt(i,a.makeScale(n,n*1.19,n).setPosition(e)),r.add([t,e],n*.37,n*.28,5,Z)}),e.add(p);let m=new C(.34,.405,.285,192,6);m.translate(0,.143,0);let h=m.getAttribute(`position`);for(let e=0;e<h.count;e++){let t=Math.atan2(h.getX(e),h.getZ(e)),n=1+.017*Math.cos(t*48);h.setXYZ(e,h.getX(e)*n,h.getY(e),h.getZ(e)*n)}m.computeVertexNormals(),e.add(new i(m,G(n,{color:3614233,metalness:.88,roughness:.34})));for(let e of[.016,.26,.284]){let t=Array.from({length:97},(t,n)=>{let r=J(n/96*q).multiplyScalar(.41-e*.23);return r.y=e,r});r.add(t,.009,.009,7,Z)}(function(e,t,n){let r=[],a=[],o=Array.from({length:10},(e,t)=>{let n=t*q/10;return new A(Math.sin(n),Math.cos(n),0).multiplyScalar(I.starRadius*(t%2?.445:1))});function s(e,t,n,i){for(let o of[e,t,n])r.push(o.x,o.y+I.starY,o.z),a.push(i.r,i.g,i.b)}for(let e of[-1,1]){let t=new A(0,0,.145*e),r=o.map(t=>new A(t.x,t.y,.014*e));for(let e=0;e<10;++e){let i=r[e],a=r[(e+1)%10];s(t,i,a,new x(e%2?0xffce65:0xb55b12)),s(i,a,o[e],Z),s(a,o[(e+1)%10],o[e],Z),n.add([i.clone().add(X),a.clone().add(X)],.006,.006,7,Z),e%2||n.add([t.clone().add(X),i.clone().add(X)],.004,.002,6,ie)}}n.add([new A(0,I.height-.055,0),X],.024,.017,16,Z);let c=new T;c.setAttribute(`position`,new j(r,3)),c.setAttribute(`color`,new j(a,3)),c.computeVertexNormals();let l=new i(c,G(t,{vertexColors:!0,metalness:.76,roughness:.24,side:2,emissive:0xff9d20,emissiveIntensity:.34},`star`));l.name=`Finial`,e.add(l)})(e,n,r),function(e,t,n,r){if(!t.lamps.length)return;let a=[],o=[],s=[],c=[];for(let e=0;e<=28;e++){let n=3.95-e*.111,r=J(e*.97+1.35).multiplyScalar(.19+I.radius*(1-n/I.height));r.y=n;let i=t.lamps[0].point;for(let{point:e}of t.lamps)e.distanceToSquared(r)<i.distanceToSquared(r)&&(i=e);c.push(i)}for(let e=1;e<c.length;e++){let n=c[e-1],i=c[e],l=[],u=[],d=n.distanceTo(i);for(let r=0;r<=32;r++){let f=r/32,p=4*f*(1-f),m=n.clone().lerp(i,f),h=new A(m.x,0,m.z).normalize();m.addScaledVector(h,p*(.053+.19*d)),m.y-=p*(.073+.15*d);let g=Math.sin((e+f)*4.35)*1.05,_=.018+e*5e-4;for(let e of t.balls){let t=m.clone().sub(e.center),n=t.length(),i=e.size+_+.008;n<i&&r!==0&&r!==32&&m.addScaledVector(t.normalize(),i-n)}let v=h.multiplyScalar(Math.sin(g)*_);v.y=Math.cos(g)*_;let y=m.clone().add(v),b=m.clone().sub(v);l.push(y),u.push(b);let x=a.length/3,S=(e-1+f)/(c.length-1);s.push(S,0,S,1),a.push(y.x,y.y,y.z,b.x,b.y,b.z),r&&o.push(x-2,x-1,x,x,x-1,x+1)}r.add(l,.0028,.0028,4,Z),r.add(u,.0028,.0028,4,Z)}let l=new T;l.setAttribute(`position`,new j(a,3)),l.setAttribute(`uv`,new j(s,2)),l.setIndex(o),l.computeVertexNormals(),e.add(new i(l,G(n,{color:0xb77a39,metalness:.68,roughness:.39,side:2},`ribbon`)))}(e,t,n,r),e.add(new i(r.build(),G(n,{vertexColors:!0,metalness:.8,roughness:.24})));let g=new A,_=new f;function y(e,t,n,r,i){a.makeScale(n,r,n).setPosition(0,i,0).premultiply(_),e.setMatrixAt(t,a),e.instanceMatrix.needsUpdate=!0}return(e,n)=>{let{point:r,center:i,size:a}=t.balls[e],l=r.y-i.y,u=l-a*1.085;g.set(r.x,0,r.z).normalize(),_.makeRotationAxis(g,n).setPosition(r),y(c[e%c.length],Math.floor(e/c.length),a,a,-l),y(o,e,a,a,-u),y(s,e,1,u,-u/2)}}(g,d,o);a.add(g);let D=ae(d,o),O=ae(d,o,!0),N=function(e,t){let n=function(){let e=new Float32Array(524288),t=K(I.seed+4);for(let t=0;t<256;t++){let n=t/256;for(let r=0;r<512;r++){let i=r/512*q,a=Math.max(0,Math.cos(i*5+.34))**23,o=.024+.39*n*n+.17*(1+Math.sin(3*i))*n,s=a*(n>.43&&n<.78?9:.32)+3.9*Math.exp(-1600*(n-.76)**2)+.68*Math.exp(-220*(n-.28)**2),c=(t*512+r)*4;e[c]=o*.78+s,e[c+1]=o+s*.88,e[c+2]=o*.94+s*.69,e[c+3]=1}}for(let n=0;n<155;n++){let n=Math.floor(t()*507)+2,r=Math.floor((.18+.6*t())*256);for(let t=-2;t<=2;t++)for(let i=-2;i<=2;i++){let a=38*Math.exp(-.55*(t*t+i*i)),o=((r+i)*512+n+t)*4;e[o]=a,e[o+1]=a*.53,e[o+2]=a*.13}}let n=new p(e,512,256,S,u);return n.mapping=303,n.needsUpdate=!0,n}();e.environment=n,e.environmentIntensity=I.light.environment;let r=new M(0xffe1b4,I.light.key);r.position.set(-4,6,4);let a=new M(0xabdad5,I.light.fill);a.position.set(5,3,2);let o=new M(0xffde99,I.light.rim);o.position.set(1,5,-4);let s=new y(0xfff0ce,3753522,.39),c=new i(new w(2,2),new k({uniforms:{...t},depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray = vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],(position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.) * mat3(viewMatrix);
        gl_Position = vec4(position.xy,1.,1.);
      }`,fragmentShader:W+`varying vec3 ray;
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
`}));return c.frustumCulled=!1,c.renderOrder=-100,e.add(r,a,o,s,c),()=>{e.remove(r,a,o,s,c),c.geometry.dispose(),c.material.dispose(),e.environment=null,n.dispose()}}(e,o);a.add(D),e.add(a,O);let P=new E;for(let e of d.branches)for(let t of e.path)P.expandByPoint(t);P.expandByScalar(.1),P.max.y=I.starY+I.starRadius;for(let{center:e,size:t}of d.balls)P.expandByPoint(e.clone().addScalar(t)),P.expandByPoint(e.clone().subScalar(t));let F=matchMedia(`(prefers-reduced-motion: reduce)`),R=n.preparationMs+performance.now()-r,z=n.level,B=`HIGH`,V=null,te=!1,H=new A;function oe(){te=!1,H.set(0,L.focusY,0);let e=Math.max(L.distance,L.widthFit/t.aspect);t.position.set(0,L.cameraY,e),t.lookAt(H),Q()}function Q(){let e=t.position.distanceTo(H)/t.zoom,n=V??(B===`ULTRA`?`near`:B===`PERFORMANCE`&&e>8?`far`:e<(z===`near`?6.7:6.1)?`near`:e>(z===`far`?11.5:12.3)?`far`:`normal`);n!==z&&(z=n,m.setLOD(z))}return{root:a,bounds:P,swing:_,attachments:d.balls,lamps:d.lamps,sampleBranch:function(e,t){let n=d.branches[e]?.path;if(!n)throw RangeError(`Unknown branch`);return Y(n,U(t))},branchInfo(e){let t=d.branches[e];if(!t)throw RangeError(`Unknown branch`);return{parent:t.parent,order:t.order,radius:t.radius}},sampleSurface:(e,t)=>m.sample(e,t),sampleNeedles:(e,t)=>m.sample(e,t,!1),setReveal(e){o.reveal.value=U(e)},palette:o.palette.value,setIntensity(e){o.intensity.value=U(e)},setLights(e){o.lights.value=U(e)},setStar(e){o.star.value=U(e)},setEnvironment(e){o.sky.value=U(e),o.air.value=U(e)},setAir(e){o.air.value=U(e)},setClock(e){o.clock.value=e},get environment(){return o.air.value},beforeWarmup(){g.visible=D.visible=O.visible=!0},setBloom(e){o.bloom.value=U(e)},setQuality(e,t){B=t.distant?`PERFORMANCE`:e,o.detail.value=t.detail,o.haloQuality.value=t.bloom,O.geometry.instanceCount=Math.round(I.dust*t.dust),Q()},setLOD(e){V=e,Q()},setCamera:function(e,n){te=!0,t.position.copy(e),H.copy(n),t.lookAt(H),Q()},frameTree:oe,stats(){return{generationMs:R,branches:d.branches.length,needles:m.total,visibleNeedles:m.mesh.geometry.instanceCount,needleBytes:m.bytes,balls:d.balls.length,lamps:d.lamps.length,level:z}},resize(){te||oe()},update(e){F.matches||(o.clock.value+=e),g.visible=o.reveal.value>0,D.visible=o.intensity.value>0&&o.bloom.value>0&&o.reveal.value>0&&(o.star.value>0||o.lights.value>0),O.visible=o.air.value>0,Q()},dispose(){N(),e.remove(a,O);let t=new Set,n=new Set;function r(e){e instanceof i&&(t.add(e.geometry),n.add(e.material),e instanceof l&&e.dispose())}a.traverse(r),r(O),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),a.clear()}}}function Q(e,{scene:t},n){let r=R.quality.ULTRA,a=K(R.seed+1),o=e=>{let t=new Float32Array(e);for(let n=0;n<e;n++)t[n]=a();return t},s={value:1},c={value:0},l={value:0},u={value:0},d={value:0},f={orbit:{value:1},seconds:c,scale:s,reveal:l,height:{value:I.height},gain:{value:Number(r.glow)},sourceY:{value:R.sourceY},split:{value:R.split},rise:{value:R.rise},gather:{value:R.gather}},p={transparent:!0,depthWrite:!1,toneMapped:!1,blending:2},m=new T;m.setAttribute(`position`,new h(function(e,t){let n=K(R.seed),r=Math.floor(t*R.shellRatio),a=new Float32Array(3*t);a.set(e.sampleSurface(r,R.seed).positions);let o=e.root.getObjectByName(`Finial`);if(!(o instanceof i))throw Error(`Finial geometry missing`);let s=o.geometry.getAttribute(`position`),c=new A,l=new A,u=new A,d=e.lamps.length?e.lamps:e.attachments;for(let i=r;i<t;i++)if(i<t*(1-R.starRatio)&&d.length){let t=d[Math.floor(n()*d.length)];e.sampleBranch(t.branch,.55+.45*n()).toArray(a,i*3)}else{let e=Math.floor(n()*s.count/9)*9,t=Math.sqrt(n()),r=n();c.fromBufferAttribute(s,e).multiplyScalar(1-t).addScaledVector(l.fromBufferAttribute(s,e+1),t*(1-r)).addScaledVector(u.fromBufferAttribute(s,e+2),t*r).toArray(a,i*3)}return a}(e,r.particles),3)),m.setAttribute(`seed`,new h(o(r.particles*4),4));let g=new Uint16Array(r.particles),_=0,v=Math.floor(r.particles*R.shellRatio),y=Math.floor(r.particles*(1-R.starRatio));for(let e=0;e<g.length;e++){let t=(e%40+.5)/40;g[e]=t<R.shellRatio?_++:t<1-R.starRatio?v++:y++}m.setIndex(new h(g,1));let b=new O(m,new k({...p,uniforms:f,vertexShader:W+`// position is a fixed point on the actual tree, in TreeRoot coordinates.
attribute vec4 seed;
uniform float seconds, split, rise, gather, sourceY, scale, gain, orbit;
varying vec3 light;
varying float strength;
const float TAU = 6.2831853;

void main() {
  float u = seed.x;
  float group = floor(seed.y * 3.);
  float fine = pow(seed.z, 4.);
  float splitAge = max(0., seconds - split);
  float burst = smoothstep(split + seed.w * .14, rise, seconds);
  float lift = smoothstep(rise, gather, seconds);
  float spin = 4.6*splitAge;
  float scatter = (.028 + fine * .50) * (2.*seed.w - 1.);
  float radius = orbit * burst * (.08 + 1.72*u + scatter*.72);
  float angle = group*TAU/3. + 6.15*u + scatter*.97;
  float turn = angle + spin;
  // A tipped orbital plane opens toward the camera, then unfolds into a rising helix.
  float y = position.y;
  float y0 = sourceY - .20*burst + .56*radius*sin(turn)
    + .23*radius*cos(turn) + burst*(scatter*.74 + .04*sin(3.*turn));
  float helix = smoothstep(rise, rise+.50, seconds);
  float ascend = smoothstep(rise + seed.w*.076, gather-.06, seconds);
  float wind = 4.4*y + .27*group + scatter*1.35;
  float endAz = wind + 4.6*(gather-split);
  float deviation = atan(position.z,position.x) - endAz;
  // The wrap is computed from a fixed end angle. No jumps at +/- pi during playback.
  float settle = smoothstep(rise+.49+seed.z*.09, gather, seconds);
  float arc = atan(sin(wind-angle),cos(wind-angle));
  float az = angle + arc*helix + mix(spin,4.6*(gather-split),settle)
      + atan(sin(deviation),cos(deviation))*settle;
  float reach = length(position.xz);
  float band = mix(radius,reach+.10+.19*fine,helix);
  float altitude = mix(y0,.38+y*.64+scatter*.57,helix);
  altitude = mix(altitude,y,ascend);
  vec3 swirl = vec3(cos(az)*band, altitude, band*mix(-.71*sin(turn),sin(az),helix) + scatter*sin(helix*3.14159));
  // The same local noise threshold controls the opaque material and the last spark.
  float edge = revealThreshold(position);
  float arrive = smoothstep(gather-.28, gather+.02+edge*.22, seconds);
  vec3 p = mix(swirl, position, arrive);
  vec4 mv = modelViewMatrix * vec4(p,1.);
  gl_Position = projectionMatrix * mv;
  float depth = clamp(8.5 / -mv.z,.4,1.65);
  float life = smoothstep(.005,.17,burst) * (1.-smoothstep(-.018,.085,reveal-edge));
  float twinkle = .79+.21*sin(9.*seconds + 47.*seed.x);
  float focus = mix(.49,1.,smoothstep(-1.45,.75,p.z));
  light = mix(vec3(1.,.37,.056),vec3(1.,.86,.51),fract(seed.y*5.35));
  strength = gain * life * focus * twinkle * (.29+.77*seed.w) * mix(.68,1.,lift);
  strength *= (.26+.74*burst) * (1.+.58*lift) * (1.-smoothstep(.96,1.,reveal));
  float size = 2.25 + 2.55*seed.w + 10.*pow(fract(seed.y*13.7),22.);
  gl_PointSize = max(1.3, scale*size*depth*(.32+.68*sqrt(burst)));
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
`}));b.name=`Gather`;let x=new i(new w(3.35,3.35),new k({...p,uniforms:f,vertexShader:`
      varying vec2 coord;
      void main(){
        coord = uv*2.-1.;
        vec4 mv = modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy += position.xy;
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`varying vec2 coord;
uniform float seconds, split, gain;
void main() {
  vec2 p = abs(coord);
  float r = length(p);
  float breath = .89 + .11*sin(seconds*12. - 1.);
  float a = .09 + .91*smoothstep(0.,split*.68,seconds);
  float pulse = a * breath * (1.-smoothstep(split,split+.48,seconds));
  float dist = r / (.64 + pulse*.36);
  float center = exp(-dist*dist*4000.);
  float spread = .22*exp(-dist*dist*5.) + .55*exp(-dist*dist*75.);
  float streak = exp(-p.y*286.-p.x*4.) + .77*exp(-p.x*155.-p.y*6.);
  float spikes = .38*exp(-abs(p.x-p.y)*184.-r*13.);
  vec3 color = vec3(1.,.49,.105)*(spread + streak + spikes) * gain;
  color += vec3(1.,.79,.4)*(1.35*exp(-dist*28.)+center*2.);
  gl_FragColor = vec4(color*pulse*(1.-smoothstep(.73,1.,r)),1.);
}
`}));x.name=`FirstLight`,x.position.y=R.sourceY,e.root.add(b,x);let S=new T,C=o(r.snow*3);for(let e=0;e<C.length;e+=3)C[e]=(C[e]-.5)*19,C[e+1]=C[e+1]*7.8,C[e+2]=(C[e+2]-.5)*13;S.setAttribute(`position`,new h(C,3)),S.setAttribute(`drift`,new h(o(r.snow*2),2));let E=new O(S,new k({...p,uniforms:{scale:s,amount:u,seconds:d},vertexShader:`attribute vec2 drift;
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
      }`}));function D(e,t=1){let n=R.quality[e];m.setDrawRange(0,n.particles),S.setDrawRange(0,Math.round(n.snow*t)),f.gain.value=n.glow}E.name=`Snow`,t.add(E),D(n);let j=[x,b,E];for(let e of j)e.frustumCulled=!1;function M(e){x.visible=e<R.split+.48,b.visible=e>R.split&&e<R.ignite}return{setQuality:D,resize(e,t){f.orbit.value=.83+.17*Math.min(1,Math.max(0,(e-.6)*3)),s.value=Math.min(2.8,t/900)},warmup(){for(let e of j)e.visible=!0},finishWarmup(){M(c.value)},seek(e,t){c.value=e,l.value=t,M(e),d.value=Math.max(0,e-R.pullBack)},updateSnow(t,n=1){u.value=e.environment*n,E.visible=u.value>0,d.value+=t},dispose(){for(let e of j)e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}}}var{clamp:se,damp:ce}=a,le=Math.PI*2;function ue({canvas:e,camera:t},n,r,i){let a=new AbortController,o={signal:a.signal},s=new Map,c=new A,l=new A(0,L.focusY,0),u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=!1,y=0,b=0,x=!1,S=1,C=1,w=1,T=0,E=()=>{_=0};function D(){for(let t of s.keys())e.hasPointerCapture(t)&&e.releasePointerCapture(t);s.clear(),g=0,E()}function O(e=!1){D(),f=m=0;let t=n.root.rotation.y;h=t-Math.atan2(Math.sin(t),Math.cos(t)),x=!e,e&&(d=p=h=n.root.rotation.y=0)}function k(e){m=se(m+e,-Math.log(z.maxZoomOut),Math.log(u/z.minDistance)),x=!0,E()}function j(t){let n=s.get(t.pointerId);if(n){if(s.delete(t.pointerId),(t.type!==`pointerup`||t.timeStamp-n.time>80)&&(g=0),!v&&t.type===`pointerup`&&r()&&Math.hypot(t.clientX-y,t.clientY-b)<z.tapRadius){let n=e.getBoundingClientRect();i(2*(t.clientX-n.left)/S-1,1-2*(t.clientY-n.top)/C)}v=!0,E()}}e.addEventListener(`pointerdown`,function(t){t.defaultPrevented||!r()||t.button!==0||s.size>=2||(e.setPointerCapture(t.pointerId),e.focus({preventScroll:!0}),s.set(t.pointerId,{x:t.clientX,y:t.clientY,time:t.timeStamp}),y=t.clientX,b=t.clientY,v=s.size>1,g=0,h=n.root.rotation.y,E())},o),e.addEventListener(`pointermove`,function(e){let t=s.get(e.pointerId);if(!t||!r())return;let n=e.clientX,i=e.clientY;if(!(!v&&Math.hypot(n-y,i-b)<z.tapRadius)){if(v=!0,s.size===2){for(let e of s.values())if(e!==t){let r=Math.max(8,Math.hypot(e.x-t.x,e.y-t.y));k(Math.log(Math.max(8,Math.hypot(e.x-n,e.y-i))/r))}}else{let r=(n-t.x)*z.dragScale/Math.min(S,C);h+=r,g=se(.55*g+.45*r*1e3/Math.max(8,e.timeStamp-t.time),-4,4),f=se(f+(i-t.y)*1.35/C,z.minPitch,z.maxPitch),x=!0}t.x=n,t.y=i,t.time=e.timeStamp,E()}},o);for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,j,o);return window.addEventListener(`blur`,D,o),document.addEventListener(`visibilitychange`,D,o),e.addEventListener(`webglcontextlost`,D,o),e.addEventListener(`wheel`,e=>{r()&&!e.ctrlKey&&(e.preventDefault(),k(-se(e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?C:1)*.00125,-.38,.38)))},{...o,passive:!1}),e.addEventListener(`keydown`,e=>{if(!(!r()||e.ctrlKey||e.altKey||e.metaKey)){switch(e.key){case`ArrowLeft`:h-=le/16;break;case`ArrowRight`:h+=le/16;break;case`ArrowUp`:f=Math.min(z.maxPitch,f+.08);break;case`ArrowDown`:f=Math.max(z.minPitch,f-.08);break;case`+`:case`=`:k(.15);break;case`-`:k(-.15);break;case`Home`:O();break;default:return}e.preventDefault(),E(),x=!0}},o),{reset:O,resize:function(){S=e.clientWidth,C=e.clientHeight;let n=e.parentElement.querySelector(`footer`)?.getBoundingClientRect().top??C,r=Math.max(L.distance,L.widthFit/t.aspect);u=Math.hypot(r,L.cameraY-L.focusY);let i=e.parentElement.querySelector(`header`),a=S/C<.82?Math.max(i?.getBoundingClientRect().bottom??0,Math.min(80,C*.103)):0,o=Math.max(.35,(n-a)/C);w=Math.min(1.02,o*r/L.distance),T=(a+n-C*w)*.5,m=Math.min(m,Math.log(u/z.minDistance)),(d||p)&&(x=!0)},project:function(e){let n=1+(w-1)*e;t.setViewOffset(S*n,C*n,S*(n-1)*.5,-T*e,S,C)},activity:E,cancel:D,update(e,t){if(s.size||(_+=e,g=t?0:g*Math.exp(-6*e),h+=g*e,!t&&_>z.idleDelay&&(h+=z.idleSpeed*e*Math.min(1,_-z.idleDelay),x=!0)),!x)return;let r=n.root.rotation.y;n.root.rotation.y=t?h:ce(r,h,s.size?28:z.damping,e),d=t?f:ce(d,f,z.damping,e),p=t?m:ce(p,m,z.damping,e);let i=Math.max(z.minDistance,u*Math.exp(-p)),a=d+Math.asin((L.cameraY-L.focusY)/u);c.set(0,Math.max(z.ground,L.focusY+Math.sin(a)*i),Math.cos(a)*i),n.setCamera(c,l),!s.size&&_<z.idleDelay&&Math.abs(g)<1e-4&&Math.abs(h-n.root.rotation.y)+Math.abs(f-d)+Math.abs(m-p)<1e-5&&(x=!1,n.root.rotation.y=h,!m&&!f&&n.frameTree())},dispose(){D(),a.abort()}}}function de(e,t,n,r,i=`AUTO`){let o=oe(e,t),{camera:s}=e,c=matchMedia(`(prefers-reduced-motion: reduce)`),l=t.level,u=e=>e===`AUTO`?s.aspect<.8?`PERFORMANCE`:`HIGH`:e,p=u(i);o.setLOD(l);let h=function(e){let t=new Float64Array(e.window),n=new Float64Array(e.window),r=0,i=0,a=e.checkMs,o=e.settleMs,s=0,c=0,l=0,u=0,d=0,f=1/0,p=0,m=0,h=()=>Math.max(1e3/e.targetHz,f);function g(t=!1){r=i=c=l=0,a=e.checkMs,o=e.settleMs,t&&(u=0,s=0)}return{sample:function(_,v){if(!(_>0)||_>e.ignoreMs)return g(),!1;if(o>0)return o-=_,!1;if(t[r]=_,r=(r+1)%t.length,i=Math.min(i+1,t.length),s=Math.max(0,s-_),(a-=_)>0||i<t.length)return!1;a=e.checkMs,n.set(t),n.sort();let y=n[Math.floor(i*.1)];if(f=Math.min(f,1e3/e.minEstimateHz,y<=11.2?Math.min(y,1e3/e.targetHz):y),!v||s>0)return!1;let b=h(),x=0;for(let e=0;e<i;e++)x+=Math.min(n[e],n[i-3]);p=x/i,m=n[Math.floor(i*.95)];let S=p>b*e.downRatio||m>b*1.32,C=p<b*e.upRatio&&m<b,w=f>=1e3/e.targetHz&&m<=b*1.025&&p<=b*1.015;if(c=S?c+1:0,l=!S&&(C||w)?l+1:0,c>=e.downChecks&&u<e.last)u++,s=e.coolDownMs;else if(l>=e.upChecks&&u>0)u--,s=e.coolUpMs;else return!1;return d++,g(),!0},reset:g,get level(){return u},stats:()=>({level:u,changes:d,average:p,p95:m,targetHz:Number.isFinite(f)?1e3/h():null,cooldown:s})}}(H),g=V[0],_=Q(o,e,p),v=new A,y=new A,{smoothstep:b,lerp:x}=a,S=-1,C=!0,w=!0,E=1,M=1,N=new ee(1,0,0,0),P=0,F=function(e,t){let n=new d,r=new m,i=new f,a=new A,o=new A,s=new D(X,I.starRadius),c=e.attachments.map(e=>new D(e.center,e.size*1.12)),l=e.lamps.map(e=>new D(e.point,.21)),u=new Map,p=K(1212),h=new T,g=[];for(let e=0;e<80;e++){let e=p()*Math.PI*2,t=p()*2-1,n=Math.sqrt(1-t*t);g.push(n*Math.cos(e),t,n*Math.sin(e))}h.setAttribute(`position`,new j(g,3)),h.setAttribute(`seed`,new j(g.map(()=>p()),3));let _=Array.from({length:3},()=>{let t=new k({transparent:!0,blending:2,depthWrite:!1,toneMapped:!1,uniforms:{age:{value:1},reach:{value:1},scale:{value:1}},vertexShader:`uniform float age, reach, scale;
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
`}),n=new O(h,t);return n.name=`Sparks`,n.frustumCulled=!1,n.visible=!1,e.root.add(n),n}),v=0;function y(e,t){let n=_[v];v=(v+1)%_.length,n.position.copy(e),n.material.uniforms.age.value=0,n.material.uniforms.reach.value=t,n.visible=!0}function b(){for(let t of u.keys())e.swing(t,0);u.clear();for(let e of _)e.visible=!1}return{tap:function(d,f,p){e.root.updateMatrixWorld(),n.setFromCamera(r.set(d,f),t);let m=n.ray.applyMatrix4(i.copy(e.root.matrixWorld).invert());if(m.intersectSphere(s,a)){y(a,p?.12:.94);return}let h=-1,g=1/0;for(let e=0;e<c.length;e++){if(!m.intersectSphere(c[e],a))continue;let t=a.distanceTo(m.origin);t<g&&(g=t,h=e)}let _=1/0;for(let e of l){if(!m.intersectSphere(e,a))continue;let t=a.distanceTo(m.origin);t<_&&(_=t,o.copy(a))}h>=0&&g<_+.25?p?y(c[h].center,.16):u.set(h,0):_<1/0&&y(o,p?.1:.3)},clear:b,resize(e){for(let t of _)t.material.uniforms.scale.value=Math.min(2.5,e/800)},warmup(){for(let e of _)e.visible=!0},update(t){if(u.size)for(let[n,r]of u){let i=r+t;if(i>=2.6)u.delete(n),e.swing(n,0);else{u.set(n,i);let t=e.attachments[n].size+.08;e.swing(n,.36*Math.sin(Math.sqrt(9.81/t)*i)*Math.exp(-1.92*i))}}for(let e of _)if(e.visible){let n=e.material.uniforms.age;n.value+=t,n.value>=1&&(e.visible=!1)}},dispose(){b(),h.dispose();for(let e of _)e.removeFromParent(),e.material.dispose()}}}(o,s),z=ue(e,o,()=>G.phase===`INTERACTIVE`&&!G.paused&&e.canvas.parentElement?.dataset.status===`ready`,(e,t)=>F.tap(e,t,c.matches));function B(){let e=u(i);g=i===`AUTO`?V[h.level]:i===`PERFORMANCE`?te:V[0],_.setQuality(e,g.snow),o.setQuality(e,g)}B();let U={setQuality:function(e){i=e,h.reset(!0),B(),z.activity()},activity:z.activity,reset:()=>z.reset(),lights(e){C=e},snow(e){w=e},mode(e){N.set(+(e===`gold`),+(e===`ice`),+(e===`rainbow`),+(e===`breath`))}};function W(e){e<R.end&&(o.palette.copy(N),M=+C,o.setIntensity(M)),z.project(b(e,R.gather,R.end));let t=b(e,R.split,R.gather),n=b(e,R.pullBack,R.end),i=b(e,R.pullBack,R.end-.03),a=Math.max(L.distance,L.widthFit/s.aspect),c=b(e,R.gather,R.ignite);if(o.setReveal(c),o.setStar(b(e,R.ignite,R.ignite+.16)),o.setLights(b(e,R.ignite+.07,R.pullBack)),o.setEnvironment(.093+.4*t+.33*c+.177*n),o.setAir(i),o.setClock(e),_.seek(e,c),S!==i&&(S=i,r(i)),e<R.end){o.setLOD(l);let r=x(.68,.91,t),i=a*x(x(r,.96,b(1-s.aspect,.28,.5)),1,n);v.set(.36*Math.sin(Math.PI*t),x(3.5,L.cameraY,b(e,R.rise,R.gather)),i),y.set(0,x(x(R.sourceY,2.62,t),L.focusY,n),0),o.setCamera(v,y)}else o.frameTree(),o.setLOD(null)}let G=function(e,t,n){let r=`LOADING`,i=n.matches?R.end:0,a=!1;function o(e){r!==e&&(r=e,t(r))}function s(t,n=!1){r!==`DISPOSED`&&Number.isFinite(t)&&(i=Math.max(0,Math.min(t,R.end)),r!==`LOADING`||n)&&(e(i),o(i===R.end?`INTERACTIVE`:i<R.gather?`INTRO`:`TRANSITION`))}function c(){r!==`INTERACTIVE`&&r!==`DISPOSED`&&(a=!1,s(R.end))}function l(){n.matches&&c()}return n.addEventListener(`change`,l),{get phase(){return r},get elapsed(){return i},get paused(){return a},update(e){r===`LOADING`?s(i,!0):a||r!==`INTRO`&&r!==`TRANSITION`||s(i+Math.max(0,e))},skip:c,replay(){r!==`DISPOSED`&&(a=!1,s(0))},pause(){r!==`DISPOSED`&&(a=!0)},resume(){r!==`DISPOSED`&&(a=!1)},restore(e){s(e)},dispose(){n.removeEventListener(`change`,l),o(`DISPOSED`)}}}(W,e=>{(e===`INTRO`||e===`TRANSITION`)&&(z.reset(!0),F.clear()),n(e)},c);return{...o,timeline:G,commands:U,qualityStats:()=>({mode:i,preset:u(i),budget:g,...h.stats()}),pixelRatio:e=>Math.min(e*g.scale,g.cap),get environment(){return o.environment},beforeWarmup(){o.beforeWarmup(),_.warmup(),F.warmup()},afterWarmup(){_.finishWarmup(),F.update(0)},resize(e,t){h.reset(),i===`AUTO`&&B(),z.resize(),F.resize(t),_.resize(e,t),G.phase===`INTERACTIVE`||G.phase===`LOADING`?(o.resize(),G.phase===`INTERACTIVE`&&z.project(1)):W(G.elapsed)},update(e,t=e){let n=G.phase===`INTERACTIVE`&&!G.paused&&!c.matches;if(i===`AUTO`&&!G.paused&&h.sample(t*1e3,G.phase===`INTERACTIVE`)&&B(),G.update(t),G.phase===`INTERACTIVE`&&!G.paused){z.update(e,c.matches),F.update(e),n&&(P+=e);let t=c.matches?1:1-Math.exp(-8*e);o.palette.lerp(N,t),M+=(+C-M)*t,E+=(+w-E)*t,Math.abs(+w-E)<.001&&(E=+w),Math.abs(+C-M)<.001&&(M=+C);let r=c.matches?1:.56+.44*Math.cos(P*1.68);o.setIntensity(M*(1-(1-r)*o.palette.w))}o.update(n?e:0),_.updateSnow(n?e:0,E)},dispose(){F.dispose(),z.dispose(),G.dispose(),_.dispose(),o.dispose()}}}function et({buffers:e,balls:t,lamps:n,level:r}){let i=[],a=e.paths,o=0;for(;o<a.length;){let e=a[o++],t=a[o++],n=a[o++],r=a[o++],s=[];for(let e=0;e<r;e++)s.push(new A().fromArray(a,o)),o+=3;i.push({id:i.length,parent:e,order:t,radius:n,path:s})}function s(e){return{...e,point:new A().copy(e.point),center:new A().copy(e.center)}}let c=new T;for(let t of[`position`,`normal`,`color`])c.setAttribute(t,new h(e[t],3));c.setIndex(new h(e.index,1));let{base:l,axis:u,wing:d,tint:f}=e;return{tree:{branches:i,balls:t.map(s),lamps:n.map(s)},blades:{base:l,axis:u,wing:d,tint:f,total:l.length/3},wood:c,shell:e.shell,level:r}}async function tt(e,t){let n=e<.52?`far`:`normal`,r=performance.now(),i,a=()=>{},o=null,s=0;try{let e=new Worker(new URL(new URL(`model.worker-Bab3GzFW.js`,import.meta.url).href,``+import.meta.url),{type:`module`});i=e,o=await new Promise(r=>{a=()=>r(null),t.addEventListener(`abort`,a,{once:!0}),s=window.setTimeout(a,15e3),e.onmessage=e=>r(e.data),e.onmessageerror=a,e.onerror=e=>{e.preventDefault(),a()},e.postMessage(n)})}catch{}finally{clearTimeout(s),i?.terminate(),t.removeEventListener(`abort`,a)}return t.aborted?null:{...o?et(o):function(e){let t=function(e){let t=K(e),n=()=>t()-.5,r=[],i=[],a=Array.from({length:65},(e,t)=>{let n=t/64;return new A(.026*Math.sin(n*q),I.height*n,.019*Math.sin(n*q*2))});r.push({id:0,parent:-1,path:a,radius:.105,order:0});function o(e,t,a,o,s,c,l){let u=l===1?12:l===2?5:2,d=n()*o*.28,f=Array.from({length:u+1},(e,n)=>{let r=n/u,i=4*r*(1-r),l=t.clone().addScaledVector(J(a),r*o);return l.addScaledVector(J(a+Math.PI/2),d*i),l.y+=s*r-c*i,l}),p=l===1?.009+o*.013:l===2?.005:.0019,m={id:r.length,parent:e,path:f,radius:p,order:l};return r.push(m),l<3&&i.push(m),m}for(let e=0;e<I.tiers;e++){let r=e/I.tiers,i=Math.round(15-10*r+n()*3),s=e*2.4+n();for(let e=0;e<i;e++){let c=s+(e+.44*n())*q/i,l=Y(a,.164+r*.79+.026*n()),u=I.radius*(1-r)**.83*(.91+n()*.24),d=o(0,l,c,u,-.19+r*.44+n()*.25,.11+t()*.12,1),f=Math.round(8+u*8);for(let e=0;e<f;e++){let i=.13+.84*(e+.6*t())/f,a=c+(e%2?-1:1)*(.55+t()*.63),s=(.09+.29*u)*(1-.62*i)*(.73+t()*.54),l=o(d.id,Y(d.path,i),a,s,.035+n()*.18+.112*r,s*(.08+.21*t()),2),p=Math.round(3+15*s);for(let e=0;e<p;e++){let i=.1+.85*(e+t())/p,c=a+(e%2?-1:1)*(.52+t()*.65);o(l.id,Y(l.path,i),c,(.05+.35*s)*(.6+t()*.65),.045+n()*.14+.038*r,.011,3)}}}}for(let e=0;e<30;e++){let t=e/30;o(0,Y(a,.898+.09*t),e*2.4,.155-.12*t,.12,.016,2)}let s=function(e){let t=new Map,n=(e,t,n)=>e*65536+t*256+n,r=e=>Math.floor(e*5);for(let i of e)for(let e=1;e<i.path.length;e++){let a=i.path[e-1],o=i.path[e],s=o.clone().sub(a),c=i.radius*(1-.71*(e-1)/(i.path.length-1)),l={a,axis:s,radius:c,invLengthSq:1/s.lengthSq()};for(let e=r(Math.min(a.x,o.x)-c);e<=r(Math.max(a.x,o.x)+c);e++)for(let i=r(Math.min(a.y,o.y)-c);i<=r(Math.max(a.y,o.y)+c);i++)for(let s=r(Math.min(a.z,o.z)-c);s<=r(Math.max(a.z,o.z)+c);s++){let r=n(e,i,s);t.has(r)||t.set(r,[]),t.get(r).push(l)}}let i=new A;return(e,a)=>{for(let o=r(e.x-a);o<=r(e.x+a);o++)for(let s=r(e.y-a);s<=r(e.y+a);s++)for(let c=r(e.z-a);c<=r(e.z+a);c++){let r=t.get(n(o,s,c));if(r)for(let t of r){i.subVectors(e,t.a);let n=Math.min(1,Math.max(0,i.dot(t.axis)*t.invLengthSq));if(i.addScaledVector(t.axis,-n).lengthSq()<(a+t.radius)**2)return!0}}return!1}}(r),c=K(e+231),l=[],u=[],d=i.map(e=>{let t=e.path.at(-1),n=Math.hypot(t.x,t.z);return{point:t,branch:e.id,score:n/(.05+I.radius*Math.max(.02,1-t.y/I.height)**.86)+c()*.34}}).sort((e,t)=>t.score-e.score);for(let{point:e,branch:t}of d){if(l.length>=I.ballCount)break;let n=e.clone().addScaledVector(new A(e.x,0,e.z).normalize(),.079),i=(.067+c()*.063)*(1-.45*n.y/I.height),a=n.clone();a.y-=i+.052+c()*.055,a.y<.36||a.y>4.14||l.some(e=>e.center.distanceTo(a)<i+e.size+.172)||s(a,i+.009)||(r[t].path.push(n),l.push({point:n,branch:t,center:a,size:i}))}let f=r.filter(e=>e.order>=2).map(e=>{let t=e.path.at(-1),n=Math.hypot(t.x,t.z),r=.11+I.radius*Math.max(.01,1-t.y/I.height)**.88;return{point:t,branch:e.id,score:n/r+.28*c()}}).sort((e,t)=>t.score-e.score);for(let{point:e,branch:t}of f){if(u.length>=I.lampCount)break;if(e.y>I.height||l.some(t=>t.center.distanceTo(e)<t.size+.045)||u.some(t=>t.center.distanceTo(e)<.142))continue;let n=e.clone().addScaledVector(new A(e.x,.75,e.z).normalize(),.029);u.push({point:e,branch:t,center:n,size:.011+c()*.009})}return{branches:r,balls:l,lamps:u}}(I.seed),n=function(e){let t=K(I.seed+2),n=e.branches.map(e=>{if(!e.order)return 0;let n=0;for(let t=1;t<e.path.length;t++)n+=e.path[t].distanceTo(e.path[t-1]);return Math.ceil(n*I.needleDensity*(.68+.54*t())*(e.order===1?.24:1))}),r=n.reduce((e,t)=>e+t,0),i=new Float32Array(3*r),a=new Float32Array(3*r),o=new Float32Array(3*r),s=new Uint8Array(4*r),c=new A,l=new A,u=new A,d=new A,f=new A,p=new A,m=new A(0,1,0),h=new Uint32Array(r);for(let e=0;e<r;e++)h[e]=e;for(let e=r-1;e>0;--e){let n=Math.floor(t()*(e+1)),r=h[e];h[e]=h[n],h[n]=r}let g=Math.round(r*I.lod.far),_=Math.round(r*I.lod.normal),v=0,y=g,b=_,x=0;for(let r of e.branches){if(!r.order)continue;let S=n[r.id],C=Y(r.path,.6),w=e.lamps[0]?.center??new A(0,-100,0);for(let t of e.lamps)C.distanceToSquared(t.center)<C.distanceToSquared(w)&&(w=t.center);let T=U(Math.hypot(C.x,C.z)/(.115+I.radius*(1-C.y/I.height))),E=r.path[0],D=r.path.at(-1),O=Math.max(C.distanceTo(E),C.distanceTo(D))+.11,k=e.balls.filter(e=>C.distanceToSquared(e.center)<(e.size+O)**2),j=t()*.55,M=t()*q,ee=-1;for(let e=0;e<S;e++){let n=h[x++],C=n<g?v++:n<_?y++:b++,E=(e+t())/S,D=E*(r.path.length-1),O=Math.floor(D);c.lerpVectors(r.path[O],r.path[O+1],D-O),O!==ee&&(ee=O,l.subVectors(r.path[O+1],r.path[O]).normalize(),u.crossVectors(l,m).normalize(),d.crossVectors(u,l));let A=M+e*2.4+t()*.48;f.copy(u).multiplyScalar(Math.cos(A)).addScaledVector(d,Math.sin(A)),f.addScaledVector(l,.28+.85*t()+E*E*.66),f.y+=.26,f.normalize(),p.crossVectors(l,f).normalize().multiplyScalar(.002+.0016*t());let N=(.037+.047*t())*(1.12-.27*E);for(let e of k){let t=c.distanceTo(e.center)-e.size-.005;t<N&&(N=Math.max(.003,t))}c.toArray(i,C*3),f.multiplyScalar(N).toArray(a,C*3),p.toArray(o,C*3),s[C*4]=255*(j+.33*t()+.11*E),s[C*4+1]=255*U((.23+.77*T**1.9)*(.42+.55*t()+.21*E)),s[C*4+2]=255*(.36+.64*t())*Math.exp(-c.distanceToSquared(w)*127)}}return{base:i,axis:a,wing:o,tint:s,total:r}}(t),r=Math.round(n.total*I.lod[e]);return{tree:t,blades:n,level:e,wood:function(e){let t=new re,n=[new x(8409655),new x(5847333),new x(4337437),new x(3748377)];for(let r of e)t.add(r.path,r.radius,r.order===0?.007:r.radius*.29,[72,9,5,3][r.order],n[r.order],r.order===0);return t.build()}(t.branches),shell:ne(n,r)}}(n),preparationMs:performance.now()-r}}function nt(){let e=new Audio(z.audio);e.loop=!0;let t=new AudioContext,n=t.createGain(),r=t.createMediaElementSource(e);r.connect(n).connect(t.destination),n.gain.value=0;let i=0,a=!1,o=.46,s=!1;function c(e){let r=t.currentTime;n.gain.cancelScheduledValues(r),n.gain.setTargetAtTime(e,r,.08)}return{async play(n){if(clearTimeout(i),a=n,n)try{await Promise.all([t.resume(),e.play()]),a&&!s&&c(o)}catch(t){if(a&&!s)throw a=!1,e.pause(),t}else c(0),i=window.setTimeout(()=>e.pause(),500)},setVolume(e){o=e,a&&c(e)},dispose(){s=!0,clearTimeout(i),e.pause(),e.removeAttribute(`src`),e.load(),r.disconnect(),n.disconnect(),t.close()}}}var $=n(),rt={light:`M9 18c0-4-4-4.2-4-9a7 7 0 0 1 14 0c0 4.8-4 5-4 9ZM10 21h4M12 17v-6l-2-2m2 2 2-2`,mode:`M12 21a9 9 0 1 1 0-18c5 0 9 3.8 9 8.1 0 2.7-1.6 4.1-4 4.1h-2.1c-1.7 0-2.1 1-1.4 2.2.9 1.6.6 3.6-1.5 3.6ZM7 12a.7.7 0 1 0 0 .1m2-4a.7.7 0 1 0 0 .1m4.8-1a.7.7 0 1 0 0 .1m3.2 3.4a.7.7 0 1 0 0 .1`,snow:`M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.34 7l17.32 10M3.6 10l4.1-.5L6.3 5M17.7 19l-1.4-4.5 4.1-.5M3.34 17 20.66 7M3.6 14l4.1.5L6.3 19M17.7 5l-1.4 4.5 4.1.5`,music:`M9 17.5V6l11-3v12m-11-5 11-3M9 17.5a3.2 2.6-18 1 1-6 1.4 3.2 2.6-18 1 1 6-1.4ZM20 15a3.2 2.6-18 1 1-6 1.4 3.2 2.6-18 1 1 6-1.4Z`,replay:`M3.5 10a8.6 8.6 0 1 1 1.2 7M3.5 4.5V10H9M10 9l5 3-5 3Z`,reset:`M12 2v5m0 10v5M2 12h5m10 0h5m-2 0a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-6.2 0a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0Z`,full:`M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5`,exit:`M8 4v5H3m18 0h-5V4m0 16v-5h5M3 15h5v5`,quality:`m12 2 9 5v10l-9 5-9-5V7Zm0 5.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 1 0 0-8.4Z`,skip:`m5 5 10 7L5 19Zm13 0v14`,check:`m5 12 5 5 9-10`,mouse:`M5 9a7 7 0 1 1 14 0v6a7 7 0 1 1-14 0ZM12 6v4`,sound:`M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14`};function it({name:e}){return $.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:$.jsx(`path`,{d:rt[e]})})}var at={gold:`暖金`,ice:`冰蓝`,rainbow:`彩虹`,breath:`呼吸灯`},ot={AUTO:`自动`,ULTRA:`极致`,HIGH:`高清`,PERFORMANCE:`流畅`};function st({scene:e,enabled:t,fps:n}){let[r,i]=N.useState(!0),[a,o]=N.useState(`gold`),[s,c]=N.useState(!0),[l,u]=N.useState(`AUTO`),[d,f]=N.useState(null),[p,m]=N.useState(!1),[h,g]=N.useState(46),[_,v]=N.useState(!1),[y,b]=N.useState(``),x=N.useRef(null),S=N.useRef(null),C=N.useRef(null),w=()=>e.current.commands;N.useEffect(()=>{let e=()=>v(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,e),()=>{document.removeEventListener(`fullscreenchange`,e),x.current?.dispose(),x.current=null}},[]),N.useEffect(()=>{if(!y)return;let e=setTimeout(()=>b(``),3e3);return()=>clearTimeout(e)},[y]),N.useEffect(()=>{if(t||f(null),!d)return;let e=e=>{S.current?.contains(e.target)||(e.type===`pointerdown`&&e.target instanceof HTMLCanvasElement&&e.preventDefault(),f(null))},n=e=>{e.key===`Escape`&&(f(null),C.current?.focus())};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,n),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,n)}},[t,d]);function T(e,t,n,r,i){return $.jsxs(`button`,{type:`button`,className:`tool`,"aria-label":t,"aria-pressed":r,"aria-expanded":i?i===d:void 0,"data-tool":e,onClick:e=>{w().activity(),C.current=e.currentTarget,f(i&&d!==i?i:null),n(),i&&d!==i&&e.detail===0&&queueMicrotask(()=>{S.current?.querySelector(`.sheet [aria-pressed=true],.sheet input`)?.focus()})},children:[$.jsx(it,{name:e}),$.jsx(`span`,{children:t})]})}function E(e,t,n){return Object.keys(e).map(r=>$.jsxs(`button`,{type:`button`,"aria-pressed":r===t,onClick:()=>{n(r),w().activity(),f(null),C.current?.focus({preventScroll:!0})},children:[d===`mode`&&$.jsx(`i`,{className:`swatch `+r}),e[r],t===r&&$.jsx(it,{name:`check`})]},r))}return $.jsxs($.Fragment,{children:[$.jsxs(`div`,{className:`readout`,"aria-label":`渲染状态`,children:[$.jsx(`i`,{"aria-hidden":`true`}),$.jsx(`span`,{ref:n,children:`–`}),` FPS `,$.jsx(`b`,{}),l]}),$.jsxs(`footer`,{inert:!t,children:[$.jsxs(`div`,{className:`wish`,lang:`en`,children:[$.jsx(`i`,{}),`Merry Christmas`,$.jsx(`i`,{})]}),$.jsxs(`nav`,{onPointerDown:()=>w().activity(),"aria-label":`场景控制`,ref:S,className:`glass`,children:[T(`light`,`灯光`,()=>{i(!r),w().lights(!r)},r),T(`mode`,`灯光模式`,()=>{},void 0,`mode`),T(`snow`,`雪花`,()=>{c(!s),w().snow(!s)},s),T(`music`,`音乐`,async function(){let e=!p;m(e);try{x.current??=nt(),await x.current.play(e)}catch{m(!1),b(`音乐暂时无法播放`)}},p,`music`),$.jsx(`div`,{className:`divider`}),T(`replay`,`重播开屏`,()=>e.current.timeline.replay()),T(`reset`,`恢复视角`,()=>w().reset()),T(_?`exit`:`full`,_?`退出全屏`:`全屏`,async function(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{b(`浏览器未允许全屏`)}}),T(`quality`,`画质`,()=>{},void 0,`quality`),d&&$.jsxs(`div`,{className:`sheet glass `+d,role:`group`,"aria-label":{mode:`选择灯光模式`,quality:`选择画质`,music:`音乐音量`}[d],children:[d===`mode`&&E(at,a,e=>{o(e),w().mode(e),r||(i(!0),w().lights(!0))}),d===`quality`&&E(ot,l,e=>{u(e),w().setQuality(e)}),d===`music`&&$.jsxs($.Fragment,{children:[$.jsx(it,{name:`sound`}),$.jsx(`input`,{type:`range`,"aria-label":`音量`,min:`0`,max:`100`,value:h,onChange:e=>{let t=Number(e.target.value);g(t),x.current?.setVolume(t/100),w().activity()}}),$.jsxs(`span`,{children:[h,`%`]})]})]})]}),$.jsxs(`div`,{className:`hint`,children:[$.jsx(it,{name:`mouse`}),$.jsx(`span`,{children:`拖动旋转 · 滚轮缩放`}),$.jsx(`span`,{children:`单指旋转 · 双指缩放`})]}),y&&$.jsx(`div`,{className:`notice`,role:`alert`,children:y})]})]})}function ct({report:e,status:t}){let n=N.useRef(null),r=N.useRef(null),i=N.useRef(null),[a,o]=N.useState(`LOADING`);N.useEffect(()=>{let t=new AbortController,a=!0,s;return queueMicrotask(async()=>{if(a&&n.current)try{let c=n.current;if(!c.getContext(`webgl2`,{alpha:!0,antialias:F.antialias})){e(`unsupported`);return}let l=await tt(c.clientWidth/Math.max(1,c.clientHeight),t.signal);if(!a||!l)return;s=B(c,e=>{let t=de(e,l,e=>{a&&o(e)},e=>c.parentElement?.style.setProperty(`--ui`,String(e)));r.current=t;let n=0,s=0,u=t.update;return t.update=(e,t=e)=>{u(e,t),t===0?(n=0,s=0):(n+=t,s++,n>=.65&&(i.current&&(i.current.textContent=String(Math.round(s/n))),n=s=0))},t},e)}catch(t){console.error(t),e(`error`)}}),()=>{a=!1,t.abort(),s?.dispose(),r.current=null}},[e]);let s=a===`INTERACTIVE`;return $.jsxs($.Fragment,{children:[$.jsx(`canvas`,{ref:n,"data-phase":a,tabIndex:s?0:-1,"aria-label":`三维圣诞树，方向键旋转和调整视角，加减键缩放，Home 恢复默认视角`}),$.jsx(st,{scene:r,enabled:s&&t===`ready`,fps:i}),!s&&$.jsxs(`button`,{className:`playback`,type:`button`,onClick:()=>r.current?.timeline.skip(),children:[$.jsx(it,{name:`skip`}),`跳过动画`]})]})}var lt={starting:`正在初始化渲染器`,ready:`WebGL 2.0`,lost:`图形上下文丢失，等待恢复`,unsupported:`无法使用 WebGL 2，请检查浏览器硬件加速设置`,error:`渲染失败，请刷新后重试`};r.createRoot(document.getElementById(`root`)).render($.jsx(N.StrictMode,{children:$.jsx(function(){let[e,t]=N.useState(`starting`);return $.jsxs(`main`,{"data-status":e,children:[$.jsx(ct,{report:t,status:e}),$.jsxs(`header`,{lang:`en`,children:[$.jsxs(`svg`,{viewBox:`-24 -26 48 52`,"aria-hidden":`true`,children:[$.jsx(`path`,{d:`M0-26Q1-2 18 0Q1 2 0 26Q-1 2-18 0Q-1-2 0-26M-11-13L0-3L11-13L3 0L11 13L0 3L-11 13L-3 0Z`}),$.jsx(`circle`,{r:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`.6`})]}),$.jsxs(`h1`,{children:[$.jsx(`small`,{children:`Christmas`}),`Eternal `,$.jsx(`em`,{children:`Glow`})]})]}),e!==`ready`&&e!==`starting`&&$.jsx(`p`,{role:`status`,children:lt[e]})]})},{})}));
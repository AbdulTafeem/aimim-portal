(()=>{var e={};e.id=931,e.ids=[931],e.modules={2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},7539:(e,t,i)=>{"use strict";i.r(t),i.d(t,{GlobalError:()=>n.a,__next_app__:()=>p,originalPathname:()=>h,pages:()=>c,routeModule:()=>u,tree:()=>d}),i(908),i(7372),i(5866);var s=i(3191),r=i(8716),a=i(7922),n=i.n(a),o=i(5231),l={};for(let e in o)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(l[e]=()=>o[e]);i.d(t,l);let d=["",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(i.bind(i,908)),"E:\\SIR 2026 SUNCITY\\app\\page.tsx"]}]},{layout:[()=>Promise.resolve().then(i.bind(i,7372)),"E:\\SIR 2026 SUNCITY\\app\\layout.tsx"],"not-found":[()=>Promise.resolve().then(i.t.bind(i,5866,23)),"next/dist/client/components/not-found-error"]}],c=["E:\\SIR 2026 SUNCITY\\app\\page.tsx"],h="/page",p={require:i,loadChunk:()=>Promise.resolve()},u=new s.AppPageRouteModule({definition:{kind:r.x.APP_PAGE,page:"/page",pathname:"/",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:d}})},5321:(e,t,i)=>{Promise.resolve().then(i.bind(i,4048))},1160:(e,t,i)=>{Promise.resolve().then(i.bind(i,4062))},8107:(e,t,i)=>{Promise.resolve().then(i.t.bind(i,2994,23)),Promise.resolve().then(i.t.bind(i,6114,23)),Promise.resolve().then(i.t.bind(i,9727,23)),Promise.resolve().then(i.t.bind(i,9671,23)),Promise.resolve().then(i.t.bind(i,1868,23)),Promise.resolve().then(i.t.bind(i,4759,23))},4048:(e,t,i)=>{"use strict";let s;i.r(t),i.d(t,{default:()=>nN});var r,a,n=i(326),o=i(7577),l=i.n(o),d=i(962);function c(e){return null!==e&&"object"==typeof e&&"function"==typeof e.start}let h=e=>Array.isArray(e);function p(e,t){if(!Array.isArray(t))return!1;let i=t.length;if(i!==e.length)return!1;for(let s=0;s<i;s++)if(t[s]!==e[s])return!1;return!0}function u(e){return"string"==typeof e||Array.isArray(e)}function m(e){let t=[{},{}];return null==e||e.values.forEach((e,i)=>{t[0][i]=e.get(),t[1][i]=e.getVelocity()}),t}function f(e,t,i,s){if("function"==typeof t){let[r,a]=m(s);t=t(void 0!==i?i:e.custom,r,a)}if("string"==typeof t&&(t=e.variants&&e.variants[t]),"function"==typeof t){let[r,a]=m(s);t=t(void 0!==i?i:e.custom,r,a)}return t}function g(e,t,i){let s=e.getProps();return f(s,t,void 0!==i?i:s.custom,e)}let x=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],k=["initial",...x];function v(e){let t;return()=>(void 0===t&&(t=e()),t)}let b=v(()=>void 0!==window.ScrollTimeline);class y{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let i=0;i<this.animations.length;i++)this.animations[i][e]=t}attachTimeline(e,t){let i=this.animations.map(i=>b()&&i.attachTimeline?i.attachTimeline(e):"function"==typeof t?t(i):void 0);return()=>{i.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class j extends y{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}function w(e,t){return e?e[t]||e.default||e:void 0}function N(e){let t=0,i=e.next(t);for(;!i.done&&t<2e4;)t+=50,i=e.next(t);return t>=2e4?1/0:t}function S(e){return"function"==typeof e}function A(e,t){e.timeline=t,e.onfinish=null}let P=e=>Array.isArray(e)&&"number"==typeof e[0],C={linearEasing:void 0},T=function(e,t){let i=v(e);return()=>{var e;return null!==(e=C[t])&&void 0!==e?e:i()}}(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch(e){return!1}return!0},"linearEasing"),M=(e,t,i)=>{let s=t-e;return 0===s?1:(i-e)/s},D=(e,t,i=10)=>{let s="",r=Math.max(Math.round(t/i),2);for(let t=0;t<r;t++)s+=e(M(0,r-1,t))+", ";return`linear(${s.substring(0,s.length-2)})`},R=([e,t,i,s])=>`cubic-bezier(${e}, ${t}, ${i}, ${s})`,E={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:R([0,.65,.55,1]),circOut:R([.55,0,1,.45]),backIn:R([.31,.01,.66,-.59]),backOut:R([.33,1.53,.69,.99])},z={x:!1,y:!1};function V(e,t){let i=function(e,t,i){if(e instanceof Element)return[e];if("string"==typeof e){let t=document.querySelectorAll(e);return t?Array.from(t):[]}return Array.from(e)}(e),s=new AbortController;return[i,{passive:!0,...t,signal:s.signal},()=>s.abort()]}function I(e){return t=>{"touch"===t.pointerType||z.x||z.y||e(t)}}let L=(e,t)=>!!t&&(e===t||L(e,t.parentElement)),F=e=>"mouse"===e.pointerType?"number"!=typeof e.button||e.button<=0:!1!==e.isPrimary,B=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]),_=new WeakSet;function O(e){return t=>{"Enter"===t.key&&e(t)}}function U(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}let $=(e,t)=>{let i=e.currentTarget;if(!i)return;let s=O(()=>{if(_.has(i))return;U(i,"down");let e=O(()=>{U(i,"up")});i.addEventListener("keyup",e,t),i.addEventListener("blur",()=>U(i,"cancel"),t)});i.addEventListener("keydown",s,t),i.addEventListener("blur",()=>i.removeEventListener("keydown",s),t)};function q(e){return F(e)&&!(z.x||z.y)}let W=e=>1e3*e,Y=e=>e/1e3,H=e=>e,K=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],G=new Set(K),X=new Set(["width","height","top","left","right","bottom",...K]),J=e=>!!(e&&"object"==typeof e&&e.mix&&e.toValue),Z=e=>h(e)?e[e.length-1]||0:e,Q={skipAnimations:!1,useManualTiming:!1},ee=["read","resolveKeyframes","update","preRender","render","postRender"];function et(e,t){let i=!1,s=!0,r={delta:0,timestamp:0,isProcessing:!1},a=()=>i=!0,n=ee.reduce((e,t)=>(e[t]=function(e){let t=new Set,i=new Set,s=!1,r=!1,a=new WeakSet,n={delta:0,timestamp:0,isProcessing:!1};function o(t){a.has(t)&&(l.schedule(t),e()),t(n)}let l={schedule:(e,r=!1,n=!1)=>{let o=n&&s?t:i;return r&&a.add(e),o.has(e)||o.add(e),e},cancel:e=>{i.delete(e),a.delete(e)},process:e=>{if(n=e,s){r=!0;return}s=!0,[t,i]=[i,t],t.forEach(o),t.clear(),s=!1,r&&(r=!1,l.process(e))}};return l}(a),e),{}),{read:o,resolveKeyframes:l,update:d,preRender:c,render:h,postRender:p}=n,u=()=>{let a=Q.useManualTiming?r.timestamp:performance.now();i=!1,r.delta=s?1e3/60:Math.max(Math.min(a-r.timestamp,40),1),r.timestamp=a,r.isProcessing=!0,o.process(r),l.process(r),d.process(r),c.process(r),h.process(r),p.process(r),r.isProcessing=!1,i&&t&&(s=!1,e(u))},m=()=>{i=!0,s=!0,r.isProcessing||e(u)};return{schedule:ee.reduce((e,t)=>{let s=n[t];return e[t]=(e,t=!1,r=!1)=>(i||m(),s.schedule(e,t,r)),e},{}),cancel:e=>{for(let t=0;t<ee.length;t++)n[ee[t]].cancel(e)},state:r,steps:n}}let{schedule:ei,cancel:es,state:er,steps:ea}=et("undefined"!=typeof requestAnimationFrame?requestAnimationFrame:H,!0);function en(){s=void 0}let eo={now:()=>(void 0===s&&eo.set(er.isProcessing||Q.useManualTiming?er.timestamp:performance.now()),s),set:e=>{s=e,queueMicrotask(en)}};function el(e,t){-1===e.indexOf(t)&&e.push(t)}function ed(e,t){let i=e.indexOf(t);i>-1&&e.splice(i,1)}class ec{constructor(){this.subscriptions=[]}add(e){return el(this.subscriptions,e),()=>ed(this.subscriptions,e)}notify(e,t,i){let s=this.subscriptions.length;if(s){if(1===s)this.subscriptions[0](e,t,i);else for(let r=0;r<s;r++){let s=this.subscriptions[r];s&&s(e,t,i)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}let eh=e=>!isNaN(parseFloat(e)),ep={current:void 0};class eu{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(e,t=!0)=>{let i=eo.now();this.updatedAt!==i&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),t&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=eo.now(),null===this.canTrackVelocity&&void 0!==e&&(this.canTrackVelocity=eh(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new ec);let i=this.events[e].add(t);return"change"===e?()=>{i(),ei.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){t&&this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e,t)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return ep.current&&ep.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){var e;let t=eo.now();if(!this.canTrackVelocity||void 0===this.prevFrameValue||t-this.updatedAt>30)return 0;let i=Math.min(this.updatedAt-this.prevUpdatedAt,30);return e=parseFloat(this.current)-parseFloat(this.prevFrameValue),i?1e3/i*e:0}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function em(e,t){return new eu(e,t)}let ef=e=>!!(e&&e.getVelocity);function eg(e,t){let i=e.getValue("willChange");if(ef(i)&&i.add)return i.add(t)}let ex=e=>e.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),ek="data-"+ex("framerAppearId"),ev={current:!1},eb=(e,t,i)=>(((1-3*i+3*t)*e+(3*i-6*t))*e+3*t)*e;function ey(e,t,i,s){if(e===t&&i===s)return H;let r=t=>(function(e,t,i,s,r){let a,n;let o=0;do(a=eb(n=t+(i-t)/2,s,r)-e)>0?i=n:t=n;while(Math.abs(a)>1e-7&&++o<12);return n})(t,0,1,e,i);return e=>0===e||1===e?e:eb(r(e),t,s)}let ej=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,ew=e=>t=>1-e(1-t),eN=ey(.33,1.53,.69,.99),eS=ew(eN),eA=ej(eS),eP=e=>(e*=2)<1?.5*eS(e):.5*(2-Math.pow(2,-10*(e-1))),eC=e=>1-Math.sin(Math.acos(e)),eT=ew(eC),eM=ej(eC),eD=e=>/^0[^.\s]+$/u.test(e),eR=(e,t,i)=>i>t?t:i<e?e:i,eE={test:e=>"number"==typeof e,parse:parseFloat,transform:e=>e},ez={...eE,transform:e=>eR(0,1,e)},eV={...eE,default:1},eI=e=>Math.round(1e5*e)/1e5,eL=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu,eF=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,eB=(e,t)=>i=>!!("string"==typeof i&&eF.test(i)&&i.startsWith(e)||t&&null!=i&&Object.prototype.hasOwnProperty.call(i,t)),e_=(e,t,i)=>s=>{if("string"!=typeof s)return s;let[r,a,n,o]=s.match(eL);return{[e]:parseFloat(r),[t]:parseFloat(a),[i]:parseFloat(n),alpha:void 0!==o?parseFloat(o):1}},eO=e=>eR(0,255,e),eU={...eE,transform:e=>Math.round(eO(e))},e$={test:eB("rgb","red"),parse:e_("red","green","blue"),transform:({red:e,green:t,blue:i,alpha:s=1})=>"rgba("+eU.transform(e)+", "+eU.transform(t)+", "+eU.transform(i)+", "+eI(ez.transform(s))+")"},eq={test:eB("#"),parse:function(e){let t="",i="",s="",r="";return e.length>5?(t=e.substring(1,3),i=e.substring(3,5),s=e.substring(5,7),r=e.substring(7,9)):(t=e.substring(1,2),i=e.substring(2,3),s=e.substring(3,4),r=e.substring(4,5),t+=t,i+=i,s+=s,r+=r),{red:parseInt(t,16),green:parseInt(i,16),blue:parseInt(s,16),alpha:r?parseInt(r,16)/255:1}},transform:e$.transform},eW=e=>({test:t=>"string"==typeof t&&t.endsWith(e)&&1===t.split(" ").length,parse:parseFloat,transform:t=>`${t}${e}`}),eY=eW("deg"),eH=eW("%"),eK=eW("px"),eG=eW("vh"),eX=eW("vw"),eJ={...eH,parse:e=>eH.parse(e)/100,transform:e=>eH.transform(100*e)},eZ={test:eB("hsl","hue"),parse:e_("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:i,alpha:s=1})=>"hsla("+Math.round(e)+", "+eH.transform(eI(t))+", "+eH.transform(eI(i))+", "+eI(ez.transform(s))+")"},eQ={test:e=>e$.test(e)||eq.test(e)||eZ.test(e),parse:e=>e$.test(e)?e$.parse(e):eZ.test(e)?eZ.parse(e):eq.parse(e),transform:e=>"string"==typeof e?e:e.hasOwnProperty("red")?e$.transform(e):eZ.transform(e)},e0=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,e1="number",e2="color",e5=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function e4(e){let t=e.toString(),i=[],s={color:[],number:[],var:[]},r=[],a=0,n=t.replace(e5,e=>(eQ.test(e)?(s.color.push(a),r.push(e2),i.push(eQ.parse(e))):e.startsWith("var(")?(s.var.push(a),r.push("var"),i.push(e)):(s.number.push(a),r.push(e1),i.push(parseFloat(e))),++a,"${}")).split("${}");return{values:i,split:n,indexes:s,types:r}}function e3(e){return e4(e).values}function e6(e){let{split:t,types:i}=e4(e),s=t.length;return e=>{let r="";for(let a=0;a<s;a++)if(r+=t[a],void 0!==e[a]){let t=i[a];t===e1?r+=eI(e[a]):t===e2?r+=eQ.transform(e[a]):r+=e[a]}return r}}let e8=e=>"number"==typeof e?0:e,e9={test:function(e){var t,i;return isNaN(e)&&"string"==typeof e&&((null===(t=e.match(eL))||void 0===t?void 0:t.length)||0)+((null===(i=e.match(e0))||void 0===i?void 0:i.length)||0)>0},parse:e3,createTransformer:e6,getAnimatableNone:function(e){let t=e3(e);return e6(e)(t.map(e8))}},e7=new Set(["brightness","contrast","saturate","opacity"]);function te(e){let[t,i]=e.slice(0,-1).split("(");if("drop-shadow"===t)return e;let[s]=i.match(eL)||[];if(!s)return e;let r=i.replace(s,""),a=e7.has(t)?1:0;return s!==i&&(a*=100),t+"("+a+r+")"}let tt=/\b([a-z-]*)\(.*?\)/gu,ti={...e9,getAnimatableNone:e=>{let t=e.match(tt);return t?t.map(te).join(" "):e}},ts={...eE,transform:Math.round},tr={borderWidth:eK,borderTopWidth:eK,borderRightWidth:eK,borderBottomWidth:eK,borderLeftWidth:eK,borderRadius:eK,radius:eK,borderTopLeftRadius:eK,borderTopRightRadius:eK,borderBottomRightRadius:eK,borderBottomLeftRadius:eK,width:eK,maxWidth:eK,height:eK,maxHeight:eK,top:eK,right:eK,bottom:eK,left:eK,padding:eK,paddingTop:eK,paddingRight:eK,paddingBottom:eK,paddingLeft:eK,margin:eK,marginTop:eK,marginRight:eK,marginBottom:eK,marginLeft:eK,backgroundPositionX:eK,backgroundPositionY:eK,rotate:eY,rotateX:eY,rotateY:eY,rotateZ:eY,scale:eV,scaleX:eV,scaleY:eV,scaleZ:eV,skew:eY,skewX:eY,skewY:eY,distance:eK,translateX:eK,translateY:eK,translateZ:eK,x:eK,y:eK,z:eK,perspective:eK,transformPerspective:eK,opacity:ez,originX:eJ,originY:eJ,originZ:eK,zIndex:ts,size:eK,fillOpacity:ez,strokeOpacity:ez,numOctaves:ts},ta={...tr,color:eQ,backgroundColor:eQ,outlineColor:eQ,fill:eQ,stroke:eQ,borderColor:eQ,borderTopColor:eQ,borderRightColor:eQ,borderBottomColor:eQ,borderLeftColor:eQ,filter:ti,WebkitFilter:ti},tn=e=>ta[e];function to(e,t){let i=tn(e);return i!==ti&&(i=e9),i.getAnimatableNone?i.getAnimatableNone(t):void 0}let tl=new Set(["auto","none","0"]),td=e=>e===eE||e===eK,tc=(e,t)=>parseFloat(e.split(", ")[t]),th=(e,t)=>(i,{transform:s})=>{if("none"===s||!s)return 0;let r=s.match(/^matrix3d\((.+)\)$/u);if(r)return tc(r[1],t);{let t=s.match(/^matrix\((.+)\)$/u);return t?tc(t[1],e):0}},tp=new Set(["x","y","z"]),tu=K.filter(e=>!tp.has(e)),tm={width:({x:e},{paddingLeft:t="0",paddingRight:i="0"})=>e.max-e.min-parseFloat(t)-parseFloat(i),height:({y:e},{paddingTop:t="0",paddingBottom:i="0"})=>e.max-e.min-parseFloat(t)-parseFloat(i),top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:th(4,13),y:th(5,14)};tm.translateX=tm.x,tm.translateY=tm.y;let tf=new Set,tg=!1,tx=!1;function tk(){if(tx){let e=Array.from(tf).filter(e=>e.needsMeasurement),t=new Set(e.map(e=>e.element)),i=new Map;t.forEach(e=>{let t=function(e){let t=[];return tu.forEach(i=>{let s=e.getValue(i);void 0!==s&&(t.push([i,s.get()]),s.set(i.startsWith("scale")?1:0))}),t}(e);t.length&&(i.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=i.get(e);t&&t.forEach(([t,i])=>{var s;null===(s=e.getValue(t))||void 0===s||s.set(i)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{void 0!==e.suspendedScrollY&&window.scrollTo(0,e.suspendedScrollY)})}tx=!1,tg=!1,tf.forEach(e=>e.complete()),tf.clear()}function tv(){tf.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(tx=!0)})}class tb{constructor(e,t,i,s,r,a=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=s,this.element=r,this.isAsync=a}scheduleResolve(){this.isScheduled=!0,this.isAsync?(tf.add(this),tg||(tg=!0,ei.read(tv),ei.resolveKeyframes(tk))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:s}=this;for(let r=0;r<e.length;r++)if(null===e[r]){if(0===r){let r=null==s?void 0:s.get(),a=e[e.length-1];if(void 0!==r)e[0]=r;else if(i&&t){let s=i.readValue(t,a);null!=s&&(e[0]=s)}void 0===e[0]&&(e[0]=a),s&&void 0===r&&s.set(e[0])}else e[r]=e[r-1]}}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),tf.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,tf.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}let ty=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),tj=e=>t=>"string"==typeof t&&t.startsWith(e),tw=tj("--"),tN=tj("var(--"),tS=e=>!!tN(e)&&tA.test(e.split("/*")[0].trim()),tA=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,tP=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,tC=e=>t=>t.test(e),tT=[eE,eK,eH,eY,eX,eG,{test:e=>"auto"===e,parse:e=>e}],tM=e=>tT.find(tC(e));class tD extends tb{constructor(e,t,i,s,r){super(e,t,i,s,r,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t||!t.current)return;super.readKeyframes();for(let i=0;i<e.length;i++){let s=e[i];if("string"==typeof s&&tS(s=s.trim())){let r=function e(t,i,s=1){H(s<=4,`Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`);let[r,a]=function(e){let t=tP.exec(e);if(!t)return[,];let[,i,s,r]=t;return[`--${null!=i?i:s}`,r]}(t);if(!r)return;let n=window.getComputedStyle(i).getPropertyValue(r);if(n){let e=n.trim();return ty(e)?parseFloat(e):e}return tS(a)?e(a,i,s+1):a}(s,t.current);void 0!==r&&(e[i]=r),i===e.length-1&&(this.finalKeyframe=s)}}if(this.resolveNoneKeyframes(),!X.has(i)||2!==e.length)return;let[s,r]=e,a=tM(s),n=tM(r);if(a!==n){if(td(a)&&td(n))for(let t=0;t<e.length;t++){let i=e[t];"string"==typeof i&&(e[t]=parseFloat(i))}else this.needsMeasurement=!0}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let t=0;t<e.length;t++){var s;("number"==typeof(s=e[t])?0===s:null===s||"none"===s||"0"===s||eD(s))&&i.push(t)}i.length&&function(e,t,i){let s,r=0;for(;r<e.length&&!s;){let t=e[r];"string"==typeof t&&!tl.has(t)&&e4(t).values.length&&(s=e[r]),r++}if(s&&i)for(let r of t)e[r]=to(i,s)}(e,i,t)}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e||!e.current)return;"height"===i&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=tm[i](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;let s=t[t.length-1];void 0!==s&&e.getValue(i,s).jump(s,!1)}measureEndState(){var e;let{element:t,name:i,unresolvedKeyframes:s}=this;if(!t||!t.current)return;let r=t.getValue(i);r&&r.jump(this.measuredOrigin,!1);let a=s.length-1,n=s[a];s[a]=tm[i](t.measureViewportBox(),window.getComputedStyle(t.current)),null!==n&&void 0===this.finalKeyframe&&(this.finalKeyframe=n),(null===(e=this.removedTransforms)||void 0===e?void 0:e.length)&&this.removedTransforms.forEach(([e,i])=>{t.getValue(e).set(i)}),this.resolveNoneKeyframes()}}let tR=(e,t)=>"zIndex"!==t&&!!("number"==typeof e||Array.isArray(e)||"string"==typeof e&&(e9.test(e)||"0"===e)&&!e.startsWith("url(")),tE=e=>null!==e;function tz(e,{repeat:t,repeatType:i="loop"},s){let r=e.filter(tE),a=t&&"loop"!==i&&t%2==1?0:r.length-1;return a&&void 0!==s?s:r[a]}class tV{constructor({autoplay:e=!0,delay:t=0,type:i="keyframes",repeat:s=0,repeatDelay:r=0,repeatType:a="loop",...n}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=eo.now(),this.options={autoplay:e,delay:t,type:i,repeat:s,repeatDelay:r,repeatType:a,...n},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt&&this.resolvedAt-this.createdAt>40?this.resolvedAt:this.createdAt}get resolved(){return this._resolved||this.hasAttemptedResolve||(tv(),tk()),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=eo.now(),this.hasAttemptedResolve=!0;let{name:i,type:s,velocity:r,delay:a,onComplete:n,onUpdate:o,isGenerator:l}=this.options;if(!l&&!function(e,t,i,s){let r=e[0];if(null===r)return!1;if("display"===t||"visibility"===t)return!0;let a=e[e.length-1],n=tR(r,t),o=tR(a,t);return H(n===o,`You are trying to animate ${t} from "${r}" to "${a}". ${r} is not an animatable value - to enable this animation set ${r} to a value animatable to ${a} via the \`style\` property.`),!!n&&!!o&&(function(e){let t=e[0];if(1===e.length)return!0;for(let i=0;i<e.length;i++)if(e[i]!==t)return!0}(e)||("spring"===i||S(i))&&s)}(e,i,s,r)){if(ev.current||!a){o&&o(tz(e,this.options,t)),n&&n(),this.resolveFinishedPromise();return}this.options.duration=0}let d=this.initPlayback(e,t);!1!==d&&(this._resolved={keyframes:e,finalKeyframe:t,...d},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}let tI=(e,t,i)=>e+(t-e)*i;function tL(e,t,i){return(i<0&&(i+=1),i>1&&(i-=1),i<1/6)?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*(2/3-i)*6:e}function tF(e,t){return i=>i>0?t:e}let tB=(e,t,i)=>{let s=e*e,r=i*(t*t-s)+s;return r<0?0:Math.sqrt(r)},t_=[eq,e$,eZ],tO=e=>t_.find(t=>t.test(e));function tU(e){let t=tO(e);if(H(!!t,`'${e}' is not an animatable color. Use the equivalent color code instead.`),!t)return!1;let i=t.parse(e);return t===eZ&&(i=function({hue:e,saturation:t,lightness:i,alpha:s}){e/=360,i/=100;let r=0,a=0,n=0;if(t/=100){let s=i<.5?i*(1+t):i+t-i*t,o=2*i-s;r=tL(o,s,e+1/3),a=tL(o,s,e),n=tL(o,s,e-1/3)}else r=a=n=i;return{red:Math.round(255*r),green:Math.round(255*a),blue:Math.round(255*n),alpha:s}}(i)),i}let t$=(e,t)=>{let i=tU(e),s=tU(t);if(!i||!s)return tF(e,t);let r={...i};return e=>(r.red=tB(i.red,s.red,e),r.green=tB(i.green,s.green,e),r.blue=tB(i.blue,s.blue,e),r.alpha=tI(i.alpha,s.alpha,e),e$.transform(r))},tq=(e,t)=>i=>t(e(i)),tW=(...e)=>e.reduce(tq),tY=new Set(["none","hidden"]);function tH(e,t){return i=>tI(e,t,i)}function tK(e){return"number"==typeof e?tH:"string"==typeof e?tS(e)?tF:eQ.test(e)?t$:tJ:Array.isArray(e)?tG:"object"==typeof e?eQ.test(e)?t$:tX:tF}function tG(e,t){let i=[...e],s=i.length,r=e.map((e,i)=>tK(e)(e,t[i]));return e=>{for(let t=0;t<s;t++)i[t]=r[t](e);return i}}function tX(e,t){let i={...e,...t},s={};for(let r in i)void 0!==e[r]&&void 0!==t[r]&&(s[r]=tK(e[r])(e[r],t[r]));return e=>{for(let t in s)i[t]=s[t](e);return i}}let tJ=(e,t)=>{let i=e9.createTransformer(t),s=e4(e),r=e4(t);return s.indexes.var.length===r.indexes.var.length&&s.indexes.color.length===r.indexes.color.length&&s.indexes.number.length>=r.indexes.number.length?tY.has(e)&&!r.values.length||tY.has(t)&&!s.values.length?function(e,t){return tY.has(e)?i=>i<=0?e:t:i=>i>=1?t:e}(e,t):tW(tG(function(e,t){var i;let s=[],r={color:0,var:0,number:0};for(let a=0;a<t.values.length;a++){let n=t.types[a],o=e.indexes[n][r[n]],l=null!==(i=e.values[o])&&void 0!==i?i:0;s[a]=l,r[n]++}return s}(s,r),r.values),i):(H(!0,`Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`),tF(e,t))};function tZ(e,t,i){return"number"==typeof e&&"number"==typeof t&&"number"==typeof i?tI(e,t,i):tK(e)(e,t)}function tQ(e,t,i){var s,r;let a=Math.max(t-5,0);return s=i-e(a),(r=t-a)?1e3/r*s:0}let t0={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function t1(e,t){return e*Math.sqrt(1-t*t)}let t2=["duration","bounce"],t5=["stiffness","damping","mass"];function t4(e,t){return t.some(t=>void 0!==e[t])}function t3(e=t0.visualDuration,t=t0.bounce){let i;let s="object"!=typeof e?{visualDuration:e,keyframes:[0,1],bounce:t}:e,{restSpeed:r,restDelta:a}=s,n=s.keyframes[0],o=s.keyframes[s.keyframes.length-1],l={done:!1,value:n},{stiffness:d,damping:c,mass:h,duration:p,velocity:u,isResolvedFromDuration:m}=function(e){let t={velocity:t0.velocity,stiffness:t0.stiffness,damping:t0.damping,mass:t0.mass,isResolvedFromDuration:!1,...e};if(!t4(e,t5)&&t4(e,t2)){if(e.visualDuration){let i=2*Math.PI/(1.2*e.visualDuration),s=i*i,r=2*eR(.05,1,1-(e.bounce||0))*Math.sqrt(s);t={...t,mass:t0.mass,stiffness:s,damping:r}}else{let i=function({duration:e=t0.duration,bounce:t=t0.bounce,velocity:i=t0.velocity,mass:s=t0.mass}){let r,a;H(e<=W(t0.maxDuration),"Spring duration must be 10 seconds or less");let n=1-t;n=eR(t0.minDamping,t0.maxDamping,n),e=eR(t0.minDuration,t0.maxDuration,Y(e)),n<1?(r=t=>{let s=t*n,r=s*e;return .001-(s-i)/t1(t,n)*Math.exp(-r)},a=t=>{let s=t*n*e,a=Math.pow(n,2)*Math.pow(t,2)*e,o=t1(Math.pow(t,2),n);return(s*i+i-a)*Math.exp(-s)*(-r(t)+.001>0?-1:1)/o}):(r=t=>-.001+Math.exp(-t*e)*((t-i)*e+1),a=t=>e*e*(i-t)*Math.exp(-t*e));let o=function(e,t,i){let s=i;for(let i=1;i<12;i++)s-=e(s)/t(s);return s}(r,a,5/e);if(e=W(e),isNaN(o))return{stiffness:t0.stiffness,damping:t0.damping,duration:e};{let t=Math.pow(o,2)*s;return{stiffness:t,damping:2*n*Math.sqrt(s*t),duration:e}}}(e);(t={...t,...i,mass:t0.mass}).isResolvedFromDuration=!0}}return t}({...s,velocity:-Y(s.velocity||0)}),f=u||0,g=c/(2*Math.sqrt(d*h)),x=o-n,k=Y(Math.sqrt(d/h)),v=5>Math.abs(x);if(r||(r=v?t0.restSpeed.granular:t0.restSpeed.default),a||(a=v?t0.restDelta.granular:t0.restDelta.default),g<1){let e=t1(k,g);i=t=>o-Math.exp(-g*k*t)*((f+g*k*x)/e*Math.sin(e*t)+x*Math.cos(e*t))}else if(1===g)i=e=>o-Math.exp(-k*e)*(x+(f+k*x)*e);else{let e=k*Math.sqrt(g*g-1);i=t=>{let i=Math.exp(-g*k*t),s=Math.min(e*t,300);return o-i*((f+g*k*x)*Math.sinh(s)+e*x*Math.cosh(s))/e}}let b={calculatedDuration:m&&p||null,next:e=>{let t=i(e);if(m)l.done=e>=p;else{let s=0;g<1&&(s=0===e?W(f):tQ(i,e,t));let n=Math.abs(s)<=r,d=Math.abs(o-t)<=a;l.done=n&&d}return l.value=l.done?o:t,l},toString:()=>{let e=Math.min(N(b),2e4),t=D(t=>b.next(e*t).value,e,30);return e+"ms "+t}};return b}function t6({keyframes:e,velocity:t=0,power:i=.8,timeConstant:s=325,bounceDamping:r=10,bounceStiffness:a=500,modifyTarget:n,min:o,max:l,restDelta:d=.5,restSpeed:c}){let h,p;let u=e[0],m={done:!1,value:u},f=e=>void 0!==o&&e<o||void 0!==l&&e>l,g=e=>void 0===o?l:void 0===l?o:Math.abs(o-e)<Math.abs(l-e)?o:l,x=i*t,k=u+x,v=void 0===n?k:n(k);v!==k&&(x=v-u);let b=e=>-x*Math.exp(-e/s),y=e=>v+b(e),j=e=>{let t=b(e),i=y(e);m.done=Math.abs(t)<=d,m.value=m.done?v:i},w=e=>{f(m.value)&&(h=e,p=t3({keyframes:[m.value,g(m.value)],velocity:tQ(y,e,m.value),damping:r,stiffness:a,restDelta:d,restSpeed:c}))};return w(0),{calculatedDuration:null,next:e=>{let t=!1;return(p||void 0!==h||(t=!0,j(e),w(e)),void 0!==h&&e>=h)?p.next(e-h):(t||j(e),m)}}}let t8=ey(.42,0,1,1),t9=ey(0,0,.58,1),t7=ey(.42,0,.58,1),ie=e=>Array.isArray(e)&&"number"!=typeof e[0],it={linear:H,easeIn:t8,easeInOut:t7,easeOut:t9,circIn:eC,circInOut:eM,circOut:eT,backIn:eS,backInOut:eA,backOut:eN,anticipate:eP},ii=e=>{if(P(e)){H(4===e.length,"Cubic bezier arrays must contain four numerical values.");let[t,i,s,r]=e;return ey(t,i,s,r)}return"string"==typeof e?(H(void 0!==it[e],`Invalid easing type '${e}'`),it[e]):e};function is({duration:e=300,keyframes:t,times:i,ease:s="easeInOut"}){let r=ie(s)?s.map(ii):ii(s),a={done:!1,value:t[0]},n=function(e,t,{clamp:i=!0,ease:s,mixer:r}={}){let a=e.length;if(H(a===t.length,"Both input and output ranges must be the same length"),1===a)return()=>t[0];if(2===a&&t[0]===t[1])return()=>t[1];let n=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let o=function(e,t,i){let s=[],r=i||tZ,a=e.length-1;for(let i=0;i<a;i++){let a=r(e[i],e[i+1]);t&&(a=tW(Array.isArray(t)?t[i]||H:t,a)),s.push(a)}return s}(t,s,r),l=o.length,d=i=>{if(n&&i<e[0])return t[0];let s=0;if(l>1)for(;s<e.length-2&&!(i<e[s+1]);s++);let r=M(e[s],e[s+1],i);return o[s](r)};return i?t=>d(eR(e[0],e[a-1],t)):d}((i&&i.length===t.length?i:function(e){let t=[0];return function(e,t){let i=e[e.length-1];for(let s=1;s<=t;s++){let r=M(0,t,s);e.push(tI(i,1,r))}}(t,e.length-1),t}(t)).map(t=>t*e),t,{ease:Array.isArray(r)?r:t.map(()=>r||t7).splice(0,t.length-1)});return{calculatedDuration:e,next:t=>(a.value=n(t),a.done=t>=e,a)}}let ir=e=>{let t=({timestamp:t})=>e(t);return{start:()=>ei.update(t,!0),stop:()=>es(t),now:()=>er.isProcessing?er.timestamp:eo.now()}},ia={decay:t6,inertia:t6,tween:is,keyframes:is,spring:t3},io=e=>e/100;class il extends tV{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,"idle"===this.state)return;this.teardown();let{onStop:e}=this.options;e&&e()};let{name:t,motionValue:i,element:s,keyframes:r}=this.options,a=(null==s?void 0:s.KeyframeResolver)||tb;this.resolver=new a(r,(e,t)=>this.onKeyframesResolved(e,t),t,i,s),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){let t,i;let{type:s="keyframes",repeat:r=0,repeatDelay:a=0,repeatType:n,velocity:o=0}=this.options,l=S(s)?s:ia[s]||is;l!==is&&"number"!=typeof e[0]&&(t=tW(io,tZ(e[0],e[1])),e=[0,100]);let d=l({...this.options,keyframes:e});"mirror"===n&&(i=l({...this.options,keyframes:[...e].reverse(),velocity:-o})),null===d.calculatedDuration&&(d.calculatedDuration=N(d));let{calculatedDuration:c}=d,h=c+a;return{generator:d,mirroredGenerator:i,mapPercentToKeyframes:t,calculatedDuration:c,resolvedDuration:h,totalDuration:h*(r+1)-a}}onPostResolved(){let{autoplay:e=!0}=this.options;this.play(),"paused"!==this.pendingPlayState&&e?this.state=this.pendingPlayState:this.pause()}tick(e,t=!1){let{resolved:i}=this;if(!i){let{keyframes:e}=this.options;return{done:!0,value:e[e.length-1]}}let{finalKeyframe:s,generator:r,mirroredGenerator:a,mapPercentToKeyframes:n,keyframes:o,calculatedDuration:l,totalDuration:d,resolvedDuration:c}=i;if(null===this.startTime)return r.next(0);let{delay:h,repeat:p,repeatType:u,repeatDelay:m,onUpdate:f}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-d/this.speed,this.startTime)),t?this.currentTime=e:null!==this.holdTime?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;let g=this.currentTime-h*(this.speed>=0?1:-1),x=this.speed>=0?g<0:g>d;this.currentTime=Math.max(g,0),"finished"===this.state&&null===this.holdTime&&(this.currentTime=d);let k=this.currentTime,v=r;if(p){let e=Math.min(this.currentTime,d)/c,t=Math.floor(e),i=e%1;!i&&e>=1&&(i=1),1===i&&t--,(t=Math.min(t,p+1))%2&&("reverse"===u?(i=1-i,m&&(i-=m/c)):"mirror"===u&&(v=a)),k=eR(0,1,i)*c}let b=x?{done:!1,value:o[0]}:v.next(k);n&&(b.value=n(b.value));let{done:y}=b;x||null===l||(y=this.speed>=0?this.currentTime>=d:this.currentTime<=0);let j=null===this.holdTime&&("finished"===this.state||"running"===this.state&&y);return j&&void 0!==s&&(b.value=tz(o,this.options,s)),f&&f(b.value),j&&this.finish(),b}get duration(){let{resolved:e}=this;return e?Y(e.calculatedDuration):0}get time(){return Y(this.currentTime)}set time(e){e=W(e),this.currentTime=e,null!==this.holdTime||0===this.speed?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=Y(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;let{driver:e=ir,onPlay:t,startTime:i}=this.options;this.driver||(this.driver=e(e=>this.tick(e))),t&&t();let s=this.driver.now();null!==this.holdTime?this.startTime=s-this.holdTime:this.startTime?"finished"===this.state&&(this.startTime=s):this.startTime=null!=i?i:this.calcStartTime(),"finished"===this.state&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=null!==(e=this.currentTime)&&void 0!==e?e:0}complete(){"running"!==this.state&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";let{onComplete:e}=this.options;e&&e()}cancel(){null!==this.cancelTime&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}let id=new Set(["opacity","clipPath","filter","transform"]),ic=v(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),ih={anticipate:eP,backInOut:eA,circInOut:eM};class ip extends tV{constructor(e){super(e);let{name:t,motionValue:i,element:s,keyframes:r}=this.options;this.resolver=new tD(r,(e,t)=>this.onKeyframesResolved(e,t),t,i,s),this.resolver.scheduleResolve()}initPlayback(e,t){var i;let{duration:s=300,times:r,ease:a,type:n,motionValue:o,name:l,startTime:d}=this.options;if(!o.owner||!o.owner.current)return!1;if("string"==typeof a&&T()&&a in ih&&(a=ih[a]),S((i=this.options).type)||"spring"===i.type||!function e(t){return!!("function"==typeof t&&T()||!t||"string"==typeof t&&(t in E||T())||P(t)||Array.isArray(t)&&t.every(e))}(i.ease)){let{onComplete:t,onUpdate:i,motionValue:o,element:l,...d}=this.options,c=function(e,t){let i=new il({...t,keyframes:e,repeat:0,delay:0,isGenerator:!0}),s={done:!1,value:e[0]},r=[],a=0;for(;!s.done&&a<2e4;)r.push((s=i.sample(a)).value),a+=10;return{times:void 0,keyframes:r,duration:a-10,ease:"linear"}}(e,d);1===(e=c.keyframes).length&&(e[1]=e[0]),s=c.duration,r=c.times,a=c.ease,n="keyframes"}let c=function(e,t,i,{delay:s=0,duration:r=300,repeat:a=0,repeatType:n="loop",ease:o="easeInOut",times:l}={}){let d={[t]:i};l&&(d.offset=l);let c=function e(t,i){if(t)return"function"==typeof t&&T()?D(t,i):P(t)?R(t):Array.isArray(t)?t.map(t=>e(t,i)||E.easeOut):E[t]}(o,r);return Array.isArray(c)&&(d.easing=c),e.animate(d,{delay:s,duration:r,easing:Array.isArray(c)?"linear":c,fill:"both",iterations:a+1,direction:"reverse"===n?"alternate":"normal"})}(o.owner.current,l,e,{...this.options,duration:s,times:r,ease:a});return c.startTime=null!=d?d:this.calcStartTime(),this.pendingTimeline?(A(c,this.pendingTimeline),this.pendingTimeline=void 0):c.onfinish=()=>{let{onComplete:i}=this.options;o.set(tz(e,this.options,t)),i&&i(),this.cancel(),this.resolveFinishedPromise()},{animation:c,duration:s,times:r,type:n,ease:a,keyframes:e}}get duration(){let{resolved:e}=this;if(!e)return 0;let{duration:t}=e;return Y(t)}get time(){let{resolved:e}=this;if(!e)return 0;let{animation:t}=e;return Y(t.currentTime||0)}set time(e){let{resolved:t}=this;if(!t)return;let{animation:i}=t;i.currentTime=W(e)}get speed(){let{resolved:e}=this;if(!e)return 1;let{animation:t}=e;return t.playbackRate}set speed(e){let{resolved:t}=this;if(!t)return;let{animation:i}=t;i.playbackRate=e}get state(){let{resolved:e}=this;if(!e)return"idle";let{animation:t}=e;return t.playState}get startTime(){let{resolved:e}=this;if(!e)return null;let{animation:t}=e;return t.startTime}attachTimeline(e){if(this._resolved){let{resolved:t}=this;if(!t)return H;let{animation:i}=t;A(i,e)}else this.pendingTimeline=e;return H}play(){if(this.isStopped)return;let{resolved:e}=this;if(!e)return;let{animation:t}=e;"finished"===t.playState&&this.updateFinishedPromise(),t.play()}pause(){let{resolved:e}=this;if(!e)return;let{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,"idle"===this.state)return;this.resolveFinishedPromise(),this.updateFinishedPromise();let{resolved:e}=this;if(!e)return;let{animation:t,keyframes:i,duration:s,type:r,ease:a,times:n}=e;if("idle"===t.playState||"finished"===t.playState)return;if(this.time){let{motionValue:e,onUpdate:t,onComplete:o,element:l,...d}=this.options,c=new il({...d,keyframes:i,duration:s,type:r,ease:a,times:n,isGenerator:!0}),h=W(this.time);e.setWithVelocity(c.sample(h-10).value,c.sample(h).value,10)}let{onStop:o}=this.options;o&&o(),this.cancel()}complete(){let{resolved:e}=this;e&&e.animation.finish()}cancel(){let{resolved:e}=this;e&&e.animation.cancel()}static supports(e){let{motionValue:t,name:i,repeatDelay:s,repeatType:r,damping:a,type:n}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;let{onUpdate:o,transformTemplate:l}=t.owner.getProps();return ic()&&i&&id.has(i)&&!o&&!l&&!s&&"mirror"!==r&&0!==a&&"inertia"!==n}}let iu={type:"spring",stiffness:500,damping:25,restSpeed:10},im=e=>({type:"spring",stiffness:550,damping:0===e?2*Math.sqrt(550):30,restSpeed:10}),ig={type:"keyframes",duration:.8},ix={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},ik=(e,{keyframes:t})=>t.length>2?ig:G.has(e)?e.startsWith("scale")?im(t[1]):iu:ix,iv=(e,t,i,s={},r,a)=>n=>{let o=w(s,e)||{},l=o.delay||s.delay||0,{elapsed:d=0}=s;d-=W(l);let c={keyframes:Array.isArray(i)?i:[null,i],ease:"easeOut",velocity:t.getVelocity(),...o,delay:-d,onUpdate:e=>{t.set(e),o.onUpdate&&o.onUpdate(e)},onComplete:()=>{n(),o.onComplete&&o.onComplete()},name:e,motionValue:t,element:a?void 0:r};!function({when:e,delay:t,delayChildren:i,staggerChildren:s,staggerDirection:r,repeat:a,repeatType:n,repeatDelay:o,from:l,elapsed:d,...c}){return!!Object.keys(c).length}(o)&&(c={...c,...ik(e,c)}),c.duration&&(c.duration=W(c.duration)),c.repeatDelay&&(c.repeatDelay=W(c.repeatDelay)),void 0!==c.from&&(c.keyframes[0]=c.from);let h=!1;if(!1!==c.type&&(0!==c.duration||c.repeatDelay)||(c.duration=0,0!==c.delay||(h=!0)),(ev.current||Q.skipAnimations)&&(h=!0,c.duration=0,c.delay=0),h&&!a&&void 0!==t.get()){let e=tz(c.keyframes,o);if(void 0!==e)return ei.update(()=>{c.onUpdate(e),c.onComplete()}),new j([])}return!a&&ip.supports(c)?new ip(c):new il(c)};function ib(e,t,{delay:i=0,transitionOverride:s,type:r}={}){var a;let{transition:n=e.getDefaultTransition(),transitionEnd:o,...l}=t;s&&(n=s);let d=[],c=r&&e.animationState&&e.animationState.getState()[r];for(let t in l){let s=e.getValue(t,null!==(a=e.latestValues[t])&&void 0!==a?a:null),r=l[t];if(void 0===r||c&&function({protectedKeys:e,needsAnimating:t},i){let s=e.hasOwnProperty(i)&&!0!==t[i];return t[i]=!1,s}(c,t))continue;let o={delay:i,...w(n||{},t)},h=!1;if(window.MotionHandoffAnimation){let i=e.props[ek];if(i){let e=window.MotionHandoffAnimation(i,t,ei);null!==e&&(o.startTime=e,h=!0)}}eg(e,t),s.start(iv(t,s,r,e.shouldReduceMotion&&X.has(t)?{type:!1}:o,e,h));let p=s.animation;p&&d.push(p)}return o&&Promise.all(d).then(()=>{ei.update(()=>{o&&function(e,t){let{transitionEnd:i={},transition:s={},...r}=g(e,t)||{};for(let t in r={...r,...i}){let i=Z(r[t]);e.hasValue(t)?e.getValue(t).set(i):e.addValue(t,em(i))}}(e,o)})}),d}function iy(e,t,i={}){var s;let r=g(e,t,"exit"===i.type?null===(s=e.presenceContext)||void 0===s?void 0:s.custom:void 0),{transition:a=e.getDefaultTransition()||{}}=r||{};i.transitionOverride&&(a=i.transitionOverride);let n=r?()=>Promise.all(ib(e,r,i)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?(s=0)=>{let{delayChildren:r=0,staggerChildren:n,staggerDirection:o}=a;return function(e,t,i=0,s=0,r=1,a){let n=[],o=(e.variantChildren.size-1)*s,l=1===r?(e=0)=>e*s:(e=0)=>o-e*s;return Array.from(e.variantChildren).sort(ij).forEach((e,s)=>{e.notify("AnimationStart",t),n.push(iy(e,t,{...a,delay:i+l(s)}).then(()=>e.notify("AnimationComplete",t)))}),Promise.all(n)}(e,t,r+s,n,o,i)}:()=>Promise.resolve(),{when:l}=a;if(!l)return Promise.all([n(),o(i.delay)]);{let[e,t]="beforeChildren"===l?[n,o]:[o,n];return e().then(()=>t())}}function ij(e,t){return e.sortNodePosition(t)}let iw=k.length,iN=[...x].reverse(),iS=x.length;function iA(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function iP(){return{animate:iA(!0),whileInView:iA(),whileHover:iA(),whileTap:iA(),whileDrag:iA(),whileFocus:iA(),exit:iA()}}class iC{constructor(e){this.isMounted=!1,this.node=e}update(){}}class iT extends iC{constructor(e){super(e),e.animationState||(e.animationState=function(e){let t=t=>Promise.all(t.map(({animation:t,options:i})=>(function(e,t,i={}){let s;if(e.notify("AnimationStart",t),Array.isArray(t))s=Promise.all(t.map(t=>iy(e,t,i)));else if("string"==typeof t)s=iy(e,t,i);else{let r="function"==typeof t?g(e,t,i.custom):t;s=Promise.all(ib(e,r,i))}return s.then(()=>{e.notify("AnimationComplete",t)})})(e,t,i))),i=iP(),s=!0,r=t=>(i,s)=>{var r;let a=g(e,s,"exit"===t?null===(r=e.presenceContext)||void 0===r?void 0:r.custom:void 0);if(a){let{transition:e,transitionEnd:t,...s}=a;i={...i,...s,...t}}return i};function a(a){let{props:n}=e,o=function e(t){if(!t)return;if(!t.isControllingVariants){let i=t.parent&&e(t.parent)||{};return void 0!==t.props.initial&&(i.initial=t.props.initial),i}let i={};for(let e=0;e<iw;e++){let s=k[e],r=t.props[s];(u(r)||!1===r)&&(i[s]=r)}return i}(e.parent)||{},l=[],d=new Set,m={},f=1/0;for(let t=0;t<iS;t++){var g;let x=iN[t],k=i[x],v=void 0!==n[x]?n[x]:o[x],b=u(v),y=x===a?k.isActive:null;!1===y&&(f=t);let j=v===o[x]&&v!==n[x]&&b;if(j&&s&&e.manuallyAnimateOnMount&&(j=!1),k.protectedKeys={...m},!k.isActive&&null===y||!v&&!k.prevProp||c(v)||"boolean"==typeof v)continue;let w=(g=k.prevProp,"string"==typeof v?v!==g:!!Array.isArray(v)&&!p(v,g)),N=w||x===a&&k.isActive&&!j&&b||t>f&&b,S=!1,A=Array.isArray(v)?v:[v],P=A.reduce(r(x),{});!1===y&&(P={});let{prevResolvedValues:C={}}=k,T={...C,...P},M=t=>{N=!0,d.has(t)&&(S=!0,d.delete(t)),k.needsAnimating[t]=!0;let i=e.getValue(t);i&&(i.liveStyle=!1)};for(let e in T){let t=P[e],i=C[e];if(!m.hasOwnProperty(e))(h(t)&&h(i)?p(t,i):t===i)?void 0!==t&&d.has(e)?M(e):k.protectedKeys[e]=!0:null!=t?M(e):d.add(e)}k.prevProp=v,k.prevResolvedValues=P,k.isActive&&(m={...m,...P}),s&&e.blockInitialAnimation&&(N=!1);let D=!(j&&w)||S;N&&D&&l.push(...A.map(e=>({animation:e,options:{type:x}})))}if(d.size){let t={};d.forEach(i=>{let s=e.getBaseTarget(i),r=e.getValue(i);r&&(r.liveStyle=!0),t[i]=null!=s?s:null}),l.push({animation:t})}let x=!!l.length;return s&&(!1===n.initial||n.initial===n.animate)&&!e.manuallyAnimateOnMount&&(x=!1),s=!1,x?t(l):Promise.resolve()}return{animateChanges:a,setActive:function(t,s){var r;if(i[t].isActive===s)return Promise.resolve();null===(r=e.variantChildren)||void 0===r||r.forEach(e=>{var i;return null===(i=e.animationState)||void 0===i?void 0:i.setActive(t,s)}),i[t].isActive=s;let n=a(t);for(let e in i)i[e].protectedKeys={};return n},setAnimateFunction:function(i){t=i(e)},getState:()=>i,reset:()=>{i=iP(),s=!0}}}(e))}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();c(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),null===(e=this.unmountControls)||void 0===e||e.call(this)}}let iM=0;class iD extends iC{constructor(){super(...arguments),this.id=iM++}update(){if(!this.node.presenceContext)return;let{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===i)return;let s=this.node.animationState.setActive("exit",!e);t&&!e&&s.then(()=>t(this.id))}mount(){let{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}function iR(e,t,i,s={passive:!0}){return e.addEventListener(t,i,s),()=>e.removeEventListener(t,i)}function iE(e){return{point:{x:e.pageX,y:e.pageY}}}let iz=e=>t=>F(t)&&e(t,iE(t));function iV(e,t,i,s){return iR(e,t,iz(i),s)}let iI=(e,t)=>Math.abs(e-t);class iL{constructor(e,t,{transformPagePoint:i,contextWindow:s,dragSnapToOrigin:r=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let e=i_(this.lastMoveEventInfo,this.history),t=null!==this.startEvent,i=function(e,t){return Math.sqrt(iI(e.x,t.x)**2+iI(e.y,t.y)**2)}(e.offset,{x:0,y:0})>=3;if(!t&&!i)return;let{point:s}=e,{timestamp:r}=er;this.history.push({...s,timestamp:r});let{onStart:a,onMove:n}=this.handlers;t||(a&&a(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),n&&n(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastMoveEventInfo=iF(t,this.transformPagePoint),ei.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();let{onEnd:i,onSessionEnd:s,resumeAnimation:r}=this.handlers;if(this.dragSnapToOrigin&&r&&r(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let a=i_("pointercancel"===e.type?this.lastMoveEventInfo:iF(t,this.transformPagePoint),this.history);this.startEvent&&i&&i(e,a),s&&s(e,a)},!F(e))return;this.dragSnapToOrigin=r,this.handlers=t,this.transformPagePoint=i,this.contextWindow=s||window;let a=iF(iE(e),this.transformPagePoint),{point:n}=a,{timestamp:o}=er;this.history=[{...n,timestamp:o}];let{onSessionStart:l}=t;l&&l(e,i_(a,this.history)),this.removeListeners=tW(iV(this.contextWindow,"pointermove",this.handlePointerMove),iV(this.contextWindow,"pointerup",this.handlePointerUp),iV(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),es(this.updatePoint)}}function iF(e,t){return t?{point:t(e.point)}:e}function iB(e,t){return{x:e.x-t.x,y:e.y-t.y}}function i_({point:e},t){return{point:e,delta:iB(e,iO(t)),offset:iB(e,t[0]),velocity:function(e,t){if(e.length<2)return{x:0,y:0};let i=e.length-1,s=null,r=iO(e);for(;i>=0&&(s=e[i],!(r.timestamp-s.timestamp>W(.1)));)i--;if(!s)return{x:0,y:0};let a=Y(r.timestamp-s.timestamp);if(0===a)return{x:0,y:0};let n={x:(r.x-s.x)/a,y:(r.y-s.y)/a};return n.x===1/0&&(n.x=0),n.y===1/0&&(n.y=0),n}(t,0)}}function iO(e){return e[e.length-1]}function iU(e){return e&&"object"==typeof e&&Object.prototype.hasOwnProperty.call(e,"current")}function i$(e){return e.max-e.min}function iq(e,t,i,s=.5){e.origin=s,e.originPoint=tI(t.min,t.max,e.origin),e.scale=i$(i)/i$(t),e.translate=tI(i.min,i.max,e.origin)-e.originPoint,(e.scale>=.9999&&e.scale<=1.0001||isNaN(e.scale))&&(e.scale=1),(e.translate>=-.01&&e.translate<=.01||isNaN(e.translate))&&(e.translate=0)}function iW(e,t,i,s){iq(e.x,t.x,i.x,s?s.originX:void 0),iq(e.y,t.y,i.y,s?s.originY:void 0)}function iY(e,t,i){e.min=i.min+t.min,e.max=e.min+i$(t)}function iH(e,t,i){e.min=t.min-i.min,e.max=e.min+i$(t)}function iK(e,t,i){iH(e.x,t.x,i.x),iH(e.y,t.y,i.y)}function iG(e,t,i){return{min:void 0!==t?e.min+t:void 0,max:void 0!==i?e.max+i-(e.max-e.min):void 0}}function iX(e,t){let i=t.min-e.min,s=t.max-e.max;return t.max-t.min<e.max-e.min&&([i,s]=[s,i]),{min:i,max:s}}function iJ(e,t,i){return{min:iZ(e,t),max:iZ(e,i)}}function iZ(e,t){return"number"==typeof e?e:e[t]||0}let iQ=()=>({translate:0,scale:1,origin:0,originPoint:0}),i0=()=>({x:iQ(),y:iQ()}),i1=()=>({min:0,max:0}),i2=()=>({x:i1(),y:i1()});function i5(e){return[e("x"),e("y")]}function i4({top:e,left:t,right:i,bottom:s}){return{x:{min:t,max:i},y:{min:e,max:s}}}function i3(e){return void 0===e||1===e}function i6({scale:e,scaleX:t,scaleY:i}){return!i3(e)||!i3(t)||!i3(i)}function i8(e){return i6(e)||i9(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function i9(e){var t,i;return(t=e.x)&&"0%"!==t||(i=e.y)&&"0%"!==i}function i7(e,t,i,s,r){return void 0!==r&&(e=s+r*(e-s)),s+i*(e-s)+t}function se(e,t=0,i=1,s,r){e.min=i7(e.min,t,i,s,r),e.max=i7(e.max,t,i,s,r)}function st(e,{x:t,y:i}){se(e.x,t.translate,t.scale,t.originPoint),se(e.y,i.translate,i.scale,i.originPoint)}function si(e,t){e.min=e.min+t,e.max=e.max+t}function ss(e,t,i,s,r=.5){let a=tI(e.min,e.max,r);se(e,t,i,a,s)}function sr(e,t){ss(e.x,t.x,t.scaleX,t.scale,t.originX),ss(e.y,t.y,t.scaleY,t.scale,t.originY)}function sa(e,t){return i4(function(e,t){if(!t)return e;let i=t({x:e.left,y:e.top}),s=t({x:e.right,y:e.bottom});return{top:i.y,left:i.x,bottom:s.y,right:s.x}}(e.getBoundingClientRect(),t))}let sn=({current:e})=>e?e.ownerDocument.defaultView:null,so=new WeakMap;class sl{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=i2(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){let{presenceContext:i}=this.visualElement;if(i&&!1===i.isPresent)return;let{dragSnapToOrigin:s}=this.getProps();this.panSession=new iL(e,{onSessionStart:e=>{let{dragSnapToOrigin:i}=this.getProps();i?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(iE(e).point)},onStart:(e,t)=>{let{drag:i,dragPropagation:s,onDragStart:r}=this.getProps();if(i&&!s&&(this.openDragLock&&this.openDragLock(),this.openDragLock="x"===i||"y"===i?z[i]?null:(z[i]=!0,()=>{z[i]=!1}):z.x||z.y?null:(z.x=z.y=!0,()=>{z.x=z.y=!1}),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),i5(e=>{let t=this.getAxisMotionValue(e).get()||0;if(eH.test(t)){let{projection:i}=this.visualElement;if(i&&i.layout){let s=i.layout.layoutBox[e];if(s){let e=i$(s);t=parseFloat(t)/100*e}}}this.originPoint[e]=t}),r&&ei.postRender(()=>r(e,t)),eg(this.visualElement,"transform");let{animationState:a}=this.visualElement;a&&a.setActive("whileDrag",!0)},onMove:(e,t)=>{let{dragPropagation:i,dragDirectionLock:s,onDirectionLock:r,onDrag:a}=this.getProps();if(!i&&!this.openDragLock)return;let{offset:n}=t;if(s&&null===this.currentDirection){this.currentDirection=function(e,t=10){let i=null;return Math.abs(e.y)>t?i="y":Math.abs(e.x)>t&&(i="x"),i}(n),null!==this.currentDirection&&r&&r(this.currentDirection);return}this.updateAxis("x",t.point,n),this.updateAxis("y",t.point,n),this.visualElement.render(),a&&a(e,t)},onSessionEnd:(e,t)=>this.stop(e,t),resumeAnimation:()=>i5(e=>{var t;return"paused"===this.getAnimationState(e)&&(null===(t=this.getAxisMotionValue(e).animation)||void 0===t?void 0:t.play())})},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:s,contextWindow:sn(this.visualElement)})}stop(e,t){let i=this.isDragging;if(this.cancel(),!i)return;let{velocity:s}=t;this.startAnimation(s);let{onDragEnd:r}=this.getProps();r&&ei.postRender(()=>r(e,t))}cancel(){this.isDragging=!1;let{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;let{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,i){let{drag:s}=this.getProps();if(!i||!sd(e,s,this.currentDirection))return;let r=this.getAxisMotionValue(e),a=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(a=function(e,{min:t,max:i},s){return void 0!==t&&e<t?e=s?tI(t,e,s.min):Math.max(e,t):void 0!==i&&e>i&&(e=s?tI(i,e,s.max):Math.min(e,i)),e}(a,this.constraints[e],this.elastic[e])),r.set(a)}resolveConstraints(){var e;let{dragConstraints:t,dragElastic:i}=this.getProps(),s=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):null===(e=this.visualElement.projection)||void 0===e?void 0:e.layout,r=this.constraints;t&&iU(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&s?this.constraints=function(e,{top:t,left:i,bottom:s,right:r}){return{x:iG(e.x,i,r),y:iG(e.y,t,s)}}(s.layoutBox,t):this.constraints=!1,this.elastic=function(e=.35){return!1===e?e=0:!0===e&&(e=.35),{x:iJ(e,"left","right"),y:iJ(e,"top","bottom")}}(i),r!==this.constraints&&s&&this.constraints&&!this.hasMutatedConstraints&&i5(e=>{!1!==this.constraints&&this.getAxisMotionValue(e)&&(this.constraints[e]=function(e,t){let i={};return void 0!==t.min&&(i.min=t.min-e.min),void 0!==t.max&&(i.max=t.max-e.min),i}(s.layoutBox[e],this.constraints[e]))})}resolveRefConstraints(){var e;let{dragConstraints:t,onMeasureDragConstraints:i}=this.getProps();if(!t||!iU(t))return!1;let s=t.current;H(null!==s,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");let{projection:r}=this.visualElement;if(!r||!r.layout)return!1;let a=function(e,t,i){let s=sa(e,i),{scroll:r}=t;return r&&(si(s.x,r.offset.x),si(s.y,r.offset.y)),s}(s,r.root,this.visualElement.getTransformPagePoint()),n={x:iX((e=r.layout.layoutBox).x,a.x),y:iX(e.y,a.y)};if(i){let e=i(function({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}(n));this.hasMutatedConstraints=!!e,e&&(n=i4(e))}return n}startAnimation(e){let{drag:t,dragMomentum:i,dragElastic:s,dragTransition:r,dragSnapToOrigin:a,onDragTransitionEnd:n}=this.getProps(),o=this.constraints||{};return Promise.all(i5(n=>{if(!sd(n,t,this.currentDirection))return;let l=o&&o[n]||{};a&&(l={min:0,max:0});let d={type:"inertia",velocity:i?e[n]:0,bounceStiffness:s?200:1e6,bounceDamping:s?40:1e7,timeConstant:750,restDelta:1,restSpeed:10,...r,...l};return this.startAxisValueAnimation(n,d)})).then(n)}startAxisValueAnimation(e,t){let i=this.getAxisMotionValue(e);return eg(this.visualElement,e),i.start(iv(e,i,0,t,this.visualElement,!1))}stopAnimation(){i5(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){i5(e=>{var t;return null===(t=this.getAxisMotionValue(e).animation)||void 0===t?void 0:t.pause()})}getAnimationState(e){var t;return null===(t=this.getAxisMotionValue(e).animation)||void 0===t?void 0:t.state}getAxisMotionValue(e){let t=`_drag${e.toUpperCase()}`,i=this.visualElement.getProps();return i[t]||this.visualElement.getValue(e,(i.initial?i.initial[e]:void 0)||0)}snapToCursor(e){i5(t=>{let{drag:i}=this.getProps();if(!sd(t,i,this.currentDirection))return;let{projection:s}=this.visualElement,r=this.getAxisMotionValue(t);if(s&&s.layout){let{min:i,max:a}=s.layout.layoutBox[t];r.set(e[t]-tI(i,a,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:t}=this.getProps(),{projection:i}=this.visualElement;if(!iU(t)||!i||!this.constraints)return;this.stopAnimation();let s={x:0,y:0};i5(e=>{let t=this.getAxisMotionValue(e);if(t&&!1!==this.constraints){let i=t.get();s[e]=function(e,t){let i=.5,s=i$(e),r=i$(t);return r>s?i=M(t.min,t.max-s,e.min):s>r&&(i=M(e.min,e.max-r,t.min)),eR(0,1,i)}({min:i,max:i},this.constraints[e])}});let{transformTemplate:r}=this.visualElement.getProps();this.visualElement.current.style.transform=r?r({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.resolveConstraints(),i5(t=>{if(!sd(t,e,null))return;let i=this.getAxisMotionValue(t),{min:r,max:a}=this.constraints[t];i.set(tI(r,a,s[t]))})}addListeners(){if(!this.visualElement.current)return;so.set(this.visualElement,this);let e=iV(this.visualElement.current,"pointerdown",e=>{let{drag:t,dragListener:i=!0}=this.getProps();t&&i&&this.start(e)}),t=()=>{let{dragConstraints:e}=this.getProps();iU(e)&&e.current&&(this.constraints=this.resolveRefConstraints())},{projection:i}=this.visualElement,s=i.addEventListener("measure",t);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),ei.read(t);let r=iR(window,"resize",()=>this.scalePositionWithinConstraints()),a=i.addEventListener("didUpdate",({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(i5(t=>{let i=this.getAxisMotionValue(t);i&&(this.originPoint[t]+=e[t].translate,i.set(i.get()+e[t].translate))}),this.visualElement.render())});return()=>{r(),e(),s(),a&&a()}}getProps(){let e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:i=!1,dragPropagation:s=!1,dragConstraints:r=!1,dragElastic:a=.35,dragMomentum:n=!0}=e;return{...e,drag:t,dragDirectionLock:i,dragPropagation:s,dragConstraints:r,dragElastic:a,dragMomentum:n}}}function sd(e,t,i){return(!0===t||t===e)&&(null===i||i===e)}class sc extends iC{constructor(e){super(e),this.removeGroupControls=H,this.removeListeners=H,this.controls=new sl(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||H}unmount(){this.removeGroupControls(),this.removeListeners()}}let sh=e=>(t,i)=>{e&&ei.postRender(()=>e(t,i))};class sp extends iC{constructor(){super(...arguments),this.removePointerDownListener=H}onPointerDown(e){this.session=new iL(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:sn(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:t,onPan:i,onPanEnd:s}=this.node.getProps();return{onSessionStart:sh(e),onStart:sh(t),onMove:i,onEnd:(e,t)=>{delete this.session,s&&ei.postRender(()=>s(e,t))}}}mount(){this.removePointerDownListener=iV(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let su=(0,o.createContext)(null);function sm(e=!0){let t=(0,o.useContext)(su);if(null===t)return[!0,null];let{isPresent:i,onExitComplete:s,register:r}=t,a=(0,o.useId)();(0,o.useEffect)(()=>{e&&r(a)},[e]);let n=(0,o.useCallback)(()=>e&&s&&s(a),[a,s,e]);return!i&&s?[!1,n]:[!0]}let sf=(0,o.createContext)({}),sg=(0,o.createContext)({}),sx={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function sk(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}let sv={correct:(e,t)=>{if(!t.target)return e;if("string"==typeof e){if(!eK.test(e))return e;e=parseFloat(e)}let i=sk(e,t.target.x),s=sk(e,t.target.y);return`${i}% ${s}%`}},sb={},{schedule:sy,cancel:sj}=et(queueMicrotask,!1);class sw extends o.Component{componentDidMount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:i,layoutId:s}=this.props,{projection:r}=e;Object.assign(sb,sS),r&&(t.group&&t.group.add(r),i&&i.register&&s&&i.register(r),r.root.didUpdate(),r.addEventListener("animationComplete",()=>{this.safeToRemove()}),r.setOptions({...r.options,onExitComplete:()=>this.safeToRemove()})),sx.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:t,visualElement:i,drag:s,isPresent:r}=this.props,a=i.projection;return a&&(a.isPresent=r,s||e.layoutDependency!==t||void 0===t?a.willUpdate():this.safeToRemove(),e.isPresent===r||(r?a.promote():a.relegate()||ei.postRender(()=>{let e=a.getStack();e&&e.members.length||this.safeToRemove()}))),null}componentDidUpdate(){let{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),sy.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:i}=this.props,{projection:s}=e;s&&(s.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(s),i&&i.deregister&&i.deregister(s))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}}function sN(e){let[t,i]=sm(),s=(0,o.useContext)(sf);return(0,n.jsx)(sw,{...e,layoutGroup:s,switchLayoutGroup:(0,o.useContext)(sg),isPresent:t,safeToRemove:i})}let sS={borderRadius:{...sv,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:sv,borderTopRightRadius:sv,borderBottomLeftRadius:sv,borderBottomRightRadius:sv,boxShadow:{correct:(e,{treeScale:t,projectionDelta:i})=>{let s=e9.parse(e);if(s.length>5)return e;let r=e9.createTransformer(e),a="number"!=typeof s[0]?1:0,n=i.x.scale*t.x,o=i.y.scale*t.y;s[0+a]/=n,s[1+a]/=o;let l=tI(n,o,.5);return"number"==typeof s[2+a]&&(s[2+a]/=l),"number"==typeof s[3+a]&&(s[3+a]/=l),r(s)}}},sA=(e,t)=>e.depth-t.depth;class sP{constructor(){this.children=[],this.isDirty=!1}add(e){el(this.children,e),this.isDirty=!0}remove(e){ed(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(sA),this.isDirty=!1,this.children.forEach(e)}}function sC(e){let t=ef(e)?e.get():e;return J(t)?t.toValue():t}let sT=["TopLeft","TopRight","BottomLeft","BottomRight"],sM=sT.length,sD=e=>"string"==typeof e?parseFloat(e):e,sR=e=>"number"==typeof e||eK.test(e);function sE(e,t){return void 0!==e[t]?e[t]:e.borderRadius}let sz=sI(0,.5,eT),sV=sI(.5,.95,H);function sI(e,t,i){return s=>s<e?0:s>t?1:i(M(e,t,s))}function sL(e,t){e.min=t.min,e.max=t.max}function sF(e,t){sL(e.x,t.x),sL(e.y,t.y)}function sB(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}function s_(e,t,i,s,r){return e-=t,e=s+1/i*(e-s),void 0!==r&&(e=s+1/r*(e-s)),e}function sO(e,t,[i,s,r],a,n){!function(e,t=0,i=1,s=.5,r,a=e,n=e){if(eH.test(t)&&(t=parseFloat(t),t=tI(n.min,n.max,t/100)-n.min),"number"!=typeof t)return;let o=tI(a.min,a.max,s);e===a&&(o-=t),e.min=s_(e.min,t,i,o,r),e.max=s_(e.max,t,i,o,r)}(e,t[i],t[s],t[r],t.scale,a,n)}let sU=["x","scaleX","originX"],s$=["y","scaleY","originY"];function sq(e,t,i,s){sO(e.x,t,sU,i?i.x:void 0,s?s.x:void 0),sO(e.y,t,s$,i?i.y:void 0,s?s.y:void 0)}function sW(e){return 0===e.translate&&1===e.scale}function sY(e){return sW(e.x)&&sW(e.y)}function sH(e,t){return e.min===t.min&&e.max===t.max}function sK(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function sG(e,t){return sK(e.x,t.x)&&sK(e.y,t.y)}function sX(e){return i$(e.x)/i$(e.y)}function sJ(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}class sZ{constructor(){this.members=[]}add(e){el(this.members,e),e.scheduleRender()}remove(e){if(ed(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){let t;let i=this.members.findIndex(t=>e===t);if(0===i)return!1;for(let e=i;e>=0;e--){let i=this.members[e];if(!1!==i.isPresent){t=i;break}}return!!t&&(this.promote(t),!0)}promote(e,t){let i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.instance&&i.scheduleRender(),e.scheduleRender(),e.resumeFrom=i,t&&(e.resumeFrom.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);let{crossfade:s}=e.options;!1===s&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{let{options:t,resumingFrom:i}=e;t.onExitComplete&&t.onExitComplete(),i&&i.options.onExitComplete&&i.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}let sQ={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},s0="undefined"!=typeof window&&void 0!==window.MotionDebug,s1=["","X","Y","Z"],s2={visibility:"hidden"},s5=0;function s4(e,t,i,s){let{latestValues:r}=t;r[e]&&(i[e]=r[e],t.setStaticValue(e,0),s&&(s[e]=0))}function s3({attachResizeListener:e,defaultParent:t,measureScroll:i,checkIsScrollRoot:s,resetTransform:r}){return class{constructor(e={},i=null==t?void 0:t()){this.id=s5++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,s0&&(sQ.totalNodes=sQ.resolvedTargetDeltas=sQ.recalculatedProjection=0),this.nodes.forEach(s9),this.nodes.forEach(ra),this.nodes.forEach(rn),this.nodes.forEach(s7),s0&&window.MotionDebug.record(sQ)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=i?i.root||i:this,this.path=i?[...i.path,i]:[],this.parent=i,this.depth=i?i.depth+1:0;for(let e=0;e<this.path.length;e++)this.path[e].shouldResetTransform=!0;this.root===this&&(this.nodes=new sP)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new ec),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){let i=this.eventHandlers.get(e);i&&i.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t,i=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=t instanceof SVGElement&&"svg"!==t.tagName,this.instance=t;let{layoutId:s,layout:r,visualElement:a}=this.options;if(a&&!a.current&&a.mount(t),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),i&&(r||s)&&(this.isLayoutDirty=!0),e){let i;let s=()=>this.root.updateBlockedByResize=!1;e(t,()=>{this.root.updateBlockedByResize=!0,i&&i(),i=function(e,t){let i=eo.now(),s=({timestamp:t})=>{let r=t-i;r>=250&&(es(s),e(r-250))};return ei.read(s,!0),()=>es(s)}(s,250),sx.hasAnimatedSinceResize&&(sx.hasAnimatedSinceResize=!1,this.nodes.forEach(rr))})}s&&this.root.registerSharedNode(s,this),!1!==this.options.animate&&a&&(s||r)&&this.addEventListener("didUpdate",({delta:e,hasLayoutChanged:t,hasRelativeTargetChanged:i,layout:s})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let r=this.options.transition||a.getDefaultTransition()||rp,{onLayoutAnimationStart:n,onLayoutAnimationComplete:o}=a.getProps(),l=!this.targetLayout||!sG(this.targetLayout,s)||i,d=!t&&i;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||d||t&&(l||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(e,d);let t={...w(r,"layout"),onPlay:n,onComplete:o};(a.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t)}else t||rr(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=s})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,es(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){!this.isUpdateBlocked()&&(this.isUpdating=!0,this.nodes&&this.nodes.forEach(ro),this.animationId++)}getTransformTemplate(){let{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(e=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&function e(t){if(t.hasCheckedOptimisedAppear=!0,t.root===t)return;let{visualElement:i}=t.options;if(!i)return;let s=i.props[ek];if(window.MotionHasOptimisedAnimation(s,"transform")){let{layout:e,layoutId:i}=t.options;window.MotionCancelOptimisedAnimation(s,"transform",ei,!(e||i))}let{parent:r}=t;r&&!r.hasCheckedOptimisedAppear&&e(r)}(this),this.root.isUpdating||this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let e=0;e<this.path.length;e++){let t=this.path[e];t.shouldResetTransform=!0,t.updateScroll("snapshot"),t.options.layoutRoot&&t.willUpdate(!1)}let{layoutId:t,layout:i}=this.options;if(void 0===t&&!i)return;let s=this.getTransformTemplate();this.prevTransformTemplateValue=s?s(this.latestValues,""):void 0,this.updateSnapshot(),e&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(rt);return}this.isUpdating||this.nodes.forEach(ri),this.isUpdating=!1,this.nodes.forEach(rs),this.nodes.forEach(s6),this.nodes.forEach(s8),this.clearAllSnapshots();let e=eo.now();er.delta=eR(0,1e3/60,e-er.timestamp),er.timestamp=e,er.isProcessing=!0,ea.update.process(er),ea.preRender.process(er),ea.render.process(er),er.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,sy.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(re),this.sharedNodes.forEach(rl)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,ei.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){ei.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){!this.snapshot&&this.instance&&(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let e=0;e<this.path.length;e++)this.path[e].updateScroll();let e=this.layout;this.layout=this.measure(!1),this.layoutCorrected=i2(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);let{visualElement:t}=this.options;t&&t.notify("LayoutMeasure",this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(e="measure"){let t=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t){let t=s(this.instance);this.scroll={animationId:this.root.animationId,phase:e,isRoot:t,offset:i(this.instance),wasRoot:this.scroll?this.scroll.isRoot:t}}}resetTransform(){if(!r)return;let e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,t=this.projectionDelta&&!sY(this.projectionDelta),i=this.getTransformTemplate(),s=i?i(this.latestValues,""):void 0,a=s!==this.prevTransformTemplateValue;e&&(t||i8(this.latestValues)||a)&&(r(this.instance,s),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){var t;let i=this.measurePageBox(),s=this.removeElementScroll(i);return e&&(s=this.removeTransform(s)),rf((t=s).x),rf(t.y),{animationId:this.root.animationId,measuredBox:i,layoutBox:s,latestValues:{},source:this.id}}measurePageBox(){var e;let{visualElement:t}=this.options;if(!t)return i2();let i=t.measureViewportBox();if(!((null===(e=this.scroll)||void 0===e?void 0:e.wasRoot)||this.path.some(rx))){let{scroll:e}=this.root;e&&(si(i.x,e.offset.x),si(i.y,e.offset.y))}return i}removeElementScroll(e){var t;let i=i2();if(sF(i,e),null===(t=this.scroll)||void 0===t?void 0:t.wasRoot)return i;for(let t=0;t<this.path.length;t++){let s=this.path[t],{scroll:r,options:a}=s;s!==this.root&&r&&a.layoutScroll&&(r.wasRoot&&sF(i,e),si(i.x,r.offset.x),si(i.y,r.offset.y))}return i}applyTransform(e,t=!1){let i=i2();sF(i,e);for(let e=0;e<this.path.length;e++){let s=this.path[e];!t&&s.options.layoutScroll&&s.scroll&&s!==s.root&&sr(i,{x:-s.scroll.offset.x,y:-s.scroll.offset.y}),i8(s.latestValues)&&sr(i,s.latestValues)}return i8(this.latestValues)&&sr(i,this.latestValues),i}removeTransform(e){let t=i2();sF(t,e);for(let e=0;e<this.path.length;e++){let i=this.path[e];if(!i.instance||!i8(i.latestValues))continue;i6(i.latestValues)&&i.updateSnapshot();let s=i2();sF(s,i.measurePageBox()),sq(t,i.latestValues,i.snapshot?i.snapshot.layoutBox:void 0,s)}return i8(this.latestValues)&&sq(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:void 0===e.crossfade||e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==er.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){var t,i,s,r;let a=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=a.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=a.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=a.isSharedProjectionDirty);let n=!!this.resumingFrom||this!==a;if(!(e||n&&this.isSharedProjectionDirty||this.isProjectionDirty||(null===(t=this.parent)||void 0===t?void 0:t.isProjectionDirty)||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:o,layoutId:l}=this.options;if(this.layout&&(o||l)){if(this.resolvedRelativeTargetAt=er.timestamp,!this.targetDelta&&!this.relativeTarget){let e=this.getClosestProjectingParent();e&&e.layout&&1!==this.animationProgress?(this.relativeParent=e,this.forceRelativeParentToResolveTarget(),this.relativeTarget=i2(),this.relativeTargetOrigin=i2(),iK(this.relativeTargetOrigin,this.layout.layoutBox,e.layout.layoutBox),sF(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(this.relativeTarget||this.targetDelta){if((this.target||(this.target=i2(),this.targetWithTransforms=i2()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target)?(this.forceRelativeParentToResolveTarget(),i=this.target,s=this.relativeTarget,r=this.relativeParent.target,iY(i.x,s.x,r.x),iY(i.y,s.y,r.y)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):sF(this.target,this.layout.layoutBox),st(this.target,this.targetDelta)):sF(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;let e=this.getClosestProjectingParent();e&&!!e.resumingFrom==!!this.resumingFrom&&!e.options.layoutScroll&&e.target&&1!==this.animationProgress?(this.relativeParent=e,this.forceRelativeParentToResolveTarget(),this.relativeTarget=i2(),this.relativeTargetOrigin=i2(),iK(this.relativeTargetOrigin,this.target,e.target),sF(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}s0&&sQ.resolvedTargetDeltas++}}}getClosestProjectingParent(){return!this.parent||i6(this.parent.latestValues)||i9(this.parent.latestValues)?void 0:this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var e;let t=this.getLead(),i=!!this.resumingFrom||this!==t,s=!0;if((this.isProjectionDirty||(null===(e=this.parent)||void 0===e?void 0:e.isProjectionDirty))&&(s=!1),i&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(s=!1),this.resolvedRelativeTargetAt===er.timestamp&&(s=!1),s)return;let{layout:r,layoutId:a}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(r||a))return;sF(this.layoutCorrected,this.layout.layoutBox);let n=this.treeScale.x,o=this.treeScale.y;(function(e,t,i,s=!1){let r,a;let n=i.length;if(n){t.x=t.y=1;for(let o=0;o<n;o++){a=(r=i[o]).projectionDelta;let{visualElement:n}=r.options;(!n||!n.props.style||"contents"!==n.props.style.display)&&(s&&r.options.layoutScroll&&r.scroll&&r!==r.root&&sr(e,{x:-r.scroll.offset.x,y:-r.scroll.offset.y}),a&&(t.x*=a.x.scale,t.y*=a.y.scale,st(e,a)),s&&i8(r.latestValues)&&sr(e,r.latestValues))}t.x<1.0000000000001&&t.x>.999999999999&&(t.x=1),t.y<1.0000000000001&&t.y>.999999999999&&(t.y=1)}})(this.layoutCorrected,this.treeScale,this.path,i),t.layout&&!t.target&&(1!==this.treeScale.x||1!==this.treeScale.y)&&(t.target=t.layout.layoutBox,t.targetWithTransforms=i2());let{target:l}=t;if(!l){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}this.projectionDelta&&this.prevProjectionDelta?(sB(this.prevProjectionDelta.x,this.projectionDelta.x),sB(this.prevProjectionDelta.y,this.projectionDelta.y)):this.createProjectionDeltas(),iW(this.projectionDelta,this.layoutCorrected,l,this.latestValues),this.treeScale.x===n&&this.treeScale.y===o&&sJ(this.projectionDelta.x,this.prevProjectionDelta.x)&&sJ(this.projectionDelta.y,this.prevProjectionDelta.y)||(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",l)),s0&&sQ.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){var t;if(null===(t=this.options.visualElement)||void 0===t||t.scheduleRender(),e){let e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=i0(),this.projectionDelta=i0(),this.projectionDeltaWithTransform=i0()}setAnimationOrigin(e,t=!1){let i;let s=this.snapshot,r=s?s.latestValues:{},a={...this.latestValues},n=i0();this.relativeParent&&this.relativeParent.options.layoutRoot||(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;let o=i2(),l=(s?s.source:void 0)!==(this.layout?this.layout.source:void 0),d=this.getStack(),c=!d||d.members.length<=1,h=!!(l&&!c&&!0===this.options.crossfade&&!this.path.some(rh));this.animationProgress=0,this.mixTargetDelta=t=>{let s=t/1e3;if(rd(n.x,e.x,s),rd(n.y,e.y,s),this.setTargetDelta(n),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout){var d,p,u,m;iK(o,this.layout.layoutBox,this.relativeParent.layout.layoutBox),u=this.relativeTarget,m=this.relativeTargetOrigin,rc(u.x,m.x,o.x,s),rc(u.y,m.y,o.y,s),i&&(d=this.relativeTarget,p=i,sH(d.x,p.x)&&sH(d.y,p.y))&&(this.isProjectionDirty=!1),i||(i=i2()),sF(i,this.relativeTarget)}l&&(this.animationValues=a,function(e,t,i,s,r,a){r?(e.opacity=tI(0,void 0!==i.opacity?i.opacity:1,sz(s)),e.opacityExit=tI(void 0!==t.opacity?t.opacity:1,0,sV(s))):a&&(e.opacity=tI(void 0!==t.opacity?t.opacity:1,void 0!==i.opacity?i.opacity:1,s));for(let r=0;r<sM;r++){let a=`border${sT[r]}Radius`,n=sE(t,a),o=sE(i,a);(void 0!==n||void 0!==o)&&(n||(n=0),o||(o=0),0===n||0===o||sR(n)===sR(o)?(e[a]=Math.max(tI(sD(n),sD(o),s),0),(eH.test(o)||eH.test(n))&&(e[a]+="%")):e[a]=o)}(t.rotate||i.rotate)&&(e.rotate=tI(t.rotate||0,i.rotate||0,s))}(a,r,this.latestValues,s,h,c)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=s},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(es(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=ei.update(()=>{sx.hasAnimatedSinceResize=!0,this.currentAnimation=function(e,t,i){let s=ef(0)?0:em(0);return s.start(iv("",s,1e3,i)),s.animation}(0,0,{...e,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(1e3),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let e=this.getLead(),{targetWithTransforms:t,target:i,layout:s,latestValues:r}=e;if(t&&i&&s){if(this!==e&&this.layout&&s&&rg(this.options.animationType,this.layout.layoutBox,s.layoutBox)){i=this.target||i2();let t=i$(this.layout.layoutBox.x);i.x.min=e.target.x.min,i.x.max=i.x.min+t;let s=i$(this.layout.layoutBox.y);i.y.min=e.target.y.min,i.y.max=i.y.min+s}sF(t,i),sr(t,r),iW(this.projectionDeltaWithTransform,this.layoutCorrected,t,r)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new sZ),this.sharedNodes.get(e).add(t);let i=t.options.initialPromotionConfig;t.promote({transition:i?i.transition:void 0,preserveFollowOpacity:i&&i.shouldPreserveFollowOpacity?i.shouldPreserveFollowOpacity(t):void 0})}isLead(){let e=this.getStack();return!e||e.lead===this}getLead(){var e;let{layoutId:t}=this.options;return t&&(null===(e=this.getStack())||void 0===e?void 0:e.lead)||this}getPrevLead(){var e;let{layoutId:t}=this.options;return t?null===(e=this.getStack())||void 0===e?void 0:e.prevLead:void 0}getStack(){let{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote({needsReset:e,transition:t,preserveFollowOpacity:i}={}){let s=this.getStack();s&&s.promote(this,i),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){let e=this.getStack();return!!e&&e.relegate(this)}resetSkewAndRotation(){let{visualElement:e}=this.options;if(!e)return;let t=!1,{latestValues:i}=e;if((i.z||i.rotate||i.rotateX||i.rotateY||i.rotateZ||i.skewX||i.skewY)&&(t=!0),!t)return;let s={};i.z&&s4("z",e,s,this.animationValues);for(let t=0;t<s1.length;t++)s4(`rotate${s1[t]}`,e,s,this.animationValues),s4(`skew${s1[t]}`,e,s,this.animationValues);for(let t in e.render(),s)e.setStaticValue(t,s[t]),this.animationValues&&(this.animationValues[t]=s[t]);e.scheduleRender()}getProjectionStyles(e){var t,i;if(!this.instance||this.isSVG)return;if(!this.isVisible)return s2;let s={visibility:""},r=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,s.opacity="",s.pointerEvents=sC(null==e?void 0:e.pointerEvents)||"",s.transform=r?r(this.latestValues,""):"none",s;let a=this.getLead();if(!this.projectionDelta||!this.layout||!a.target){let t={};return this.options.layoutId&&(t.opacity=void 0!==this.latestValues.opacity?this.latestValues.opacity:1,t.pointerEvents=sC(null==e?void 0:e.pointerEvents)||""),this.hasProjected&&!i8(this.latestValues)&&(t.transform=r?r({},""):"none",this.hasProjected=!1),t}let n=a.animationValues||a.latestValues;this.applyTransformsToTarget(),s.transform=function(e,t,i){let s="",r=e.x.translate/t.x,a=e.y.translate/t.y,n=(null==i?void 0:i.z)||0;if((r||a||n)&&(s=`translate3d(${r}px, ${a}px, ${n}px) `),(1!==t.x||1!==t.y)&&(s+=`scale(${1/t.x}, ${1/t.y}) `),i){let{transformPerspective:e,rotate:t,rotateX:r,rotateY:a,skewX:n,skewY:o}=i;e&&(s=`perspective(${e}px) ${s}`),t&&(s+=`rotate(${t}deg) `),r&&(s+=`rotateX(${r}deg) `),a&&(s+=`rotateY(${a}deg) `),n&&(s+=`skewX(${n}deg) `),o&&(s+=`skewY(${o}deg) `)}let o=e.x.scale*t.x,l=e.y.scale*t.y;return(1!==o||1!==l)&&(s+=`scale(${o}, ${l})`),s||"none"}(this.projectionDeltaWithTransform,this.treeScale,n),r&&(s.transform=r(n,s.transform));let{x:o,y:l}=this.projectionDelta;for(let e in s.transformOrigin=`${100*o.origin}% ${100*l.origin}% 0`,a.animationValues?s.opacity=a===this?null!==(i=null!==(t=n.opacity)&&void 0!==t?t:this.latestValues.opacity)&&void 0!==i?i:1:this.preserveOpacity?this.latestValues.opacity:n.opacityExit:s.opacity=a===this?void 0!==n.opacity?n.opacity:"":void 0!==n.opacityExit?n.opacityExit:0,sb){if(void 0===n[e])continue;let{correct:t,applyTo:i}=sb[e],r="none"===s.transform?n[e]:t(n[e],a);if(i){let e=i.length;for(let t=0;t<e;t++)s[i[t]]=r}else s[e]=r}return this.options.layoutId&&(s.pointerEvents=a===this?sC(null==e?void 0:e.pointerEvents)||"":"none"),s}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(e=>{var t;return null===(t=e.currentAnimation)||void 0===t?void 0:t.stop()}),this.root.nodes.forEach(rt),this.root.sharedNodes.clear()}}}function s6(e){e.updateLayout()}function s8(e){var t;let i=(null===(t=e.resumeFrom)||void 0===t?void 0:t.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&i&&e.hasListeners("didUpdate")){let{layoutBox:t,measuredBox:s}=e.layout,{animationType:r}=e.options,a=i.source!==e.layout.source;"size"===r?i5(e=>{let s=a?i.measuredBox[e]:i.layoutBox[e],r=i$(s);s.min=t[e].min,s.max=s.min+r}):rg(r,i.layoutBox,t)&&i5(s=>{let r=a?i.measuredBox[s]:i.layoutBox[s],n=i$(t[s]);r.max=r.min+n,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[s].max=e.relativeTarget[s].min+n)});let n=i0();iW(n,t,i.layoutBox);let o=i0();a?iW(o,e.applyTransform(s,!0),i.measuredBox):iW(o,t,i.layoutBox);let l=!sY(n),d=!1;if(!e.resumeFrom){let s=e.getClosestProjectingParent();if(s&&!s.resumeFrom){let{snapshot:r,layout:a}=s;if(r&&a){let n=i2();iK(n,i.layoutBox,r.layoutBox);let o=i2();iK(o,t,a.layoutBox),sG(n,o)||(d=!0),s.options.layoutRoot&&(e.relativeTarget=o,e.relativeTargetOrigin=n,e.relativeParent=s)}}}e.notifyListeners("didUpdate",{layout:t,snapshot:i,delta:o,layoutDelta:n,hasLayoutChanged:l,hasRelativeTargetChanged:d})}else if(e.isLead()){let{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function s9(e){s0&&sQ.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function s7(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function re(e){e.clearSnapshot()}function rt(e){e.clearMeasurements()}function ri(e){e.isLayoutDirty=!1}function rs(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function rr(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function ra(e){e.resolveTargetDelta()}function rn(e){e.calcProjection()}function ro(e){e.resetSkewAndRotation()}function rl(e){e.removeLeadSnapshot()}function rd(e,t,i){e.translate=tI(t.translate,0,i),e.scale=tI(t.scale,1,i),e.origin=t.origin,e.originPoint=t.originPoint}function rc(e,t,i,s){e.min=tI(t.min,i.min,s),e.max=tI(t.max,i.max,s)}function rh(e){return e.animationValues&&void 0!==e.animationValues.opacityExit}let rp={duration:.45,ease:[.4,0,.1,1]},ru=e=>"undefined"!=typeof navigator&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),rm=ru("applewebkit/")&&!ru("chrome/")?Math.round:H;function rf(e){e.min=rm(e.min),e.max=rm(e.max)}function rg(e,t,i){return"position"===e||"preserve-aspect"===e&&!(.2>=Math.abs(sX(t)-sX(i)))}function rx(e){var t;return e!==e.root&&(null===(t=e.scroll)||void 0===t?void 0:t.wasRoot)}let rk=s3({attachResizeListener:(e,t)=>iR(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),rv={current:void 0},rb=s3({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!rv.current){let e=new rk({});e.mount(window),e.setOptions({layoutScroll:!0}),rv.current=e}return rv.current},resetTransform:(e,t)=>{e.style.transform=void 0!==t?t:"none"},checkIsScrollRoot:e=>"fixed"===window.getComputedStyle(e).position});function ry(e,t,i){let{props:s}=e;e.animationState&&s.whileHover&&e.animationState.setActive("whileHover","Start"===i);let r=s["onHover"+i];r&&ei.postRender(()=>r(t,iE(t)))}class rj extends iC{mount(){let{current:e}=this.node;e&&(this.unmount=function(e,t,i={}){let[s,r,a]=V(e,i),n=I(e=>{let{target:i}=e,s=t(e);if("function"!=typeof s||!i)return;let a=I(e=>{s(e),i.removeEventListener("pointerleave",a)});i.addEventListener("pointerleave",a,r)});return s.forEach(e=>{e.addEventListener("pointerenter",n,r)}),a}(e,e=>(ry(this.node,e,"Start"),e=>ry(this.node,e,"End"))))}unmount(){}}class rw extends iC{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch(t){e=!0}e&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=tW(iR(this.node.current,"focus",()=>this.onFocus()),iR(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function rN(e,t,i){let{props:s}=e;e.animationState&&s.whileTap&&e.animationState.setActive("whileTap","Start"===i);let r=s["onTap"+("End"===i?"":i)];r&&ei.postRender(()=>r(t,iE(t)))}class rS extends iC{mount(){let{current:e}=this.node;e&&(this.unmount=function(e,t,i={}){let[s,r,a]=V(e,i),n=e=>{let s=e.currentTarget;if(!q(e)||_.has(s))return;_.add(s);let a=t(e),n=(e,t)=>{window.removeEventListener("pointerup",o),window.removeEventListener("pointercancel",l),q(e)&&_.has(s)&&(_.delete(s),"function"==typeof a&&a(e,{success:t}))},o=e=>{n(e,i.useGlobalTarget||L(s,e.target))},l=e=>{n(e,!1)};window.addEventListener("pointerup",o,r),window.addEventListener("pointercancel",l,r)};return s.forEach(e=>{B.has(e.tagName)||-1!==e.tabIndex||null!==e.getAttribute("tabindex")||(e.tabIndex=0),(i.useGlobalTarget?window:e).addEventListener("pointerdown",n,r),e.addEventListener("focus",e=>$(e,r),r)}),a}(e,e=>(rN(this.node,e,"Start"),(e,{success:t})=>rN(this.node,e,t?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}let rA=new WeakMap,rP=new WeakMap,rC=e=>{let t=rA.get(e.target);t&&t(e)},rT=e=>{e.forEach(rC)},rM={some:0,all:1};class rD extends iC{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();let{viewport:e={}}=this.node.getProps(),{root:t,margin:i,amount:s="some",once:r}=e,a={root:t?t.current:void 0,rootMargin:i,threshold:"number"==typeof s?s:rM[s]};return function(e,t,i){let s=function({root:e,...t}){let i=e||document;rP.has(i)||rP.set(i,{});let s=rP.get(i),r=JSON.stringify(t);return s[r]||(s[r]=new IntersectionObserver(rT,{root:e,...t})),s[r]}(t);return rA.set(e,i),s.observe(e),()=>{rA.delete(e),s.unobserve(e)}}(this.node.current,a,e=>{let{isIntersecting:t}=e;if(this.isInView===t||(this.isInView=t,r&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",t);let{onViewportEnter:i,onViewportLeave:s}=this.node.getProps(),a=t?i:s;a&&a(e)})}mount(){this.startObserver()}update(){if("undefined"==typeof IntersectionObserver)return;let{props:e,prevProps:t}=this.node;["amount","margin","root"].some(function({viewport:e={}},{viewport:t={}}={}){return i=>e[i]!==t[i]}(e,t))&&this.startObserver()}unmount(){}}let rR=(0,o.createContext)({strict:!1}),rE=(0,o.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"}),rz=(0,o.createContext)({});function rV(e){return c(e.animate)||k.some(t=>u(e[t]))}function rI(e){return!!(rV(e)||e.variants)}function rL(e){return Array.isArray(e)?e.join(" "):e}let rF="undefined"!=typeof window,rB={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},r_={};for(let e in rB)r_[e]={isEnabled:t=>rB[e].some(e=>!!t[e])};let rO=Symbol.for("motionComponentSymbol"),rU=rF?o.useLayoutEffect:o.useEffect,r$=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function rq(e){if("string"!=typeof e||e.includes("-"));else if(r$.indexOf(e)>-1||/[A-Z]/u.test(e))return!0;return!1}function rW(e){let t=(0,o.useRef)(null);return null===t.current&&(t.current=e()),t.current}let rY=e=>(t,i)=>{let s=(0,o.useContext)(rz),r=(0,o.useContext)(su),a=()=>(function({scrapeMotionValuesFromProps:e,createRenderState:t,onUpdate:i},s,r,a){let n={latestValues:function(e,t,i,s){let r={},a=s(e,{});for(let e in a)r[e]=sC(a[e]);let{initial:n,animate:o}=e,l=rV(e),d=rI(e);t&&d&&!l&&!1!==e.inherit&&(void 0===n&&(n=t.initial),void 0===o&&(o=t.animate));let h=!!i&&!1===i.initial,p=(h=h||!1===n)?o:n;if(p&&"boolean"!=typeof p&&!c(p)){let t=Array.isArray(p)?p:[p];for(let i=0;i<t.length;i++){let s=f(e,t[i]);if(s){let{transitionEnd:e,transition:t,...i}=s;for(let e in i){let t=i[e];if(Array.isArray(t)){let e=h?t.length-1:0;t=t[e]}null!==t&&(r[e]=t)}for(let t in e)r[t]=e[t]}}}return r}(s,r,a,e),renderState:t()};return i&&(n.onMount=e=>i({props:s,current:e,...n}),n.onUpdate=e=>i(e)),n})(e,t,s,r);return i?a():rW(a)},rH=(e,t)=>t&&"number"==typeof e?t.transform(e):e,rK={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},rG=K.length;function rX(e,t,i){let{style:s,vars:r,transformOrigin:a}=e,n=!1,o=!1;for(let e in t){let i=t[e];if(G.has(e)){n=!0;continue}if(tw(e)){r[e]=i;continue}{let t=rH(i,tr[e]);e.startsWith("origin")?(o=!0,a[e]=t):s[e]=t}}if(!t.transform&&(n||i?s.transform=function(e,t,i){let s="",r=!0;for(let a=0;a<rG;a++){let n=K[a],o=e[n];if(void 0===o)continue;let l=!0;if(!(l="number"==typeof o?o===(n.startsWith("scale")?1:0):0===parseFloat(o))||i){let e=rH(o,tr[n]);if(!l){r=!1;let t=rK[n]||n;s+=`${t}(${e}) `}i&&(t[n]=e)}}return s=s.trim(),i?s=i(t,r?"":s):r&&(s="none"),s}(t,e.transform,i):s.transform&&(s.transform="none")),o){let{originX:e="50%",originY:t="50%",originZ:i=0}=a;s.transformOrigin=`${e} ${t} ${i}`}}let rJ={offset:"stroke-dashoffset",array:"stroke-dasharray"},rZ={offset:"strokeDashoffset",array:"strokeDasharray"};function rQ(e,t,i){return"string"==typeof e?e:eK.transform(t+i*e)}function r0(e,{attrX:t,attrY:i,attrScale:s,originX:r,originY:a,pathLength:n,pathSpacing:o=1,pathOffset:l=0,...d},c,h){if(rX(e,d,h),c){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:p,style:u,dimensions:m}=e;p.transform&&(m&&(u.transform=p.transform),delete p.transform),m&&(void 0!==r||void 0!==a||u.transform)&&(u.transformOrigin=function(e,t,i){let s=rQ(t,e.x,e.width),r=rQ(i,e.y,e.height);return`${s} ${r}`}(m,void 0!==r?r:.5,void 0!==a?a:.5)),void 0!==t&&(p.x=t),void 0!==i&&(p.y=i),void 0!==s&&(p.scale=s),void 0!==n&&function(e,t,i=1,s=0,r=!0){e.pathLength=1;let a=r?rJ:rZ;e[a.offset]=eK.transform(-s);let n=eK.transform(t),o=eK.transform(i);e[a.array]=`${n} ${o}`}(p,n,o,l,!1)}let r1=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),r2=()=>({...r1(),attrs:{}}),r5=e=>"string"==typeof e&&"svg"===e.toLowerCase();function r4(e,{style:t,vars:i},s,r){for(let a in Object.assign(e.style,t,r&&r.getProjectionStyles(s)),i)e.style.setProperty(a,i[a])}let r3=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function r6(e,t,i,s){for(let i in r4(e,t,void 0,s),t.attrs)e.setAttribute(r3.has(i)?i:ex(i),t.attrs[i])}function r8(e,{layout:t,layoutId:i}){return G.has(e)||e.startsWith("origin")||(t||void 0!==i)&&(!!sb[e]||"opacity"===e)}function r9(e,t,i){var s;let{style:r}=e,a={};for(let n in r)(ef(r[n])||t.style&&ef(t.style[n])||r8(n,e)||(null===(s=null==i?void 0:i.getValue(n))||void 0===s?void 0:s.liveStyle)!==void 0)&&(a[n]=r[n]);return a}function r7(e,t,i){let s=r9(e,t,i);for(let i in e)(ef(e[i])||ef(t[i]))&&(s[-1!==K.indexOf(i)?"attr"+i.charAt(0).toUpperCase()+i.substring(1):i]=e[i]);return s}let ae=["x","y","width","height","cx","cy","r"],at={useVisualState:rY({scrapeMotionValuesFromProps:r7,createRenderState:r2,onUpdate:({props:e,prevProps:t,current:i,renderState:s,latestValues:r})=>{if(!i)return;let a=!!e.drag;if(!a){for(let e in r)if(G.has(e)){a=!0;break}}if(!a)return;let n=!t;if(t)for(let i=0;i<ae.length;i++){let s=ae[i];e[s]!==t[s]&&(n=!0)}n&&ei.read(()=>{(function(e,t){try{t.dimensions="function"==typeof e.getBBox?e.getBBox():e.getBoundingClientRect()}catch(e){t.dimensions={x:0,y:0,width:0,height:0}}})(i,s),ei.render(()=>{r0(s,r,r5(i.tagName),e.transformTemplate),r6(i,s)})})}})},ai={useVisualState:rY({scrapeMotionValuesFromProps:r9,createRenderState:r1})};function as(e,t,i){for(let s in t)ef(t[s])||r8(s,i)||(e[s]=t[s])}let ar=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function aa(e){return e.startsWith("while")||e.startsWith("drag")&&"draggable"!==e||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||ar.has(e)}let an=e=>!aa(e);try{!function(e){e&&(an=t=>t.startsWith("on")?!aa(t):e(t))}(require("@emotion/is-prop-valid").default)}catch(e){}let ao={current:null},al={current:!1},ad=[...tT,eQ,e9],ac=e=>ad.find(tC(e)),ah=new WeakMap,ap=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class au{scrapeMotionValuesFromProps(e,t,i){return{}}constructor({parent:e,props:t,presenceContext:i,reducedMotionConfig:s,blockInitialAnimation:r,visualState:a},n={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=tb,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let e=eo.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,ei.render(this.render,!1,!0))};let{latestValues:o,renderState:l,onUpdate:d}=a;this.onUpdate=d,this.latestValues=o,this.baseTarget={...o},this.initialValues=t.initial?{...o}:{},this.renderState=l,this.parent=e,this.props=t,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=s,this.options=n,this.blockInitialAnimation=!!r,this.isControllingVariants=rV(t),this.isVariantNode=rI(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:c,...h}=this.scrapeMotionValuesFromProps(t,{},this);for(let e in h){let t=h[e];void 0!==o[e]&&ef(t)&&t.set(o[e],!1)}}mount(e){this.current=e,ah.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),al.current||function(){if(al.current=!0,rF){if(window.matchMedia){let e=window.matchMedia("(prefers-reduced-motion)"),t=()=>ao.current=e.matches;e.addListener(t),t()}else ao.current=!1}}(),this.shouldReduceMotion="never"!==this.reducedMotionConfig&&("always"===this.reducedMotionConfig||ao.current),this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){for(let e in ah.delete(this.current),this.projection&&this.projection.unmount(),es(this.notifyUpdate),es(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this),this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){let i;this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();let s=G.has(e),r=t.on("change",t=>{this.latestValues[e]=t,this.props.onUpdate&&ei.preRender(this.notifyUpdate),s&&this.projection&&(this.projection.isTransformDirty=!0)}),a=t.on("renderRequest",this.scheduleRender);window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),a(),i&&i(),t.owner&&t.stop()})}sortNodePosition(e){return this.current&&this.sortInstanceNodePosition&&this.type===e.type?this.sortInstanceNodePosition(this.current,e.current):0}updateFeatures(){let e="animation";for(e in r_){let t=r_[e];if(!t)continue;let{isEnabled:i,Feature:s}=t;if(!this.features[e]&&s&&i(this.props)&&(this.features[e]=new s(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):i2()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<ap.length;t++){let i=ap[t];this.propEventSubscriptions[i]&&(this.propEventSubscriptions[i](),delete this.propEventSubscriptions[i]);let s=e["on"+i];s&&(this.propEventSubscriptions[i]=this.on(i,s))}this.prevMotionValues=function(e,t,i){for(let s in t){let r=t[s],a=i[s];if(ef(r))e.addValue(s,r);else if(ef(a))e.addValue(s,em(r,{owner:e}));else if(a!==r){if(e.hasValue(s)){let t=e.getValue(s);!0===t.liveStyle?t.jump(r):t.hasAnimated||t.set(r)}else{let t=e.getStaticValue(s);e.addValue(s,em(void 0!==t?t:r,{owner:e}))}}}for(let s in i)void 0===t[s]&&e.removeValue(s);return t}(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){let i=this.values.get(e);t!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);let t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return void 0===i&&void 0!==t&&(i=em(null===t?void 0:t,{owner:this}),this.addValue(e,i)),i}readValue(e,t){var i;let s=void 0===this.latestValues[e]&&this.current?null!==(i=this.getBaseTargetFromProps(this.props,e))&&void 0!==i?i:this.readValueFromInstance(this.current,e,this.options):this.latestValues[e];return null!=s&&("string"==typeof s&&(ty(s)||eD(s))?s=parseFloat(s):!ac(s)&&e9.test(t)&&(s=to(e,t)),this.setBaseTarget(e,ef(s)?s.get():s)),ef(s)?s.get():s}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;let i;let{initial:s}=this.props;if("string"==typeof s||"object"==typeof s){let r=f(this.props,s,null===(t=this.presenceContext)||void 0===t?void 0:t.custom);r&&(i=r[e])}if(s&&void 0!==i)return i;let r=this.getBaseTargetFromProps(this.props,e);return void 0===r||ef(r)?void 0!==this.initialValues[e]&&void 0===i?void 0:this.baseTarget[e]:r}on(e,t){return this.events[e]||(this.events[e]=new ec),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class am extends au{constructor(){super(...arguments),this.KeyframeResolver=tD}sortInstanceNodePosition(e,t){return 2&e.compareDocumentPosition(t)?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:i}){delete t[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;ef(e)&&(this.childSubscription=e.on("change",e=>{this.current&&(this.current.textContent=`${e}`)}))}}class af extends am{constructor(){super(...arguments),this.type="html",this.renderInstance=r4}readValueFromInstance(e,t){if(G.has(t)){let e=tn(t);return e&&e.default||0}{let i=window.getComputedStyle(e),s=(tw(t)?i.getPropertyValue(t):i[t])||0;return"string"==typeof s?s.trim():s}}measureInstanceViewportBox(e,{transformPagePoint:t}){return sa(e,t)}build(e,t,i){rX(e,t,i.transformTemplate)}scrapeMotionValuesFromProps(e,t,i){return r9(e,t,i)}}class ag extends am{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=i2}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(G.has(t)){let e=tn(t);return e&&e.default||0}return t=r3.has(t)?t:ex(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,i){return r7(e,t,i)}build(e,t,i){r0(e,t,this.isSVGTag,i.transformTemplate)}renderInstance(e,t,i,s){r6(e,t,i,s)}mount(e){this.isSVGTag=r5(e.tagName),super.mount(e)}}let ax=function(e){if("undefined"==typeof Proxy)return e;let t=new Map;return new Proxy((...t)=>e(...t),{get:(i,s)=>"create"===s?e:(t.has(s)||t.set(s,e(s)),t.get(s))})}((r={animation:{Feature:iT},exit:{Feature:iD},inView:{Feature:rD},tap:{Feature:rS},focus:{Feature:rw},hover:{Feature:rj},pan:{Feature:sp},drag:{Feature:sc,ProjectionNode:rb,MeasureLayout:sN},layout:{ProjectionNode:rb,MeasureLayout:sN}},a=(e,t)=>rq(e)?new ag(t):new af(t,{allowProjection:e!==o.Fragment}),function(e,{forwardMotionProps:t}={forwardMotionProps:!1}){return function({preloadedFeatures:e,createVisualElement:t,useRender:i,useVisualState:s,Component:r}){var a,l;function d(e,a){var l;let d;let c={...(0,o.useContext)(rE),...e,layoutId:function({layoutId:e}){let t=(0,o.useContext)(sf).id;return t&&void 0!==e?t+"-"+e:e}(e)},{isStatic:h}=c,p=function(e){let{initial:t,animate:i}=function(e,t){if(rV(e)){let{initial:t,animate:i}=e;return{initial:!1===t||u(t)?t:void 0,animate:u(i)?i:void 0}}return!1!==e.inherit?t:{}}(e,(0,o.useContext)(rz));return(0,o.useMemo)(()=>({initial:t,animate:i}),[rL(t),rL(i)])}(e),m=s(e,h);if(!h&&rF){(0,o.useContext)(rR).strict;let e=function(e){let{drag:t,layout:i}=r_;if(!t&&!i)return{};let s={...t,...i};return{MeasureLayout:(null==t?void 0:t.isEnabled(e))||(null==i?void 0:i.isEnabled(e))?s.MeasureLayout:void 0,ProjectionNode:s.ProjectionNode}}(c);d=e.MeasureLayout,p.visualElement=function(e,t,i,s,r){var a,n;let{visualElement:l}=(0,o.useContext)(rz),d=(0,o.useContext)(rR),c=(0,o.useContext)(su),h=(0,o.useContext)(rE).reducedMotion,p=(0,o.useRef)(null);s=s||d.renderer,!p.current&&s&&(p.current=s(e,{visualState:t,parent:l,props:i,presenceContext:c,blockInitialAnimation:!!c&&!1===c.initial,reducedMotionConfig:h}));let u=p.current,m=(0,o.useContext)(sg);u&&!u.projection&&r&&("html"===u.type||"svg"===u.type)&&function(e,t,i,s){let{layoutId:r,layout:a,drag:n,dragConstraints:o,layoutScroll:l,layoutRoot:d}=t;e.projection=new i(e.latestValues,t["data-framer-portal-id"]?void 0:function e(t){if(t)return!1!==t.options.allowProjection?t.projection:e(t.parent)}(e.parent)),e.projection.setOptions({layoutId:r,layout:a,alwaysMeasureLayout:!!n||o&&iU(o),visualElement:e,animationType:"string"==typeof a?a:"both",initialPromotionConfig:s,layoutScroll:l,layoutRoot:d})}(p.current,i,r,m);let f=(0,o.useRef)(!1);(0,o.useInsertionEffect)(()=>{u&&f.current&&u.update(i,c)});let g=i[ek],x=(0,o.useRef)(!!g&&!(null===(a=window.MotionHandoffIsComplete)||void 0===a?void 0:a.call(window,g))&&(null===(n=window.MotionHasOptimisedAnimation)||void 0===n?void 0:n.call(window,g)));return rU(()=>{u&&(f.current=!0,window.MotionIsMounted=!0,u.updateFeatures(),sy.render(u.render),x.current&&u.animationState&&u.animationState.animateChanges())}),(0,o.useEffect)(()=>{u&&(!x.current&&u.animationState&&u.animationState.animateChanges(),x.current&&(queueMicrotask(()=>{var e;null===(e=window.MotionHandoffMarkAsComplete)||void 0===e||e.call(window,g)}),x.current=!1))}),u}(r,m,c,t,e.ProjectionNode)}return(0,n.jsxs)(rz.Provider,{value:p,children:[d&&p.visualElement?(0,n.jsx)(d,{visualElement:p.visualElement,...c}):null,i(r,e,(l=p.visualElement,(0,o.useCallback)(e=>{e&&m.onMount&&m.onMount(e),l&&(e?l.mount(e):l.unmount()),a&&("function"==typeof a?a(e):iU(a)&&(a.current=e))},[l])),m,h,p.visualElement)]})}e&&function(e){for(let t in e)r_[t]={...r_[t],...e[t]}}(e),d.displayName=`motion.${"string"==typeof r?r:`create(${null!==(l=null!==(a=r.displayName)&&void 0!==a?a:r.name)&&void 0!==l?l:""})`}`;let c=(0,o.forwardRef)(d);return c[rO]=r,c}({...rq(e)?at:ai,preloadedFeatures:r,useRender:function(e=!1){return(t,i,s,{latestValues:r},a)=>{let n=(rq(t)?function(e,t,i,s){let r=(0,o.useMemo)(()=>{let i=r2();return r0(i,t,r5(s),e.transformTemplate),{...i.attrs,style:{...i.style}}},[t]);if(e.style){let t={};as(t,e.style,e),r.style={...t,...r.style}}return r}:function(e,t){let i={},s=function(e,t){let i=e.style||{},s={};return as(s,i,e),Object.assign(s,function({transformTemplate:e},t){return(0,o.useMemo)(()=>{let i=r1();return rX(i,t,e),Object.assign({},i.vars,i.style)},[t])}(e,t)),s}(e,t);return e.drag&&!1!==e.dragListener&&(i.draggable=!1,s.userSelect=s.WebkitUserSelect=s.WebkitTouchCallout="none",s.touchAction=!0===e.drag?"none":`pan-${"x"===e.drag?"y":"x"}`),void 0===e.tabIndex&&(e.onTap||e.onTapStart||e.whileTap)&&(i.tabIndex=0),i.style=s,i})(i,r,a,t),l=function(e,t,i){let s={};for(let r in e)("values"!==r||"object"!=typeof e.values)&&(an(r)||!0===i&&aa(r)||!t&&!aa(r)||e.draggable&&r.startsWith("onDrag"))&&(s[r]=e[r]);return s}(i,"string"==typeof t,e),d=t!==o.Fragment?{...l,...n,ref:s}:{},{children:c}=i,h=(0,o.useMemo)(()=>ef(c)?c.get():c,[c]);return(0,o.createElement)(t,{...d,children:h})}}(t),createVisualElement:a,Component:e})}));class ak extends o.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){let e=this.props.sizeRef.current;e.height=t.offsetHeight||0,e.width=t.offsetWidth||0,e.top=t.offsetTop,e.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function av({children:e,isPresent:t}){let i=(0,o.useId)(),s=(0,o.useRef)(null),r=(0,o.useRef)({width:0,height:0,top:0,left:0}),{nonce:a}=(0,o.useContext)(rE);return(0,o.useInsertionEffect)(()=>{let{width:e,height:n,top:o,left:l}=r.current;if(t||!s.current||!e||!n)return;s.current.dataset.motionPopId=i;let d=document.createElement("style");return a&&(d.nonce=a),document.head.appendChild(d),d.sheet&&d.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${n}px !important;
            top: ${o}px !important;
            left: ${l}px !important;
          }
        `),()=>{document.head.removeChild(d)}},[t]),(0,n.jsx)(ak,{isPresent:t,childRef:s,sizeRef:r,children:o.cloneElement(e,{ref:s})})}let ab=({children:e,initial:t,isPresent:i,onExitComplete:s,custom:r,presenceAffectsLayout:a,mode:l})=>{let d=rW(ay),c=(0,o.useId)(),h=(0,o.useCallback)(e=>{for(let t of(d.set(e,!0),d.values()))if(!t)return;s&&s()},[d,s]),p=(0,o.useMemo)(()=>({id:c,initial:t,isPresent:i,custom:r,onExitComplete:h,register:e=>(d.set(e,!1),()=>d.delete(e))}),a?[Math.random(),h]:[i,h]);return(0,o.useMemo)(()=>{d.forEach((e,t)=>d.set(t,!1))},[i]),o.useEffect(()=>{i||d.size||!s||s()},[i]),"popLayout"===l&&(e=(0,n.jsx)(av,{isPresent:i,children:e})),(0,n.jsx)(su.Provider,{value:p,children:e})};function ay(){return new Map}let aj=e=>e.key||"";function aw(e){let t=[];return o.Children.forEach(e,e=>{(0,o.isValidElement)(e)&&t.push(e)}),t}let aN=({children:e,custom:t,initial:i=!0,onExitComplete:s,presenceAffectsLayout:r=!0,mode:a="sync",propagate:l=!1})=>{let[d,c]=sm(l),h=(0,o.useMemo)(()=>aw(e),[e]),p=l&&!d?[]:h.map(aj),u=(0,o.useRef)(!0),m=(0,o.useRef)(h),f=rW(()=>new Map),[g,x]=(0,o.useState)(h),[k,v]=(0,o.useState)(h);rU(()=>{u.current=!1,m.current=h;for(let e=0;e<k.length;e++){let t=aj(k[e]);p.includes(t)?f.delete(t):!0!==f.get(t)&&f.set(t,!1)}},[k,p.length,p.join("-")]);let b=[];if(h!==g){let e=[...h];for(let t=0;t<k.length;t++){let i=k[t],s=aj(i);p.includes(s)||(e.splice(t,0,i),b.push(i))}"wait"===a&&b.length&&(e=b),v(aw(e)),x(h);return}let{forceRender:y}=(0,o.useContext)(sf);return(0,n.jsx)(n.Fragment,{children:k.map(e=>{let o=aj(e),g=(!l||!!d)&&(h===k||p.includes(o));return(0,n.jsx)(ab,{isPresent:g,initial:(!u.current||!!i)&&void 0,custom:g?void 0:t,presenceAffectsLayout:r,mode:a,onExitComplete:g?void 0:()=>{if(!f.has(o))return;f.set(o,!0);let e=!0;f.forEach(t=>{t||(e=!1)}),e&&(null==y||y(),v(m.current),l&&(null==c||c()),s&&s())},children:e},o)})})};var aS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let aA=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),aP=(e,t)=>{let i=(0,o.forwardRef)(({color:i="currentColor",size:s=24,strokeWidth:r=2,absoluteStrokeWidth:a,className:n="",children:l,...d},c)=>(0,o.createElement)("svg",{ref:c,...aS,width:s,height:s,stroke:i,strokeWidth:a?24*Number(r)/Number(s):r,className:["lucide",`lucide-${aA(e)}`,n].join(" "),...d},[...t.map(([e,t])=>(0,o.createElement)(e,t)),...Array.isArray(l)?l:[l]]));return i.displayName=`${e}`,i},aC=aP("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]),aT=aP("UserX",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"17",x2:"22",y1:"8",y2:"13",key:"3nzzx3"}],["line",{x1:"22",x2:"17",y1:"8",y2:"13",key:"1swrse"}]]),aM=aP("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]),aD=aP("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]),aR=aP("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]),aE=aP("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),az=aP("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]),aV=aP("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),aI=aP("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),aL=aP("SearchX",[["path",{d:"m13.5 8.5-5 5",key:"1cs55j"}],["path",{d:"m8.5 8.5 5 5",key:"a8mexj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),aF=aP("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]),aB=aP("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]),a_=aP("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),aO=aP("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]),aU=aP("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]),a$=aP("Printer",[["polyline",{points:"6 9 6 2 18 2 18 9",key:"1306q4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["rect",{width:"12",height:"8",x:"6",y:"14",key:"5ipwut"}]]),aq=aP("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]),aW=aP("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),aY=aP("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]),aH=aP("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]),aK=aP("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]),aG=aP("Bell",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}]]),aX=aP("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]),aJ=aP("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]),aZ=aP("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]),aQ=aP("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);function a0({onNavigate:e,onOpenInfo:t}){let i=(0,o.useRef)(null),s=(0,o.useRef)(null),[r,a]=(0,o.useState)(!1),l=t=>{e&&(e(t),window.scrollTo({top:0,behavior:"smooth"}))};return(0,n.jsxs)("div",{ref:s,className:"mf-root nav-desktop",children:[n.jsx("style",{dangerouslySetInnerHTML:{__html:`
        .mf-root {
          font-family: var(--font-inter, -apple-system, sans-serif);
          background: #e9efec;
          border-radius: 40px 40px 0 0;
          overflow: hidden;
          isolation: isolate;
          position: relative;
          height: 90vh;
          min-height: 560px;
          border-top: 1px solid var(--dk-border);
          margin-top: 40px;
        }
        @supports (height: 100svh) {
          .mf-root { height: 90svh; }
        }
        
        .mf-video-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 15%, black 45%);
          mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.1) 15%, black 45%);
          background: url('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261014_121838_c97d0940-f430-4304-8573-4f47ee44f447.png') center bottom / cover no-repeat;
        }

        .mf-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center bottom;
        }

        .mf-content-layer {
          position: relative;
          z-index: 3;
          max-width: 1200px;
          margin: 0 auto;
          padding: clamp(48px, 8vh, 86px) 60px 0;
          display: grid;
          grid-template-columns: 440px 1fr 1fr;
          gap: 48px;
        }

        .mf-root .mf-giant-text {
          position: absolute; left: 50%; bottom: 2vh; transform: translateX(-50%);
          font-size: clamp(140px, 21vw, 380px); line-height: 1; letter-spacing: -0.04em;
          font-weight: 800 !important; white-space: nowrap;
          background: linear-gradient(to bottom, rgb(255 255 255 / .92), rgb(226 228 250 / .55) 55%, rgb(255 255 255 / .75));
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
          pointer-events: none; z-index: 6;
        }

        .mf-bottom-fog {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 12%;
          background: linear-gradient(to top, #e2e3f1 0%, rgb(226 227 241 / .6) 30%, rgb(226 227 241 / 0) 100%);
          z-index: 5;
          pointer-events: none;
        }

        .mf-brand { display: flex; flex-direction: column; gap: 16px; }
        .mf-logo-group { display: flex; align-items: center; gap: 12px; }
        .mf-logo { width: 32px; height: 32px; border-radius: 8px; border: 1px solid rgba(15,23,42,0.10); }
        
        .mf-root h3, .mf-root h2 { font-size: 14px; color: #0b1f17 !important; font-weight: 700 !important; margin: 0; letter-spacing: 0.05em; text-transform: uppercase; }
        .mf-root .mf-title { font-size: 16px; letter-spacing: -0.01em; text-transform: none; }
        
        .mf-root p, .mf-root div, .mf-root button { color: #4b5563 !important; font-weight: 500 !important; }
        .mf-desc { font-size: 14px; margin: 0; line-height: 1.5; max-width: 400px; }
        .mf-copy { font-size: 13px; margin-top: 24px; }

        .mf-col h3 { margin: 0 0 16px 0; }
        .mf-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
        
        .mf-link-btn {
          background: none; border: none; padding: 0; font-family: inherit; font-size: 14px;
          cursor: pointer; text-align: left; transition: color 0.2s; display: block;
        }
        .mf-link-btn:hover { color: #0b1f17 !important; }
        
        @media print { .mf-root { display: none !important; } }
      `}}),n.jsx("div",{className:"mf-video-layer",children:r&&n.jsx("video",{ref:i,src:"https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4d01c727-d9c5-47c8-a778-35a451ffd39f.mp4",poster:"https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261014_121838_c97d0940-f430-4304-8573-4f47ee44f447.png",playsInline:!0,muted:!0,loop:!0,autoPlay:!0,preload:"none",className:"mf-video"})}),(0,n.jsxs)("footer",{className:"mf-content-layer",role:"contentinfo",children:[(0,n.jsxs)("div",{className:"mf-brand",children:[(0,n.jsxs)("div",{className:"mf-logo-group",children:[n.jsx("img",{src:"/images.jpg",alt:"AIMIM Logo",className:"mf-logo",decoding:"async"}),n.jsx("h2",{className:"mf-title",children:"AIMIM Portal"})]}),(0,n.jsxs)("p",{className:"mf-desc",children:["Voter ID Dashboard",n.jsx("br",{}),"Bandlaguda Jagir Constituency. DEV 121. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab."]}),(0,n.jsxs)("div",{className:"mf-copy",children:["\xa9 ",new Date().getFullYear()," AIMIM Bandlaguda Jagir.",n.jsx("br",{}),"Built with love by Tafeem."]})]}),(0,n.jsxs)("nav",{className:"mf-col","aria-label":"Footer Navigation",children:[n.jsx("h3",{children:"Navigation"}),(0,n.jsxs)("ul",{className:"mf-list",children:[n.jsx("li",{children:n.jsx("button",{className:"mf-link-btn",onClick:()=>l("Overview"),children:"Overview"})}),n.jsx("li",{children:n.jsx("button",{className:"mf-link-btn",onClick:()=>l("Records"),children:"Records directory"})}),n.jsx("li",{children:n.jsx("button",{className:"mf-link-btn",onClick:()=>l("Pending DMs"),children:"Action desk"})}),n.jsx("li",{children:n.jsx("button",{className:"mf-link-btn",onClick:()=>l("Analytics"),children:"Analytics"})})]})]}),(0,n.jsxs)("nav",{className:"mf-col","aria-label":"Legal & Support",children:[n.jsx("h3",{children:"Help & Legal"}),(0,n.jsxs)("ul",{className:"mf-list",children:[n.jsx("li",{children:n.jsx("button",{className:"mf-link-btn",onClick:()=>t?.("support"),children:"Support"})}),n.jsx("li",{children:n.jsx("button",{className:"mf-link-btn",onClick:()=>t?.("privacy"),children:"Privacy policy"})}),n.jsx("li",{children:n.jsx("button",{className:"mf-link-btn",onClick:()=>t?.("terms"),children:"Terms of use"})})]})]})]}),n.jsx("div",{className:"mf-giant-text","aria-hidden":"true",children:"AIMIM"}),n.jsx("div",{className:"mf-bottom-fog","aria-hidden":"true"})]})}let a1="https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec",a2=["Overview","Records","Pending DMs","Analytics"],a5=e=>String(e??"").toLowerCase().replace(/[^a-z0-9]/g,""),a4=e=>["yes","y","true","sent","dmsent","done"].includes(a5(e)),a3=e=>{if(!e)return{cleanPhone:"",isValid:!1};let t=e.replace(/\D/g,"");return t.startsWith("91")&&12===t.length?t=t.slice(2):t.startsWith("0")&&11===t.length&&(t=t.slice(1)),{cleanPhone:t,isValid:10===t.length}},a6=e=>e?e.toLowerCase().replace(/(?:^|\s|-|\()\S/g,e=>e.toUpperCase()):"",a8=e=>e.length>16?`${e.slice(0,5)}...${e.slice(-4)}`:e,a9=e=>{let t=e.toLowerCase();return t.includes("approve")||t.includes("done")},a7=e=>e.toLowerCase().includes("reject"),ne=(e,t="auto")=>{let i="—"!==e.name?e.name:"Applicant",s="—"!==e.refId?e.refId:"Pending",r=e.status.toLowerCase();if("approved"===t||"auto"===t&&(r.includes("approve")||r.includes("done")))return`Assalamu Alaikum ${i},
This is from AIMIM Bandlaguda Jagir.
Good news! Your Voter ID application (Ref: ${s}) has been approved.
JazakAllah Khair.`;if("rejected"===t||"auto"===t&&r.includes("reject")){let t=e.rejectReason&&"—"!==e.rejectReason?e.rejectReason.trim():"";return`Assalamu Alaikum ${i},
This is from AIMIM Bandlaguda Jagir.
Your Voter ID application (Ref: ${s}) needs correction: ${t||"some documents need to be updated"}. Please contact us so we can help you fix it.
JazakAllah Khair.`}return`Assalamu Alaikum ${i},
This is from AIMIM Bandlaguda Jagir.
Your Voter ID application (Ref: ${s}) is currently under review. We will update you as soon as it is processed.
JazakAllah Khair.`},nt=e=>({background:`linear-gradient(145deg, rgba(255,255,255,${.62-.2*e}), rgba(16,185,129,${.1+.5*e}))`}),ni=e=>({"--i":e}),ns={type:"spring",damping:28,stiffness:280,mass:.8},nr=()=>n.jsx("svg",{width:"0",height:"0",style:{position:"absolute"},"aria-hidden":"true",focusable:"false",children:n.jsx("defs",{children:(0,n.jsxs)("filter",{id:"lg-lens",x:"-5%",y:"-5%",width:"110%",height:"110%",colorInterpolationFilters:"sRGB",children:[n.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.012 0.018",numOctaves:"2",seed:"7",result:"noise"}),n.jsx("feGaussianBlur",{in:"noise",stdDeviation:"2",result:"soft"}),n.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"soft",scale:"22",xChannelSelector:"R",yChannelSelector:"G"})]})})}),na=l().memo(({status:e})=>a9(e)?(0,n.jsxs)("span",{className:"status status-ok",children:[n.jsx(aC,{size:13})," Approved"]}):a7(e)?(0,n.jsxs)("span",{className:"status status-bad",children:[n.jsx(aT,{size:13})," Rejected"]}):(0,n.jsxs)("span",{className:"status status-warn",children:[n.jsx(aM,{size:13})," Pending"]}));na.displayName="StatusPill";let nn=l().memo(({status:e})=>a9(e)?(0,n.jsxs)("span",{className:"dk-status dk-status-ok",children:[n.jsx(aC,{size:14})," Approved"]}):a7(e)?(0,n.jsxs)("span",{className:"dk-status dk-status-bad",children:[n.jsx(aT,{size:14})," Rejected"]}):(0,n.jsxs)("span",{className:"dk-status dk-status-warn",children:[n.jsx(aM,{size:14})," Pending"]}));nn.displayName="DkStatusPill";let no=e=>{let t=e&&"Unassigned"!==e?e.charAt(0).toUpperCase():"?",i=["#10B981","#3B82F6","#8B5CF6","#EC4899","#F43F5E","#06B6D4"];return{initial:t,color:"Unassigned"===e?"#9CA3AF":i[e?e.charCodeAt(0)%i.length:0]}},nl=l().memo(({name:e,size:t=40})=>{let{initial:i,color:s}=no(e);return n.jsx("div",{className:"avatar",style:{width:t,height:t,fontSize:.4*t,background:`linear-gradient(135deg, ${s}cc, ${s})`},children:i})});nl.displayName="Avatar";let nd=l().memo(({name:e})=>(0,n.jsxs)("span",{className:"member",children:[n.jsx(nl,{name:e,size:30}),e]}));nd.displayName="MemberBadge";let nc=l().memo(({name:e})=>{let{initial:t,color:i}=no(e);return(0,n.jsxs)("span",{className:"dk-member",children:[n.jsx("div",{className:"dk-avatar",style:{background:i},children:t}),e]})});nc.displayName="DkMemberBadge";let nh=l().memo(({value:e})=>{let[t,i]=(0,o.useState)(0),s=(0,o.useRef)(0);return(0,o.useEffect)(()=>{let t,r;let a=s.current;if(a===e){i(e);return}let n=o=>{t||(t=o);let l=Math.min((o-t)/900,1);i(Math.floor((1-Math.pow(1-l,3))*(e-a)+a)),l<1?r=requestAnimationFrame(n):(i(e),s.current=e)};return r=requestAnimationFrame(n),()=>cancelAnimationFrame(r)},[e]),n.jsx(n.Fragment,{children:t})});nh.displayName="AnimatedNumber";let np=({value:e,size:t=120,stroke:i=11})=>{let s=(t-i)/2,r=2*Math.PI*s,[a,l]=(0,o.useState)(0);return(0,o.useEffect)(()=>{let t=setTimeout(()=>l(e),250);return()=>clearTimeout(t)},[e]),(0,n.jsxs)("div",{className:"ring",style:{width:t,height:t},children:[(0,n.jsxs)("svg",{width:t,height:t,viewBox:`0 0 ${t} ${t}`,children:[n.jsx("circle",{className:"ring-track",cx:t/2,cy:t/2,r:s,strokeWidth:i}),n.jsx("circle",{className:"ring-fill",cx:t/2,cy:t/2,r:s,strokeWidth:i,strokeDasharray:r,strokeDashoffset:r*(1-a/100)})]}),(0,n.jsxs)("span",{className:"ring-label num",style:{fontSize:.24*t},children:[e,"%"]})]})},nu=({value:e,size:t=140,stroke:i=12})=>{let s=(t-i)/2,r=2*Math.PI*s,[a,l]=(0,o.useState)(0);return(0,o.useEffect)(()=>{let t=setTimeout(()=>l(e),150);return()=>clearTimeout(t)},[e]),(0,n.jsxs)("div",{className:"dk-ring",style:{width:t,height:t},children:[(0,n.jsxs)("svg",{width:t,height:t,viewBox:`0 0 ${t} ${t}`,children:[n.jsx("circle",{className:"dk-ring-track",cx:t/2,cy:t/2,r:s,strokeWidth:i}),n.jsx("circle",{className:"dk-ring-fill",cx:t/2,cy:t/2,r:s,strokeWidth:i,strokeDasharray:r,strokeDashoffset:r*(1-a/100)})]}),(0,n.jsxs)("span",{className:"dk-ring-label",children:[e,"%"]})]})},nm=({variant:e,onClose:t,label:i,z:s=2e3,children:r})=>{let a="sheet"===e?{y:"100%"}:"drawer"===e?{x:"112%"}:{opacity:0,scale:.94,y:18};return(0,n.jsxs)("div",{className:`overlay overlay-${e}`,style:{zIndex:s},role:"dialog","aria-modal":"true","aria-label":i,children:[n.jsx(ax.div,{className:"overlay-back",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onPointerDown:t}),(0,n.jsxs)(ax.div,{className:`glass glass-strong panel panel-${e}`,initial:a,animate:"sheet"===e?{y:0}:"drawer"===e?{x:0}:{opacity:1,scale:1,y:0},exit:a,transition:ns,children:["sheet"===e&&n.jsx("div",{className:"grabber"}),r]})]})},nf=()=>new Date().toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata",weekday:"long",day:"numeric",month:"long"}),ng=()=>{let e=parseInt(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata",hour:"numeric",hour12:!1}),10);return e<12?"Good morning":e<17?"Good afternoon":"Good evening"};function nx({sessionToken:e,onLogout:t}){let[i,s]=(0,o.useState)([]),[r,a]=(0,o.useState)(!0),[l,c]=(0,o.useState)(null),[h,p]=(0,o.useState)(null),[u,m]=(0,o.useState)("Overview"),[f,g]=(0,o.useState)("All"),[x,k]=(0,o.useState)("All"),[v,b]=(0,o.useState)("All"),[y,j]=(0,o.useState)("All"),[w,N]=(0,o.useState)(""),[S,A]=(0,o.useState)(""),[P,C]=(0,o.useState)(null),[T,M]=(0,o.useState)("auto"),[D,R]=(0,o.useState)("appliedDate"),[E,z]=(0,o.useState)("desc"),[V,I]=(0,o.useState)(50),[L,F]=(0,o.useState)(null),B=(0,o.useRef)(null),[_,O]=(0,o.useState)(null),[U,$]=(0,o.useState)(null),[q,W]=(0,o.useState)(null),[Y,H]=(0,o.useState)(null),[K,G]=(0,o.useState)(""),[X,J]=(0,o.useState)("All"),[Z,Q]=(0,o.useState)(!1),ee=(0,o.useRef)(null),et=(0,o.useRef)(null),[ei,es]=(0,o.useState)(null),[er,ea]=(0,o.useState)(()=>""),[en,eo]=(0,o.useState)(()=>!0),[el,ed]=(0,o.useState)(null),ec=(0,o.useRef)(null),eh=(0,o.useRef)(null),ep=(0,o.useRef)(null),eu=function(){let[e,t]=(0,o.useState)(()=>!1);return e}(),em=(0,o.useRef)(null),ef=(0,o.useRef)(q),eg=(0,o.useRef)(P),ex=(0,o.useRef)(t),ek=(0,o.useCallback)(()=>{ex.current()},[]),ev=(0,o.useCallback)(e=>{R(t=>t===e?(z(e=>"asc"===e?"desc":"asc"),t):(z("asc"),e))},[]),eb=(0,o.useCallback)((e,t,i)=>{F({message:e,type:t,item:i}),B.current&&clearTimeout(B.current),B.current=setTimeout(()=>F(null),4e3)},[]),ey=(0,o.useCallback)(e=>{ea(e);try{localStorage.setItem("aimim_active_identity",e)}catch(e){}eo(!1),Q(!1),eb(`Logged in as ${e}`,"success")},[eb]),ej=(0,o.useCallback)(e=>{if(!e||0===e.length)return[];let t=(e[0]||[]).map(e=>String(e??"").trim()),i=t.findIndex(e=>{let t=a5(e);return"dmsent"===t||"dm"===t||"dmsentstatus"===t||"dmstatus"===t});-1===i&&t.length>10&&(i=10);let s=new Set;return e.slice(1).map((e,t)=>{let r=t+2,a=String(e[0]||"").trim(),n=a||"—",o=!1;a&&"—"!==a&&(s.has(a)?o=!0:s.add(a));let l=-1!==i?e[i]:e[10],d=String(e[3]||"").trim();return{id:`ROW-${r}`,refId:n,name:a6(String(e[1]||"").trim())||"—",phone:String(e[2]||"").trim()||"—",locality:d?a6(d):"Unassigned",type:String(e[4]||"").trim()||"—",notes:String(e[5]||"").trim()||"—",status:String(e[6]||"Pending").trim(),appliedDate:String(e[7]||"").trim()||"—",worker:a6(String(e[8]||"").trim())||"Unassigned",workerPhone:String(e[9]||"").trim()||"—",remarks:String(e[11]||"").trim()||"—",rejectReason:String(e[12]||"").trim()||"—",lastUpdated:e[16]?String(e[16]).trim():String(e[7]||"—").trim(),dmSent:a4(l),dmSentBy:e[13]?String(e[13]).trim():void 0,dmSentAt:e[14]?String(e[14]).trim():void 0,isDuplicate:o,doNotContact:a4(e[15]),rowIndex:r}})},[]),ew=(0,o.useCallback)(async(t=!1)=>{t||a(!0),c(null),ep.current&&ep.current.abort(),ep.current=new AbortController;try{let i=await fetch(`${a1}?key=${encodeURIComponent(e)}`,{signal:ep.current.signal});if(401===i.status)return ek(),null;let r=await i.text();if(r===ec.current)return p(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:!1})),t||a(!1),eh.current;let n=JSON.parse(r);if("error"===n.status&&"Unauthorized"===n.message)return ek(),null;if(Array.isArray(n)){ec.current=r;let e=ej(n);if(eh.current=e,s(e),ef.current){let t=e.find(e=>e.id===ef.current.id);t&&W(t)}if(eg.current){let t=e.find(e=>e.id===eg.current.id);t&&C(t)}return p(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:!1})),e}c("Couldn't sync. Retry")}catch(e){"AbortError"!==e.name&&c("Couldn't sync. Retry")}finally{t||a(!1)}return null},[e,ej,ek]),eN=(0,o.useCallback)(e=>{if(m(e),Q(!1),window.scrollTo({top:0,behavior:"smooth"}),!eu&&"Pending DMs"===e&&!ef.current){let e=i.filter(e=>!e.dmSent);e.length>0&&W(e[0])}},[i,eu]),eS=(0,o.useCallback)((e,t="All")=>{g(e),k(t),j("All"),N(""),I(50),eN("Records")},[eN]),eA=(0,o.useMemo)(()=>{let e=0,t=0,s=0,r=0,a=[],n=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"})),o=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"),l={},d={},c=new Set;i.forEach(i=>{let n=i.status.toLowerCase();n.includes("approve")||n.includes("done")?e++:n.includes("reject")&&t++,i.dmSent?s++:(a.push(i),i.locality&&c.add(i.locality)),(i.appliedDate.includes(o)||i.lastUpdated.includes(o))&&r++;let h=i.worker||"Unassigned";"Unassigned"!==h&&(l[h]=(l[h]||0)+1);let p=i.locality||"Unassigned";d[p]||(d[p]={name:p,total:0,pending:0}),d[p].total++,!n.includes("approve")&&!n.includes("done")&&!n.includes("reject")&&d[p].pending++});let h=Object.entries(l).sort((e,t)=>t[1]-e[1]),p=Object.values(d).sort((e,t)=>t.total-e.total),u=Math.max(...p.map(e=>e.total),1),m=i.length,f=Array.from(c).sort(),g=[...i].sort((e,t)=>{let i=new Date("—"!==e.lastUpdated?e.lastUpdated:e.appliedDate).getTime()||0;return(new Date("—"!==t.lastUpdated?t.lastUpdated:t.appliedDate).getTime()||0)-i}).slice(0,6);return{total:m,approved:e,rejected:t,dmSent:s,today:r,pendingDms:a,recentRecords:g,pending:m-e-t,approvalRate:m>0?Math.round(e/m*100):0,teamWorkload:h,wardSummaries:p,maxWardTotal:u,pendingWards:f}},[i]),eP=e=>eA.total>0?e/eA.total*100:0,eC=(0,o.useMemo)(()=>Array.from(new Set(["Shaik Rafeeq Sahab","Mohtashim Sahab","Tafeem","Fasi Hussain",...eA.teamWorkload.map(([e])=>e)])),[eA.teamWorkload]),eT=(0,o.useMemo)(()=>{let e=S.toLowerCase().trim();return i.filter(t=>{let i=!e||t.name.toLowerCase().includes(e)||t.refId.toLowerCase().includes(e)||t.phone.includes(e),s=t.status.toLowerCase(),r=!0;return"Pending"===f?r=!s.includes("approve")&&!s.includes("done")&&!s.includes("reject"):"Approved"===f?r=s.includes("approve")||s.includes("done"):"Rejected"===f?r=s.includes("reject"):"DM Sent"===f?r=t.dmSent:"Not Sent"===f&&(r=!t.dmSent),i&&r&&("All"===x||t.locality.toLowerCase()===x.toLowerCase())&&("All"===v||t.worker===v)&&("All"===y||("Form 6"===y?t.type.toLowerCase().includes("6")||t.type.toLowerCase().includes("new"):t.type.toLowerCase().includes("8")||t.type.toLowerCase().includes("correct")))}).sort((e,t)=>{let i=String(e[D]||"").toLowerCase(),s=String(t[D]||"").toLowerCase(),r=i.localeCompare(s);return"asc"===E?r:-r})},[i,S,f,x,v,y,D,E]),eM=(0,o.useMemo)(()=>{let e=K.toLowerCase().trim();return eA.pendingDms.filter(t=>{let i=!e||t.name.toLowerCase().includes(e)||t.refId.toLowerCase().includes(e)||t.phone.includes(e),s="All"===X||t.locality===X;return i&&s})},[eA.pendingDms,K,X]),eD=(0,o.useCallback)(async(t,i)=>{if(Y)return;let r=er||"Unassigned",a={...t};H(t.id),s(e=>e.map(e=>e.id===t.id?{...e,dmSent:i,dmSentBy:i?r:void 0,dmSentAt:i?"Just now":void 0}:e)),eg.current&&eg.current.id===t.id&&C(e=>e?{...e,dmSent:i,dmSentBy:i?r:void 0,dmSentAt:i?"Just now":void 0}:e),ef.current&&ef.current.id===t.id&&W(e=>e?{...e,dmSent:i,dmSentBy:i?r:void 0,dmSentAt:i?"Just now":void 0}:e),O(null),$(null);try{let a={key:e,rowIndex:t.rowIndex,nameCheck:t.name,phoneCheck:t.phone,action:i?"MARK_SENT":"CLEAR_SENT",sentBy:i?r:"",dmSentValue:i?"YES":""},n=await fetch(a1,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(a)});if(!n.ok)throw Error("HTTP "+n.status);let o=await n.json();if("success"!==o.status)throw Error(o.message||"Update failed");if(eb(i?"Marked as sent in Sheet":"DM status cleared","success"),!eu&&"Pending DMs"===u&&i){let e=eM.filter(e=>!e.dmSent&&e.id!==t.id);e.length>0?W(e[0]):W(null)}setTimeout(async()=>{let e=await ew(!0);if(e){let r=e.find(e=>e.id===t.id);r&&r.dmSent!==i&&(s(e=>e.map(e=>e.id===t.id?r:e)),eg.current?.id===t.id&&C(r),ef.current?.id===t.id&&W(r),eb("Sheet did not update, please retry.","error"))}},1500)}catch(e){s(e=>e.map(e=>e.id===t.id?a:e)),eg.current?.id===t.id&&C(a),ef.current?.id===t.id&&W(a),eb("Network error! Could not update Google Sheet. Please retry.","error")}finally{H(null)}},[er,e,eb,u,eu,Y,ew,eM]),eR=(0,o.useCallback)((e,t)=>{if(t&&t.stopPropagation(),!er){eo(!0);return}if(e.doNotContact){eb("This person is marked Do Not Contact","error");return}let{cleanPhone:i,isValid:s}=a3(e.phone);if(!s){eb("Invalid phone number","error");return}let r=encodeURIComponent(ne(e,T));e.dmSent||(eu?O(e.id):$(e)),window.open(`https://wa.me/91${i}?text=${r}`,"_blank")},[er,T,eb,eu]),eE=(0,o.useCallback)(()=>{let e=e=>`"${String(e||"").replace(/"/g,'""')}"`,t=new Blob([["Ref ID,Name,Phone,Ward,Form Type,Status,Applied Date,Assigned Member,Remarks,Rejection Reason",...eT.map(t=>[e(t.refId),e(t.name),e(t.phone),e(t.locality),e(t.type),e(t.status),e(t.appliedDate),e(t.worker),e(t.remarks),e(t.rejectReason)]).map(e=>e.join(","))].join("\n")],{type:"text/csv;charset=utf-8;"}),i=document.createElement("a");i.href=URL.createObjectURL(t),i.download=`Voter_Directory_Export_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(i),i.click(),document.body.removeChild(i)},[eT]),ez=(0,o.useCallback)(()=>{g("All"),j("All"),k("All"),b("All"),N("")},[]),eV=(0,o.useCallback)(()=>{C(null),O(null)},[]),eI=er?er.split(" ")[0]:"Member",eL=r&&0===i.length,eF=({field:e,children:t,className:i=""})=>(0,n.jsxs)("th",{className:`dk-sortable ${i}`,onClick:()=>ev(e),"aria-sort":D===e?"asc"===E?"ascending":"descending":"none",children:[t,n.jsx(aD,{size:14,className:`dk-sort-icon ${D===e?"is-active":""}`})]}),eB=Number(new Intl.DateTimeFormat("en-IN",{hour:"numeric",hour12:!1,timeZone:"Asia/Kolkata"}).format(new Date))%24,e_=(0,n.jsxs)("div",{className:"dk-overview",children:[(0,n.jsxs)("div",{className:"dk-page-header",children:[(0,n.jsxs)("h1",{children:[eB<12?"Good morning":eB<17?"Good afternoon":"Good evening",", ",n.jsx("span",{className:"dk-shiny-name",children:eI})]}),(0,n.jsxs)("p",{children:[nf()," \xb7 Voter ID Team Portal"]})]}),(0,n.jsxs)("div",{className:"dk-grid",children:[n.jsx("div",{className:"dk-col-12 dk-kpi-row",children:[{label:"Total Applications",value:eA.total,color:"var(--dk-ink)",icon:aR},{label:"Pending Review",value:eA.pending,color:"var(--dk-amber)",icon:aM},{label:"Approved",value:eA.approved,color:"var(--dk-emerald)",icon:aC},{label:"Rejected",value:eA.rejected,color:"var(--dk-red)",icon:aT}].map((e,t)=>(0,n.jsxs)("div",{className:"dk-liquid dk-kpi-card",onClick:()=>eS(e.label.split(" ")[0]),children:[(0,n.jsxs)("div",{className:"dk-kpi-top",children:[n.jsx("span",{className:"dk-eyebrow",children:e.label}),n.jsx(e.icon,{size:18,color:e.color})]}),n.jsx("div",{className:"dk-kpi-value",children:n.jsx(nh,{value:e.value})})]},e.label))}),(0,n.jsxs)("div",{className:"dk-col-8 dk-liquid dk-card",children:[n.jsx("div",{className:"dk-card-header",children:n.jsx("h2",{children:"Approval progress"})}),(0,n.jsxs)("div",{className:"dk-approval-split",children:[n.jsx("div",{className:"dk-ring-wrap",children:n.jsx(nu,{value:eA.approvalRate,size:150,stroke:14})}),(0,n.jsxs)("div",{className:"dk-legend-stack",children:[(0,n.jsxs)("div",{className:"dk-legend-item",children:[(0,n.jsxs)("span",{children:[n.jsx("span",{className:"dk-dot",style:{background:"var(--dk-emerald)"}})," Approved"]}),n.jsx("b",{children:n.jsx(nh,{value:eA.approved})})]}),(0,n.jsxs)("div",{className:"dk-legend-item",children:[(0,n.jsxs)("span",{children:[n.jsx("span",{className:"dk-dot",style:{background:"var(--dk-amber)"}})," Pending"]}),n.jsx("b",{children:n.jsx(nh,{value:eA.pending})})]}),(0,n.jsxs)("div",{className:"dk-legend-item",children:[(0,n.jsxs)("span",{children:[n.jsx("span",{className:"dk-dot",style:{background:"var(--dk-red)"}})," Rejected"]}),n.jsx("b",{children:n.jsx(nh,{value:eA.rejected})})]}),n.jsx("div",{className:"dk-stack-bar-wrap",children:(0,n.jsxs)("div",{className:"dk-stack-bar",children:[n.jsx("div",{style:{width:`${eP(eA.approved)}%`,background:"var(--dk-emerald)"}}),n.jsx("div",{style:{width:`${eP(eA.pending)}%`,background:"var(--dk-amber)"}}),n.jsx("div",{style:{width:`${eP(eA.rejected)}%`,background:"var(--dk-red)"}})]})})]})]})]}),(0,n.jsxs)("div",{className:`dk-col-4 dk-liquid dk-card ${eA.pendingDms.length>0?"dk-alert-card":""}`,children:[n.jsx("div",{className:"dk-card-header",children:(0,n.jsxs)("span",{className:"dk-eyebrow",style:{display:"flex",alignItems:"center",gap:"8px"},children:[eA.pendingDms.length>0&&n.jsx("span",{style:{width:"8px",height:"8px",borderRadius:"50%",background:"var(--dk-red)"}}),"Action desk"]})}),(0,n.jsxs)("div",{className:"dk-action-center",children:[n.jsx("div",{className:"dk-action-num",style:{color:eA.pendingDms.length>0?"var(--dk-red)":"var(--dk-emerald)"},children:n.jsx(nh,{value:eA.pendingDms.length})}),n.jsx("p",{className:"dk-action-sub",children:"applicants pending status DM update"}),(0,n.jsxs)("button",{className:"dk-btn dk-btn-primary dk-w-full",onClick:()=>eN("Pending DMs"),children:["Review queue ",n.jsx(aE,{size:18})]})]})]}),(0,n.jsxs)("div",{className:"dk-col-6 dk-liquid dk-card",children:[(0,n.jsxs)("div",{className:"dk-card-header",children:[n.jsx("h2",{children:"Ward overview"}),n.jsx("span",{className:"dk-muted-text",children:"Click to filter"})]}),n.jsx("div",{className:"dk-list-bars",children:eA.wardSummaries.map(e=>{let t=Math.round(e.total/(eA.maxWardTotal||1)*100);return(0,n.jsxs)("div",{className:"dk-bar-row",onClick:()=>eS("All",e.name),children:[(0,n.jsxs)("div",{className:"dk-bar-labels",children:[n.jsx("span",{className:"dk-bar-title",children:e.name}),(0,n.jsxs)("span",{className:"dk-bar-val",children:[e.total," ",(0,n.jsxs)("span",{className:"dk-muted-text",children:["(",e.pending," pending)"]})]})]}),n.jsx("div",{className:"dk-progress",children:n.jsx("div",{className:"dk-progress-fill",style:{width:`${t}%`}})})]},e.name)})})]}),(0,n.jsxs)("div",{className:"dk-col-6 dk-liquid dk-card",children:[n.jsx("div",{className:"dk-card-header",children:n.jsx("h2",{children:"Recent activity"})}),n.jsx("div",{className:"dk-recent-list",children:0===eA.recentRecords.length?n.jsx("p",{className:"dk-muted-text",children:"No recent activity."}):eA.recentRecords.map(e=>(0,n.jsxs)("div",{className:"dk-recent-item",onClick:()=>{C(e),eN("Records")},children:[(0,n.jsxs)("div",{className:"dk-recent-info",children:[n.jsx("b",{children:e.name}),(0,n.jsxs)("span",{children:["—"===e.refId?"No ref yet":a8(e.refId)," \xb7 ",e.locality]})]}),n.jsx(nn,{status:e.status})]},e.id))})]})]})]}),eO=(0,n.jsxs)("div",{className:"dk-records",children:[(0,n.jsxs)("div",{className:"dk-page-header dk-flex-between",children:[(0,n.jsxs)("div",{children:[n.jsx("h1",{children:"Records"}),(0,n.jsxs)("p",{children:[eT.length," of ",eA.total," applications found"]})]}),(0,n.jsxs)("button",{className:"dk-btn dk-btn-secondary",onClick:eE,children:[n.jsx(az,{size:18})," Export CSV"]})]}),(0,n.jsxs)("div",{className:"dk-liquid dk-toolbar",children:[(0,n.jsxs)("div",{className:"dk-search-box",children:[n.jsx(aV,{size:18}),n.jsx("input",{ref:em,type:"text",placeholder:"Search by name, ID or phone... (Press /)",value:w,onChange:e=>N(e.target.value)}),w&&n.jsx("button",{className:"dk-clear-btn",onClick:()=>N(""),children:n.jsx(aI,{size:16})})]}),(0,n.jsxs)("div",{className:"dk-filters",children:[n.jsx("div",{className:"dk-seg",children:["All","Form 6","Form 8"].map(e=>n.jsx("button",{className:y===e?"is-active":"",onClick:()=>j(e),children:e},e))}),n.jsx("div",{className:"dk-seg",children:["All","Pending","Approved","Rejected","DM Sent","Not Sent"].map(e=>n.jsx("button",{className:f===e?"is-active":"",onClick:()=>g(e),children:e},e))}),("All"!==x||"All"!==v)&&n.jsx("button",{className:"dk-btn dk-btn-ghost",onClick:ez,children:"Clear filters"})]})]}),0!==eT.length||r?(0,n.jsxs)("div",{className:"dk-table-container",children:[(0,n.jsxs)("table",{className:"dk-table",children:[n.jsx("thead",{children:(0,n.jsxs)("tr",{children:[n.jsx(eF,{field:"name",children:"Applicant"}),n.jsx(eF,{field:"refId",children:"Ref ID & Date"}),n.jsx(eF,{field:"locality",children:"Ward"}),n.jsx(eF,{field:"status",children:"Status"}),n.jsx("th",{children:"DM"}),n.jsx("th",{children:"Phone"}),n.jsx(eF,{field:"worker",children:"Member"}),n.jsx("th",{})]})}),n.jsx("tbody",{children:eT.slice(0,V).map((e,t)=>(0,n.jsxs)("tr",{className:P?.id===e.id?"is-selected":"",onClick:()=>C(e),children:[n.jsx("td",{className:"dk-sticky-col",children:(0,n.jsxs)("div",{className:"dk-cell-name",children:[e.name,e.isDuplicate&&n.jsx("span",{className:"dk-badge dk-badge-warn",children:"Dup"}),e.doNotContact&&n.jsx("span",{className:"dk-badge dk-badge-bad",children:"DNC"})]})}),n.jsx("td",{children:(0,n.jsxs)("div",{className:"dk-cell-stack",children:[n.jsx("span",{className:"dk-mono",children:a8(e.refId)}),n.jsx("span",{className:"dk-sub",children:e.appliedDate})]})}),n.jsx("td",{children:e.locality}),n.jsx("td",{children:n.jsx(nn,{status:e.status})}),n.jsx("td",{children:Y===e.id?n.jsx(aF,{size:16,className:"animate-spin dk-muted-text"}):e.dmSent?(0,n.jsxs)("span",{className:"dk-dm-sent",children:[n.jsx(aB,{size:14})," Sent"]}):n.jsx("span",{className:"dk-dm-unsent",children:"Not sent"})}),n.jsx("td",{className:"dk-mono",children:"—"!==e.phone?`•••• ••• ${e.phone.slice(-4)}`:"—"}),n.jsx("td",{children:n.jsx(nc,{name:e.worker})}),n.jsx("td",{className:"dk-cell-action",children:n.jsx(aE,{size:18})})]},e.id))})]}),eT.length>V&&n.jsx("div",{className:"dk-load-more",children:n.jsx("button",{className:"dk-btn dk-btn-secondary",onClick:()=>I(e=>e+50),children:"Load more records"})})]}):(0,n.jsxs)("div",{className:"dk-empty-state",children:[n.jsx("div",{className:"dk-empty-icon",children:n.jsx(aL,{size:32})}),n.jsx("h3",{children:"No records found"}),n.jsx("p",{children:"Adjust your search or clear filters to see more results."}),n.jsx("button",{className:"dk-btn dk-btn-secondary",onClick:ez,children:"Clear all filters"})]})]}),eU=(0,n.jsxs)("div",{className:"dk-pending",children:[(0,n.jsxs)("div",{className:"dk-page-header",children:[n.jsx("h1",{children:"Action desk"}),(0,n.jsxs)("p",{children:[eA.pendingDms.length," applicants waiting for status updates"]})]}),0!==eA.pendingDms.length||r?(0,n.jsxs)("div",{className:"dk-split-view dk-3-pane",children:[(0,n.jsxs)("div",{className:"dk-split-left dk-liquid dk-pane-filters",children:[n.jsx("div",{className:"dk-split-header",children:n.jsx("h3",{children:"Filters"})}),(0,n.jsxs)("div",{className:"dk-queue-list",children:[(0,n.jsxs)("div",{className:`dk-queue-item ${"All"===X?"is-active":""}`,onClick:()=>J("All"),children:[n.jsx("div",{className:"dk-queue-info",children:n.jsx("b",{children:"All Wards"})}),n.jsx("span",{className:"dk-badge dk-badge-warn",children:eA.pendingDms.length})]}),eA.pendingWards.map(e=>{let t=eA.pendingDms.filter(t=>t.locality===e).length;return(0,n.jsxs)("div",{className:`dk-queue-item ${X===e?"is-active":""}`,onClick:()=>J(e),children:[n.jsx("div",{className:"dk-queue-info",children:n.jsx("b",{children:e})}),n.jsx("span",{className:"dk-badge dk-badge-warn",children:t})]},e)})]})]}),(0,n.jsxs)("div",{className:"dk-split-left dk-liquid dk-pane-list",children:[(0,n.jsxs)("div",{className:"dk-split-header",style:{flexDirection:"column",alignItems:"stretch",gap:12},children:[(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[n.jsx("h3",{children:"Queue"}),(0,n.jsxs)("span",{className:"dk-badge dk-badge-warn",children:[eM.length," pending"]})]}),(0,n.jsxs)("div",{className:"dk-search-box",style:{maxWidth:"100%"},children:[n.jsx(aV,{size:16}),n.jsx("input",{type:"text",placeholder:"Search...",value:K,onChange:e=>G(e.target.value),style:{height:36,fontSize:13}}),K&&n.jsx("button",{className:"dk-clear-btn",onClick:()=>G(""),children:n.jsx(aI,{size:14})})]})]}),n.jsx("div",{className:"dk-queue-list",children:0===eM.length?n.jsx("div",{style:{padding:24,textAlign:"center",color:"var(--dk-ink-muted)"},children:"No matches found."}):eM.map(e=>(0,n.jsxs)("div",{className:`dk-queue-item ${q?.id===e.id?"is-active":""}`,onClick:()=>W(e),children:[(0,n.jsxs)("div",{className:"dk-queue-info",children:[n.jsx("b",{children:e.name}),n.jsx("span",{children:e.locality})]}),n.jsx(nn,{status:e.status})]},e.id))})]}),n.jsx("div",{className:"dk-split-right dk-pane-preview",children:q?(0,n.jsxs)("div",{className:"dk-liquid dk-preview-card",children:[(0,n.jsxs)("div",{className:"dk-preview-header",children:[n.jsx("h2",{children:q.name}),(0,n.jsxs)("div",{className:"dk-preview-meta",children:[(0,n.jsxs)("span",{className:"dk-mono",children:["Ref: ",q.refId]}),(0,n.jsxs)("span",{children:["Ward: ",q.locality]}),n.jsx(nn,{status:q.status})]})]}),(0,n.jsxs)("div",{className:"dk-preview-body",children:[n.jsx("label",{className:"dk-label",children:"Communication Template"}),(0,n.jsxs)("div",{className:"dk-select-wrap",children:[(0,n.jsxs)("select",{className:"dk-select",value:T,onChange:e=>M(e.target.value),children:[n.jsx("option",{value:"auto",children:"Auto-Detect Status"}),n.jsx("option",{value:"approved",children:"Approval Announcement"}),n.jsx("option",{value:"rejected",children:"Correction Request"}),n.jsx("option",{value:"pending",children:"Review Underway Update"})]}),n.jsx(a_,{size:18,className:"dk-select-icon"})]}),n.jsx("div",{className:"dk-msg-box",children:n.jsx("p",{children:ne(q,T)})}),"—"!==q.rejectReason&&a7(q.status)&&(0,n.jsxs)("div",{className:"dk-alert-box",children:[n.jsx("strong",{children:"Rejection Reason:"})," ",q.rejectReason]})]}),n.jsx("div",{className:"dk-preview-actions",children:_===q.id?(0,n.jsxs)("div",{className:"dk-verify-box",children:[n.jsx("p",{children:"Did the message send successfully?"}),(0,n.jsxs)("div",{className:"dk-btn-group",children:[n.jsx("button",{className:"dk-btn dk-btn-primary",onClick:()=>eD(q,!0),disabled:Y===q.id,children:Y===q.id?n.jsx(aF,{size:18,className:"animate-spin"}):"Yes, mark sent"}),n.jsx("button",{className:"dk-btn dk-btn-secondary",onClick:()=>O(null),disabled:Y===q.id,children:"Cancel"})]})]}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("button",{className:"dk-btn dk-btn-primary dk-w-full",style:{height:44,borderRadius:10},onClick:()=>eR(q),disabled:q.doNotContact||!a3(q.phone).isValid,children:[n.jsx(aO,{size:20})," Open in WhatsApp"]}),(0,n.jsxs)("div",{className:"dk-btn-group",style:{marginTop:16},children:[n.jsx("button",{className:"dk-btn dk-btn-secondary dk-w-full",onClick:()=>eD(q,!0),disabled:Y===q.id,children:Y===q.id?n.jsx(aF,{size:18,className:"animate-spin"}):"Mark sent manually"}),n.jsx("button",{className:"dk-btn dk-btn-secondary dk-w-full",onClick:()=>{C(q),eN("Records")},children:"View full record"})]})]})})]},q.id):(0,n.jsxs)("div",{className:"dk-liquid dk-preview-empty",children:[n.jsx(aU,{size:32}),n.jsx("p",{children:"Select an applicant from the queue to review and send their update."})]})})]}):(0,n.jsxs)("div",{className:"dk-empty-state dk-liquid",children:[n.jsx("div",{className:"dk-empty-icon",style:{color:"var(--dk-emerald)"},children:n.jsx(aC,{size:36})}),n.jsx("h3",{children:"Inbox zero"}),n.jsx("p",{children:"Every applicant is caught up with their status updates."})]})]}),e$=(0,n.jsxs)("div",{className:"dk-analytics",children:[(0,n.jsxs)("div",{className:"dk-page-header dk-flex-between",children:[(0,n.jsxs)("div",{children:[n.jsx("h1",{children:"Analytics"}),n.jsx("p",{children:"Team workload and ward progress"})]}),(0,n.jsxs)("button",{className:"dk-btn dk-btn-secondary",onClick:()=>window.print(),children:[n.jsx(a$,{size:18})," Print report"]})]}),(0,n.jsxs)("div",{className:"dk-grid",children:[(0,n.jsxs)("div",{className:"dk-col-6 dk-liquid dk-card",children:[n.jsx("div",{className:"dk-card-header",children:n.jsx("h2",{children:"Team workload"})}),(0,n.jsxs)("div",{className:"dk-list-bars",children:[0===eA.teamWorkload.length&&n.jsx("p",{className:"dk-muted-text",children:"No assigned records yet."}),eA.teamWorkload.map(([e,t])=>{let i=Math.round(t/(eA.total||1)*100);return(0,n.jsxs)("div",{className:"dk-bar-row",children:[(0,n.jsxs)("div",{className:"dk-bar-labels",children:[n.jsx(nc,{name:e}),(0,n.jsxs)("span",{className:"dk-bar-val",children:[t," ",(0,n.jsxs)("span",{className:"dk-muted-text",children:["(",i,"%)"]})]})]}),n.jsx("div",{className:"dk-progress",children:n.jsx("div",{className:"dk-progress-fill",style:{width:`${i}%`,background:"var(--dk-primary)"}})})]},e)})]})]}),(0,n.jsxs)("div",{className:"dk-col-6 dk-liquid dk-card",children:[n.jsx("div",{className:"dk-card-header",children:n.jsx("h2",{children:"Pending by ward"})}),n.jsx("div",{className:"dk-list-bars",children:eA.wardSummaries.map(e=>{let t=e.total>0?Math.round(e.pending/e.total*100):0;return(0,n.jsxs)("div",{className:"dk-bar-row",children:[(0,n.jsxs)("div",{className:"dk-bar-labels",children:[n.jsx("span",{className:"dk-bar-title",children:e.name}),(0,n.jsxs)("span",{className:"dk-bar-val",children:[e.pending," pending ",(0,n.jsxs)("span",{className:"dk-muted-text",children:["of ",e.total]})]})]}),n.jsx("div",{className:"dk-progress",children:n.jsx("div",{className:"dk-progress-fill",style:{width:`${t}%`,background:"var(--dk-amber)"}})})]},e.name)})})]})]})]}),eq=n.jsx(aN,{children:P&&!eu&&n.jsx(nm,{variant:"drawer",z:2500,label:"Record details",onClose:eV,children:(0,n.jsxs)("div",{className:"dk-drawer-content",children:[(0,n.jsxs)("div",{className:"dk-drawer-header",children:[(0,n.jsxs)("div",{children:[n.jsx(nn,{status:P.status}),n.jsx("h2",{children:P.name}),(0,n.jsxs)("span",{className:"dk-mono",children:["Ref: ",P.refId]})]}),n.jsx("button",{className:"dk-icon-btn",onClick:eV,children:n.jsx(aI,{size:20})})]}),(0,n.jsxs)("div",{className:"dk-drawer-body",children:[(0,n.jsxs)("div",{className:"dk-info-grid",children:[(0,n.jsxs)("div",{className:"dk-info-box",children:[n.jsx("small",{children:"Ward"}),n.jsx("b",{children:P.locality})]}),(0,n.jsxs)("div",{className:"dk-info-box",children:[n.jsx("small",{children:"Form"}),n.jsx("b",{children:/6|new/i.test(P.type)?"Form 6":/8|correct/i.test(P.type)?"Form 8":P.type})]}),(0,n.jsxs)("div",{className:"dk-info-box",children:[n.jsx("small",{children:"Applied"}),n.jsx("b",{children:P.appliedDate})]}),(0,n.jsxs)("div",{className:"dk-info-box",children:[n.jsx("small",{children:"Member"}),n.jsx("b",{children:P.worker})]}),P.dmSent&&(0,n.jsxs)("div",{className:"dk-info-box dk-wide",children:[n.jsx("small",{children:"DM Sent"}),(0,n.jsxs)("b",{children:[P.dmSentBy||"—"," \xb7 ",P.dmSentAt||""]})]}),a7(P.status)&&"—"!==P.rejectReason&&(0,n.jsxs)("div",{className:"dk-info-box dk-wide dk-box-red",children:[n.jsx("small",{children:"Rejection reason"}),n.jsx("b",{children:P.rejectReason})]}),"—"!==P.remarks&&(0,n.jsxs)("div",{className:"dk-info-box dk-wide",children:[n.jsx("small",{children:"Remarks"}),n.jsx("b",{children:P.remarks})]})]}),(0,n.jsxs)("div",{className:"dk-preview-body",style:{marginTop:24},children:[n.jsx("label",{className:"dk-label",children:"Communication Template"}),(0,n.jsxs)("div",{className:"dk-select-wrap",children:[(0,n.jsxs)("select",{className:"dk-select",value:T,onChange:e=>M(e.target.value),children:[n.jsx("option",{value:"auto",children:"Auto-Detect Status"}),n.jsx("option",{value:"approved",children:"Approval Announcement"}),n.jsx("option",{value:"rejected",children:"Correction Request"}),n.jsx("option",{value:"pending",children:"Review Underway Update"})]}),n.jsx(a_,{size:18,className:"dk-select-icon"})]}),n.jsx("div",{className:"dk-msg-box",children:n.jsx("p",{children:ne(P,T)})})]})]}),(0,n.jsxs)("div",{className:"dk-drawer-actions",children:[n.jsx("button",{className:"dk-btn dk-btn-secondary dk-w-full",style:{marginBottom:16},onClick:()=>eD(P,!P.dmSent),disabled:Y===P.id,children:Y===P.id?n.jsx(aF,{size:18,className:"animate-spin"}):P.dmSent?"Undo DM Sent status":"Mark as sent manually"}),(0,n.jsxs)("div",{className:"dk-btn-group",children:[(0,n.jsxs)("button",{className:"dk-btn dk-btn-primary dk-w-full",onClick:()=>eR(P),disabled:P.doNotContact||!a3(P.phone).isValid,children:[n.jsx(aO,{size:18})," WhatsApp"]}),(0,n.jsxs)("a",{href:!a3(P.phone).isValid||P.doNotContact?"#":`tel:+91${a3(P.phone).cleanPhone}`,className:`dk-btn dk-btn-secondary dk-w-full ${!a3(P.phone).isValid||P.doNotContact?"is-disabled":""}`,children:[n.jsx(aq,{size:18})," Call"]})]})]})]})})});return(0,n.jsxs)("div",{className:"app",children:[n.jsx(nr,{}),n.jsx("div",{className:"ambient","aria-hidden":"true",children:!eu&&n.jsx("div",{style:{position:"absolute",inset:0,opacity:.04,pointerEvents:"none",backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"}})}),n.jsx("div",{className:"toast-wrap",style:eu?{bottom:"calc(104px + env(safe-area-inset-bottom, 0px))"}:{bottom:32,top:"auto"},children:n.jsx(aN,{children:L&&(0,n.jsxs)(ax.div,{className:`toast toast-${L.type}`,initial:{opacity:0,y:eu?40:24,scale:.9},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:eu?20:16,scale:.9},transition:ns,children:["success"===L.type?n.jsx(aC,{size:20}):n.jsx(aW,{size:20})," ",L.message]},"toast")})}),n.jsx(aN,{children:en&&(0,n.jsxs)(nm,{variant:eu?"sheet":"center",z:9999,label:"Choose identity",onClose:()=>{er&&eo(!1)},children:[n.jsx("h3",{className:"dialog-title",children:er?"Switch profile":"Welcome to Portal"}),n.jsx("p",{className:"dialog-sub",children:"Please select your identity to continue securely."}),(0,n.jsxs)("div",{className:"id-list",children:[n.jsx("div",{className:"id-group",children:"Site owners"}),[{name:"Shaik Rafeeq Sahab",role:"AIMIM"},{name:"Mohtashim Sahab",role:"Owner"},{name:"Tafeem",role:"Maintainer"}].map(e=>(0,n.jsxs)("button",{onPointerDown:()=>ey(e.name),className:`btn id-btn${er===e.name?" is-active":""}`,children:[n.jsx("span",{children:e.name}),n.jsx("span",{className:"role-tag",children:e.role})]},e.name)),n.jsx("div",{className:"id-group",style:{marginTop:10},children:"Team"}),eC.filter(e=>!["Shaik Rafeeq Sahab","Mohtashim Sahab","Tafeem"].includes(e)).map(e=>n.jsx("button",{onPointerDown:()=>ey(e),className:`btn id-btn btn-start${er===e?" is-active":""}`,children:e},e))]}),er&&n.jsx("button",{onPointerDown:()=>eo(!1),className:"btn btn-block",style:{marginTop:22},children:"Cancel"})]})}),n.jsx(aN,{children:U&&!eu&&(0,n.jsxs)(nm,{variant:"center",z:3e3,label:"Confirm sent",onClose:()=>$(null),children:[n.jsx("h3",{className:"dialog-title",children:"Confirm sent"}),(0,n.jsxs)("p",{className:"dialog-sub",children:["Did you successfully send the WhatsApp message to ",n.jsx("strong",{style:{color:"var(--ink)"},children:U.name}),"?"]}),(0,n.jsxs)("div",{className:"dialog-actions",children:[n.jsx("button",{onPointerDown:()=>$(null),className:"dk-btn dk-btn-secondary",disabled:Y===U.id,children:"Cancel"}),n.jsx("button",{onPointerDown:()=>eD(U,!0),className:"dk-btn dk-btn-primary",disabled:Y===U.id,children:Y===U.id?n.jsx(aF,{size:18,className:"animate-spin"}):"Mark sent"})]})]})}),n.jsx(aN,{children:el&&!eu&&(0,n.jsxs)(nm,{variant:"center",z:9e3,label:"Info Modal",onClose:()=>ed(null),children:[(0,n.jsxs)("div",{className:"dk-modal-header dk-flex-between",style:{marginBottom:20},children:[(0,n.jsxs)("h2",{style:{fontSize:22},children:["terms"===el&&"Terms of Use","privacy"===el&&"Privacy Policy","support"===el&&"Support"]}),n.jsx("button",{className:"dk-icon-btn",onClick:()=>ed(null),children:n.jsx(aI,{size:20})})]}),(0,n.jsxs)("div",{className:"dk-modal-body",style:{maxHeight:"60vh",overflowY:"auto"},children:["support"===el&&(0,n.jsxs)(n.Fragment,{children:[n.jsx("p",{style:{marginBottom:16},children:"Need help with access or the portal? Contact the maintainer."}),(0,n.jsxs)("div",{className:"dk-info-box",style:{marginBottom:24},children:[(0,n.jsxs)("p",{children:[n.jsx("strong",{children:"Name:"})," Tafeem (Maintainer)"]}),(0,n.jsxs)("p",{children:[n.jsx("strong",{children:"Phone:"})," 7673930465"]}),(0,n.jsxs)("p",{children:[n.jsx("strong",{children:"Email:"})," esrarabdultafeem@gmail.com"]})]}),(0,n.jsxs)("div",{className:"dk-btn-group",style:{flexDirection:"column",gap:12},children:[(0,n.jsxs)("a",{href:"tel:+917673930465",className:"dk-btn dk-btn-secondary dk-w-full",children:[n.jsx(aq,{size:18})," Call Tafeem"]}),(0,n.jsxs)("a",{href:"https://wa.me/917673930465?text=Assalamu%20Alaikum%20Tafeem%2C%20I%20need%20help%20with%20the%20AIMIM%20Bandlaguda%20Jagir%20Team%20Portal.",target:"_blank",rel:"noopener noreferrer",className:"dk-btn dk-btn-primary dk-w-full",children:[n.jsx(aO,{size:18})," WhatsApp"]}),(0,n.jsxs)("a",{href:"mailto:esrarabdultafeem@gmail.com?subject=Team%20Portal%20Support",className:"dk-btn dk-btn-secondary dk-w-full",children:[n.jsx(aY,{size:18})," Email"]})]}),n.jsx("p",{className:"dk-muted-text",style:{marginTop:16},children:"Passkeys are never shared over email."})]}),"terms"===el&&(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[n.jsx("p",{children:"AIMIM Team Portal, DEV 121 Bandlaguda Jagir. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab. Maintained by Tafeem."}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"1. Authorised use only"}),n.jsx("p",{children:"This portal is for authorised AIMIM Bandlaguda Jagir team members managing Voter ID application follow-ups. Do not use it for any other purpose."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"2. Keep your passkey private"}),n.jsx("p",{children:"Your executive passkey is personal to your team. Do not share it, post it, or let anyone outside the team use it. Log out on shared devices."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"3. Handle applicant data responsibly"}),n.jsx("p",{children:"Applicant names, phone numbers, ward details and application status must only be used to help the applicant with their Voter ID process. Do not copy, export, forward or screenshot this data for any other reason."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"4. Messaging rules"}),n.jsx("p",{children:'WhatsApp messages sent through the portal must be respectful and limited to application updates. Never message anyone marked "Do Not Contact". Mark a DM as sent only after you actually sent it.'})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"5. Accuracy"}),n.jsx("p",{children:"Select your own name when you choose your identity so that DM activity is recorded correctly. Do not mark records on behalf of someone else."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"6. Activity is recorded"}),n.jsx("p",{children:"Actions such as who marked a DM as sent and when are saved in the shared sheet for team coordination and accountability."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"7. Access and changes"}),n.jsx("p",{children:"Access can be removed or the passkey changed at any time by the leadership or maintainer. These terms may be updated, and continued use means you accept the latest version."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"8. No guarantees"}),n.jsx("p",{children:"The portal syncs from a Google Sheet and may be delayed or briefly unavailable. Always confirm important details directly with the applicant or the official Voter ID portal."})]}),(0,n.jsxs)("p",{className:"dk-muted-text",children:["Last updated: October 2026",n.jsx("br",{}),n.jsx("button",{className:"dk-link-btn",onClick:()=>ed("support"),children:"Need help? Contact support"})]})]}),"privacy"===el&&(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[n.jsx("p",{children:"How the AIMIM Bandlaguda Jagir Team Portal handles information."}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"1. What we handle"}),n.jsx("p",{children:"Voter ID application details entered by the team: applicant name, phone number, ward, form type (Form 6 / Form 8), status, application reference, assigned member, remarks and DM status."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"2. Where it is stored"}),n.jsx("p",{children:"Data is stored in the team's Google Sheet and read by the portal over a secured link. The portal does not run its own separate database."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"3. On your device"}),n.jsx("p",{children:"Your passkey is kept only in your browser session and is cleared when you log out or close the tab. Your selected team member name is remembered on your device so you do not have to choose it every time. No advertising or tracking cookies are used, and the site is hidden from search engines."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"4. How it is used"}),n.jsx("p",{children:"Only to track applications, show progress, and contact applicants about their Voter ID status through WhatsApp or phone. Phone numbers are partly masked in the records table."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"5. Sharing"}),n.jsx("p",{children:"We do not sell or share applicant data with any third party. Messages sent through WhatsApp are handled by WhatsApp under its own policy."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"6. Access control"}),n.jsx("p",{children:'Only team members with the executive passkey can view data. Applicants marked "Do Not Contact" are never messaged from the portal.'})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"7. Your rights"}),n.jsx("p",{children:"An applicant can ask the team at any time to correct or remove their details, or to stop contacting them. Contact support for this."})]}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"8. Questions"}),n.jsx("p",{children:"Reach the maintainer through the Support link: Tafeem, 7673930465, esrarabdultafeem@gmail.com."})]}),(0,n.jsxs)("p",{className:"dk-muted-text",children:["Last updated: October 2026",n.jsx("br",{}),n.jsx("button",{className:"dk-link-btn",onClick:()=>ed("support"),children:"Need help? Contact support"})]})]})]})]})}),eu?(0,n.jsxs)(n.Fragment,{children:[n.jsx(aN,{children:P&&(0,n.jsxs)(nm,{variant:"sheet",z:2500,label:"Record details",onClose:eV,children:[(0,n.jsxs)("div",{className:"detail-head",children:[(0,n.jsxs)("div",{style:{minWidth:0},children:[n.jsx(na,{status:P.status}),n.jsx("h3",{children:P.name}),n.jsx("p",{className:"ref font-mono",children:P.refId})]}),n.jsx("button",{onClick:eV,className:"icon-btn","aria-label":"Close",children:n.jsx(aI,{size:20})})]}),(0,n.jsxs)("div",{className:"info-grid",children:[(0,n.jsxs)("div",{className:"info",children:[n.jsx("small",{children:"Ward"}),n.jsx("b",{children:P.locality})]}),(0,n.jsxs)("div",{className:"info",children:[n.jsx("small",{children:"Form"}),n.jsx("b",{children:/6|new/i.test(P.type)?"Form 6":/8|correct/i.test(P.type)?"Form 8":P.type})]}),(0,n.jsxs)("div",{className:"info",children:[n.jsx("small",{children:"Applied"}),n.jsx("b",{children:P.appliedDate})]}),(0,n.jsxs)("div",{className:"info",children:[n.jsx("small",{children:"Member"}),n.jsx("b",{children:P.worker})]}),P.dmSent&&(0,n.jsxs)("div",{className:"info wide",children:[n.jsx("small",{children:"DM sent"}),(0,n.jsxs)("b",{children:[P.dmSentBy||"—",P.dmSentAt?` \xb7 ${P.dmSentAt}`:""]})]}),a7(P.status)&&"—"!==P.rejectReason&&(0,n.jsxs)("div",{className:"info wide",children:[n.jsx("small",{children:"Rejection reason"}),n.jsx("b",{children:P.rejectReason})]}),"—"!==P.remarks&&(0,n.jsxs)("div",{className:"info wide",children:[n.jsx("small",{children:"Remarks"}),n.jsx("b",{children:P.remarks})]})]}),n.jsx("label",{className:"label-sm",htmlFor:"tpl",children:"Communication template"}),(0,n.jsxs)("div",{className:"select",children:[(0,n.jsxs)("select",{id:"tpl",value:T,onChange:e=>M(e.target.value),children:[n.jsx("option",{value:"auto",children:"Auto-Detect Status"}),n.jsx("option",{value:"approved",children:"Approval Announcement"}),n.jsx("option",{value:"rejected",children:"Correction Request"}),n.jsx("option",{value:"pending",children:"Review Underway Update"})]}),n.jsx(a_,{size:20})]}),(0,n.jsxs)("div",{className:"preview",children:[n.jsx("span",{className:"eyebrow",children:"Message preview"}),n.jsx("p",{children:ne(P,T)})]}),n.jsx("button",{onClick:()=>eD(P,!P.dmSent),className:`btn btn-block ${P.dmSent?"":"btn-primary"}`,style:{marginBottom:14},children:P.dmSent?"Undo DM Sent status":"Mark as sent manually"}),_===P.id?(0,n.jsxs)("div",{className:"verify",children:[n.jsx("p",{children:"Did you send it?"}),(0,n.jsxs)("div",{className:"two",children:[n.jsx("button",{onClick:()=>eD(P,!0),className:"btn btn-primary",children:"Yes, sent"}),n.jsx("button",{onClick:()=>O(null),className:"btn",children:"Cancel"})]})]}):(0,n.jsxs)("div",{className:"two",children:[(0,n.jsxs)("button",{onClick:()=>eR(P),disabled:!a3(P.phone).isValid||P.doNotContact,className:"btn",children:[n.jsx(aO,{size:19})," WhatsApp"]}),(0,n.jsxs)("a",{href:!a3(P.phone).isValid||P.doNotContact?"#":`tel:+91${a3(P.phone).cleanPhone}`,className:`btn${!a3(P.phone).isValid||P.doNotContact?" is-disabled":""}`,children:[n.jsx(aq,{size:19})," Call"]})]})]})}),(0,n.jsxs)("header",{className:"m-header",children:[(0,n.jsxs)("div",{className:"m-header-in",children:[(0,n.jsxs)("div",{className:"brand",children:[n.jsx("div",{className:"brand-mark",children:n.jsx("img",{src:"/images.jpg",alt:"Logo"})}),(0,n.jsxs)("div",{className:"brand-text",children:[n.jsx("b",{children:"Bandlaguda Jagir"}),n.jsx("span",{children:"Under Shaik Rafeeq Sahab"})]})]}),(0,n.jsxs)("div",{className:"btns",children:[n.jsx("button",{className:"icon-btn","aria-label":"Refresh",onClick:()=>ew(),children:n.jsx(aH,{size:18,className:r?"animate-spin":""})}),n.jsx("button",{className:"icon-btn","aria-label":"Account",onClick:()=>Q(!0),children:n.jsx(aK,{size:18})})]})]}),l&&(0,n.jsxs)("button",{className:"sync-pill is-error",style:{marginTop:8},onClick:()=>ew(),children:[n.jsx("i",{})," ",l]})]}),n.jsx("main",{className:"m-main",children:eL?(0,n.jsxs)("div",{className:"m-stack",children:[n.jsx("div",{className:"skeleton",style:{minHeight:220}}),n.jsx("div",{className:"skeleton"}),n.jsx("div",{className:"skeleton"})]}):"Overview"===u?(0,n.jsxs)("div",{className:"m-stack",children:[(0,n.jsxs)("div",{className:"m-greet reveal",children:[n.jsx("p",{className:"eyebrow",children:nf()}),(0,n.jsxs)("h1",{className:"m-title",children:[ng(),",",n.jsx("br",{}),eI,"."]}),n.jsx("p",{className:"m-sub",children:"Here is the latest portal summary."})]}),(0,n.jsxs)("section",{className:"glass lens m-card reveal",style:ni(1),children:[(0,n.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12},children:[n.jsx("p",{className:"eyebrow eyebrow-ok",children:"Constituency total"}),n.jsx(np,{value:eA.approvalRate,size:64,stroke:7})]}),(0,n.jsxs)("h2",{className:"m-total",children:[n.jsx(nh,{value:eA.total}),n.jsx("small",{children:"applications"})]}),(0,n.jsxs)("div",{className:"meter-row",children:[n.jsx("span",{children:"DMs sent"}),(0,n.jsxs)("b",{children:[eA.dmSent," of ",eA.total]})]}),n.jsx("div",{className:"bar",children:n.jsx("div",{className:"bar-fill",style:{width:`${eP(eA.dmSent)}%`}})})]}),n.jsx("div",{className:"m-tiles",children:[{label:"Approved",value:eA.approved,dot:"ok",status:"Approved"},{label:"Pending",value:eA.pending,dot:"warn",status:"Pending"},{label:"Rejected",value:eA.rejected,dot:"bad",status:"Rejected"}].map((e,t)=>(0,n.jsxs)("button",{className:"glass m-tile reveal",style:ni(2+t),onClick:()=>eS(e.status),children:[(0,n.jsxs)("span",{className:"label",children:[n.jsx("i",{className:`dot ${e.dot}`})," ",e.label]}),n.jsx("span",{className:"value num",children:e.value})]},e.label))}),(0,n.jsxs)("div",{className:"m-duo",children:[(0,n.jsxs)("div",{className:"glass m-card reveal",style:ni(5),children:[n.jsx("p",{className:"eyebrow",children:"Added today"}),n.jsx("p",{className:"big num",children:eA.today})]}),(0,n.jsxs)("button",{className:`glass m-card reveal${0!==eA.pendingDms.length?" is-alert":""}`,style:{...ni(6),textAlign:"left",border:0},onClick:()=>eN("Pending DMs"),children:[n.jsx("p",{className:"eyebrow",style:{color:0!==eA.pendingDms.length?"var(--bad)":void 0},children:"Action req."}),n.jsx("p",{className:"big num",children:eA.pendingDms.length}),n.jsx("span",{className:"link",children:"Review →"})]})]}),(0,n.jsxs)("section",{className:"glass m-card reveal",style:ni(7),children:[n.jsx("div",{className:"card-head",style:{marginBottom:16},children:n.jsx("h2",{style:{fontSize:22},children:"Wards"})}),n.jsx("div",{className:"m-wards",children:eA.wardSummaries.map(e=>{let t=Math.log(e.total+1)/Math.log(eA.maxWardTotal+1),i=x.toLowerCase()===e.name.toLowerCase();return(0,n.jsxs)("button",{className:`heat${i?" is-selected":""}`,style:nt(t),onClick:()=>eS("All",i?"All":e.name),children:[n.jsx("span",{className:"name",children:e.name}),(0,n.jsxs)("span",{children:[n.jsx("span",{className:"count num",style:{display:"block"},children:e.total}),(0,n.jsxs)("span",{className:"sub",children:[e.pending," pending"]})]})]},e.name)})})]})]}):"Records"===u?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"m-greet reveal",style:{padding:"0 24px 8px"},children:[n.jsx("h1",{className:"m-title",children:"Records"}),(0,n.jsxs)("p",{className:"m-sub",children:[eT.length," of ",eA.total," applications"]})]}),(0,n.jsxs)("div",{className:"m-search",children:[(0,n.jsxs)("div",{className:"field",children:[n.jsx(aV,{size:20}),n.jsx("input",{type:"search",placeholder:"Search name, ID or phone...",value:w,onChange:e=>N(e.target.value)})]}),n.jsx("div",{className:"seg",role:"group","aria-label":"Status",children:["All","Pending","Approved","Rejected","DM Sent","Not Sent"].map(e=>n.jsx("button",{"aria-pressed":f===e,onClick:()=>g(e),children:e},e))}),"All"!==x&&n.jsx("div",{style:{marginTop:12},children:(0,n.jsxs)("span",{className:"chip",children:["Ward: ",x,n.jsx("button",{"aria-label":"Clear ward filter",onClick:()=>k("All"),children:n.jsx(aI,{size:14})})]})})]}),0!==eT.length||r?n.jsx("div",{className:"glass m-list reveal",style:ni(1),children:eT.slice(0,V).map(e=>(0,n.jsxs)("div",{className:"m-row",onClick:()=>C(e),children:[n.jsx(nl,{name:e.worker,size:48}),(0,n.jsxs)("div",{className:"body",children:[n.jsx("h4",{children:e.name}),n.jsx("small",{className:"font-mono",children:a8(e.refId)})]}),(0,n.jsxs)("div",{className:"end",children:[n.jsx(na,{status:e.status}),e.dmSent&&n.jsx("span",{className:"sent",children:"✓ Sent"})]})]},e.id))}):(0,n.jsxs)("div",{className:"empty reveal",children:[n.jsx("div",{className:"orb",children:n.jsx(aL,{size:36,color:"rgba(20,22,31,0.55)"})}),n.jsx("h3",{children:"No records found"}),n.jsx("button",{onClick:ez,className:"btn",style:{marginTop:14},children:"Clear filters"})]}),eT.length>V&&n.jsx("div",{className:"load-more",children:n.jsx("button",{className:"btn btn-block",style:{maxWidth:340},onClick:()=>I(e=>e+30),children:"Load more"})})]}):"Pending DMs"===u?(0,n.jsxs)("div",{className:"m-stack",children:[(0,n.jsxs)("div",{className:"glass m-banner reveal",children:[n.jsx("div",{className:"ico",children:n.jsx(aG,{size:26})}),(0,n.jsxs)("div",{children:[n.jsx("h2",{children:"Action desk"}),(0,n.jsxs)("span",{children:[eA.pendingDms.length," updates pending"]})]})]}),0!==eA.pendingDms.length||r?n.jsx("div",{className:"glass reveal",style:{...ni(1),borderRadius:"var(--r-xl)",padding:0},children:eA.pendingDms.slice(0,V).map(e=>{let{isValid:t}=a3(e.phone),i=!t||e.doNotContact;return(0,n.jsxs)("div",{className:"m-row m-pending",onClick:()=>C(e),children:[(0,n.jsxs)("div",{className:"top",children:[n.jsx(nl,{name:e.worker,size:48}),(0,n.jsxs)("div",{className:"body",style:{flex:1,minWidth:0},children:[n.jsx("h4",{style:{fontSize:17},children:e.name}),n.jsx("small",{children:e.locality})]}),n.jsx(na,{status:e.status})]}),_===e.id?(0,n.jsxs)("div",{className:"verify",onClick:e=>e.stopPropagation(),children:[n.jsx("p",{children:"Did the message send successfully?"}),(0,n.jsxs)("div",{className:"two",children:[n.jsx("button",{onPointerDown:t=>{t.stopPropagation(),eD(e,!0)},className:"btn btn-primary",children:"Yes, sent"}),n.jsx("button",{onPointerDown:e=>{e.stopPropagation(),O(null)},className:"btn",children:"Cancel"})]})]}):(0,n.jsxs)("button",{onPointerDown:t=>eR(e,t),disabled:i,className:"btn btn-block",children:[n.jsx(aO,{size:19})," Send WhatsApp"]})]},e.id)})}):(0,n.jsxs)("div",{className:"glass empty reveal",style:{...ni(1),borderRadius:"var(--r-xl)"},children:[n.jsx("div",{className:"orb",children:n.jsx(aC,{size:42,color:"#0f7a56"})}),n.jsx("h3",{children:"Inbox zero"}),n.jsx("p",{children:"Every applicant is caught up with their status updates."})]}),eA.pendingDms.length>V&&n.jsx("div",{className:"load-more",children:n.jsx("button",{className:"btn btn-block",style:{maxWidth:340},onClick:()=>I(e=>e+30),children:"Load more"})})]}):n.jsx("div",{style:{padding:"0 16px"},children:(0,n.jsxs)("div",{className:"m-stack",children:[(0,n.jsxs)("section",{className:"glass card reveal",style:ni(1),children:[n.jsx("div",{className:"card-head",children:n.jsx("h2",{children:"Team workload"})}),0===eA.teamWorkload.length&&n.jsx("p",{className:"muted",children:"No assigned records yet."}),eA.teamWorkload.map(([e,t])=>{let i=Math.round(t/(eA.total||1)*100);return(0,n.jsxs)("div",{className:"work-row",children:[(0,n.jsxs)("div",{className:"top",children:[n.jsx(nd,{name:e}),(0,n.jsxs)("span",{children:[t," records (",i,"%)"]})]}),n.jsx("div",{className:"bar",children:n.jsx("div",{className:"bar-fill",style:{width:`${i}%`}})})]},e)})]}),(0,n.jsxs)("section",{className:"glass card reveal",style:ni(2),children:[n.jsx("div",{className:"card-head",children:n.jsx("h2",{children:"Pending by ward"})}),eA.wardSummaries.map(e=>{let t=e.total>0?Math.round(e.pending/e.total*100):0;return(0,n.jsxs)("div",{className:"work-row",children:[(0,n.jsxs)("div",{className:"top",children:[n.jsx("b",{style:{color:"var(--ink)"},children:e.name}),(0,n.jsxs)("span",{children:[e.pending," of ",e.total," pending"]})]}),n.jsx("div",{className:"bar",children:n.jsx("div",{className:"bar-fill",style:{width:`${t}%`,background:"#f59e0b"}})})]},e.name)})]})]})})},u),n.jsx("nav",{className:"glass lens dock","aria-label":"Primary",children:a2.map(e=>(0,n.jsxs)("button",{className:"dock-item",onClick:()=>eN(e),"aria-current":u===e?"page":void 0,children:[u===e&&n.jsx(ax.span,{layoutId:"dock-pill",className:"dock-pill",transition:ns}),(0,n.jsxs)("div",{className:"dock-ico",children:["Overview"===e?n.jsx(aX,{size:21}):"Records"===e?n.jsx(aJ,{size:21}):"Pending DMs"===e?n.jsx(aG,{size:21}):n.jsx(aR,{size:21}),"Pending DMs"===e&&0!==eA.pendingDms.length&&n.jsx("i",{className:"dock-dot"})]}),n.jsx("span",{children:"Pending DMs"===e?"DMs":e})]},e))}),n.jsx(aN,{children:Z&&(0,n.jsxs)(nm,{variant:"sheet",z:9500,label:"User Menu",onClose:()=>Q(!1),children:[n.jsx("h3",{className:"dialog-title",style:{fontSize:22,textAlign:"left",marginBottom:20},children:"Profile Options"}),(0,n.jsxs)("button",{onPointerDown:()=>{eo(!0),Q(!1)},className:"btn btn-block btn-start",style:{marginBottom:12},children:[n.jsx(aZ,{size:18})," Change Member"]}),(0,n.jsxs)("button",{onPointerDown:()=>{ek(),Q(!1)},className:"btn btn-block btn-start",style:{color:"var(--bad)",borderColor:"rgba(239,68,68,0.3)"},children:[n.jsx(aQ,{size:18})," Log out"]})]})})]}):(0,n.jsxs)("div",{className:"dk-root",children:[n.jsx("div",{className:"dk-ambient-mesh","aria-hidden":"true"}),n.jsx("style",{dangerouslySetInnerHTML:{__html:`
            .dk-root {
              --dk-primary: #0B4733;
              --dk-emerald: #0f7a56;
              --dk-emerald-light: #e6f2ec;
              --dk-ink: #0b1f17;
              --dk-ink-muted: #4b5563;
              --dk-amber: #b45309;
              --dk-red: #b42318;
              --dk-border: rgba(15,23,42,0.10);
              --dk-border-hover: rgba(15,23,42,0.16);
              --dk-bg-main: #e9efec;
              
              font-family: var(--font-inter), -apple-system, "SF Pro Text", "Segoe UI", Roboto, sans-serif;
              color: var(--dk-ink);
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
              text-rendering: optimizeLegibility;
              font-feature-settings: "cv11", "ss01", "tnum";
              
              display: flex;
              flex-direction: column;
              min-height: 100vh;
              background: var(--dk-bg-main);
              position: relative;
              z-index: 1;
              isolation: isolate;
            }

            .dk-ambient-mesh {
              position: fixed;
              top: 0; right: 0; bottom: 0; left: 0;
              z-index: -1;
              pointer-events: none;
              background-color: #e9efec;
              background-image: 
                radial-gradient(circle at 15% 10%, rgba(15,122,86,0.18), transparent 40%),
                radial-gradient(circle at 85% 20%, rgba(20,148,160,0.14), transparent 40%),
                radial-gradient(circle at 50% 100%, rgba(11,71,51,0.10), transparent 50%);
            }

            .dk-root h1, .dk-root h2, .dk-root h3, .dk-root h4 { color: var(--dk-ink) !important; font-weight: 600 !important; margin: 0; letter-spacing: -0.01em; }
            .dk-root p, .dk-root li { color: #1f2937 !important; font-weight: 400; font-size: 14px; line-height: 1.5; margin: 0; }
            .dk-root button, .dk-root input, .dk-root select { font-family: inherit; }

            .dk-glass {
              background: rgba(255, 255, 255, 0.55);
              backdrop-filter: blur(24px) saturate(180%);
              -webkit-backdrop-filter: blur(24px) saturate(180%);
              border: 1px solid rgba(255, 255, 255, 0.7);
              box-shadow: 
                0 0 0 1px rgba(15, 23, 42, 0.07),
                inset 0 1px 0 rgba(255, 255, 255, 0.95),
                inset 0 -1px 0 rgba(255, 255, 255, 0.3),
                0 1px 2px rgba(0, 0, 0, 0.04),
                0 12px 32px rgba(15, 23, 42, 0.08);
              border-radius: 18px;
              position: relative;
              overflow: hidden;
            }
            .dk-glass::before {
              content: ""; position: absolute; inset: 0;
              background: linear-gradient(135deg, rgba(255,255,255,0.5) 0%, transparent 40%);
              pointer-events: none;
            }
            @supports not (backdrop-filter: blur(1px)) {
              .dk-glass { background: rgba(255,255,255,0.92); }
            }

            /* LIQUID GLASS UPGRADE */
            .dk-root .dk-liquid { 
              position: relative; overflow: hidden; background: rgba(255,255,255,.52); 
              -webkit-backdrop-filter: blur(14px) saturate(140%); backdrop-filter: blur(14px) saturate(140%); 
              border: 0; border-radius: 18px; 
              box-shadow: inset 0 1px 1px rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.04), 0 12px 32px rgba(15,23,42,.08), 0 0 0 1px rgba(15,23,42,.07); 
              transition: box-shadow 400ms cubic-bezier(.22,1,.36,1); 
            }
            .dk-root .dk-liquid::before { content: ''; position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; padding: 1.4px; pointer-events: none; background: linear-gradient(180deg, rgba(255,255,255,.95) 0%, rgba(255,255,255,.35) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,.35) 80%, rgba(255,255,255,.95) 100%); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
            @supports not (backdrop-filter: blur(1px)) {
              .dk-root .dk-liquid { background: rgba(255,255,255,.92); }
            }
            
            /* TOP NAVIGATION NAVBAR */
            .dk-header.dk-liquid { 
                position: sticky; top: 0; z-index: 100;
                height: 72px; padding: 0 32px;
                display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center;
                border-radius: 0; border: 0; border-bottom: 1px solid var(--dk-border);
                background: rgba(233, 239, 236, 0.75);
                box-shadow: none;
                transform: translateZ(0);
            }
            .dk-header.dk-liquid::before { display: none; }
            
            .dk-header-left { display: flex; align-items: center; gap: 24px; }
            .dk-brand { display: flex; align-items: center; gap: 12px; cursor: default; }
            .dk-brand img { width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--dk-border); }
            .dk-brand-text { display: flex; flex-direction: column; }
            .dk-brand-text h2 { font-size: 16px !important; font-weight: 600 !important; color: var(--dk-ink) !important; margin: 0; line-height: 1.2; }
            .dk-brand-text span { font-size: 12px !important; color: var(--dk-ink-muted) !important; line-height: 1.2; }

            .dk-header-center { position: static; transform: none; }
            .dk-nav-horiz { display: flex; gap: 8px; background: rgba(15,23,42,0.04); padding: 6px; border-radius: 14px; border: 1px solid var(--dk-border); }
            .dk-nav-btn { display: flex; align-items: center; gap: 8px; padding: 8px 16px; height: 36px; border-radius: 10px; border: 1px solid transparent; background: transparent; color: var(--dk-ink-muted); font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
            .dk-nav-btn:hover { color: var(--dk-ink); }
            .dk-nav-btn.is-active { background: #fff; color: var(--dk-emerald); border: 1px solid rgba(15,122,86,0.2); box-shadow: 0 1px 2px rgba(0,0,0,0.04); font-weight: 600; }
            .dk-nav-badge { background: var(--dk-red); color: #fff; font-size: 11px; height: 20px; min-width: 20px; padding: 0 6px; border-radius: 99px; display: inline-flex; align-items: center; justify-content: center; font-weight: 600; margin-left: 4px; }

            .dk-header-right { display: flex; align-items: center; gap: 16px; justify-content: flex-end; }
            .dk-sync-status { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 500; color: var(--dk-ink-muted); padding: 0 16px; border-right: 1px solid var(--dk-border); }
            .dk-sync-dot { width: 8px; height: 8px; border-radius: 50%; }
            
            @media (max-width: 1180px) { 
              .dk-sync-status span { display: none; } 
              .dk-sync-status { padding: 0 12px; } 
            }

            .dk-user-card { display: flex; align-items: center; gap: 10px; padding: 4px 14px 4px 4px; background: #fff; border: 1px solid var(--dk-border); border-radius: 99px; cursor: pointer; transition: all 0.2s; box-shadow: 0 1px 2px rgba(0,0,0,0.02); }
            .dk-user-card:hover { border-color: var(--dk-border-hover); box-shadow: 0 2px 6px rgba(0,0,0,0.05); }
            .dk-user-info { display: flex; flex-direction: column; text-align: left; }
            .dk-user-info b { font-size: 13px !important; font-weight: 600 !important; color: var(--dk-ink) !important; line-height: 1.1; }
            .dk-user-info span { font-size: 11px !important; color: var(--dk-ink-muted) !important; }
            
            @media (hover: hover) {
              .dk-root .dk-liquid.dk-kpi-card:hover, .dk-root .dk-liquid.dk-recent-item:hover, .dk-root .dk-liquid.dk-queue-item:hover { 
                transform: translateY(-3px); 
                transition: transform 400ms cubic-bezier(.22,1,.36,1), box-shadow 400ms cubic-bezier(.22,1,.36,1);
                box-shadow: inset 0 1px 1px rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.04), 0 12px 32px rgba(15,23,42,.08), 0 0 0 1px rgba(15,122,86,.45); 
              }
            }
            @media (prefers-reduced-motion: reduce) {
              .dk-root .dk-liquid.dk-kpi-card:hover, .dk-root .dk-liquid.dk-recent-item:hover, .dk-root .dk-liquid.dk-queue-item:hover { transform: none; box-shadow: inset 0 1px 1px rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.04), 0 12px 32px rgba(15,23,42,.08), 0 0 0 1px rgba(15,122,86,.45); }
            }

            @keyframes shiny { from { background-position: -200% center; } to { background-position: 200% center; } }
            .dk-shiny-name { background-image: linear-gradient(to right, #0B4733 0%, #0f7a56 25%, #6fd4a8 50%, #0f7a56 75%, #0B4733 100%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: shiny 6s linear infinite; }

            /* Main Layout - 100% width since Sidebar is gone */
            .dk-main-wrapper { 
              flex: 1; display: flex; flex-direction: column; min-width: 0; width: 100%; margin: 0;
            }
            
            .dk-icon-btn {
              width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center;
              background: #fff; border: 1px solid var(--dk-border); color: var(--dk-ink-muted);
              box-shadow: 0 1px 2px rgba(0,0,0,0.03), inset 0 1px 0 #fff; cursor: pointer; transition: all 0.2s;
            }
            .dk-icon-btn:hover { border-color: var(--dk-border-hover); color: var(--dk-ink); transform: translateY(-1px); box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
            .dk-icon-btn:active { transform: scale(0.96); }

            .dk-content { padding: 32px 32px 48px; max-width: 1400px; margin: 0 auto; width: 100%; flex: 1; min-height: calc(100vh - 72px); }
            
            /* Grid System */
            .dk-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
            .dk-col-12 { grid-column: span 12; }
            .dk-col-8 { grid-column: span 8; }
            .dk-col-6 { grid-column: span 6; }
            .dk-col-4 { grid-column: span 4; }

            /* Typographic Utilities */
            .dk-page-header { margin-bottom: 32px; }
            .dk-page-header h1 { font-size: 28px !important; font-weight: 600 !important; color: var(--dk-ink) !important; margin-bottom: 6px; letter-spacing: -0.01em; }
            .dk-flex-between { display: flex; justify-content: space-between; align-items: flex-end; }
            .dk-eyebrow { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563 !important; }
            .dk-muted-text { color: #4b5563 !important; font-size: 13px !important; }
            .dk-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
            
            /* Buttons */
            .dk-btn {
              display: inline-flex; align-items: center; justify-content: center; gap: 8px;
              height: 40px; padding: 0 16px; border-radius: 10px; font-size: 14px; font-weight: 500;
              cursor: pointer; transition: all 0.2s ease; border: 1px solid transparent;
            }
            .dk-btn:active:not(:disabled) { transform: scale(0.98); }
            .dk-btn:disabled, .dk-btn.is-disabled { opacity: 0.6; pointer-events: none; cursor: not-allowed; }
            
            .dk-btn-primary { background: var(--dk-primary); color: #fff !important; box-shadow: 0 2px 4px rgba(11,71,51,0.2), inset 0 1px 0 rgba(255,255,255,0.15); border-color: #072e21; font-weight: 600; }
            .dk-btn-primary:hover { background: #083828; }
            
            .dk-btn-secondary { background: #fff; color: var(--dk-ink) !important; border-color: var(--dk-border); box-shadow: 0 1px 2px rgba(0,0,0,0.04), inset 0 1px 0 #fff; }
            .dk-btn-secondary:hover { border-color: var(--dk-border-hover); background: #fafafa; }
            
            .dk-btn-ghost { background: transparent; color: var(--dk-ink-muted) !important; }
            .dk-btn-ghost:hover { background: rgba(0,0,0,0.04); color: var(--dk-ink) !important; }
            .dk-w-full { width: 100%; }
            .dk-btn-group { display: flex; gap: 12px; }

            /* Specific Cards */
            .dk-card { padding: 24px; display: flex; flex-direction: column; }
            .dk-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
            .dk-card-header h2 { font-size: 18px !important; font-weight: 600 !important; color: #0b1f17 !important; letter-spacing: -0.01em; }
            
            .dk-kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
            .dk-kpi-card { padding: 24px; display: flex; flex-direction: column; gap: 16px; cursor: pointer; height: 100%; }
            .dk-kpi-top { display: flex; justify-content: space-between; align-items: center; }
            .dk-kpi-value { font-size: 36px; font-weight: 600; color: #0b1f17; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; }
            
            .dk-approval-split { display: flex; align-items: center; gap: 40px; flex: 1; }
            .dk-ring-wrap { flex-shrink: 0; }
            .dk-ring { position: relative; display: grid; place-items: center; }
            .dk-ring svg { transform: rotate(-90deg); overflow: visible; }
            .dk-ring-track { fill: none; stroke: rgba(15,23,42,0.06); }
            .dk-ring-fill { fill: none; stroke: var(--dk-emerald); stroke-linecap: round; transition: stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
            .dk-ring-label { position: absolute; font-size: 28px; font-weight: 600; color: var(--dk-ink); }
            
            .dk-legend-stack { flex: 1; display: flex; flex-direction: column; gap: 16px; }
            .dk-legend-item { display: flex; justify-content: space-between; align-items: center; font-size: 14px; font-weight: 500; color: #4b5563 !important; }
            .dk-legend-item b { font-size: 18px; color: var(--dk-ink); }
            .dk-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 8px; }
            
            .dk-stack-bar-wrap { margin-top: 8px; }
            .dk-stack-bar { display: flex; height: 8px; border-radius: 99px; overflow: hidden; gap: 2px; background: rgba(15,23,42,0.06); }
            .dk-stack-bar div { transition: width 0.8s ease; }

            .dk-alert-card { border-color: rgba(180,35,24,0.40) !important; box-shadow: 0 4px 16px rgba(180,35,24,0.08), inset 0 1px 0 rgba(255,255,255,0.95) !important; }
            .dk-action-center { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; flex: 1; gap: 16px; }
            .dk-action-num { font-size: 44px; font-weight: 600; line-height: 1; }
            .dk-action-sub { font-size: 14px; color: var(--dk-ink-muted); margin-bottom: 8px; }

            .dk-list-bars { display: flex; flex-direction: column; gap: 16px; }
            .dk-bar-row { cursor: pointer; padding: 8px; border-radius: 12px; transition: background 0.2s; margin: -8px; }
            .dk-bar-row:hover { background: rgba(0,0,0,0.03); }
            .dk-bar-labels { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 14px; font-weight: 500; }
            .dk-bar-title { color: var(--dk-ink); }
            .dk-bar-val { color: var(--dk-ink); font-weight: 600; }
            .dk-progress { height: 6px; border-radius: 99px; background: rgba(15,23,42,0.06); overflow: hidden; }
            .dk-progress-fill { height: 100%; background: var(--dk-emerald); transition: width 0.8s ease; border-radius: 99px; }

            .dk-recent-list { display: flex; flex-direction: column; gap: 12px; }
            .dk-recent-item { display: flex; justify-content: space-between; align-items: center; padding: 12px; cursor: pointer; }
            .dk-recent-info { display: flex; flex-direction: column; gap: 4px; }
            .dk-recent-info b { font-size: 14px; }
            .dk-recent-info span { font-size: 12px; color: #4b5563 !important; }

            /* Table & Filters */
            .dk-toolbar { padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; gap: 16px; flex-wrap: wrap; }
            .dk-search-box { position: relative; flex: 1; max-width: 360px; display: flex; align-items: center; }
            .dk-search-box svg { position: absolute; left: 12px; color: var(--dk-ink-muted); pointer-events: none; }
            .dk-search-box input { width: 100%; height: 40px; padding: 0 36px; border-radius: 10px; border: 1px solid var(--dk-border); background: #fff; font-size: 14px; outline: none; transition: 0.2s; box-shadow: inset 0 1px 2px rgba(0,0,0,0.02); }
            .dk-search-box input:focus { border-color: var(--dk-emerald); box-shadow: 0 0 0 2px rgba(15,122,86,0.2); }
            .dk-clear-btn { position: absolute; right: 8px; background: none; border: 0; color: var(--dk-ink-muted); cursor: pointer; display: grid; place-items: center; padding: 4px; }
            .dk-filters { display: flex; gap: 16px; align-items: center; }
            .dk-seg { display: flex; background: rgba(15,23,42,0.04); padding: 4px; border-radius: 10px; border: 1px solid var(--dk-border); }
            .dk-seg button { border: 0; background: transparent; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 500; color: var(--dk-ink-muted); cursor: pointer; transition: 0.2s; }
            .dk-seg button.is-active { background: #fff; color: var(--dk-ink); box-shadow: 0 1px 3px rgba(0,0,0,0.08); font-weight: 600; border: 1px solid var(--dk-border); }

            /* Table Container FIX: No internal scroll limits, table grows perfectly with content */
            .dk-table-container { 
              overflow: clip; 
              padding: 0; min-height: 300px;
              background: rgba(255,255,255,0.72);
              border: 1px solid var(--dk-border);
              border-radius: 18px;
              box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 12px 32px rgba(15,23,42,0.06);
            }
            .dk-table { width: 100%; border-collapse: separate; border-spacing: 0; min-width: 0; }
            .dk-table th { 
              position: sticky; top: 72px; z-index: 10; background: #f6f8f7; padding: 14px 20px; text-align: left;
              font-size: 12px; font-weight: 600; color: var(--dk-ink-muted); text-transform: uppercase; letter-spacing: 0.05em;
              border-bottom: 1px solid var(--dk-border);
            }
            .dk-table td { padding: 14px 20px; font-size: 13px; font-weight: 500; color: #1f2937 !important; border-bottom: 1px solid rgba(15,23,42,0.06); vertical-align: middle; }
            .dk-table tr { transition: background 0.15s; cursor: pointer; }
            .dk-table tr:hover td { background: rgba(0,0,0,0.02); }
            .dk-table tr.is-selected td { background: var(--dk-emerald-light); }
            .dk-table tr:last-child td { border-bottom: 0; }
            
            .dk-sticky-col { position: static; background: transparent; border-right: 0; z-index: auto; font-weight: 600 !important; color: #1f2937 !important; }
            .dk-table th.dk-sticky-col { z-index: 10; }
            .dk-table tr:hover .dk-sticky-col { background: transparent; }
            .dk-table tr.is-selected .dk-sticky-col { background: transparent; }
            
            .dk-sortable { cursor: pointer; user-select: none; }
            .dk-sortable:hover { color: var(--dk-ink); }
            .dk-sort-icon { display: inline-block; vertical-align: middle; margin-left: 4px; opacity: 0.3; transition: 0.2s; }
            .dk-sort-icon.is-active { opacity: 1; color: var(--dk-emerald); }
            
            .dk-cell-name { display: flex; align-items: center; gap: 8px; }
            .dk-badge { padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 600; text-transform: uppercase; }
            .dk-badge-warn { background: rgba(180,83,9,0.1); color: var(--dk-amber); border: 1px solid rgba(180,83,9,0.2); }
            .dk-badge-bad { background: rgba(180,35,24,0.1); color: var(--dk-red); border: 1px solid rgba(180,35,24,0.2); }
            
            .dk-cell-stack { display: flex; flex-direction: column; gap: 2px; }
            
            .dk-status { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 99px; font-size: 12px; font-weight: 600; }
            .dk-status-ok { background: rgba(15,122,86,0.1); color: var(--dk-emerald); border: 1px solid rgba(15,122,86,0.2); }
            .dk-status-warn { background: rgba(180,83,9,0.1); color: var(--dk-amber); border: 1px solid rgba(180,83,9,0.2); }
            .dk-status-bad { background: rgba(180,35,24,0.1); color: var(--dk-red); border: 1px solid rgba(180,35,24,0.2); }
            
            .dk-dm-sent { display: inline-flex; align-items: center; gap: 4px; color: var(--dk-emerald); font-weight: 600; }
            .dk-dm-unsent { color: var(--dk-ink-muted); }
            
            .dk-member { display: inline-flex; align-items: center; gap: 8px; }
            .dk-avatar { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font-size: 10px; font-weight: 600; color: #fff; flex-shrink: 0; }
            .dk-cell-action { color: var(--dk-ink-muted); text-align: right; }

            /* Clear Load More button properly attached to bottom of the table */
            .dk-load-more { padding: 24px; text-align: center; border-top: 1px solid rgba(15,23,42,0.06); background: rgba(255,255,255,0.2); border-radius: 0 0 18px 18px; }
            .dk-empty-state { padding: 64px 24px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px; }
            .dk-empty-icon { width: 64px; height: 64px; border-radius: 50%; background: #fff; border: 1px solid var(--dk-border); display: grid; place-items: center; color: var(--dk-ink-muted); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }

            /* Pending DMs Split View */
            .dk-split-view { display: flex; gap: 24px; height: calc(100vh - 230px); min-height: 500px; }
            .dk-split-left { width: 340px; display: flex; flex-direction: column; overflow: hidden; flex-shrink: 0; }
            .dk-split-header { padding: 20px; border-bottom: 1px solid var(--dk-border); display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.4); }
            .dk-queue-list { overflow-y: auto; flex: 1; }
            .dk-queue-item { padding: 16px 20px; border-bottom: 1px solid rgba(15,23,42,0.06); cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: background 0.2s; }
            .dk-queue-item.is-active { background: var(--dk-emerald-light); border-left: 3px solid var(--dk-emerald); padding-left: 17px; }
            .dk-queue-info { display: flex; flex-direction: column; gap: 4px; }
            .dk-queue-info b { font-size: 14px; }
            .dk-queue-info span { font-size: 12px; color: var(--dk-ink-muted); }
            
            .dk-split-right { flex: 1; display: flex; flex-direction: column; position: relative; }
            .dk-preview-card { flex: 1; display: flex; flex-direction: column; padding: 32px; }
            .dk-preview-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; color: var(--dk-ink-muted); text-align: center; }
            .dk-preview-header { margin-bottom: 32px; border-bottom: 1px solid var(--dk-border); padding-bottom: 24px; }
            .dk-preview-header h2 { font-size: 24px; margin-bottom: 12px; }
            .dk-preview-meta { display: flex; gap: 16px; align-items: center; font-size: 14px; color: var(--dk-ink-muted); }
            
            .dk-label { display: block; font-size: 13px; font-weight: 600; color: var(--dk-ink); margin-bottom: 8px; }
            .dk-select-wrap { position: relative; margin-bottom: 24px; }
            .dk-select { width: 100%; height: 44px; padding: 0 40px 0 16px; border-radius: 10px; border: 1px solid var(--dk-border); background: #fff; font-size: 14px; outline: none; appearance: none; box-shadow: 0 1px 2px rgba(0,0,0,0.02); cursor: pointer; }
            .dk-select:focus { border-color: var(--dk-emerald); }
            .dk-select-icon { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); color: var(--dk-ink-muted); pointer-events: none; }
            
            .dk-msg-box { background: rgba(255,255,255,0.5); border: 1px solid var(--dk-border); border-radius: 12px; padding: 20px; margin-bottom: 24px; }
            .dk-msg-box p { white-space: pre-line; color: var(--dk-ink); font-size: 15px; }
            
            .dk-alert-box { background: rgba(180,35,24,0.05); border: 1px solid rgba(180,35,24,0.2); padding: 16px; border-radius: 12px; color: var(--dk-red); font-size: 14px; margin-bottom: 24px; }
            .dk-preview-actions { margin-top: auto; padding-top: 24px; border-top: 1px solid var(--dk-border); }
            .dk-verify-box { background: #fff; border: 1px solid var(--dk-border); padding: 24px; border-radius: 12px; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
            .dk-verify-box p { font-weight: 600; margin-bottom: 16px; color: var(--dk-ink); }

            /* 3-Pane Layout overrides for wide screens */
            .dk-pane-filters { display: none; }
            @media (min-width: 1280px) {
              .dk-3-pane .dk-pane-filters { display: flex; width: 240px; }
              .dk-3-pane .dk-pane-list { width: 340px; }
            }

            /* Drawer */
            .panel-drawer { 
              width: min(480px, 100%); 
              max-width: 100%;
              border-radius: 34px 0 0 34px; 
              padding: 0; 
              display: flex; 
              flex-direction: column; 
              overflow: hidden; 
              background: #fff;
              position: fixed;
              top: 0;
              bottom: 0;
              right: 0;
            }
            .overlay-drawer .dk-drawer-content { display: flex; flex-direction: column; height: 100%; overflow: hidden; }
            .dk-drawer-header { display: flex; justify-content: space-between; align-items: flex-start; padding: 34px 30px 24px; flex-shrink: 0; }
            .dk-drawer-header h2 { font-size: 24px; margin: 12px 0 4px; }
            .dk-drawer-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 30px 24px; }
            .dk-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
            .dk-info-box { background: #fafafa; border: 1px solid var(--dk-border); padding: 16px; border-radius: 12px; }
            .dk-info-box small { display: block; font-size: 11px; font-weight: 600; text-transform: uppercase; color: var(--dk-ink-muted); margin-bottom: 4px; letter-spacing: 0.05em; }
            .dk-info-box b { font-size: 14px; font-weight: 500; word-break: break-word; }
            .dk-wide { grid-column: span 2; }
            .dk-box-red { background: rgba(180,35,24,0.05); border-color: rgba(180,35,24,0.2); }
            .dk-drawer-actions { padding: 16px 24px; border-top: 1px solid var(--dk-border); background: #fff; flex-shrink: 0; }

            /* Modal */
            .dk-modal-backdrop { position: fixed; inset: 0; background: rgba(15,23,42,0.4); backdrop-filter: blur(4px); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 24px; }
            .dk-modal { background: #fff; width: 100%; max-width: 520px; border-radius: 20px; padding: 32px; box-shadow: 0 24px 48px rgba(0,0,0,0.2); border: 1px solid var(--dk-border); display: flex; flex-direction: column; }
            .dk-link-btn { background: none; border: none; padding: 0; color: var(--dk-primary); font-weight: 600; text-decoration: underline; cursor: pointer; }
            .dk-link-btn:hover { color: var(--dk-ink); }

            /* Focus / Accessibility */
            :focus-visible { outline: 2px solid var(--dk-emerald); outline-offset: 2px; border-radius: 4px; }
            
            @media print {
              .dk-ambient-mesh, .dk-header, .mf-root, .dk-btn, .dk-toolbar, .dk-page-header p { display: none !important; }
              .dk-main-wrapper { margin-left: 0; width: 100%; }
              .dk-content { padding: 0; margin: 0; max-width: none; }
              .dk-card { border: none; box-shadow: none; padding: 0; margin-bottom: 32px; }
            }
          `}}),(0,n.jsxs)("div",{className:"dk-main-wrapper",children:[(0,n.jsxs)("header",{className:"dk-header dk-liquid",children:[n.jsx("div",{className:"dk-header-left",children:(0,n.jsxs)("div",{className:"dk-brand",children:[n.jsx("img",{src:"/images.jpg",alt:"Logo"}),(0,n.jsxs)("div",{className:"dk-brand-text",children:[n.jsx("h2",{children:"Bandlaguda Jagir"}),n.jsx("span",{children:"AIMIM \xb7 DEV 121"})]})]})}),n.jsx("div",{className:"dk-header-center",children:n.jsx("nav",{className:"dk-nav-horiz",role:"navigation","aria-label":"Primary Desktop Navigation",children:a2.map(e=>{let t=aX;return"Records"===e&&(t=aJ),"Pending DMs"===e&&(t=aG),"Analytics"===e&&(t=aR),(0,n.jsxs)("button",{className:`dk-nav-btn ${u===e?"is-active":""}`,onClick:()=>eN(e),"aria-current":u===e?"page":void 0,children:[n.jsx(t,{size:16}),n.jsx("span",{children:e}),"Pending DMs"===e&&eA.pendingDms.length>0&&n.jsx("span",{className:"dk-nav-badge",children:eA.pendingDms.length})]},e)})})}),(0,n.jsxs)("div",{className:"dk-header-right",children:[(0,n.jsxs)("div",{className:"dk-sync-status",title:l||`Synced ${h}`,children:[n.jsx("div",{className:"dk-sync-dot",style:{background:l?"var(--dk-red)":"var(--dk-emerald)"}}),n.jsx("span",{children:l?"Sync failed":"Live Sync"})]}),n.jsx("button",{className:"dk-icon-btn",onClick:()=>ew(),title:"Refresh Data",children:n.jsx(aH,{size:18,className:r?"animate-spin":""})}),(0,n.jsxs)("div",{style:{position:"relative"},children:[(0,n.jsxs)("button",{className:"dk-user-card",ref:ee,onClick:e=>{e.stopPropagation(),Q(!Z)},children:[n.jsx(nl,{name:er,size:28}),n.jsx("div",{className:"dk-user-info",children:n.jsx("b",{children:er||"Member"})}),n.jsx(a_,{size:14,style:{color:"var(--dk-ink-muted)",marginLeft:4}})]}),Z&&ei&&"undefined"!=typeof document&&(0,d.createPortal)((0,n.jsxs)("div",{ref:et,className:"dk-glass",style:{position:"fixed",top:ei.top,right:ei.right,zIndex:9999,padding:8,minWidth:200,display:"flex",flexDirection:"column",gap:4},children:[n.jsx("div",{style:{padding:"8px 12px",fontSize:12,fontWeight:600,color:"var(--dk-ink-muted)",borderBottom:"1px solid var(--dk-border)",margin:"0 0 4px 0"},children:"Profile Options"}),(0,n.jsxs)("button",{className:"dk-btn dk-btn-ghost dk-w-full",style:{justifyContent:"flex-start"},onClick:()=>{eo(!0),Q(!1)},children:[n.jsx(aZ,{size:16})," Change Member"]}),(0,n.jsxs)("button",{className:"dk-btn dk-btn-ghost dk-w-full",style:{justifyContent:"flex-start",color:"var(--dk-red)"},onClick:()=>{ek(),Q(!1)},children:[n.jsx(aQ,{size:16})," Log out"]})]}),document.body)]})]})]}),n.jsx("main",{className:"dk-content",role:"main",children:n.jsx(ax.div,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.15},children:eL?(0,n.jsxs)("div",{className:"dk-grid",children:[n.jsx("div",{className:"dk-col-12 dk-liquid dk-skeleton",style:{height:120}}),n.jsx("div",{className:"dk-col-8 dk-liquid dk-skeleton",style:{height:300}}),n.jsx("div",{className:"dk-col-4 dk-liquid dk-skeleton",style:{height:300}})]}):"Overview"===u?e_:"Records"===u?eO:"Pending DMs"===u?eU:e$},u)}),n.jsx(a0,{onNavigate:eN,onOpenInfo:ed})]}),eq]})]})}let nk=aP("BarChart3",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]),nv=aP("KeyRound",[["path",{d:"M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z",key:"167ctg"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]),nb=aP("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]]),ny=aP("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),nj=aP("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]),nw=aP("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);function nN(){let[e,t]=(0,o.useState)(!1),[i,s]=(0,o.useState)(null),[r,a]=(0,o.useState)(""),[l,d]=(0,o.useState)(!1),[c,h]=(0,o.useState)(""),[p,u]=(0,o.useState)(!1),[m,f]=(0,o.useState)(!0),[g,x]=(0,o.useState)(null),[k,v]=(0,o.useState)(2026),b=(0,o.useRef)(null),y=(0,o.useRef)(null),j=async e=>{e.preventDefault(),h("");let i=r.trim();if(!i){h("Please enter your authorized passkey");return}if(p)return;u(!0);let a="undefined"!=typeof AbortController?new AbortController:null,n=a?setTimeout(()=>a.abort(),15e3):null;try{let e=await fetch(`https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec?key=${encodeURIComponent(i)}`,{redirect:"follow",...a?{signal:a.signal}:{}}),r=await e.text();try{let e=JSON.parse(r);if(Array.isArray(e)||e?.status==="success"||Array.isArray(e?.data)){try{sessionStorage.setItem("aimim_exec_token",i)}catch(e){}s(i),t(!0)}else h("Invalid executive passkey. Please try again.")}catch(e){h("Server returned invalid format.")}}catch(e){"AbortError"===e.name?h("Connection timed out. Check your network."):h("Connection failed.")}finally{n&&clearTimeout(n),u(!1)}};if(m)return n.jsx("div",{style:{minHeight:"100dvh",display:"flex",alignItems:"center",justifyContent:"center",background:"#e9efec"},children:n.jsx(aF,{style:{width:36,height:36,color:"#0f7a56",animation:"spin 1s linear infinite"}})});if(e&&i)return n.jsx(nx,{sessionToken:i,onLogout:()=>{try{sessionStorage.removeItem("aimim_exec_token")}catch(e){}s(null),t(!1),a("")}});let w=()=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"kl-card",children:[n.jsx("div",{className:"kl-card-icon","aria-hidden":"true",children:n.jsx(aH,{size:18})}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"Realtime sync"}),n.jsx("p",{children:"Google Sheet updates every 2 minutes"})]})]}),(0,n.jsxs)("div",{className:"kl-card",children:[n.jsx("div",{className:"kl-card-icon","aria-hidden":"true",children:n.jsx(aO,{size:18})}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"One-tap WhatsApp DMs"}),n.jsx("p",{children:"Templates for approved, rejected and pending"})]})]}),(0,n.jsxs)("div",{className:"kl-card",children:[n.jsx("div",{className:"kl-card-icon","aria-hidden":"true",children:n.jsx(nk,{size:18})}),(0,n.jsxs)("div",{children:[n.jsx("h4",{children:"Ward-wise tracking"}),n.jsx("p",{children:"Pending and approved counts per ward"})]})]})]});return(0,n.jsxs)(n.Fragment,{children:[n.jsx("style",{dangerouslySetInnerHTML:{__html:`
        .kl-shell * { box-sizing: border-box; -webkit-box-sizing: border-box; }
        .kl-shell {
          --u: 1vh;
          
          /* Desktop Tokens (Keylight Defaults) */
          --ink: #030712;
          --muted: #4a4d54;
          --icon: #4e5157;
          --line: #e5e5e5;
          --paper: #ffffff;
          --on-ink: #f9fafb;
          --hero-title: #e5e6ee;
          --hero-copy: rgba(255,255,255,0.50);
          --hero-faint: rgba(255,255,255,0.50);
          --hero-rule: rgba(255,255,255,0.22);
          --logo-ink: rgba(199,210,254,0.55);
          --glass-bg: rgba(11,8,19,0.44);
          --glass-border: rgba(255,255,255,0.10);

          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          display: flex;
          min-height: 100vh;
          min-height: -webkit-fill-available;
          overflow-x: hidden;
          background: var(--paper);
          color: var(--ink);
          -webkit-text-size-adjust: 100%;
          text-size-adjust: 100%;
        }

        @supports (height: 100dvh) {
          .kl-shell { min-height: 100dvh; --u: 1dvh; }
        }

        .kl-brand {
          position: relative;
          background: #0b0a1f; /* WebP fallback color */
          color: #fff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 100vh;
          min-width: 0;
        }
        @supports (height: 100dvh) { .kl-brand { min-height: 100dvh; } }

        .kl-bg-img {
          position: absolute;
          top: -5%; right: -5%; bottom: -5%; left: -5%;
          background: url('https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/d889cba6-535c-450f-9b74-7270c0e01e9a.webp') center/cover no-repeat;
          opacity: 0.45;
          z-index: 0;
        }
        
        .kl-bg-overlay {
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          background: linear-gradient(to bottom, rgba(3,7,18,0.55) 0%, rgba(3,7,18,0.25) 45%, rgba(3,7,18,0.55) 100%);
          z-index: 1;
          pointer-events: none;
        }

        .kl-light-layer {
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          z-index: 1;
          pointer-events: none;
          overflow: hidden;
          mix-blend-mode: screen;
        }
        .kl-light {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          -webkit-transform: translateZ(0);
        }
        .kl-light-warm {
          width: 50vw; height: 50vw;
          background: rgba(245, 158, 11, 0.4);
          top: -10vw; left: -10vw;
          animation: kl-bloom 5.5s alternate infinite ease-in-out;
          -webkit-animation: kl-bloom 5.5s alternate infinite ease-in-out;
        }
        .kl-light-cool {
          width: 60vw; height: 60vw;
          background: rgba(14, 165, 233, 0.3);
          bottom: -15vw; right: -15vw;
          animation: kl-drift 9s alternate infinite ease-in-out;
          -webkit-animation: kl-drift 9s alternate infinite ease-in-out;
        }

        @keyframes kl-bloom {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.15); opacity: 0.9; }
        }
        @-webkit-keyframes kl-bloom {
          0% { -webkit-transform: scale(1); opacity: 0.5; }
          100% { -webkit-transform: scale(1.15); opacity: 0.9; }
        }
        @keyframes kl-drift {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-4vw, -4vw); }
        }
        @-webkit-keyframes kl-drift {
          0% { -webkit-transform: translate(0, 0); }
          100% { -webkit-transform: translate(-4vw, -4vw); }
        }

        .kl-brand-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 48px;
        }

        .kl-brand-logo {
          display: flex;
          align-items: center;
          margin-bottom: 48px;
        }
        @supports (gap: 12px) { .kl-brand-logo { gap: 12px; } }
        @supports not (gap: 12px) { .kl-brand-logo > *:not(:last-child) { margin-right: 12px; } }
        
        .kl-brand-mark {
          width: 40px; height: 40px;
          border-radius: 12px;
          background: #fff;
          padding: 2px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .kl-brand-mark img {
          width: 100%; height: 100%;
          object-fit: cover;
          border-radius: 10px;
        }
        
        /* Mobile defaults (beat globals.css) */
        .kl-shell .kl-brand-text {
          display: flex;
          flex-direction: column;
          color: #ffffff !important;
          font-weight: 600;
          font-size: 18px;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        .kl-shell .kl-brand-text span {
          color: rgba(255, 255, 255, 0.80) !important;
          font-weight: 400;
          font-size: 12px;
          line-height: 1.4;
          letter-spacing: 0;
        }

        .kl-shell .kl-hero-h2 {
          color: #ffffff !important;
          font-weight: 600;
          letter-spacing: -0.034em;
          text-shadow: 0 2px 16px rgba(0,0,0,0.45);
          font-size: clamp(36px, 4vw, 52px);
          line-height: 1.05;
          margin: 0 0 20px;
        }
        
        .kl-line-mask {
          display: inline-flex;
          overflow: hidden;
          vertical-align: top;
        }
        @supports not (clip-path: inset(0)) { .kl-line-mask { overflow: hidden; } }
        
        .kl-line-in {
          display: inline-block;
          transform: translateY(110%);
          -webkit-transform: translateY(110%);
        }
        
        .kl-shell .kl-paragraph {
          color: rgba(255, 255, 255, 0.88) !important;
          font-weight: 400;
          text-shadow: 0 1px 10px rgba(0,0,0,0.5);
          font-size: 16px;
          line-height: 1.6;
          letter-spacing: 0;
          max-width: 440px;
          margin: 0;
        }

        .kl-marquee-wrap {
          margin-top: auto;
          overflow: hidden;
          width: 100%;
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
        .kl-marquee {
          display: flex;
          width: max-content;
          animation: kl-scroll 42s linear infinite;
          -webkit-animation: kl-scroll 42s linear infinite;
          padding: 20px 0 40px;
          will-change: transform;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        @supports (gap: 20px) { .kl-marquee { gap: 20px; } }
        @supports not (gap: 20px) { .kl-marquee > * { margin-right: 20px; } }

        @media (hover: hover) {
          .kl-marquee:hover { animation-play-state: paused; -webkit-animation-play-state: paused; }
        }
        @keyframes kl-scroll {
          to { transform: translate3d(calc(-50% - 10px), 0, 0); }
        }
        @-webkit-keyframes kl-scroll {
          to { -webkit-transform: translate3d(calc(-50% - 10px), 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .kl-marquee { animation: none; -webkit-animation: none; transform: none; flex-wrap: wrap; width: 100%; }
        }

        .kl-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          padding: 20px;
          width: 320px;
          display: flex;
          align-items: flex-start;
        }
        @supports (gap: 16px) { .kl-card { gap: 16px; } }
        @supports not (gap: 16px) { .kl-card > *:not(:last-child) { margin-right: 16px; } }
        @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .kl-card { background: rgba(11, 8, 19, 0.72); } /* Safari fallback */
        }

        .kl-card-icon {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #fff;
        }
        .kl-shell .kl-card h4 {
          color: #ffffff !important;
          font-weight: 600;
          margin: 0 0 4px;
          font-size: 15px;
          line-height: 1.2;
          letter-spacing: 0;
        }
        .kl-shell .kl-card p {
          color: rgba(255, 255, 255, 0.82) !important;
          font-weight: 400;
          margin: 0;
          font-size: 13px;
          line-height: 1.5;
          letter-spacing: 0;
        }

        .kl-footer-block {
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          padding-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          flex-wrap: wrap;
        }
        .kl-shell .kl-footer-block, 
        .kl-shell .kl-footer-block span {
          color: rgba(255, 255, 255, 0.85) !important;
          font-weight: 400;
          line-height: 1.5;
          letter-spacing: 0;
        }
        .kl-shell .kl-maintained {
          color: rgba(255, 255, 255, 0.85) !important;
          font-weight: 600;
        }

        .kl-auth {
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          padding: 48px;
          min-height: 100vh;
          min-width: 0;
        }
        @supports (height: 100dvh) { .kl-auth { min-height: 100dvh; } }

        .kl-form-center {
          width: 100%;
          max-width: 400px;
          margin: auto;
        }

        /* Right Panel defaults */
        .kl-shell .kl-title {
          color: #030712;
          font-weight: 600;
          letter-spacing: -0.022em;
          font-size: 28px;
          line-height: 1.2;
          margin: 0 0 8px;
        }
        .kl-shell .kl-sub {
          color: #4a4d54;
          font-weight: 400;
          font-size: 15px;
          line-height: 1.5;
          letter-spacing: 0;
          margin: 0 0 32px;
        }

        .kl-shell .kl-label {
          color: #4a4d54;
          font-weight: 500;
          display: block;
          font-size: 14px;
          margin-bottom: 8px;
          line-height: 1.4;
          letter-spacing: 0;
        }
        
        .kl-input-wrap {
          position: relative;
          width: 100%;
          margin-bottom: 16px;
        }
        .kl-input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          -webkit-transform: translateY(-50%);
          color: #9ca3af;
          pointer-events: none;
        }
        
        .kl-shell .kl-input {
          color: #030712;
          font-weight: 500;
          width: 100%;
          height: 52px;
          padding: 0 48px;
          background: #ffffff;
          border: 1px solid #d1d5db;
          border-radius: 12px;
          font-size: 16px; /* Prevents iOS zoom */
          line-height: 1.5;
          letter-spacing: 0;
          outline: none;
          transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
          appearance: none;
          -webkit-appearance: none;
        }
        .kl-shell .kl-input::placeholder { color: #6b7280; font-weight: 400; opacity: 1; }
        .kl-shell .kl-input::-webkit-input-placeholder { color: #6b7280; font-weight: 400; opacity: 1; }
        .kl-shell .kl-input::-moz-placeholder { color: #6b7280; font-weight: 400; opacity: 1; }
        
        .kl-shell .kl-input:focus {
          border-color: #000;
          box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
        }
        /* Safari/Edge native icon hide */
        .kl-shell .kl-input::-ms-reveal, .kl-shell .kl-input::-ms-clear { display: none; }
        .kl-shell .kl-input::-webkit-credentials-auto-fill-button { visibility: hidden; pointer-events: none; position: absolute; right: 0; }
        /* Chrome autofill fix */
        .kl-shell .kl-input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px #ffffff inset;
          -webkit-text-fill-color: #030712;
          caret-color: #030712;
          transition: background-color 9999s ease-out 0s;
        }
        
        .kl-eye-btn {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          -webkit-transform: translateY(-50%);
          width: 36px;
          height: 36px;
          border: 0;
          background: transparent;
          color: #9ca3af;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border-radius: 8px;
          appearance: none;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        @media (hover: hover) {
          .kl-eye-btn:hover { color: #4b5563; background: #f3f4f6; }
        }
        .kl-eye-btn:focus:not(:focus-visible) { outline: none; }

        .kl-error {
          display: flex;
          align-items: center;
          color: #ef4444;
          font-size: 13px;
          font-weight: 600;
          margin-top: -8px;
          margin-bottom: 16px;
        }
        @supports (gap: 6px) { .kl-error { gap: 6px; } }
        @supports not (gap: 6px) { .kl-error > *:first-child { margin-right: 6px; } }

        .kl-btn-submit {
          width: 100%;
          height: 52px;
          border-radius: 12px;
          background: #000000;
          color: #ffffff;
          font-size: 16px;
          font-weight: 700;
          border: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 8px;
          appearance: none;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        @supports (gap: 8px) { .kl-btn-submit { gap: 8px; } }
        @supports not (gap: 8px) { .kl-btn-submit > *:first-child { margin-right: 8px; } }

        @media (hover: hover) {
          .kl-btn-submit:hover:not([disabled]) {
            transform: translateY(-1px);
            -webkit-transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }
        }
        .kl-btn-submit:active:not([disabled]) {
          transform: scale(0.98);
          -webkit-transform: scale(0.98);
        }
        .kl-btn-submit[disabled] {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .kl-btn-submit:focus:not(:focus-visible) { outline: none; }
        
        .kl-spin {
          animation: kl-spin-anim 1s linear infinite;
          -webkit-animation: kl-spin-anim 1s linear infinite;
        }
        @keyframes kl-spin-anim { to { transform: rotate(360deg); } }
        @-webkit-keyframes kl-spin-anim { to { -webkit-transform: rotate(360deg); } }

        .kl-auth-footer {
          position: absolute;
          bottom: 48px;
          left: 48px;
          right: 48px;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
        }
        @supports (gap: 24px) { .kl-auth-footer { gap: 24px; } }
        @supports not (gap: 24px) { .kl-auth-footer > * { margin: 0 12px; } }
        
        .kl-shell .kl-auth-footer button {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          color: #4a4d54;
          font-weight: 400;
          line-height: 1.5;
          letter-spacing: 0;
          font-size: 13px;
          font-family: inherit;
          transition: color 0.2s;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
        }
        @media (hover: hover) { .kl-shell .kl-auth-footer button:hover { color: #111827; } }

        /* MODAL STYLES */
        .kl-modal-back {
          position: fixed;
          top: 0; right: 0; bottom: 0; left: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          opacity: 0;
          animation: kl-fade 0.2s forwards;
          -webkit-animation: kl-fade 0.2s forwards;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }
        .kl-modal {
          background: #ffffff;
          width: 100%;
          max-width: 520px;
          border-radius: 28px;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          position: relative;
          transform: scale(0.95);
          -webkit-transform: scale(0.95);
          animation: kl-pop 0.2s forwards;
          -webkit-animation: kl-pop 0.2s forwards;
          box-sizing: border-box;
        }
        @supports (max-height: 85dvh) { .kl-modal { max-height: 85dvh; } }
        
        .kl-modal__header {
          padding: 24px 24px 16px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
        }
        .kl-modal__title {
          color: #030712 !important;
          font-weight: 600 !important;
          font-size: 24px !important;
          letter-spacing: -0.02em !important;
          margin: 0;
          line-height: 1.2 !important;
        }
        .kl-modal__close {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 0;
          background: #f3f4f6;
          color: #4b5563;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
        }
        @media (hover: hover) { .kl-modal__close:hover { background: #e5e7eb; color: #111827; } }
        
        .kl-modal__body {
          padding: 24px;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
        }
        .kl-modal__body p,
        .kl-modal__intro {
          color: #374151 !important;
          font-weight: 400 !important;
          font-size: 15px !important;
          line-height: 1.6 !important;
          margin: 0 0 16px;
          letter-spacing: 0 !important;
        }
        .kl-modal__body h4 {
          color: #030712 !important;
          font-weight: 600 !important;
          font-size: 15px !important;
          margin: 0 0 4px;
          line-height: 1.4 !important;
          letter-spacing: 0 !important;
        }
        .kl-modal__section {
          margin-bottom: 24px;
        }
        .kl-modal__btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 52px;
          border-radius: 12px;
          font-size: 16px !important;
          font-weight: 600 !important;
          text-decoration: none !important;
          margin-bottom: 12px;
          transition: all 0.2s;
          -webkit-tap-highlight-color: transparent;
          box-sizing: border-box;
        }
        @supports (gap: 8px) { .kl-modal__btn { gap: 8px; } }
        @supports not (gap: 8px) { .kl-modal__btn > *:first-child { margin-right: 8px; } }
        
        @media (hover: hover) {
          .kl-modal__btn:hover {
            transform: translateY(-1px);
            -webkit-transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
        }
        .kl-modal__btn:active {
          transform: scale(0.98);
          -webkit-transform: scale(0.98);
        }
        .kl-modal__btn-primary {
          background: #000000;
          color: #ffffff !important;
        }
        .kl-modal__btn-secondary {
          background: #ffffff;
          color: #111827 !important;
          border: 1px solid #d1d5db;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }
        @media (hover: hover) { .kl-modal__btn-secondary:hover { background: #f9fafb; } }
        
        .kl-modal__muted {
          color: #6b7280 !important;
          font-size: 13px !important;
          font-weight: 400 !important;
          line-height: 1.5 !important;
          margin-top: 16px;
          margin-bottom: 0;
        }
        .kl-modal__link {
          color: #000000 !important;
          font-weight: 600 !important;
          text-decoration: underline !important;
          cursor: pointer;
          background: transparent;
          border: none;
          padding: 0;
          font-size: 13px !important;
          font-family: inherit;
        }
        .kl-contact-card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 24px;
        }
        .kl-contact-card p { margin: 0 0 6px !important; }
        .kl-contact-card p:last-child { margin: 0 !important; }
        .kl-contact-card strong {
          font-weight: 600 !important;
          color: #030712 !important;
        }
        
        @keyframes kl-fade { to { opacity: 1; } }
        @-webkit-keyframes kl-fade { to { opacity: 1; } }
        @keyframes kl-pop { to { transform: scale(1); } }
        @-webkit-keyframes kl-pop { to { -webkit-transform: scale(1); } }
        @keyframes kl-slide-up { to { transform: translateY(0); } }
        @-webkit-keyframes kl-slide-up { to { -webkit-transform: translateY(0); } }

        /* ====================================================================
           DESKTOP KEYFRAMES
           ==================================================================== */
        @keyframes kl-bloom-pc {
          0% { transform: scale(1); opacity: 0.30; }
          100% { transform: scale(1.15); opacity: 0.85; }
        }
        @-webkit-keyframes kl-bloom-pc {
          0% { -webkit-transform: scale(1); opacity: 0.30; }
          100% { -webkit-transform: scale(1.15); opacity: 0.85; }
        }
        @keyframes kl-drift-pc {
          0% { transform: translate(0, 0); opacity: 0.30; }
          100% { transform: translate(-4vw, -4vw); opacity: 0.70; }
        }
        @-webkit-keyframes kl-drift-pc {
          0% { -webkit-transform: translate(0, 0); opacity: 0.30; }
          100% { -webkit-transform: translate(-4vw, -4vw); opacity: 0.70; }
        }

        /* ====================================================================
           DESKTOP OVERRIDES (Original Keylight Theme) 
           ==================================================================== */
        @media (min-width: 740px) {
          .kl-shell { color-scheme: light; }
          .kl-brand { width: 41%; border-right: 1px solid var(--line); }
          .kl-auth { flex: 1; }
          .kl-desktop-hide { display: none !important; }

          /* Desktop Overlay */
          .kl-bg-overlay {
            display: block !important;
            background: linear-gradient(to bottom, rgba(3,7,18,0.50) 0%, rgba(3,7,18,0.22) 40%, rgba(3,7,18,0.45) 100%) !important;
          }

          /* Desktop Light Layers */
          .kl-light-warm {
            animation: kl-bloom-pc 5.5s alternate infinite ease-in-out !important;
            -webkit-animation: kl-bloom-pc 5.5s alternate infinite ease-in-out !important;
          }
          .kl-light-cool {
            animation: kl-drift-pc 9s alternate infinite ease-in-out !important;
            -webkit-animation: kl-drift-pc 9s alternate infinite ease-in-out !important;
          }

          /* Left Panel Desktop Overrides */
          .kl-shell .kl-brand-text { color: #ffffff !important; }
          .kl-shell .kl-brand-text span { color: rgba(255, 255, 255, 0.80) !important; }
          
          .kl-shell .kl-hero-h2 {
            color: #ffffff !important;
            font-weight: 600 !important;
            letter-spacing: -0.034em !important;
            text-shadow: 0 2px 18px rgba(0,0,0,0.45) !important;
          }
          .kl-shell .kl-paragraph {
            color: rgba(255, 255, 255, 0.86) !important;
            font-weight: 400 !important;
            text-shadow: 0 1px 10px rgba(0,0,0,0.45) !important;
          }
          
          /* Marquee Mask */
          .kl-marquee-wrap {
            mask-image: linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent) !important;
            -webkit-mask-image: linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent) !important;
          }

          /* Cards */
          .kl-card {
            background: rgba(8,12,28,0.62) !important;
            border: 1px solid rgba(255,255,255,0.14) !important;
            backdrop-filter: blur(14px) saturate(1) !important;
            -webkit-backdrop-filter: blur(14px) saturate(1) !important;
          }
          .kl-shell .kl-card h4 { color: #ffffff !important; font-weight: 600 !important; }
          .kl-shell .kl-card p { color: rgba(255,255,255,0.86) !important; font-weight: 400 !important; }
          .kl-card-icon {
            background: rgba(255,255,255,0.14) !important;
            color: #ffffff !important;
          }
          
          .kl-footer-block { border-top-color: rgba(255, 255, 255, 0.28) !important; }
          .kl-shell .kl-footer-block span { color: rgba(255, 255, 255, 0.80) !important; }
          .kl-shell .kl-maintained { color: rgba(255, 255, 255, 0.90) !important; }

          /* Right Panel Desktop Overrides (Keep existing) */
          .kl-shell .kl-title { color: var(--ink) !important; }
          .kl-shell .kl-sub { color: var(--muted) !important; }
          .kl-shell .kl-label { color: var(--muted) !important; }
          
          .kl-shell .kl-input {
            background: var(--paper);
            border: 1px solid var(--line);
            color: var(--ink) !important;
          }
          .kl-shell .kl-input::placeholder,
          .kl-shell .kl-input::-webkit-input-placeholder,
          .kl-shell .kl-input::-moz-placeholder { color: var(--muted) !important; }
          .kl-input-icon { color: var(--icon); }
          
          .kl-shell .kl-input:focus {
            border-color: #a3a3a3;
            box-shadow: 0 0 0 3px rgba(163, 163, 163, 0.35);
          }
          
          .kl-eye-btn { color: var(--icon); }
          
          .kl-btn-submit {
            background: var(--ink);
            color: var(--on-ink) !important;
          }
          @media (hover: hover) { .kl-btn-submit:hover:not([disabled]) { background: #111827; } }
          
          .kl-shell .kl-auth-footer button { color: var(--muted) !important; }
          @media (hover: hover) { .kl-shell .kl-auth-footer button:hover { color: var(--ink) !important; } }
        }

        /* ====================================================================
           MOBILE / RESPONSIVE
           ==================================================================== */
        @media (max-width: 739.98px) {
          .kl-shell { flex-direction: column; height: auto; }
          .kl-light { display: none; }
          
          .kl-brand-top {
            padding: 32px 24px;
            min-height: auto;
          }
          .kl-brand-top .kl-brand-content { padding: 0; }
          
          .kl-auth {
            padding: 40px 24px 60px;
            flex: none;
            border-radius: 24px 24px 0 0;
            margin-top: -20px;
            z-index: 10;
            min-height: auto;
          }
          .kl-auth-footer {
            position: static;
            margin-top: 32px;
          }
          
          .kl-brand-bottom { padding: 32px 24px; min-height: auto; }
          .kl-brand-bottom .kl-brand-content { padding: 0; }
          
          .kl-mobile-hide { display: none !important; }
        }

        @media (max-width: 639.98px) {
          .kl-modal-back { align-items: flex-end; padding: 0; }
          .kl-modal {
            max-width: 100%;
            border-radius: 28px 28px 0 0;
            transform: translateY(100%);
            -webkit-transform: translateY(100%);
            animation: kl-slide-up 0.2s forwards;
            -webkit-animation: kl-slide-up 0.2s forwards;
            padding-bottom: 28px;
            padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px));
          }
        }

        /* High Contrast mode fallback */
        @media (forced-colors: active) {
          .kl-shell .kl-input { border: 1px solid CanvasText; }
          .kl-btn-submit { border: 1px solid CanvasText; }
        }

        @media (prefers-reduced-motion: reduce) {
          .kl-modal-back, .kl-modal {
            animation: none;
            -webkit-animation: none;
            opacity: 1;
            transform: none;
            -webkit-transform: none;
          }
        }
      `}}),(0,n.jsxs)("div",{className:"kl-shell",ref:b,children:[(0,n.jsxs)("div",{className:"kl-brand kl-brand-top",children:[n.jsx("div",{className:"kl-bg-img"}),n.jsx("div",{className:"kl-bg-overlay"}),(0,n.jsxs)("div",{className:"kl-light-layer",children:[n.jsx("div",{className:"kl-light kl-light-warm"}),n.jsx("div",{className:"kl-light kl-light-cool"})]}),(0,n.jsxs)("div",{className:"kl-brand-content",children:[(0,n.jsxs)("div",{className:"kl-brand-logo",children:[n.jsx("div",{className:"kl-brand-mark",children:n.jsx("img",{src:"/images.jpg",alt:"Logo",decoding:"async",width:36,height:36})}),(0,n.jsxs)("div",{className:"kl-brand-text",children:["Bandlaguda Jagir",n.jsx("span",{children:"Under Shaik Rafeeq Sahab"})]})]}),(0,n.jsxs)("div",{children:[(0,n.jsxs)("h2",{className:"kl-hero-h2",children:[n.jsx("span",{className:"kl-line-mask",children:n.jsx("span",{className:"kl-line-in",children:"Secure Portal."})}),n.jsx("br",{}),n.jsx("span",{className:"kl-line-mask",children:n.jsx("span",{className:"kl-line-in",children:"Realtime Updates."})})]}),n.jsx("p",{className:"kl-paragraph",children:"Access the Voter ID administration dashboard. Designed to process applications swiftly and keep the constituency connected."})]}),(0,n.jsxs)("div",{className:"kl-mobile-hide",style:{marginTop:"auto"},children:[n.jsx("div",{className:"kl-marquee-wrap",children:(0,n.jsxs)("div",{className:"kl-marquee","aria-hidden":"true",children:[n.jsx(w,{}),n.jsx(w,{})]})}),(0,n.jsxs)("div",{className:"kl-footer-block",children:[n.jsx("span",{className:"kl-maintained",children:"Maintained by Tafeem"}),(0,n.jsxs)("span",{children:["\xa9 ",k," AIMIM Bandlaguda Jagir."]})]})]})]})]}),(0,n.jsxs)("div",{className:"kl-auth",children:[(0,n.jsxs)("div",{className:"kl-form-center",children:[n.jsx("h1",{className:"kl-title",children:"Welcome to Team Portal"}),n.jsx("p",{className:"kl-sub",children:"Enter your executive passkey to carry on."}),(0,n.jsxs)("form",{onSubmit:j,children:[n.jsx("label",{className:"kl-label",htmlFor:"passkey-input",children:"Executive Passkey"}),(0,n.jsxs)("div",{className:"kl-input-wrap",children:[n.jsx(nv,{className:"kl-input-icon",size:20}),n.jsx("input",{id:"passkey-input",className:"kl-input",type:l?"text":"password",placeholder:"Enter authorized passkey",value:r,onChange:e=>{a(e.target.value),h("")},required:!0,autoComplete:"current-password",autoCapitalize:"off",autoCorrect:"off",spellCheck:!1,enterKeyHint:"go"}),n.jsx("button",{className:"kl-eye-btn",type:"button",onClick:()=>d(!l),"aria-label":l?"Hide password":"Show password",children:l?n.jsx(nb,{size:20}):n.jsx(ny,{size:20})})]}),c&&(0,n.jsxs)("div",{className:"kl-error",role:"alert",children:[n.jsx(nj,{size:16})," ",c]}),n.jsx("button",{className:"kl-btn-submit",type:"submit",disabled:p,children:p?n.jsx(aF,{className:"kl-spin",size:20}):(0,n.jsxs)(n.Fragment,{children:["Access Portal ",n.jsx(nw,{size:20,strokeWidth:2.5})]})})]})]}),(0,n.jsxs)("div",{className:"kl-auth-footer",children:[n.jsx("button",{type:"button",onClick:()=>x("terms"),children:"Terms"}),n.jsx("button",{type:"button",onClick:()=>x("privacy"),children:"Privacy"}),n.jsx("button",{type:"button",onClick:()=>x("support"),children:"Support"})]})]}),(0,n.jsxs)("div",{className:"kl-brand kl-brand-bottom kl-desktop-hide",children:[n.jsx("div",{className:"kl-bg-img",style:{opacity:.2}}),n.jsx("div",{className:"kl-bg-overlay"}),(0,n.jsxs)("div",{className:"kl-brand-content",children:[n.jsx("div",{className:"kl-marquee-wrap",children:(0,n.jsxs)("div",{className:"kl-marquee","aria-hidden":"true",children:[n.jsx(w,{}),n.jsx(w,{})]})}),(0,n.jsxs)("div",{className:"kl-footer-block",children:[n.jsx("span",{className:"kl-maintained",children:"Maintained by Tafeem"}),(0,n.jsxs)("span",{children:["\xa9 ",k," AIMIM Bandlaguda Jagir."]})]})]})]})]}),g&&n.jsx("div",{className:"kl-modal-back",onClick:()=>x(null),role:"dialog","aria-modal":"true","aria-label":g,children:(0,n.jsxs)("div",{className:"kl-modal",onClick:e=>e.stopPropagation(),children:[(0,n.jsxs)("div",{className:"kl-modal__header",children:[(0,n.jsxs)("h2",{className:"kl-modal__title",children:["terms"===g&&"Terms of Use","privacy"===g&&"Privacy Policy","support"===g&&"Support"]}),n.jsx("button",{ref:y,type:"button",className:"kl-modal__close",onClick:()=>x(null),"aria-label":"Close modal",children:n.jsx(aI,{size:20})})]}),(0,n.jsxs)("div",{className:"kl-modal__body",children:["support"===g&&(0,n.jsxs)(n.Fragment,{children:[n.jsx("p",{className:"kl-modal__intro",children:"Need help with access or the portal? Contact the maintainer."}),(0,n.jsxs)("div",{className:"kl-contact-card",children:[(0,n.jsxs)("p",{children:[n.jsx("strong",{children:"Name:"})," Tafeem (Maintainer)"]}),(0,n.jsxs)("p",{children:[n.jsx("strong",{children:"Phone:"})," 7673930465"]}),(0,n.jsxs)("p",{children:[n.jsx("strong",{children:"Email:"})," esrarabdultafeem@gmail.com"]})]}),(0,n.jsxs)("a",{href:"tel:+917673930465",className:"kl-modal__btn kl-modal__btn-secondary",children:[n.jsx(aq,{size:18})," Call Tafeem"]}),(0,n.jsxs)("a",{href:"https://wa.me/917673930465?text=Assalamu%20Alaikum%20Tafeem%2C%20I%20need%20help%20with%20the%20AIMIM%20Bandlaguda%20Jagir%20Team%20Portal.",target:"_blank",rel:"noopener noreferrer",className:"kl-modal__btn kl-modal__btn-primary",children:[n.jsx(aO,{size:18})," WhatsApp"]}),(0,n.jsxs)("a",{href:"mailto:esrarabdultafeem@gmail.com?subject=Team%20Portal%20Support",className:"kl-modal__btn kl-modal__btn-secondary",children:[n.jsx(aY,{size:18})," Email"]}),n.jsx("p",{className:"kl-modal__muted",children:"Forgot your passkey? Ask your ward lead or contact Tafeem. Passkeys are never shared over email."})]}),"terms"===g&&(0,n.jsxs)(n.Fragment,{children:[n.jsx("p",{className:"kl-modal__intro",children:"AIMIM Team Portal, DEV 121 Bandlaguda Jagir. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab. Maintained by Tafeem."}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"1. Authorised use only"}),n.jsx("p",{children:"This portal is for authorised AIMIM Bandlaguda Jagir team members managing Voter ID application follow-ups. Do not use it for any other purpose."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"2. Keep your passkey private"}),n.jsx("p",{children:"Your executive passkey is personal to your team. Do not share it, post it, or let anyone outside the team use it. Log out on shared devices."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"3. Handle applicant data responsibly"}),n.jsx("p",{children:"Applicant names, phone numbers, ward details and application status must only be used to help the applicant with their Voter ID process. Do not copy, export, forward or screenshot this data for any other reason."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"4. Messaging rules"}),n.jsx("p",{children:'WhatsApp messages sent through the portal must be respectful and limited to application updates. Never message anyone marked "Do Not Contact". Mark a DM as sent only after you actually sent it.'})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"5. Accuracy"}),n.jsx("p",{children:"Select your own name when you choose your identity so that DM activity is recorded correctly. Do not mark records on behalf of someone else."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"6. Activity is recorded"}),n.jsx("p",{children:"Actions such as who marked a DM as sent and when are saved in the shared sheet for team coordination and accountability."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"7. Access and changes"}),n.jsx("p",{children:"Access can be removed or the passkey changed at any time by the leadership or maintainer. These terms may be updated, and continued use means you accept the latest version."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"8. No guarantees"}),n.jsx("p",{children:"The portal syncs from a Google Sheet and may be delayed or briefly unavailable. Always confirm important details directly with the applicant or the official Voter ID portal."})]}),(0,n.jsxs)("p",{className:"kl-modal__muted",children:["Last updated: October 2026",n.jsx("br",{}),n.jsx("button",{type:"button",className:"kl-modal__link",onClick:()=>x("support"),children:"Need help? Contact support"})]})]}),"privacy"===g&&(0,n.jsxs)(n.Fragment,{children:[n.jsx("p",{className:"kl-modal__intro",children:"How the AIMIM Bandlaguda Jagir Team Portal handles information."}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"1. What we handle"}),n.jsx("p",{children:"Voter ID application details entered by the team: applicant name, phone number, ward, form type (Form 6 / Form 8), status, application reference, assigned member, remarks and DM status."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"2. Where it is stored"}),n.jsx("p",{children:"Data is stored in the team's Google Sheet and read by the portal over a secured link. The portal does not run its own separate database."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"3. On your device"}),n.jsx("p",{children:"Your passkey is kept only in your browser session and is cleared when you log out or close the tab. Your selected team member name is remembered on your device so you do not have to choose it every time. No advertising or tracking cookies are used, and the site is hidden from search engines."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"4. How it is used"}),n.jsx("p",{children:"Only to track applications, show progress, and contact applicants about their Voter ID status through WhatsApp or phone. Phone numbers are partly masked in the records table."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"5. Sharing"}),n.jsx("p",{children:"We do not sell or share applicant data with any third party. Messages sent through WhatsApp are handled by WhatsApp under its own policy."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"6. Access control"}),n.jsx("p",{children:'Only team members with the executive passkey can view data. Applicants marked "Do Not Contact" are never messaged from the portal.'})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"7. Your rights"}),n.jsx("p",{children:"An applicant can ask the team at any time to correct or remove their details, or to stop contacting them. Contact support for this."})]}),(0,n.jsxs)("div",{className:"kl-modal__section",children:[n.jsx("h4",{children:"8. Questions"}),n.jsx("p",{children:"Reach the maintainer through the Support link: Tafeem, 7673930465, esrarabdultafeem@gmail.com."})]}),(0,n.jsxs)("p",{className:"kl-modal__muted",children:["Last updated: October 2026",n.jsx("br",{}),n.jsx("button",{type:"button",className:"kl-modal__link",onClick:()=>x("support"),children:"Need help? Contact support"})]})]})]})]})})]})}},4062:(e,t,i)=>{"use strict";function s(){return null}i.d(t,{default:()=>s}),i(7577)},7372:(e,t,i)=>{"use strict";i.r(t),i.d(t,{default:()=>u,metadata:()=>h,viewport:()=>p});var s=i(9510),r=i(2232),a=i.n(r),n=i(8711),o=i.n(n),l=i(2794),d=i.n(l);i(7272);let c=(0,i(8570).createProxy)(String.raw`E:\SIR 2026 SUNCITY\components\ServiceWorkerRegister.tsx#default`),h={title:"Bandlaguda Jagir - Voter ID Team Portal",description:"AIMIM Team Dashboard for Voter ID Application Management",manifest:"/manifest.json",robots:{index:!1,follow:!1},icons:{icon:"/images.jpg",apple:"/icons/icon-192.png"},appleWebApp:{capable:!0,title:"AIMIM Portal",statusBarStyle:"default"}},p={width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#0B4733"};function u({children:e}){return s.jsx("html",{lang:"en",className:`${a().variable} ${o().variable} ${d().variable}`,children:(0,s.jsxs)("body",{className:"min-h-screen antialiased",children:[s.jsx(c,{}),e]})})}},908:(e,t,i)=>{"use strict";i.r(t),i.d(t,{default:()=>s});let s=(0,i(8570).createProxy)(String.raw`E:\SIR 2026 SUNCITY\app\page.tsx#default`)},7272:()=>{}};var t=require("../webpack-runtime.js");t.C(e);var i=e=>t(t.s=e),s=t.X(0,[276,924],()=>i(7539));module.exports=s})();
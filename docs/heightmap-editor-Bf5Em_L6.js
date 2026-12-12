import{i as e,t}from"./rolldown-runtime-9C0vUP4u.js";import{L as n,P as r,z as i}from"./pack-generator-Cqr2yQ6c.js";import{t as a}from"./d3-drag-B27IT3DK.js";import{o}from"./d3-transition-XJOzsGm-.js";import{A as s,F as c,b as l,f as u,k as d,r as f,y as p}from"./d3-scale-CsvLxqvl.js";import{g as m}from"./color-utils-CTVC9aDx.js";import{a as h,i as g,o as _,p as v,r as y,t as b}from"./node-utils-DhWtuQhr.js";import{t as x}from"./controllers-Bt1G1WcP.js";import{T as S,g as C,k as w}from"./units-CBPffymp.js";import{o as T}from"./draw-heightmap-Nvd24Nx_.js";import{M as E,t as D}from"./layers-B8Mmwceo.js";import{t as O}from"./dialog-GHRgLD6j.js";import{C as k,D as A,n as j,r as M,w as N}from"./index-Db2ruN-Q.js";import{Ur as ee,Zt as te,ln as ne,n as P}from"./options-model-CueWZV0Q.js";import{C as re,I as ie,P as ae,c as oe,f as se,w as ce}from"./app-BSI78c6H.js";import{t as le}from"./map-restoration-BRtM2z2p.js";import{t as F}from"./heightmap-generator-DzH0oZDk.js";import{n as ue,t as de}from"./brush-circle-BNWTrHUz.js";import{t as fe}from"./temperature-generator-2n5AXFkl.js";import{i as pe}from"./viewport-CfsP9UXS.js";import{t as me}from"./services-dt_HNoQT.js";import{n as he}from"./file-name-B95gRTjS.js";import{t as ge}from"./state-B2hBYDzv.js";import{c as _e,s as ve}from"./zoom-CRr-lTZH.js";import{t as ye}from"./sortable-list-CNrf22m2.js";import{o as be,s as I,t as xe}from"./tooltips-DvZ2wGQx.js";import{_ as Se,m as Ce,p as we,x as Te}from"./notices-CIZXw_BD.js";import{t as Ee}from"./brush-utils-B5xtY9tr.js";import{n as De,r as Oe,u as ke}from"./local-db-BzaJs2nr.js";import{n as Ae}from"./logger-mqc6L8RD.js";var je=t(((e,t,n)=>{(function(){function e(e){if(e||={},this.method=e.method||2,this.colors=e.colors||256,this.initColors=e.initColors||4096,this.initDist=e.initDist||.01,this.distIncr=e.distIncr||.005,this.hueGroups=e.hueGroups||10,this.satGroups=e.satGroups||10,this.lumGroups=e.lumGroups||10,this.minHueCols=e.minHueCols||0,this.hueStats=this.minHueCols?new n(this.hueGroups,this.minHueCols):null,this.boxSize=e.boxSize||[64,64],this.boxPxls=e.boxPxls||2,this.palLocked=!1,this.dithKern=e.dithKern||null,this.dithSerp=e.dithSerp||!1,this.dithDelta=e.dithDelta||0,this.histogram={},this.idxrgb=e.palette?e.palette.slice(0):[],this.idxi32=[],this.i32idx={},this.i32rgb={},this.useCache=e.useCache!==!1,this.cacheFreq=e.cacheFreq||10,this.reIndex=e.reIndex||this.idxrgb.length==0,this.colorDist=e.colorDist==`manhattan`?p:d,this.idxrgb.length>0){var t=this;this.idxrgb.forEach(function(e,n){var r=(255<<24|e[2]<<16|e[1]<<8|e[0])>>>0;t.idxi32[n]=r,t.i32idx[r]=n,t.i32rgb[r]=e})}}e.prototype.sample=function(e,t){if(this.palLocked)throw`Cannot sample additional images, palette already assembled.`;var n=S(e,t);switch(this.method){case 1:this.colorStats1D(n.buf32);break;case 2:this.colorStats2D(n.buf32,n.width)}},e.prototype.reduce=function(e,t,n,r){if(this.palLocked||this.buildPal(),n||=this.dithKern,r=r===void 0?this.dithSerp:r,t||=1,n)var i=this.dither(e,n,r);else for(var a=S(e).buf32,o=a.length,i=new Uint32Array(o),s=0;s<o;s++){var c=a[s];i[s]=this.nearestColor(c)}if(t==1)return new Uint8Array(i.buffer);if(t==2){for(var l=[],o=i.length,s=0;s<o;s++){var c=i[s];l[s]=this.i32idx[c]}return l}},e.prototype.dither=function(e,t,n){var r={FloydSteinberg:[[7/16,1,0],[3/16,-1,1],[5/16,0,1],[1/16,1,1]],FalseFloydSteinberg:[[3/8,1,0],[3/8,0,1],[.25,1,1]],Stucki:[[8/42,1,0],[4/42,2,0],[2/42,-2,1],[4/42,-1,1],[8/42,0,1],[4/42,1,1],[2/42,2,1],[1/42,-2,2],[2/42,-1,2],[4/42,0,2],[2/42,1,2],[1/42,2,2]],Atkinson:[[1/8,1,0],[1/8,2,0],[1/8,-1,1],[1/8,0,1],[1/8,1,1],[1/8,0,2]],Jarvis:[[7/48,1,0],[5/48,2,0],[3/48,-2,1],[5/48,-1,1],[7/48,0,1],[5/48,1,1],[3/48,2,1],[1/48,-2,2],[3/48,-1,2],[5/48,0,2],[3/48,1,2],[1/48,2,2]],Burkes:[[.25,1,0],[.125,2,0],[2/32,-2,1],[.125,-1,1],[.25,0,1],[.125,1,1],[2/32,2,1]],Sierra:[[5/32,1,0],[3/32,2,0],[2/32,-2,1],[.125,-1,1],[5/32,0,1],[.125,1,1],[2/32,2,1],[2/32,-1,2],[3/32,0,2],[2/32,1,2]],TwoSierra:[[.25,1,0],[3/16,2,0],[1/16,-2,1],[.125,-1,1],[3/16,0,1],[.125,1,1],[1/16,2,1]],SierraLite:[[.5,1,0],[.25,-1,1],[.25,0,1]]};if(!t||!r[t])throw`Unknown dithering kernel: `+t;var i=r[t],a=S(e),o=a.buf32,s=a.width,c=a.height;o.length;for(var l=n?-1:1,u=0;u<c;u++){n&&(l*=-1);for(var d=u*s,f=l==1?0:s-1,p=l==1?s:0;f!==p;f+=l){var m=d+f,h=o[m],g=h&255,_=(h&65280)>>8,v=(h&0xff0000)>>16,y=this.nearestColor(h),b=y&255,x=(y&65280)>>8,C=(y&0xff0000)>>16;if(o[m]=255<<24|C<<16|x<<8|b,!(this.dithDelta&&this.colorDist([g,_,v],[b,x,C])<this.dithDelta))for(var w=g-b,T=_-x,E=v-C,D=l==1?0:i.length-1,O=l==1?i.length:0;D!==O;D+=l){var k=i[D][1]*l,A=i[D][2],j=A*s;if(k+f>=0&&k+f<s&&A+u>=0&&A+u<c){var M=i[D][0],N=m+(j+k),ee=o[N]&255,te=(o[N]&65280)>>8,ne=(o[N]&0xff0000)>>16,P=Math.max(0,Math.min(255,ee+w*M)),re=Math.max(0,Math.min(255,te+T*M));o[N]=255<<24|Math.max(0,Math.min(255,ne+E*M))<<16|re<<8|P}}}}return o},e.prototype.buildPal=function(e){if(!(this.palLocked||this.idxrgb.length>0&&this.idxrgb.length<=this.colors)){var t=this.histogram,n=T(t,!0);if(n.length==0)throw`Nothing has been sampled, palette cannot be built.`;switch(this.method){case 1:for(var r=this.initColors,i=t[n[r-1]],a=n.slice(0,r),o=r,s=n.length;o<s&&t[n[o]]==i;)a.push(n[o++]);this.hueStats&&this.hueStats.inject(a);break;case 2:var a=n}a=a.map(function(e){return+e}),this.reducePal(a),!e&&this.reIndex&&this.sortPal(),this.useCache&&this.cacheHistogram(a),this.palLocked=!0}},e.prototype.palette=function(e,t){return this.buildPal(t),e?this.idxrgb:new Uint8Array(new Uint32Array(this.idxi32).buffer)},e.prototype.prunePal=function(e){for(var t,n=0;n<this.idxrgb.length;n++)e[n]||(t=this.idxi32[n],this.idxrgb[n]=null,this.idxi32[n]=null,delete this.i32idx[t]);if(this.reIndex){for(var r=[],i=[],a={},n=0,o=0;n<this.idxrgb.length;n++)this.idxrgb[n]&&(t=this.idxi32[n],r[o]=this.idxrgb[n],a[t]=o,i[o]=t,o++);this.idxrgb=r,this.idxi32=i,this.i32idx=a}},e.prototype.reducePal=function(e){if(this.idxrgb.length>this.colors){for(var t=e.length,n={},r=0,i,a=!1,o=0;o<t;o++)r==this.colors&&!a&&(this.prunePal(n),a=!0),i=this.nearestIndex(e[o]),r<this.colors&&!n[i]&&(n[i]=!0,r++);a||=(this.prunePal(n),!0)}else{var s=e.map(function(e){return[e&255,(e&65280)>>8,(e&0xff0000)>>16]}),t=s.length,c=t,l=this.initDist;if(c>this.colors){for(;c>this.colors;){for(var u=[],o=0;o<t;o++){var d=s[o];if(e[o],d)for(var f=o+1;f<t;f++){var p=s[f],m=e[f];if(p){var h=this.colorDist(d,p);h<l&&(u.push([f,p,m,h]),delete s[f],c--)}}}l+=c>this.colors*3?this.initDist:this.distIncr}if(c<this.colors){y.call(u,function(e,t){return t[3]-e[3]});for(var g=0;c<this.colors;)s[u[g][0]]=u[g][1],c++,g++}}for(var t=s.length,o=0;o<t;o++)s[o]&&(this.idxrgb.push(s[o]),this.idxi32.push(e[o]),this.i32idx[e[o]]=this.idxi32.length-1,this.i32rgb[e[o]]=s[o])}},e.prototype.colorStats1D=function(e){for(var t=this.histogram,n,r=e.length,i=0;i<r;i++)n=e[i],(n&0xff000000)>>24&&(this.hueStats&&this.hueStats.check(n),n in t?t[n]++:t[n]=1)},e.prototype.colorStats2D=function(e,t){var n=this.boxSize[0],r=this.boxSize[1],i=n*r,a=C(t,e.length/t,n,r),o=this.histogram,s=this;a.forEach(function(n){var r=Math.max(Math.round(n.w*n.h/i)*s.boxPxls,2),a={},c;w(n,t,function(t){c=e[t],(c&0xff000000)>>24&&(s.hueStats&&s.hueStats.check(c),c in o?o[c]++:c in a?++a[c]>=r&&(o[c]=a[c]):a[c]=1)})}),this.hueStats&&this.hueStats.inject(o)},e.prototype.sortPal=function(){var e=this;this.idxi32.sort(function(t,n){var r=e.i32idx[t],i=e.i32idx[n],a=e.idxrgb[r],o=e.idxrgb[i],s=m(a[0],a[1],a[2]),c=m(o[0],o[1],o[2]),l=a[0]==a[1]&&a[1]==a[2]?-1:h(s.h,e.hueGroups),u=(o[0]==o[1]&&o[1]==o[2]?-1:h(c.h,e.hueGroups))-l;if(u)return-u;var d=_(+c.l.toFixed(2))-_(+s.l.toFixed(2));if(d)return-d;var f=g(+c.s.toFixed(2))-g(+s.s.toFixed(2));if(f)return-f}),this.idxi32.forEach(function(t,n){e.idxrgb[n]=e.i32rgb[t],e.i32idx[t]=n})},e.prototype.nearestColor=function(e){var t=this.nearestIndex(e);return t===null?0:this.idxi32[t]},e.prototype.nearestIndex=function(e){if(!((e&0xff000000)>>24))return null;if(this.useCache&&``+e in this.i32idx)return this.i32idx[e];for(var t=1e3,n,r=[e&255,(e&65280)>>8,(e&0xff0000)>>16],i=this.idxrgb.length,a=0;a<i;a++)if(this.idxrgb[a]){var o=this.colorDist(r,this.idxrgb[a]);o<t&&(t=o,n=a)}return n},e.prototype.cacheHistogram=function(e){for(var t=0,n=e[t];t<e.length&&this.histogram[n]>=this.cacheFreq;n=e[t++])this.i32idx[n]=this.nearestIndex(n)};function n(e,t){this.numGroups=e,this.minCols=t,this.stats={};for(var n=-1;n<e;n++)this.stats[n]={num:0,cols:[]};this.groupsFull=0}n.prototype.check=function(e){this.groupsFull==this.numGroups+1&&(this.check=function(){});var t=e&255,n=(e&65280)>>8,r=(e&0xff0000)>>16,i=t==n&&n==r?-1:h(m(t,n,r).h,this.numGroups),a=this.stats[i],o=this.minCols;a.num++,a.num>o||(a.num==o&&this.groupsFull++,a.num<=o&&this.stats[i].cols.push(e))},n.prototype.inject=function(e){for(var t=-1;t<this.numGroups;t++)if(this.stats[t].num<=this.minCols)switch(v(e)){case`Array`:this.stats[t].cols.forEach(function(t){e.indexOf(t)==-1&&e.push(t)});break;case`Object`:this.stats[t].cols.forEach(function(t){e[t]?e[t]++:e[t]=1})}};var r=.2126,i=.7152,a=.0722;function o(e,t,n){return Math.sqrt(r*e*e+i*t*t+a*n*n)}var s=255,c=255,l=255,u=Math.sqrt(r*s*s+i*c*c+a*l*l);function d(e,t){var n=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2];return Math.sqrt(r*n*n+i*o*o+a*s*s)/u}var f=r*s+i*c+a*l;function p(e,t){var n=Math.abs(t[0]-e[0]),o=Math.abs(t[1]-e[1]),s=Math.abs(t[2]-e[2]);return(r*n+i*o+a*s)/f}function m(e,t,n){var r,i,a,s,c,l;if(e/=255,t/=255,n/=255,r=Math.max(e,t,n),i=Math.min(e,t,n),c=(r+i)/2,r==i)a=s=0;else{switch(l=r-i,s=c>.5?l/(2-r-i):l/(r+i),r){case e:a=(t-n)/l+(t<n?6:0);break;case t:a=(n-e)/l+2;break;case n:a=(e-t)/l+4}a/=6}return{h:a,s,l:o(e,t,n)}}function h(e,t){var n=1/t,r=n/2;if(e>=1-r||e<=r)return 0;for(var i=1;i<t;i++){var a=i*n;if(e>=a-r&&e<=a+r)return i}}function g(e){return e}function _(e){return e}function v(e){return Object.prototype.toString.call(e).slice(8,-1)}var y=x()?Array.prototype.sort:b;function b(e){var t=v(this[0]);if(t==`Number`||t==`String`){for(var n={},r=this.length,i,a=0;a<r;a++)i=this[a],n[i]||n[i]===0||(n[i]=a);return this.sort(function(t,r){return e(t,r)||n[t]-n[r]})}var n=this.map(function(e){return e});return this.sort(function(t,r){return e(t,r)||n.indexOf(t)-n.indexOf(r)})}function x(){var e=`abcdefghijklmnopqrstuvwxyz`;return e.split(``).sort(function(t,n){return~~(e.indexOf(n)/2.3)-~~(e.indexOf(t)/2.3)}).join(``)==`xyzvwtursopqmnklhijfgdeabc`}function S(e,t){var n,r,i,a,o,s;switch(v(e)){case`HTMLImageElement`:n=document.createElement(`canvas`),n.width=e.naturalWidth,n.height=e.naturalHeight,r=n.getContext(`2d`),r.drawImage(e,0,0);case`Canvas`:case`HTMLCanvasElement`:n||=e,r||=n.getContext(`2d`);case`CanvasRenderingContext2D`:r||=e,n||=r.canvas,i=r.getImageData(0,0,n.width,n.height);case`ImageData`:i||=e,t=i.width,a=v(i.data)==`CanvasPixelArray`?new Uint8Array(i.data):i.data;case`Array`:case`CanvasPixelArray`:a||=new Uint8Array(e);case`Uint8Array`:case`Uint8ClampedArray`:a||=e,o=new Uint32Array(a.buffer);case`Uint32Array`:o||=e,a||=new Uint8Array(o.buffer),t||=o.length,s=o.length/t}return{can:n,ctx:r,imgd:i,buf8:a,buf32:o,width:t,height:s}}function C(e,t,n,r){~~(e/n);var i=e%n;~~(t/r);for(var a=t%r,o=e-i,s=t-a,c=[],l=0;l<t;l+=r)for(var u=0;u<e;u+=n)c.push({x:u,y:l,w:u==o?i:n,h:l==s?a:r});return c}function w(e,t,n){var r=e,i=r.y*t+r.x,a=(r.y+r.h-1)*t+(r.x+r.w-1),o=0,s=t-r.w+1,c=i;do n.call(this,c),c+=++o%r.w==0?s:1;while(c<=a)}function T(e,t){var n=[];for(var r in e)n.push(r);return y.call(n,function(n,r){return t?e[r]-e[n]:e[n]-e[r]})}this.RgbQuant=e,t!==void 0&&t.exports&&(t.exports=e)}).call(n)})),Me=e(n()),Ne=e(je()),Pe=`http://www.w3.org/2000/svg`,L=`cellSelection`,Fe=`
  #cellSelection { pointer-events: none; }
  #cellSelection .ants, #cellSelection .halo { fill: none; stroke-width: 1.5px; vector-effect: non-scaling-stroke; }
  #cellSelection .halo { stroke: #fff; }
  #cellSelection .ants { stroke: #000; stroke-dasharray: 4 4; animation: cell-selection-ants 0.5s linear infinite; }
  #cellSelection .hole { fill: #000; fill-opacity: 0.3; }
  @keyframes cell-selection-ants { to { stroke-dashoffset: -8; } }
`;function Ie(){let e=document.getElementById(L);if(e)return e;b(L,Fe);let t=document.createElementNS(Pe,`g`);return t.id=L,D.get(`debug`).find()?.appendChild(t),t}function R(e,t){let n=document.createElementNS(Pe,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n}function Le(e){let t=document.createDocumentFragment();return t.append(R(`path`,{class:`halo`,d:e}),R(`path`,{class:`ants`,d:e})),t}function Re(e){let t=new Set(e),{v:n}=grid.cells,{p:r,c:i}=grid.vertices,a=[];for(let o of e){let e=n[o];for(let n=0;n<e.length;n++){let s=e[n],c=e[(n+1)%e.length],l=i[s].find(e=>e!==o&&i[c].includes(e));l!==void 0&&t.has(l)||a.push(`M${r[s]}L${r[c]}`)}}return a.join(``)}function ze(e){let t=Ie();t&&(t.replaceChildren(),e.length&&t.append(Le(Re(e))))}function Be(e){let t=Ie();t&&t.replaceChildren(Le(`M${e.join(`L`)}Z`))}function Ve(e,t,n){let r=Ie();if(!r)return;if(r.replaceChildren(),n){let t=R(`g`,{class:`hole`});for(let n of e)t.append(R(`polygon`,{points:String(w.getPolygon(n))}));r.append(t)}let i=R(`g`,{id:`cellSelectionFloat`});for(let n of e)i.append(R(`polygon`,{points:String(w.getPolygon(n)),fill:t(n)}));i.append(Le(Re(e))),r.append(i)}function He(e,t){document.getElementById(`cellSelectionFloat`)?.setAttribute(`transform`,`translate(${e} ${t})`)}function Ue(){document.getElementById(L)?.remove()}var We=4;function Ge(e,t,n,r,{feather:i,copy:a}){let o=Float32Array.from(e);a||Ke(o,e,t,n);let s=new Uint8Array(e.length),c=[],l=new Uint8Array(e.length);for(let t=0;t<n.length;t++){let i=r[t];i<0||(s[i]=1,c.push(i),l[i]=e[n[t]])}let u=qe(s,c,t,i),d=new Uint8Array(e.length);for(let t=0;t<e.length;t++)s[t]?u[t]?d[t]=Math.round(o[t]+(l[t]-o[t])*u[t]/(i+1)):d[t]=l[t]:d[t]=Math.round(o[t]);return d}function Ke(e,t,n,r){let i=new Uint8Array(e.length);for(let e=0;e<r.length;e++)i[r[e]]=1;let a=e=>i[e]===0||i[e]===3,o=[];for(let e=0;e<r.length;e++)n[r[e]].some(a)&&(i[r[e]]=2,o.push(r[e]));let s=[],c=(t,r)=>{let i=0,a=0;for(let o of n[t])r(o)&&(i+=e[o],a++);return a?i/a:e[t]};for(;o.length;){let t=o.map(e=>c(e,a)),r=[];o.forEach((n,r)=>{e[n]=t[r],i[n]=3,s.push(n)});for(let e of o)for(let t of n[e])i[t]===1&&(i[t]=2,r.push(t));o=r}if(s.length<r.length){let n=100;for(let e=0;e<r.length;e++)n=Math.min(n,t[r[e]]);for(let t=0;t<r.length;t++)i[r[t]]===1&&(e[r[t]]=n)}let l=()=>!0;for(let t=0;t<We;t++)for(let t of s)e[t]=c(t,l)}function qe(e,t,n,r){let i=new Uint8Array(e.length);if(!r)return i;let a=t.filter(t=>n[t].some(t=>!e[t]));for(let t=1;t<=r&&a.length;t++){for(let e of a)i[e]=t;let r=[];for(let o of a)for(let a of n[o])e[a]&&!i[a]&&(i[a]=t+1,r.push(a));a=r}for(let e of a)i[e]=0;return i}var Je={rows:0,x:0,y:0},z=null,B=new Set,Ye=null,V=!1,H=!1,Xe=!1,U=null;function Ze(e){Qe(),Ye=e,Xe=!1,U=new AbortController;let{signal:t}=U,n=h(`viewbox`);n&&(n.style.cursor=`crosshair`,v(`#viewbox`).call(a().on(`start`,et)),n.addEventListener(`mousemove`,$e,{signal:t}),document.addEventListener(`keydown`,st,{signal:t,capture:!0}),document.addEventListener(`keyup`,ct,{signal:t,capture:!0}))}function Qe(){U?.abort(),U=null,Ye=null,W()}function W(){z=null,B=new Set,V=!1,Ue()}function $e(e){if(V||!B.size)return;let t=e.currentTarget,[n,r]=_(e,t);t.style.cursor=B.has(w.findCell(n,r))?`move`:`crosshair`}function et(e){let[t,n]=_(e,this),{shiftKey:r,altKey:i}=e.sourceEvent;V=!0,H=!1,B.has(w.findCell(t,n))?rt(this,e,[t,n],i):tt(this,e,[t,n],r)}function tt(e,t,n,r){let i=[n],a=(grid.spacing/2)**2,o=([e,t],[n,r])=>[[e,t],[n,t],[n,r],[e,r]];t.on(`drag`,t=>{if(H)return;let s=_(t,e);if(!r)i[1]=s;else{let[e,t]=i[i.length-1];if((s[0]-e)**2+(s[1]-t)**2<a)return;i.push(s)}Be(r?i:o(n,s))}),t.on(`end`,()=>{if(V=!1,H)return;let e=r?i:i.length>1?o(n,i[1]):[],t=e.length>2?nt(e,!r):[];if(!t.length){W();return}let a=grid.cells.h.slice();z={base:a,sources:t,shift:Je,copy:!1,written:a},B=new Set(t),ze(t)})}function nt(e,t){let[n,i,a,o]=[1/0,-1/0,1/0,-1/0];for(let[t,r]of e)n=Math.min(n,t),i=Math.max(i,t),a=Math.min(a,r),o=Math.max(o,r);let s=[];return grid.points.forEach((c,l)=>{let[u,d]=c;u<n||u>i||d<a||d>o||(t||r(e,c))&&s.push(l)}),s}function rt(e,t,[n,r],a){if(!z)return;(a||!ot(grid.cells.h,z.written))&&it(a);let o=z,s=o.shift,c=s;Ve([...B],e=>T.getColor(grid.cells.h[e]),!a),t.on(`drag`,t=>{if(H)return;let[a,o]=_(t,e);c=i.snapShift(s.x+a-n,s.y+o-r,grid),He(c.x-s.x,c.y-s.y)}),t.on(`end`,()=>{V=!1,H||z!==o||c.rows===s.rows&&c.x===s.x?ze([...B]):at(o,c)})}function it(e){let t=grid.cells.h.slice();z={base:t,sources:[...B],shift:Je,copy:e,written:t}}function at(e,t){let n=e.sources.map(e=>i.shiftSlot(e,t,grid)),r=h(`heightmapMoveFeather`)?.valueAsNumber??0,a=t.rows===0&&t.x===0?e.base.slice():Ge(e.base,grid.cells.c,e.sources,n,{feather:r,copy:e.copy});e.shift=t,Ye?.(a),e.written=grid.cells.h.slice();let o=n.filter(e=>e>=0);o.length?(B=new Set(o),ze(o)):W()}function ot(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function st(e){e.key===`Escape`&&(V||z)&&(V?(H=!0,V=!1,ze([...B])):W(),Xe=!0,e.preventDefault(),e.stopImmediatePropagation())}function ct(e){e.key===`Escape`&&Xe&&(Xe=!1,e.stopImmediatePropagation())}var lt={start:Ze,stop:Qe,clear:W},G=`imagePlacement`,[ut,dt]=[10,400],ft=320,pt=`
  #${G} > div { width: auto; }
  #${G} canvas { display: block; width: 100%; cursor: grab; touch-action: none; }
  #${G} canvas:active { cursor: grabbing; }
  #${G} .controls { display: flex; align-items: center; gap: .4em; margin-top: .5em; }
  #${G} .controls slider-input { flex: 1; min-width: 0; }
  #${G} .controls input[type=range] { flex: 1; min-width: 0; }
  #${G} .controls input[type=number] { width: 4em; }
`;function mt(e){let{width:t,height:n}=options.map.graph,r={fit:`contain`,zoom:100,x:0,y:0};g(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${G}" class="dialog">
      <style>${pt}</style>
      <canvas data-tip="${M(`Drag to pan, scroll to zoom. Black area becomes ocean`)}"></canvas>
      <div class="controls" data-tip="${M(`Set how the image fits the map`)}">
        <span>${M(`Fit`)}</span>
        <select class="fit">
          <option value="contain">${M(`Whole image`)}</option>
          <option value="cover">${M(`Fill map`)}</option>
          <option value="stretch">${M(`Stretch`)}</option>
        </select>
        <button type="button" class="center" data-tip="${M(`Center the image`)}">${M(`Center`)}</button>
      </div>
      <div class="controls" data-tip="${M(`Scale the image, in percent`)}">
        <span>${M(`Zoom`)}</span>
        <slider-input min="${ut}" max="${dt}" value="100"></slider-input>
      </div>
    </div>`);let i=g(G),a=i.querySelector(`canvas`);a.width=ft,a.height=Math.round(ft*n/t);let o=i.querySelector(`.fit`),s=i.querySelector(`slider-input`),c=()=>{s.value=String(Math.round(r.zoom)),ht(a,e,r)};c();let l=e=>{r.zoom=Math.min(dt,Math.max(ut,e)),c()};return o.addEventListener(`change`,()=>{r.fit=o.value,c()}),i.querySelector(`.center`).addEventListener(`click`,()=>{r.x=r.y=0,c()}),s.addEventListener(`input`,e=>{e.target===s&&s.valueAsNumber&&l(s.valueAsNumber)}),a.addEventListener(`wheel`,e=>{e.preventDefault(),l(r.zoom*1.1**-Math.sign(e.deltaY))}),a.addEventListener(`pointerdown`,e=>{a.setPointerCapture(e.pointerId);let t={x:e.clientX,y:e.clientY},n=e=>{let{width:n,height:i}=a.getBoundingClientRect();r.x+=(e.clientX-t.x)/n,r.y+=(e.clientY-t.y)/i,t={x:e.clientX,y:e.clientY},c()},i=()=>{a.removeEventListener(`pointermove`,n),a.removeEventListener(`pointerup`,i),a.removeEventListener(`pointercancel`,i)};a.addEventListener(`pointermove`,n),a.addEventListener(`pointerup`,i),a.addEventListener(`pointercancel`,i)}),new Promise(i=>{let a=null;O.open(G,{title:M(`Place image`),width:`22em`,modal:!0,position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{O.destroy(G),i(a)},buttons:[{label:M(`Apply`),onClick:()=>{a=document.createElement(`canvas`),a.width=t,a.height=n,ht(a,e,r),O.close(G)}},{label:M(`Cancel`),onClick:()=>O.close(G)}]})})}function ht(e,t,{fit:n,zoom:r,x:i,y:a}){let{width:o,height:s}=e,c=(n===`contain`?Math.min:Math.max)(o/t.width,s/t.height),l=(n===`stretch`?o:t.width*c)*(r/100),u=(n===`stretch`?s:t.height*c)*(r/100),d=e.getContext(`2d`);d.fillStyle=`#000`,d.fillRect(0,0,o,s),d.drawImage(t,(o-l)/2+i*o,(s-u)/2+a*s,l,u)}var gt=[{stroke:`#888`,width:.4,opacity:.8},{stroke:`#444`,width:.5,opacity:.8},{stroke:`#3d9df0`,width:.8,opacity:1},{stroke:`#1a6fd6`,width:1,opacity:1},{stroke:`#0a49ad`,width:1.2,opacity:1}],_t=2,vt=14,yt=.5;function bt(e){let{cells:t,points:n,spacing:r}=grid,i=e?w.findDeepDepressionLakes(t,options.generation.lakeElevationLimit):[],a=Uint8Array.from(t.h);for(let e of i)for(let t of e)a[t]=19;let{target:o,flux:s,depth:c,river:l}=wt({...t,h:a},xt(a)),u=r/vt,d=r*.25,f=A(r*.35,2),p=gt.map(()=>[]),m=[],g=e=>{let t=Math.floor(Math.log2(s[e]/30)/2)+_t;return N(t,0,l[e]?gt.length-1:1)},_=e=>A(Math.min(.5+e/30,1),2);for(let e of t.i){if(c[e]>=yt&&m.push(`<polygon points="${w.getPolygon(e)}" fill-opacity="${_(c[e])}"/>`),o[e]===-1)continue;let[t,r]=n[e],[i,a]=n[o[e]],s=i-t,l=a-r,u=Math.hypot(s,l)||1,f=s/u,h=l/u,[v,y]=[t+f*u*.15,r+h*u*.15],[b,x]=[t+f*u*.7,r+h*u*.7],[S,C]=[b-d*(f*.87-h*.5),x-d*(h*.87+f*.5)],[T,E]=[b-d*(f*.87+h*.5),x-d*(h*.87-f*.5)];p[g(e)].push(`M${A(v,1)},${A(y,1)}L${A(b,1)},${A(x,1)}M${A(S,1)},${A(C,1)}L${A(b,1)},${A(x,1)}L${A(T,1)},${A(E,1)}`)}let v=p.map((e,t)=>{if(!e.length)return``;let{stroke:n,width:r,opacity:i}=gt[t],a=`stroke="${n}" stroke-width="${A(r*u,2)}" opacity="${i}"`;return`<path d="${e.join(``)}" ${a}/>`}),b=i.flat().map(e=>`<polygon points="${w.getPolygon(e)}"/>`),x=()=>{let e=h(`drainage`);if(e)return e;let t=y(`g`,`drainage`,{"pointer-events":`none`});return D.get(`debug`).find()?.append(t),t};x().innerHTML=`
    <pattern id="drainageHatch" width="${f}" height="${f}" patternUnits="userSpaceOnUse">
      <path d="M0,${f}L${f},0" stroke="#333" stroke-width="${A(.5*u,2)}"/>
    </pattern>
    <pattern id="drainageLakeHatch" width="${f}" height="${f}" patternUnits="userSpaceOnUse">
      <path d="M0,0L${f},${f}" stroke="#1a5fc8" stroke-width="${A(.8*u,2)}"/>
    </pattern>
    <g fill="url(#drainageHatch)" stroke="#000" stroke-width="${A(.3*u,2)}">${m.join(``)}</g>
    <g fill="url(#drainageLakeHatch)" stroke="#1a5fc8" stroke-width="${A(.5*u,2)}">${b.join(``)}</g>
    <g fill="none">${v.join(``)}</g>`}var xt=e=>E.compute(e,fe.compute(e));function St(){h(`drainage`)?.remove()}var Ct=1e-4;function wt(e,t){let{c:n,b:r,h:i}=e,a=e.i.length,o=new Float64Array(a),s=new Uint8Array(a),c=new ne;for(let e=0;e<a;e++)i[e]>=20&&!r[e]||(o[e]=i[e],s[e]=1,c.push(e,i[e]));for(;c.length;){let e=c.pop();for(let t of n[e])s[t]||(s[t]=1,o[t]=Math.max(i[t],o[e]+Ct),c.push(t,o[t]))}let l=new Int32Array(a).fill(-1),u=new Float32Array(a),d=new Float32Array(a),f=[];for(let e=0;e<a;e++)if(!(i[e]<20||r[e])){f.push(e),d[e]=o[e]-i[e];for(let t of n[e])o[t]<o[l[e]===-1?e:l[e]]&&(l[e]=t)}let p=(w.getCellsDesired()/1e4)**.25;f.sort((e,t)=>o[t]-o[e]);for(let e of f)u[e]=Math.floor(u[e]+t[e]/p),l[e]!==-1&&(u[l[e]]+=u[e]);let m=new Uint8Array(a);for(let e of f)u[e]<30||l[e]===-1||(i[l[e]]>=20&&(m[e]=1),m[l[e]]=1);return{target:l,flux:u,depth:d,river:m}}var Tt=f(m),Et=`heightmapEditor`,Dt=[`renderOcean`,`showDrainage`,`allowErosion`],Ot=100,K,q=Object.assign([],{n:0}),kt=null,At=null,jt=null;function J(e){K=ge.get(Et,`filters`,()=>({cellType:`all`})),[`all`,`land`,`water`].includes(K.cellType)||(K.cellType=`all`),ge.set(Et,`filters`,K);let{mode:t,tool:n}=e||{};F.clearData(),Xt(),v(`#viewbox`).selectAll(`#heights`).remove(),v(`#viewbox`).insert(`g`,()=>D.get(`heightmap`).getEl()).attr(`id`,`heights`),t?zt(t,n):Rt(n)}Ft();function Mt(){O.destroy(`templateEditor`);let e=`<div id="templateEditor" class="dialog stable">
      <style>
        #templateEditor > div {
          margin: 1px 0;
        }
        #templateEditor #templateTools {
          display: inline-block;
          margin-bottom: -0.3em;
        }
        #templateEditor #templateTools > button {
          width: 1.8em;
          height: 1.6em;
          margin: 1px;
          padding: 0.1em 0.5em;
          float: left;
          font-size: 1.2em;
          font-family: var(--monospace);
        }
        #templateEditor #templateBody > div {
          border: 1px solid #a3a3a3;
          border-radius: 1px;
          background-image: linear-gradient(to right, #ffffff 0%, #fafafa 51%, #ebebeb 100%);
          margin: 1px 1px;
          padding: 0.1em 0.2em;
          height: 1.2em;
        }
        #templateEditor #templateBody > div:hover {
          border-color: #808080;
          background-image: linear-gradient(to right, #fcfcfc 0%, #ededed 51%, #dedede 100%);
        }
        #templateEditor #templateBody > div > div {
          display: inline-block;
        }
        #templateEditor #templateBody > div > span {
          float: right;
          margin-inline: 1px;
        }
        #templateEditor #templateBody > div > i {
          float: right;
        }
        #templateEditor #templateBody input,
        #templateEditor #templateBody select {
          width: 4.5em;
          height: 1em;
          border: 0;
          background-color: #ffffff95;
          color: #05044d;
          font-style: italic;
          font-family: var(--monospace);
        }
        #templateEditor #templateBody select {
          width: 8em;
          height: 1.4em;
          cursor: pointer;
          font-size: 0.9em;
        }
        #templateEditor #templateBody .icon-resize-vertical {
          cursor: row-resize;
          font-size: 0.9em;
          color: #555555;
          margin: 1px 1px;
          touch-action: none; /* a drag, not a scroll */
        }
        #templateEditor #templateBody .icon-check-empty,
        #templateEditor #templateBody .icon-check {
          width: 1.1em;
          cursor: pointer;
          color: #575957;
          font-size: 0.9em;
        }
      </style>
      <div id="templateTop">
        <i>${M(`Select template`)}: </i>
        <select id="templateSelect" style="width: 16em" data-prev="templateCustom" data-tip="${M(`Select base template`)}">
          <option value="custom" selected>${M(`Custom`)}</option>
          <option value="volcano">${M(`Volcano`)}</option>
          <option value="highIsland">${M(`High Island`)}</option>
          <option value="lowIsland">${M(`Low Island`)}</option>
          <option value="continents">${M(`Continents`)}</option>
          <option value="archipelago">${M(`Archipelago`)}</option>
          <option value="atoll">${M(`Atoll`)}</option>
          <option value="mediterranean">${M(`Mediterranean`)}</option>
          <option value="peninsula">${M(`Peninsula`)}</option>
          <option value="pangea">${M(`Pangea`)}</option>
          <option value="isthmus">${M(`Isthmus`)}</option>
          <option value="shattered">${M(`Shattered`)}</option>
          <option value="taklamakan">${M(`Taklamakan`)}</option>
          <option value="oldWorld">${M(`Old World`)}</option>
          <option value="fractious">${M(`Fractious`)}</option>
        </select>
      </div>
      <div id="templateTools">
        <button data-type="Hill" data-tip="${M(`Hill: small blob`)}">H</button>
        <button data-type="Pit" data-tip="${M(`Pit: round depression`)}">P</button>
        <button data-type="Range" data-tip="${M(`Range: elongated elevation`)}">R</button>
        <button data-type="Trough" data-tip="${M(`Trough: elongated depression`)}">T</button>
        <button data-type="Strait" data-tip="${M(`Strait: centered vertical or horizontal depression`)}">S</button>
        <button data-type="Mask" data-tip="${M(`Mask: lower cells near edges or in map center`)}">M</button>
        <button data-type="Invert" data-tip="${M(`Invert heightmap along the axes`)}">I</button>
        <button data-type="Add" data-tip="${M(`Add or subtract value from all heights in range`)}">+</button>
        <button data-type="Multiply" data-tip="${M(`Multiply all heights in range by factor`)}">*</button>
        <button
          data-type="Smooth"
          data-tip="${M(`Smooth the map replacing cell heights by an average values of its neighbors`)}"
        >
          ~
        </button>
      </div>
      <div id="templateBody" data-changed="0" class="table" style="padding: 2px 0">
        <div data-type="Hill">
          <div class="icon-check" data-tip="${M(`Click to skip the step`)}"></div>
          <div style="width: 4em">${M(`Hill`)}</div>
          <i class="icon-trash-empty pointer" data-tip="${M(`Remove`)}"></i>
          <i class="icon-resize-vertical" data-tip="${M(`Drag to reorder`)}"></i>
          <span
            >y:<input class="templateY" data-tip="${M(`Y axis position in percentage (minY-maxY or Y)`)}" value="47-53"
          /></span>
          <span
            >x:<input class="templateX" data-tip="${M(`X axis position in percentage (minX-maxX or X)`)}" value="65-75"
          /></span>
          <span
            >h:<input
              class="templateHeight"
              data-tip="${M(`Blob maximum height, use hyphen to get a random number in range`)}"
              value="90-100"
          /></span>
          <span
            >n:<input
              class="templateCount"
              data-tip="${M(`Blobs to add, use hyphen to get a random number in range`)}"
              value="1"
          /></span>
        </div>
      </div>
      <div id="templateBottom">
        <button id="templateRun" data-tip="${M(`Execute the template`)}" class="icon-play-circled2"></button>
        <button id="templateUndo" data-tip="${M(`Undo the latest action`)}" class="icon-ccw" disabled></button>
        <button id="templateRedo" data-tip="${M(`Redo the action`)}" class="icon-cw" disabled></button>
        <button id="templateSave" data-tip="${M(`Download the template as a text file`)}" class="icon-download"></button>
        <button id="templateLoad" data-tip="${M(`Open previously downloaded template`)}" class="icon-upload"></button>
        <button
          id="templateCA"
          data-tip="${M(`Find or share custom template on Cartography Assets portal`)}"
          class="icon-drafting-compass"
        ></button>
        <button
          id="templateTutorial"
          data-tip="${M(`Open Template Editor Tutorial`)}"
          class="icon-info"
        ></button>
        <label
          data-tip="${M(`Enter seed for template to generate the same heightmap each time`)}"
        >
          ${M(`Seed`)}: <input id="templateSeed" value="" type="number" min="1" max="999999999" step="1" style="width: 8em" />
        </label>
      </div>
    </div>`;g(`dialogs`).insertAdjacentHTML(`beforeend`,e);let t=g(`templateBody`);ye(t,{items:`div`,handle:`.icon-resize-vertical`}),t.addEventListener(`click`,e=>{let n=e.target;n.classList.contains(`icon-check`)?(n.classList.remove(`icon-check`),n.classList.add(`icon-check-empty`),n.parentElement.style.opacity=`0.5`,t.dataset.changed=`1`):n.classList.contains(`icon-check-empty`)?(n.classList.add(`icon-check`),n.classList.remove(`icon-check-empty`),n.parentElement.style.opacity=`1`):n.classList.contains(`icon-trash-empty`)&&n.parentElement.remove()}),g(`templateEditor`).addEventListener(`keypress`,e=>{e.key===`Enter`&&(e.preventDefault(),Tn())}),g(`templateTools`).addEventListener(`click`,vn),g(`templateSelect`).addEventListener(`change`,Cn),g(`templateRun`).addEventListener(`click`,Tn),g(`templateCA`).addEventListener(`click`,()=>Ce(`https://cartographyassets.com/asset-category/specific-assets/azgaars-generator/templates`)),g(`templateTutorial`).addEventListener(`click`,()=>Se(`Heightmap-template-editor`)),g(`templateUndo`).addEventListener(`click`,()=>$(q.n-1)),g(`templateRedo`).addEventListener(`click`,()=>$(q.n+1)),g(`templateSave`).addEventListener(`click`,En),g(`templateLoad`).addEventListener(`click`,Dn)}function Nt(){O.destroy(`imageConverter`);let e=`<div id="imageConverter" class="dialog stable">
      <style>
        #heights .selectedCell {
          stroke-width: 1;
          stroke: #da3126;
        }
        #imageConverter .color-div {
          width: 3em;
          height: 1.5em;
          border: 1px #999 solid;
          cursor: pointer;
        }
        #imageConverter .color-div:hover {
          border-color: red;
        }
        #imageConverter #colorsSelect div {
          height: 1.7em;
          display: inline-block;
          cursor: pointer;
        }
        #imageConverter .hoveredColor {
          box-shadow: 0 0 1px 1px #717171;
        }
        #imageConverter .selectedColor {
          outline: 2px solid #f87b66;
        }
        #imageConverter .colorsContainer {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.2em 0.3em;
        }
      </style>
      <div id="convertImageButtons">
        <button id="convertImageLoad" data-tip="${M(`Load image to convert`)}" class="icon-upload"></button>
        <button
          id="convertAutoLum"
          data-tip="${M(`Auto-assign colors based on liminosity (good for monochrome images)`)}"
          class="icon-adjust"
        ></button>
        <button
          id="convertAutoHue"
          data-tip="${M(`Auto-assign colors based on hue (good for colored images)`)}"
          class="icon-paint-roller"
        ></button>
        <button
          id="convertAutoFMG"
          data-tip="${M(`Auto-assign colors using generator scheme (for exported colored heightmaps)`)}"
          class="icon-layer-group"
        ></button>
        <button id="convertColorsButton" data-tip="${M(`Set maximum number of colors`)}" class="icon-signal"></button>
        <input id="convertColors" value="100" style="display: none" />
        <button
          id="convertCancel"
          data-tip="${M(`Cancel the conversion. Previous heightmap will be restored`)}"
          class="icon-cancel"
        ></button>
      </div>
      <div data-tip="${M(`Set opacity of the loaded image`)}" style="padding-top: 0.4em">
        <i>${M(`Overlay opacity`)}:</i><br />
        <input id="convertOverlay" type="range" min="0" max="1" step=".01" value="0" style="width: 12.6em" />
        <input id="convertOverlayNumber" type="number" min="0" max="1" step=".01" value="0" style="width: 4.2em" />
      </div>
      <div data-tip="${M(`Select a color to assign a height value`)}" id="colorsSelect" style="display: none">
        <i>${M(`Set height`)}: </i>
        <span id="colorsSelectValue"></span>
        <span>(<span id="colorsSelectFriendly">0</span>)</span><br />
        <div id="imageConverterPalette"></div>
      </div>
      <div data-tip="${M(`Select a color to re-assign the height value`)}" id="colorsAssigned" style="display: none">
        <i>${M(`Assigned colors`)} (<span id="colorsAssignedNumber"></span>):</i>
        <div id="colorsAssignedContainer" class="colorsContainer"></div>
      </div>
      <div data-tip="${M(`Select a color to assign a height value`)}" id="colorsUnassigned" style="display: none">
        <i>${M(`Unassigned colors`)} (<span id="colorsUnassignedNumber"></span>):</i>
        <div id="colorsUnassignedContainer" class="colorsContainer"></div>
      </div>
      <button
        id="convertComplete"
        data-tip="${j(M(`Complete the conversion`),M(`All unassigned colors will be considered as ocean`))}"
        style="margin: 0.4em 0"
        class="glow"
      >
        ${M(`Complete the conversion`)}
      </button>
    </div>`;g(`dialogs`).insertAdjacentHTML(`beforeend`,e),v(`#imageConverterPalette`).selectAll(`div`).data(c(101)).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>Tt(1-(e<20?e-5:e)/100)).style(`width`,e=>e<40||e>68?`.2em`:`.1em`).on(`touchmove mousemove`,Mn).on(`click`,Ln),g(`convertImageLoad`).addEventListener(`click`,kn),g(`convertAutoLum`).addEventListener(`click`,()=>Rn(`lum`)),g(`convertAutoHue`).addEventListener(`click`,()=>Rn(`hue`)),g(`convertAutoFMG`).addEventListener(`click`,()=>Rn(`scheme`)),g(`convertColorsButton`).addEventListener(`click`,zn),g(`convertComplete`).addEventListener(`click`,Vn),g(`convertCancel`).addEventListener(`click`,Hn),g(`convertOverlay`).addEventListener(`input`,function(){Bn(+this.value)}),g(`convertOverlayNumber`).addEventListener(`input`,function(){Bn(+this.value)})}var Pt=[];function Ft(){g(`paintBrushes`).addEventListener(`click`,Zt),g(`applyTemplate`).addEventListener(`click`,gn),g(`convertImage`).addEventListener(`click`,An),g(`heightmapPreview`).addEventListener(`click`,Gn),g(`heightmap3DView`).addEventListener(`click`,oe),g(`finalizeHeightmap`).addEventListener(`click`,Y);for(let e of Dt)g(e).addEventListener(`change`,function(){P.set(t=>t.app.heightmapEditor[e]=this.checked),e===`renderOcean`&&Z(),e!==`renderOcean`&&It()})}function It(){options.app.heightmapEditor.showDrainage?Lt():St()}function Lt(){options.app.mode===`heightmap`&&options.app.heightmapEditor.showDrainage&&bt(g(`heightmapEditMode`).innerHTML!==`keep`&&options.app.heightmapEditor.allowErosion)}function Rt(e){O.message({title:M(`Edit Heightmap`),message:`${M(`Heightmap is a core element on which all other data (rivers, burgs, states etc) is based. So the best edit approach is to erase the secondary data and let the system automatically regenerate it on edit completion.`)}
    <p>${M(`Erase mode also allows you Convert an Image into a heightmap or use Template Editor.`)}</p>
    <p>${M(`You can keep the data, but you won't be able to change the coastline.`)}</p>
    <p>${M(`Try risk mode to change the coastline and keep the data. The data will be restored as much as possible, but it can cause unpredictable errors.`)}</p>
    <p>${M(`Please {{- save}} before editing the heightmap!`,{save:`<span id="modeDialogSave" style="cursor: pointer; text-decoration: underline">${M(`save the map`)}</span>`})}</p>
    <p style="margin-bottom: 0">${M(`Check out {{- wiki}} for guidance.`,{wiki:we(`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Heightmap-customization`,M(`wiki`))})}</p>`,width:`28em`,buttons:[{label:M(`Erase`),onClick:()=>zt(`erase`,e)},{label:M(`Keep`),onClick:()=>zt(`keep`,e)},{label:M(`Risk`),onClick:()=>zt(`risk`,e)},{label:M(`Cancel`)}]}),g(`modeDialogSave`).addEventListener(`click`,()=>me.Save.toMachine())}function zt(e,t){Pt=D.state.active,D.set([]),options.app.mode=`heightmap`,O.closeAll(),I(M(`Heightmap edit mode is active. Click on “Exit Customization” to finalize the heightmap`),!0),g(`options`).querySelectorAll(`.tabcontent`).forEach(e=>{e.style.display=`none`}),g(`options`).querySelector(`.tab > .active`).classList.remove(`active`),g(`heightmapMenu`).style.display=`block`,g(`toolsTab`).classList.add(`active`),g(`heightmapEditMode`).innerHTML=e;for(let e of Dt)g(e).checked=options.app.heightmapEditor[e];if(e===`erase`)ae(),K.cellType=`all`;else if(e===`keep`)D.get(`landmass`).getEl().replaceChildren(),K.cellType=`land`;else if(e===`risk`){At=grid.cells.h.slice(),v(`#deftemp`).selectAll(`#land, #water`).selectAll(`path`).remove(),v(`#deftemp`).select(`#featurePaths`).selectAll(`path`).remove();for(let[e,t,n]of[[`coastline`,`use`],[`lakes`,`path`],[`ocean`,`path`,`oceanLayers`]])for(let r of Array.from(D.get(e).find(document,n)?.querySelectorAll(t)??[]))r.remove();K.cellType=`all`}let n=h(`cellTypeFilter`);n&&(n.value=K.cellType),ge.set(Et,`filters`,K),g(`applyTemplate`).style.display=e===`erase`?`inline-block`:`none`,g(`convertImage`).style.display=e===`erase`?`inline-block`:`none`,g(`allowErosionBox`).style.display=e===`keep`?`none`:`inline-block`;let r=g(`heightmapFinalize`);if(sessionStorage.getItem(`noExitButtonAnimation`))r.style.display=`block`;else{sessionStorage.setItem(`noExitButtonAnimation`,`true`),r.style.opacity=`0`;let e=12*g(`uiSize`).value*11;r.style.right=`${(pe.width-e)/2}px`,r.style.bottom=`${pe.height/2}px`,r.style.transform=`scale(2)`,r.style.display=`block`,v(`#heightmapFinalize`).transition().duration(1e3).style(`opacity`,1).transition().duration(2e3).ease(o).style(`right`,`10px`).style(`bottom`,`10px`).style(`transform`,`scale(1)`)}let i=g(`layersPreset`);i.value=`heightmap`,i.disabled=!0,Z(),Lt(),v(`#viewbox`).on(`touchmove mousemove`,Bt),v(`#map`).on(`dblclick.zoom`,null),t===`templateEditor`?gn():t===`imageConverter`?An():Zt()}function Bt(e){let[t,n]=_(e,this),r=w.findCell(t,n);g(`heightmapInfoX`).innerHTML=String(A(t)),g(`heightmapInfoY`).innerHTML=String(A(n)),g(`heightmapInfoCell`).innerHTML=String(r),g(`heightmapInfoHeight`).innerHTML=`${grid.cells.h[r]} (${Vt(grid.cells.h[r])})`,g(`tooltip`).dataset.main&&be();let i=h(`brushesButtons`)?.querySelector(`button.pressed`);i&&(i.id===`brushLine`?v(D.get(`debug`).find()).select(`line`).attr(`x2`,t).attr(`y2`,n):i.id===`brushFill`||i.id===`brushMove`?ue():de(t,n,g(`heightmapBrushRadius`).valueAsNumber))}function Vt(e){return`${A(S(e)*C())} ${options.map.units.height.unit}`}async function Y(){if(v(`#viewbox`).select(`#heights`).selectAll(`*`).size()<200){I(M(`Insufficient land area. There should be at least 200 land cells!`),!1,`error`);return}q=Object.assign([],{n:0}),Jt(!0,!0),F.clearData(),options.app.mode=null,g(`heightmapMenu`).style.display=`none`,g(`options`).querySelector(`.tab > button.active`).id===`toolsTab`&&(g(`toolsContent`).style.display=`block`),g(`layersPreset`).disabled=!1,g(`heightmapFinalize`).style.display=`none`,O.closeAll(),se(),xe(),_e(),h(`preview`)?.remove(),h(`canvas3d`)&&x.View3d.enterStandard();let e=g(`heightmapEditMode`).innerHTML,t=!1;try{e===`erase`?(await Ht(),t=!0):e===`keep`?Ut():e===`risk`&&Wt()}catch(t){Ae.error(t);let n=M(`Failed to apply the edited heightmap: {{error}}`,{error:t.message});I(e===`risk`?j(n,M(`The map is unchanged`)):n,!1,`error`,6e3)}At=null,v(`#viewbox`).selectAll(`#heights`).remove(),St(),D.draw(`ocean`,`landmass`,`lakes`,`coastline`),D.set(Pt),t&&ce()}async function Ht(){pack.cultures=[],pack.burgs=[],pack.states=[],pack.provinces=[],pack.religions=[],pack.relief=[];let e=options.app.heightmapEditor.allowErosion;await ie.run({erosion:e})}function Ut(){for(let e of pack.cells.i)pack.cells.h[e]=grid.cells.h[pack.cells.g[e]]}function Wt(){let e=grid.cells.h;grid.cells.h=At,le.applyHeights(e,{erosion:options.app.heightmapEditor.allowErosion}),re(),v(D.get(`ice`).find()).selectAll(`*`).remove()}function X(){let e=Te(q),t=grid.cells.h.reduce((t,n,r)=>n===e[r]?t:t+1,0);if(I(M(`Cells changed: {{cells}}`,{cells:t})),!t)return;let n=h(`cellTypeFilter`)?.value??K.cellType;if(n===`land`)for(let t of grid.cells.i)(e[t]<20||grid.cells.h[t]<20)&&(grid.cells.h[t]=e[t]);if(n===`water`)for(let t of grid.cells.i)(e[t]>=20||grid.cells.h[t]>=20)&&(grid.cells.h[t]=e[t]);Z(),Q()}var Gt=e=>T.getColor(e);function Z(){let e=Array.from(grid.cells.i),t=options.app.heightmapEditor.renderOcean?e:e.filter(e=>grid.cells.h[e]>=20);v(`#viewbox`).select(`#heights`).selectAll(`polygon`).data(t).join(`polygon`).attr(`points`,e=>String(w.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>Gt(grid.cells.h[e]))}function Kt(e){let t=options.app.heightmapEditor.renderOcean;e.forEach(e=>{let n=v(`#viewbox`).select(`#heights`).select(`#cell${e}`);!t&&grid.cells.h[e]<20?n.remove():(n.size()||(n=v(`#viewbox`).select(`#heights`).append(`polygon`).attr(`points`,String(w.getPolygon(e))).attr(`id`,`cell${e}`)),n.attr(`fill`,Gt(grid.cells.h[e])))})}function qt(){let e=grid.cells.h.reduce((e,t)=>t>=20?e+1:e,0);g(`landmassCounter`).textContent=`${e} (${A(e/grid.cells.i.length*100)}%)`,g(`landmassAverage`).textContent=String(A(s(grid.cells.h)??0))}function Jt(e,t){let n=(n,r)=>{let i=h(n);i&&(i.disabled=e);let a=h(r);a&&(a.disabled=t)};n(`undo`,`redo`),n(`templateUndo`,`templateRedo`)}function Q(e){let t=q.n;if(q=Object.assign(q.slice(0,t),{n:t+1}),q[t]=grid.cells.h.slice(),q.length>Ot){let e=q.length-Ot;q.splice(0,e),q.n-=e}Jt(q.n<=1,!0),e||(qt(),Yt())}function Yt(){h(`preview`)&&Kn(),h(`canvas3d`)&&x.View3d.redraw(),Lt()}function $(e){q.n=e,Jt(q.n<=1,q.n>=q.length),q[q.n-1]!==void 0&&(grid.cells.h=q[q.n-1].slice(),lt.clear(),Z(),qt(),Yt())}function Xt(){q=Object.assign([],{n:0}),Jt(!0,!0),Q()}function Zt(){h(`brushesPanel`)||(Qt(),O.open(`brushesPanel`,{title:M(`Paint Brushes`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:$t}))}function Qt(){O.destroy(`brushesPanel`);let e=`<button id="brushMove" data-tip="${M(`Move: select an area, then drag it to a new place. Shift + drag selects with a lasso, Alt + drag moves a copy`)}">
        <svg viewBox="0 0 100 100" height="1em" width="1.6em">
          <path d="M8 8 h54 v54 h-54z" fill="none" stroke="#000" stroke-width="6" stroke-dasharray="12 8" />
          <path d="M40 40 L92 92 M92 92 h-24 M92 92 v-24" fill="none" stroke="#000" stroke-width="7" />
        </svg>
      </button>`,t=`<div id="brushesPanel" class="dialog stable">
    <style>
      #brushesPanel > div {
        margin: 2px 0;
      }
      /* the line tool's line and end point on the map */
      line#brushCircle {
        stroke: #373737;
        stroke-width: 1.5px;
        stroke-dasharray: 7;
        stroke-linecap: butt;
        fill: none;
      }
      .lineCircle {
        r: calc(6 * var(--px));
        stroke-width: calc(2 * var(--px));
      }
      #brushesPanel #brushesButtons > button {
        padding: 0.3em;
      }
      #brushesPanel #brushesButtons svg {
        pointer-events: none;
      }
      #brushesPanel #rescaleLower,
      #brushesPanel #rescaleHigher,
      #brushesPanel #rescaleModifier {
        width: 3.7em;
      }
    </style>
    <div id="brushesButtons" style="display: inline-block">
      <button id="brushRaise" data-tip="${M(`Raise brush: increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,39 h60 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushElevate" data-tip="${M(`Elevate brush: drag to gradually increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 q30,-35 60,0 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLower" data-tip="${M(`Lower brush: drag to decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,78 h60" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDepress" data-tip="${M(`Depress brush: drag to gradually decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,63 q30,35 60,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushAlign" data-tip="${M(`Align brush: drag to set height of cells in radius to height of the cell at mousepoint`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 h56 m0,20 h-56" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushSmooth" data-tip="${M(`Smooth brush: drag to level height of cells in radius to height of adjacent cells`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,60 q15,-15 30,0 q15,15 35,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDisrupt" data-tip="${M(`Disrupt brush: drag to randomize height of cells in radius based on Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,63 l15,-13 15,20 15,-20 15,19 15,-14" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushFill" data-tip="${M(`Fill: click enclosed water or same-height land area to create a cone blob`)}">
        <svg viewBox="20 10 60 60" height="1em" width="1.6em">
          <path d="M30,70 h40 M30,70 q0,-20 20,-20 q20,0 20,20" fill="none" stroke="#000" stroke-width="5" />
          <path d="M50,20 v25 M50,20 l-10,8 M50,20 l10,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLine" data-tip="${M(`Line: select two points to change heights along the line`)}">
        <svg viewBox="0 -5 100 100" height="1em" width="1.6em">
          <path d="M0 90 L100 10" fill="none" stroke="#000" stroke-width="7"></path>
        </svg>
      </button>
      ${e}
    </div>
    <div id="brushesSliders" style="display: none">
      <div data-tip="${j(M(`Change brush size`),M(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapBrushRadius" data-brush-size min="1" max="100" value="25">
          <div style="width: 3.5em">${M(`Radius`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${M(`Change brush power`)}">
        <slider-input id="heightmapBrushPower" data-brush-size min="1" max="10" value="5">
          <div style="width: 3.5em">${M(`Power`)}:</div>
        </slider-input>
      </div>
    </div>
    <div id="lineSlider" style="display: none">
      <div data-tip="${j(M(`Change tool power`),M(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapLinePower" data-brush-size min="-100" max="100" value="30">
          <div style="width: 5.5em">${M(`Power`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${M(`Change line randomness. Zero makes the line as straight as possible`)}">
        <slider-input id="heightmapLineRandomness" min="0" max="100" value="30">
          <div style="width: 5.5em">${M(`Randomness`)}:</div>
        </slider-input>
      </div>
    </div>
    <div id="moveSlider" style="display: none">
      <div data-tip="${M(`Rings of cells along the moved area's edge that blend into the ground under them. Zero pastes a hard edge`)}">
        <slider-input id="heightmapMoveFeather" min="0" max="5" value="1">
          <div style="width: 3.5em">${M(`Feather`)}:</div>
        </slider-input>
      </div>
    </div>
    <div data-tip="${M(`Restrict brush to specific cell types`)}" style="margin-bottom: 0.6em">
      <label for="cellTypeFilter"><i>${M(`Cells to change`)}:</i></label>
      <select id="cellTypeFilter">
        <option value="all" ${K.cellType===`all`?`selected`:``}>${M(`all cells`)}</option>
        <option value="land" ${K.cellType===`land`?`selected`:``}>${M(`only land cells`)}</option>
        <option value="water" ${K.cellType===`water`?`selected`:``}>${M(`only water cells`)}</option>
      </select>
    </div>
    <div id="modifyButtons">
      <button id="undo" data-tip="${M(`Undo the latest action (Ctrl + Z)`)}" class="icon-ccw" disabled></button>
      <button id="redo" data-tip="${M(`Redo the action (Ctrl + Y)`)}" class="icon-cw" disabled></button>
      <button id="rescaleShow" data-tip="${M(`Show`)}" class="icon-exchange"></button>
      <button id="rescaleCondShow" data-tip="${M(`Rescaler: change height if condition is fulfilled`)}" class="icon-if"></button>
      <button id="smoothHeights" data-tip="${M(`Smooth all heights a bit`)}" class="icon-smooth"></button>
      <button id="disruptHeights" data-tip="${M(`Disrupt (randomize) heights a bit`)}" class="icon-disrupt"></button>
      <button id="brushClear" data-tip="${M(`Set height for all cells to 0 (erase the map)`)}" class="icon-eraser"></button>
    </div>
    <div id="rescaleSection" style="display: none">
      <button id="rescaleHide" data-tip="${M(`Hide`)}" class="icon-exchange"></button>
      <input id="rescaler" data-tip="${M(`Change height for all cells`)}" type="range" min="-10" max="10" step="1" value="0" />
    </div>
    <div
      id="rescaleCondSection"
      data-tip="${M(`If height is greater or equal to X and less or equal to Y, then perform an operation Z with operand V`)}"
      style="display: none"
    >
      <button id="rescaleCondHide" data-tip="${M(`Hide`)}" class="icon-if"></button>
      <label>h ≥</label>
      <input id="rescaleLower" value="20" type="number" min="0" max="100" />
      <label>≤</label>
      <input id="rescaleHigher" value="100" type="number" min="1" max="100" />
      <label>⇒</label>
      <select id="conditionSign">
        <option value="multiply" selected>×</option>
        <option value="divide">÷</option>
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="exponent">^</option>
      </select>
      <input id="rescaleModifier" type="number" value="0.9" min="0" max="1.5" step="0.01" />
      <button id="rescaleExecute" data-tip="${M(`Click to perform an operation`)}" class="icon-play-circled2"></button>
    </div>
  </div>`;g(`dialogs`).insertAdjacentHTML(`beforeend`,t),en()}function $t(){tn(),O.destroy(`brushesPanel`)}function en(){g(`brushesButtons`).addEventListener(`click`,nn),g(`cellTypeFilter`).addEventListener(`change`,un),g(`undo`).addEventListener(`click`,()=>$(q.n-1)),g(`redo`).addEventListener(`click`,()=>$(q.n+1)),g(`rescaleShow`).addEventListener(`click`,()=>{g(`modifyButtons`).style.display=`none`,g(`rescaleSection`).style.display=`block`}),g(`rescaleHide`).addEventListener(`click`,()=>{g(`modifyButtons`).style.display=`block`,g(`rescaleSection`).style.display=`none`}),g(`rescaler`).addEventListener(`change`,e=>dn(e.target.valueAsNumber)),g(`rescaleCondShow`).addEventListener(`click`,()=>{g(`modifyButtons`).style.display=`none`,g(`rescaleCondSection`).style.display=`block`}),g(`rescaleCondHide`).addEventListener(`click`,()=>{g(`modifyButtons`).style.display=`block`,g(`rescaleCondSection`).style.display=`none`}),g(`rescaleExecute`).addEventListener(`click`,fn),g(`smoothHeights`).addEventListener(`click`,pn),g(`disruptHeights`).addEventListener(`click`,mn),g(`brushClear`).addEventListener(`click`,hn)}function tn(){let e=document.querySelector(`#brushesButtons > button.pressed`);e&&e.classList.remove(`pressed`),se(),v(`#map`).on(`dblclick.zoom`,null),v(`#viewbox`).on(`touchmove mousemove`,Bt),v(D.get(`debug`).find()).selectAll(`#brushCircle, .lineCircle`).remove(),ue(),lt.stop(),g(`brushesSliders`).style.display=`none`,g(`lineSlider`).style.display=`none`,g(`moveSlider`).style.display=`none`}function nn(e){let t=e.target.closest(`#brushesButtons > button`);if(!t)return;if(t.classList.contains(`pressed`)){tn();return}tn(),t.classList.add(`pressed`);let n=g(`heightmapBrushRadius`).parentElement;n&&(n.style.display=t.id===`brushFill`?`none`:``),t.id===`brushLine`?(g(`lineSlider`).style.display=`block`,v(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,rn)):t.id===`brushMove`?(g(`moveSlider`).style.display=`block`,lt.start(e=>{grid.cells.h=e,X()})):t.id===`brushFill`?(g(`brushesSliders`).style.display=`block`,v(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,an)):(g(`brushesSliders`).style.display=`block`,v(`#viewbox`).style(`cursor`,`crosshair`).call(a().on(`start`,cn)))}function rn(e){let[t,n]=_(e,this),r=w.findCell(t,n),i=v(D.get(`debug`).find()).selectAll(`.lineCircle`);if(!i.size()){v(D.get(`debug`).find()).append(`line`).attr(`id`,`brushCircle`).attr(`x1`,t).attr(`y1`,n).attr(`x2`,t).attr(`y2`,n),v(D.get(`debug`).find()).append(`circle`).attr(`data-cell`,r).attr(`class`,`lineCircle`).attr(`cx`,t).attr(`cy`,n).attr(`fill`,`yellow`).attr(`stroke`,`#333`);return}let a=+i.attr(`data-cell`);v(D.get(`debug`).find()).selectAll(`*`).remove();let o=g(`heightmapLinePower`).valueAsNumber;if(o===0){I(M(`Power should not be zero`),!1,`error`);return}let s=g(`heightmapLineRandomness`).valueAsNumber/200,c=grid.cells.h,l=o>0?F.addRange.bind(F):F.addTrough.bind(F);F.setGraph(grid),l(`1`,String(Math.abs(o)),``,``,a,r,s);let u=F.getHeights(),d=g(`cellTypeFilter`).value,f=[];for(let e=0;e<c.length;e++)u[e]!==c[e]&&(d===`land`&&c[e]<20||d===`water`&&c[e]>=20||(c[e]=u[e],f.push(e)));Kt(f),Q()}function an(e){let[t,n]=_(e,this),r=w.findCell(t,n),i=grid.cells.h[r],a=i<20,o=g(`cellTypeFilter`).value;if(o===`water`){I(M(`Fill brush is not available with 'only water cells' filter`),!1,`error`);return}if(o===`land`&&a){I(M(`Land filter is active, water areas cannot be filled`),!1,`error`);return}let{selection:s,reachedBorder:c}=on(r,a,i);if(s.length<3){I(M(`No enclosed area found to fill`),!1,`error`);return}if(a&&c){I(M(`Selected water area is open to map border and is not enclosed`),!1,`error`);return}let l=sn(s,a,i);l.length&&(Kt(l),X())}function on(e,t,n){let{h:r,c:i,i:a}=grid.cells,o=new Uint8Array(a.length),s=[e],c=[],l=!1;for(;s.length;){let e=s.pop();o[e]||(o[e]=1,(t?r[e]<20:r[e]===n)&&(c.push(e),grid.cells.b[e]&&(l=!0),i[e].forEach(e=>{o[e]||s.push(e)})))}return{selection:c,reachedBorder:l}}function sn(e,t,n){let r=g(`heightmapBrushPower`).valueAsNumber*10,{h:i,c:a,i:o}=grid.cells,s=new Uint8Array(o.length),c=new Uint16Array(o.length),l=[];e.forEach(e=>{s[e]=1});let u=[],f=0;for(e.forEach(e=>{a[e].some(e=>!s[e])&&(s[e]=2,u.push(e))});f<u.length;){let e=u[f++],t=c[e]+1;a[e].forEach(e=>{s[e]===1&&(s[e]=2,c[e]=t,u.push(e))})}let p=d(e,e=>c[e])||0,m=t?20:n;return e.forEach(e=>{let t=p?c[e]/p:1,n=Math.max(1,Math.round(r*t)),a=N(m+n,0,100);a!==i[e]&&(i[e]=a,l.push(e))}),l}function cn(e){let t=g(`heightmapBrushRadius`).valueAsNumber,[n,r]=_(e,this),i=w.findCell(n,r),a=Ee(t/2,(e,n)=>{let r=w.findAll(e,n,t),a=r,o=g(`cellTypeFilter`).value;o===`land`?a=r.filter(e=>grid.cells.h[e]>=20):o===`water`&&(a=r.filter(e=>grid.cells.h[e]<20)),a?.length&&ln(a,i)});a.moveTo(n,r),e.on(`drag`,e=>{let[n,r]=_(e,this);de(n,r,t),a.moveTo(n,r)}),e.on(`end`,X)}function ln(e,t){let n=g(`heightmapBrushPower`).valueAsNumber,r=u(n,1),i=g(`cellTypeFilter`).value===`land`,a=g(`cellTypeFilter`).value===`water`,o=e=>N(e,i?20:0,a?19:100),c=grid.cells.h,l=document.querySelector(`#brushesButtons > button.pressed`).id;l===`brushRaise`?e.forEach(e=>{c[e]=!a&&c[e]<20?20:o(c[e]+n)}):l===`brushElevate`?e.forEach((t,n)=>{c[t]=o(c[t]+r(n/Math.max(e.length-1,1)))}):l===`brushLower`?e.forEach(e=>{c[e]=o(c[e]-n)}):l===`brushDepress`?e.forEach((t,n)=>{c[t]=o(c[t]-r(n/Math.max(e.length-1,1)))}):l===`brushAlign`?e.forEach(e=>{c[e]=o(c[t])}):l===`brushSmooth`?e.forEach(e=>{c[e]=A(((s(grid.cells.c[e].filter(e=>i?c[e]>=20:!a||c[e]<20).map(e=>c[e]))??0)+c[e]*(10-n)+.6)/(11-n),1)}):l===`brushDisrupt`&&e.forEach(e=>{c[e]=c[e]<15?c[e]:o(c[e]+n/1.6-Math.random()*n)}),Kt(e)}function un(){let e=g(`cellTypeFilter`);e.value===`land`&&g(`heightmapEditMode`).innerHTML===`keep`&&(I(M(`You cannot change the coastline in 'Keep' edit mode`),!1,`error`),e.value=`all`),K.cellType=e.value,ge.set(Et,`filters`,K)}function dn(e){let t=g(`cellTypeFilter`).value===`land`,n=g(`cellTypeFilter`).value===`water`;grid.cells.h=grid.cells.h.map(r=>{if(t&&(r<20||r+e<20)||n&&r>=20)return r;let i=k(r+e);return n?Math.min(i,19):i}),X(),g(`rescaler`).value=`0`}function fn(){let e=`${g(`rescaleLower`).value}-${g(`rescaleHigher`).value}`,t=g(`conditionSign`).value,n=g(`rescaleModifier`).valueAsNumber;Number.isNaN(n)?I(M(`Operand should be a number`),!1,`error`):(t===`add`||t===`subtract`)&&!Number.isInteger(n)?I(M(`Operand should be an integer`),!1,`error`):(F.setGraph(grid),t===`multiply`?F.modify(e,0,n,0):t===`divide`?F.modify(e,0,1/n,0):t===`add`?F.modify(e,n,1,0):t===`subtract`?F.modify(e,-1*n,1,0):t===`exponent`&&F.modify(e,0,1,n),grid.cells.h=F.getHeights(),X())}function pn(){F.setGraph(grid),F.smooth(4,1.5),grid.cells.h=F.getHeights(),X()}function mn(){grid.cells.h=grid.cells.h.map(e=>e<15?e:k(e+2.5-Math.random()*4)),X()}function hn(){let e=g(`cellTypeFilter`).value;e===`land`?I(M(`Not allowed when 'only land cells' filter is set`),!1,`error`):e===`water`?I(M(`Not allowed when 'only water cells' filter is set`),!1,`error`):grid.cells.h.some(e=>e)?(grid.cells.h=new Uint8Array(grid.cells.i.length),v(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),Q()):I(M(`Heightmap is already cleared, please do not click twice if not required`),!1,`error`)}function gn(){h(`templateEditor`)||(Mt(),O.open(`templateEditor`,{title:M(`Template Editor`),width:`fit-content`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:_n}))}function _n(){O.destroy(`templateEditor`)}function vn(e){let t=e.target;if(t.tagName!==`BUTTON`)return;let n=t.dataset.type;g(`templateBody`).dataset.changed=`1`,yn(n)}function yn(e,t,n,r,i){let a=g(`templateBody`);a.insertAdjacentHTML(`beforeend`,xn(e,t,n,r,i));let o=a.querySelector(`div:last-child > span > .templateDist`);if(o&&o.addEventListener(`change`,Sn),n&&o&&o.tagName===`SELECT`){for(let e of Array.from(o.options))e.value===n&&(o.value=n);if(o.value!==n){let e=document.createElement(`option`);e.value=e.innerHTML=n,o.add(e),o.value=n}}}var bn={Hill:M(`Hill`),Pit:M(`Pit`),Range:M(`Range`),Trough:M(`Trough`),Strait:M(`Strait`),Mask:M(`Mask`),Invert:M(`Invert`),Add:M(`Add`),Multiply:M(`Multiply`),Smooth:M(`Smooth`)};function xn(e,t,n,r,i){let a=`<i class="icon-trash-empty pointer" data-tip="${M(`Remove`)}"></i>`,o=`<div class="icon-check" data-tip="${M(`Click to skip the step`)}"></div>`,s=`<i class="icon-resize-vertical" data-tip="${M(`Drag to reorder`)}"></i>`,c=`<div data-type="${e}">${o}<div style="width:4em">${bn[e]??e}</div>${a}${s}`,l=`<span>y:
      <input class="templateY" data-tip="${M(`Placement range percentage along Y axis (minY-maxY)`)}" value=${i||`20-80`} />
    </span>`,u=`<span>x:
      <input class="templateX" data-tip="${M(`Placement range percentage along X axis (minX-maxX)`)}" value=${r||`15-85`} />
    </span>`,d=`<span>h:
      <input class="templateHeight" data-tip="${M(`Blob maximum height, use hyphen to get a random number in range`)}" value=${n||`40-50`} />
    </span>`,f=`<span>n:
      <input class="templateCount" data-tip="${M(`Blobs to add, use hyphen to get a random number in range`)}" value=${t||`1-2`} />
    </span>`;return e===`Hill`||e===`Pit`||e===`Range`||e===`Trough`?`${c}${l}${u}${d}${f}</div>`:e===`Strait`?`${c}
      <span>d:
        <select class="templateDist" data-tip="${M(`Strait direction`)}">
          <option value="vertical" selected>${M(`vertical`)}</option>
          <option value="horizontal">${M(`horizontal`)}</option>
        </select>
      </span>
      <span>w:
        <input class="templateCount" data-tip="${M(`Strait width, use hyphen to get a random number in range`)}" value=${t||`2-7`} />
      </span>
    </div>`:e===`Invert`?`${c}
      <span>${M(`by`)}:
        <select class="templateDist" data-tip="${M(`Mirror heightmap along axis`)}" style="width: 7.8em">
          <option value="x" selected>x</option>
          <option value="y">y</option>
          <option value="xy">${M(`both`)}</option>
        </select>
      </span>
      <span>n:
        <input class="templateCount" data-tip="${M(`Probability of inversion, range 0-1`)}" value=${t||`0.5`} />
      </span>
    </div>`:e===`Mask`?`${c}
      <span>f:
        <input class="templateCount"
          data-tip="${M(`Set masking fraction. 1 - full insulation (prevent land on map edges), 2 - half-insulation, etc. Negative number to inverse the effect`)}"
          type="number" min=-10 max=10 value=${t||1} />
      </span>
    </div>`:e===`Add`?`${c}
      <span>${M(`to`)}:
        <select class="templateDist" data-tip="${M(`Change only land or all cells`)}">
          <option value="all" selected>${M(`all cells`)}</option>
          <option value="land">${M(`land only`)}</option>
          <option value="interval">${M(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${M(`Add value to height of all cells (negative values are allowed)`)}"
        type="number" value=${t||-10} min=-100 max=100 step=1 />
      </span>
    </div>`:e===`Multiply`?`${c}
      <span>${M(`to`)}:
        <select class="templateDist" data-tip="${M(`Change only land or all cells`)}">
          <option value="all" selected>${M(`all cells`)}</option>
          <option value="land">${M(`land only`)}</option>
          <option value="interval">${M(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${M(`Multiply all cells Height by the value`)}" type="number"
          value=${t||1.1} min=0 max=10 step=.1 />
      </span>
    </div>`:e===`Smooth`?`${c}
      <span>f:
        <input class="templateCount" data-tip="${M(`Set smooth fraction. 1 - full smooth, 2 - half-smooth, etc.`)}"
          type="number" min=1 max=10 step=1 value=${t||2} />
      </span>
    </div>`:``}function Sn(e){let t=e.target;t.value===`interval`&&O.prompt(M(`Set a height interval. Avoid space, use hyphen as a separator`),{default:`17-20`},e=>{let n=document.createElement(`option`);n.value=n.innerHTML=String(e),t.add(n),t.value=String(e)})}function Cn(e){let t=g(`templateBody`),n=t.querySelectorAll(`div`).length,r=+t.getAttribute(`data-changed`),i=e.target.value;!n||!r?wn(i):O.message({message:M(`Are you sure you want to select a different template? All changes will be lost.`),title:M(`Change Template`),buttons:[{label:M(`Change`),onClick:()=>{wn(i)}},{label:M(`Cancel`)}]})}function wn(e){let t=g(`templateBody`);t.setAttribute(`data-changed`,`0`),t.innerHTML=``;let n=ee[e]?.template;if(!n)return;let r=n.split(`
`);if(!r.length)I(M(`Heightmap template: no steps defined`),!1,`error`);else for(let e of r){let t=e.trim().split(` `);yn(t[0],t[1],t[2],t[3],t[4])}}function Tn(){let e=g(`templateBody`).querySelectorAll(`#templateBody > div`);if(!e.length)return;let t=g(`templateSeed`).value;Math.random=(0,Me.default)(t||te()),grid.cells.h=new Uint8Array(grid.points.length),F.setGraph(grid),Xt();for(let t of e){if(t.style.opacity===`0.5`)continue;let e=t.querySelector(`.templateCount`)?.value||``,n=t.querySelector(`.templateHeight`)?.value||``,r=t.querySelector(`.templateDist`)?.value||``,i=t.querySelector(`.templateX`)?.value||``,a=t.querySelector(`.templateY`)?.value||``,o=t.dataset.type;o===`Hill`?F.addHill(e,n,i,a):o===`Pit`?F.addPit(e,n,i,a):o===`Range`?F.addRange(e,n,i,a):o===`Trough`?F.addTrough(e,n,i,a):o===`Strait`?F.addStrait(e,r):o===`Mask`?F.mask(+e):o===`Invert`?F.invert(+e,r):o===`Add`?F.modify(r,+e,1):o===`Multiply`?F.modify(r,0,+e):o===`Smooth`&&F.smooth(+e),grid.cells.h=F.getHeights(),Q(`noStat`)}grid.cells.h=F.getHeights(),qt(),Z(),Yt()}function En(){let e=g(`templateBody`);e.dataset.changed=`0`;let t=e.querySelectorAll(`#templateBody > div`);if(!t.length)return;let n=``;for(let e of Array.from(t)){if(e.style.opacity===`0.5`)continue;let t=e.getAttribute(`data-type`),r=e.querySelector(`.templateCount`)?.value||`0`,i=e.querySelector(`.templateHeight`)?.value||e.querySelector(`.templateDist`)?.value||`0`,a=e.querySelector(`.templateX`)?.value||`0`,o=e.querySelector(`.templateY`)?.value||`0`;n+=`${t} ${r} ${i} ${a} ${o}\r\n`}let r=`template_${Date.now()}.txt`;Oe(n,r)}function Dn(){kt??=De(`.txt`),kt.onchange=()=>ke(kt,On),kt.click()}function On(e){let t=e.split(/\r?\n/).filter(Boolean);if(!t.length)I(M(`Cannot parse the template, please check the file`),!1,`error`);else{g(`templateBody`).innerHTML=``;for(let e of t){let t=e.split(` `);t.length===5?yn(t[0],t[1],t[2],t[3],t[4]):Ae.error(`Cannot parse step, wrong arguments count`,e)}}}function kn(){jt??=De(`image/*`),jt.onchange=()=>Nn.call(jt),jt.click()}function An(){if(h(`imageConverter`))return;kn(),O.closeAll(`#imageConverter`),Nt(),O.open(`imageConverter`,{title:M(`Image Converter`),maxHeight:pe.height*.8,width:`20em`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},beforeClose:Wn});let e=document.createElement(`canvas`);e.id=`canvas`,e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,g(`optionsContainer`)),Bn(0),jn(!0),xe(),I(M(`Image Converter is opened. Upload image and assign height value for each color`),!1,`warn`),grid.cells.h=new Uint8Array(grid.cells.i.length),v(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),Q()}function jn(e){for(let t of[`customizeTools`,`customizeOptions`]){let n=g(t);n.inert=e,n.style.opacity=e?`0.5`:``}g(`heightmapFinalize`).style.display=e?`none`:`block`}function Mn(){let e=+this.getAttribute(`data-color`);g(`colorsSelectValue`).innerHTML=String(e),g(`colorsSelectFriendly`).innerHTML=Vt(e);let t=g(`imageConverterPalette`).querySelector(`.hoveredColor`);t&&(t.className=``),this.className=`hoveredColor`}function Nn(){let e=this.files[0];this.value=``;let t=new FileReader,n=new Image;n.onload=async()=>{let e=await mt(n);if(!h(`imageConverter`))return;let t=h(`imageToConvert`);e?(e.id=`imageToConvert`,e.style.display=`none`,t?t.replaceWith(e):document.body.appendChild(e),ve(),Pn(+g(`convertColors`).value),_e()):t||Hn()},t.onloadend=()=>{n.src=t.result},t.readAsDataURL(e)}function Pn(e){let t=h(`imageToConvert`);if(!t)return;let n=document.createElement(`canvas`);n.width=grid.cellsX,n.height=grid.cellsY,n.getContext(`2d`).drawImage(t,0,0,grid.cellsX,grid.cellsY);let r=new Ne.default({colors:e});r.sample(n);let i=r.reduce(n),a=r.palette(!0);v(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),v(`#imageConverter`).selectAll(`div.color-div`).remove(),g(`colorsSelect`).style.display=`block`,g(`colorsUnassigned`).style.display=`block`,g(`colorsAssigned`).style.display=`none`,n.remove(),v(`#viewbox`).select(`#heights`).selectAll(`polygon`).data(Array.from(grid.cells.i)).join(`polygon`).attr(`points`,e=>String(w.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>`rgb(${i[e*4]}, ${i[e*4+1]}, ${i[e*4+2]})`).on(`click`,Fn);let o=a.map(e=>`rgb(${e[0]}, ${e[1]}, ${e[2]})`);v(`#colorsUnassignedContainer`).selectAll(`div`).data(o).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>e).attr(`class`,`color-div`).on(`click`,In),g(`colorsUnassignedNumber`).innerHTML=String(o.length)}function Fn(){let e=this.getAttribute(`fill`);g(`imageConverter`).querySelector(`div[data-color="${e}"]`)?.click()}function In(){v(`#viewbox`).select(`#heights`).selectAll(`.selectedCell`).attr(`class`,null);let e=this.classList.contains(`selectedColor`),t=g(`imageConverter`).querySelector(`div.selectedColor`);t&&t.classList.remove(`selectedColor`);let n=g(`imageConverterPalette`).querySelector(`div.hoveredColor`);if(n&&n.classList.remove(`hoveredColor`),g(`colorsSelectValue`).innerHTML=g(`colorsSelectFriendly`).innerHTML=`0`,e)return;if(this.classList.add(`selectedColor`),this.dataset.height){let e=+this.dataset.height;g(`imageConverterPalette`).querySelector(`div[data-color="${e}"]`)?.classList.add(`hoveredColor`),g(`colorsSelectValue`).innerHTML=String(e),g(`colorsSelectFriendly`).innerHTML=Vt(e)}let r=this.getAttribute(`data-color`);v(`#viewbox`).select(`#heights`).selectAll(`polygon.selectedCell`).classed(`selectedCell`,!1),v(`#viewbox`).select(`#heights`).selectAll(`polygon[fill='${r}']`).classed(`selectedCell`,!0)}function Ln(){let e=+this.dataset.color,t=Tt(1-(e<20?e-5:e)/100),n=g(`imageConverter`).querySelector(`div.selectedColor`);n.style.backgroundColor=t,n.setAttribute(`data-color`,t),n.setAttribute(`data-height`,String(e)),v(`#viewbox`).select(`#heights`).selectAll(`.selectedCell`).each(function(){this.setAttribute(`fill`,t),this.setAttribute(`data-height`,String(e))}),n.parentNode.id===`colorsUnassignedContainer`&&(g(`colorsAssignedContainer`).appendChild(n),g(`colorsAssigned`).style.display=`block`,g(`colorsUnassignedNumber`).innerHTML=String(g(`colorsUnassignedContainer`).childElementCount-2),g(`colorsAssignedNumber`).innerHTML=String(g(`colorsAssignedContainer`).childElementCount-2))}function Rn(e){let t=g(`colorsUnassignedContainer`),n=t.querySelectorAll(`div`);if(!n.length&&(Pn(+g(`convertColors`).value),n=t.querySelectorAll(`div`),!n.length)){I(M(`No unassigned colors. Please load an image and click the button again`),!1,`error`);return}let r=e=>{let t=p(e).h;return t>300&&(t-=360),t>170?Math.abs(t-250)/3|0:Math.abs(t-250+20)/3|0},i=e=>{let t=l(e).l;return t<13?t/13*20|0:t|0},a=c(101).map(e=>Gt(e)),o=a.map(e=>p(e).h|0),s=e=>{let t=a.indexOf(e);if(t!==-1)return t;let n=p(e).h,r=o.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e);return o.indexOf(r)},u=[],d=g(`colorsAssignedContainer`);n.forEach(t=>{let n=t.dataset.color,a=e===`hue`?r(n):e===`lum`?i(n):s(n),o=Tt(1-(a<20?(a-5)/100:a/100));v(`#viewbox`).select(`#heights`).selectAll(`polygon[fill='${n}']`).attr(`fill`,o).attr(`data-height`,a),u[a]?t.remove():(t.style.backgroundColor=t.dataset.color=o,t.dataset.height=String(a),d.appendChild(t),u[a]=!0)}),Array.from(d.children).sort((e,t)=>+e.dataset.height-t.dataset.height).forEach(e=>{d.appendChild(e)}),g(`colorsAssigned`).style.display=`block`,g(`colorsUnassigned`).style.display=`none`,g(`colorsAssignedNumber`).innerHTML=String(d.childElementCount-2)}function zn(){O.prompt(`${M(`Set maximum number of colors`)}<br>${M(`An actual number is usually lower and depends on color scheme`)}`,{default:+g(`convertColors`).value,step:1,min:3,max:255},e=>{g(`convertColors`).value=String(e),Pn(+e)})}function Bn(e){g(`convertOverlay`).value=g(`convertOverlayNumber`).value=String(e),g(`canvas`).style.opacity=String(e),ve()}function Vn(){g(`colorsAssignedContainer`).childElementCount<3?I(M(`Please assign colors to heights first`),!1,`error`):(v(`#viewbox`).select(`#heights`).selectAll(`polygon`).each(function(){let e=+(this.dataset.height??`0`)||0,t=+this.id.slice(4);grid.cells.h[t]=e}),v(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),X(),Un())}function Hn(){Un(),v(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),$(q.n-1)}function Un(){h(`canvas`)?.remove(),h(`imageToConvert`)?.remove(),jn(!1),v(`#imageConverter`).selectAll(`div.color-div`).remove(),g(`colorsAssigned`).style.display=`none`,g(`colorsUnassigned`).style.display=`none`,g(`colorsSelectValue`).innerHTML=g(`colorsSelectFriendly`).innerHTML=`0`,v(`#viewbox`).style(`cursor`,`default`).on(`.drag`,null),I(M(`Heightmap edit mode is active. Click on “Exit Customization” to finalize the heightmap`),!0),O.destroy(`imageConverter`),Zt()}function Wn(){return O.message({message:M(`Are you sure you want to close the Image Converter? Click “Cancel” to keep editing. Click “Complete” to apply the conversion and close the tool. Click “Close” to discard the conversion and restore the previous heightmap.`),title:M(`Close Image Converter`),buttons:[{label:M(`Cancel`)},{label:M(`Complete`),onClick:()=>{Vn()}},{label:M(`Close`),onClick:()=>{Un(),v(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),$(q.n-1)}}]}),!1}function Gn(){let e=h(`preview`);if(e){e.remove();return}g(`optionsContainer`).insertAdjacentHTML(`beforebegin`,`<canvas id="preview" style="position: absolute; bottom: 1em; left: 1em; cursor: pointer"></canvas>`);let t=g(`preview`),n=w.getRaster();t.width=n.width,t.height=n.height,t.addEventListener(`mouseover`,()=>I(M(`Heightmap preview. Click to download a screen-sized image`))),t.addEventListener(`click`,qn),Kn()}function Kn(){let e=g(`preview`).getContext(`2d`),t=w.getRaster(),n=e.createImageData(t.width,t.height);w.rasterize(grid.cells.h,t).forEach((e,t)=>{let r=(e<20?Math.max(e/1.5,0):e)/100*255,i=t*4;n.data[i]=r,n.data[i+1]=r,n.data[i+2]=r,n.data[i+3]=255}),e.putImageData(n,0,0)}function qn(){let e=g(`preview`).toDataURL(`image/png`),t=new Image;t.src=e,t.onload=()=>{let e=document.createElement(`canvas`),n=e.getContext(`2d`);e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,g(`optionsContainer`)),n.drawImage(t,0,0,options.map.graph.width,options.map.graph.height);let r=e.toDataURL(`image/png`),i=document.createElement(`a`);i.download=`${he(`Heightmap`)}.png`,i.href=r,i.click(),e.remove()}}function Jn(e,t,n){return new Promise(r=>{let i=document.querySelector(`#viewbox`);if(!i){r(null);return}let a=`http://www.w3.org/2000/svg`,o=document.createElementNS(a,`g`);o.id=`atlasPlacementPreview`,o.style.display=`inline`,o.style.visibility=`visible`,o.style.pointerEvents=`all`;let s=e.flat(),c=Math.min(...s.map(e=>e[0])),l=Math.max(...s.map(e=>e[0])),u=Math.min(...s.map(e=>e[1])),d=Math.max(...s.map(e=>e[1])),f=(c+l)/2,p=(u+d)/2,m=t*.75,h=n*.5;try{let e=sessionStorage.getItem(`atlas-drop-point`);if(sessionStorage.removeItem(`atlas-drop-point`),e){let r=JSON.parse(e),a=i.getScreenCTM();if(a&&Number.isFinite(r.x)&&Number.isFinite(r.y)){let e=new DOMPoint(r.x,r.y).matrixTransform(a.inverse());m=Math.max(0,Math.min(t,e.x)),h=Math.max(0,Math.min(n,e.y))}}}catch{}let g=15,_=0,v=[],y=document.createElement(`section`);y.style.cssText=`
      position:fixed;
      top:12px;
      right:12px;
      width:min(310px,40vw);
      max-height:calc(100dvh - 110px);
      overflow:auto;
      z-index:100000;
      background:#253441;
      color:#edf2f6;
      padding:14px;
      border-radius:12px;
      box-shadow:0 8px 30px #0006;
      font:14px system-ui,sans-serif;
    `,y.innerHTML=`
      <h3 style="margin:0 0 12px">Place geography</h3>
      <p>Drag the highlighted island or tap its destination.</p>
      <label>Import method</label>
      <select id="atlasPlacementMode">
        <option value="1">Add independent island</option>
        <option value="2">Attach to existing land</option>
        <option value="3">Replace world</option>
      </select>
      <label>Size</label>
      <input id="atlasPlacementSize" type="range"
        min="1" max="100" value="15">
      <label>Rotation</label>
      <input id="atlasPlacementRotation" type="range"
        min="-180" max="180" value="0">
      <p id="atlasPlacementStatus"></p>
      <button id="atlasPlacementConfirm">Confirm placement</button>
      <button id="atlasPlacementCancel">Cancel</button>
    `,y.querySelectorAll(`button,select,input,label`).forEach(e=>{e.style.display=`block`,e.style.width=`100%`,e.style.margin=`8px 0`}),y.querySelectorAll(`button,select`).forEach(e=>{e.style.minHeight=`44px`,e.style.borderRadius=`8px`});let b=y.querySelector(`#atlasPlacementMode`),x=y.querySelector(`#atlasPlacementStatus`),S=y.querySelector(`#atlasPlacementConfirm`);function C(){let r=Math.min(t*g/100/Math.max(1,l-c),n*g/100/Math.max(1,d-u)),i=_*Math.PI/180;v=e.map(e=>e.map(([e,t])=>{let n=(e-f)*r,a=(t-p)*r;return[m+n*Math.cos(i)-a*Math.sin(i),h+n*Math.sin(i)+a*Math.cos(i)]})),o.replaceChildren();let s=!1;for(let e of v){for(let[r,i]of e)(r<0||i<0||r>t||i>n)&&(s=!0);let r=document.createElementNS(a,`polygon`);r.setAttribute(`points`,e.map(e=>e.join(`,`)).join(` `)),r.setAttribute(`fill`,`#e9c981`),r.setAttribute(`fill-opacity`,`0.9`),r.setAttribute(`vector-effect`,`non-scaling-stroke`),r.style.pointerEvents=`all`,r.setAttribute(`stroke`,s?`#ff7777`:`#ffffff`),r.setAttribute(`stroke-width`,`3`),r.setAttribute(`stroke-dasharray`,`5 3`),r.style.cursor=`move`,o.append(r)}x.textContent=s?`Move the geography fully inside the world.`:`Size: `+g+`% · Rotation: `+_+`°`,S.disabled=s}let w=null,T=null;function E(e){let t=i.getScreenCTM();return t?new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse()):null}o.style.touchAction=`none`,o.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),w=e.pointerId,T=E(e),o.setPointerCapture(e.pointerId)}),o.addEventListener(`pointermove`,e=>{if(w!==e.pointerId||!T)return;e.preventDefault(),e.stopPropagation();let t=E(e);t&&(m+=t.x-T.x,h+=t.y-T.y,T=t,C())});function D(e){w===e.pointerId&&(w=null,T=null)}o.addEventListener(`pointerup`,D),o.addEventListener(`pointercancel`,D),o.addEventListener(`touchstart`,e=>{e.stopPropagation()},{passive:!0}),o.addEventListener(`touchmove`,e=>{e.stopPropagation()},{passive:!0}),o.addEventListener(`mousedown`,e=>{e.stopPropagation()}),y.querySelector(`#atlasPlacementSize`).oninput=e=>{g=+e.target.value,C()},y.querySelector(`#atlasPlacementRotation`).oninput=e=>{_=+e.target.value,C()};function O(e){if(o.contains(e.target))return;let t=i.getScreenCTM();if(!t)return;e.preventDefault(),e.stopImmediatePropagation();let n=new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse());m=n.x,h=n.y,C()}i.addEventListener(`click`,O,!0);function k(){i.removeEventListener(`click`,O,!0),y.remove(),o.remove()}S.onclick=()=>{k(),r({polygons:v,choice:b.value})},y.querySelector(`#atlasPlacementCancel`).onclick=()=>{k(),r(null)},document.body.append(y),i.append(o),C()})}async function Yn(){if(document.getElementById(`atlasPlacementPreview`)){alert(`Finish or cancel the current placement first.`);return}if(options.app.mode){alert(`Finish the current editing operation first.`);return}let e=sessionStorage.getItem(`atlas-transfer`);if(!e){alert(`Open the Auralis workspace and use Send to Generator first.`);return}let t;try{if(t=JSON.parse(e),!Array.isArray(t)||!t.length||!t.every(e=>Array.isArray(e)&&e.length>=3&&e.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite))))throw Error(`Invalid geography`)}catch{alert(`The transferred geography could not be read.`);return}let n=options.map.graph.width,r=options.map.graph.height,i=t.flat(),a=i.map(e=>e[0]),o=i.map(e=>e[1]),s=Math.min(...a),c=Math.max(...a),l=Math.min(...o),u=Math.max(...o);if(c<=s||u<=l){alert(`The selected geography has no usable area.`);return}let d=await Jn(t,n,r);if(!d)return;t=d.polygons;let f=d.choice,p=f!==`3`,m=document.createElement(`canvas`);m.width=1600,m.height=Math.max(1,Math.round(1600*r/n));let h=m.getContext(`2d`);if(!h)return;h.scale(m.width/n,m.height/r),h.fillStyle=`white`;for(let e of t)h.beginPath(),e.forEach(([e,t],n)=>{let r=+e+0,i=+t+0;n===0?h.moveTo(r,i):h.lineTo(r,i)}),h.closePath(),h.fill();let _=h.getImageData(0,0,m.width,m.height).data,v=new Uint8Array(grid.points.length),y=[],b=new Int32Array(grid.points.length);b.fill(-1);let x=0;if(grid.points.forEach(([e,t],i)=>{let a=Math.max(0,Math.min(m.width-1,Math.floor(e/n*m.width))),o=Math.max(0,Math.min(m.height-1,Math.floor(t/r*m.height)));_[(o*m.width+a)*4+3]>=128?(v[i]=20,x++):(v[i]=0,b[i]=0,y.push(i))}),x<200)alert(`Too few land cells. Increase map resolution or enlarge the imported geography.`);else{for(let e=0;e<y.length;e++){let t=y[e];for(let e of grid.cells.c[t])b[e]===-1&&(b[e]=b[t]+1,y.push(e))}for(let e=0;e<v.length;e++){if(v[e]<20)continue;let t=Math.max(0,b[e]),n=Math.sin(grid.points[e][0]*.018)*Math.cos(grid.points[e][1]*.021)*5;v[e]=Math.round(Math.max(20,Math.min(85,20+t*2+n)))}if(p){let e=0,t=0;for(let n=0;n<v.length;n++)v[n]>=20&&(grid.cells.h[n]>=20?e++:t++);if(!t){alert(`No new land fits at this position. Try another location.`);return}if(f===`1`&&e>0){alert(`The new landmass overlaps existing land. Try another position or use Attach mode.`);return}if(f===`2`&&e===0){alert(`The new landmass does not overlap existing land. Move it closer to the coastline.`);return}if(!confirm(`Add `+t+` new land cells? `+e+` cells overlap existing land. Existing elevations will be retained. The restoration engine will attempt to preserve existing world data, but some geographical and political information may change. Save a map backup before continuing.`))return;for(let e=0;e<v.length;e++)(grid.cells.h[e]>=20||v[e]<20)&&(v[e]=grid.cells.h[e])}else if(!confirm(`Replace the entire existing world? Existing settlements and political data will be regenerated.`))return;J({mode:p?`risk`:`erase`}),grid.cells.h=v,P.set(e=>{e.app.heightmapEditor.allowErosion=!1}),g(`allowErosion`).checked=!1,Z(),Q(),await Y()}}async function Xn(){if(options.app.mode){alert(`Finish the current editing operation first.`);return}let e=document.querySelector(`#viewbox`);if(!e)return;let t=options.map.graph.width,n=options.map.graph.height;if(document.getElementById(`atlasSelectionPanel`)||document.getElementById(`atlasTransformPanel`)||document.getElementById(`atlasPlacementPreview`)){alert(`Finish the current geography operation first.`);return}let r=new Set;if(!await new Promise(i=>{let a=`http://www.w3.org/2000/svg`,o=document.createElementNS(a,`g`);o.style.pointerEvents=`none`,e.append(o);let s=document.createElement(`section`);s.id=`atlasSelectionPanel`,s.style.cssText=`
      position:fixed;
      top:12px;
      right:12px;
      width:min(300px,42vw);
      max-height:calc(100dvh - 110px);
      overflow:auto;
      z-index:100000;
      background:#253441;
      color:white;
      padding:14px;
      border-radius:12px;
      font:14px system-ui,sans-serif;
      box-shadow:0 8px 25px #0005;
    `,s.innerHTML=`
      <h3>Select geography</h3>

      <label>Selection method</label>
      <select id="atlasSelectionType">
        <option value="single">Connected landmass</option>
        <option value="multi">Multiple landmasses</option>
        <option value="outline">Outline selection</option>
      </select>

      <p id="atlasSelectionHelp">
        Tap a landmass to select it.
      </p>

      <p id="atlasSelectionCount">0 cells selected</p>

      <button id="atlasFinishOutline">Finish outline</button>
      <button id="atlasClearSelection">Clear selection</button>
      <button id="atlasAcceptSelection">Transform selection</button>
      <button id="atlasCancelSelection">Cancel</button>
    `,s.querySelectorAll(`button,select`).forEach(e=>{e.style.width=`100%`,e.style.minHeight=`44px`,e.style.margin=`5px 0`,e.style.borderRadius=`8px`});let c=s.querySelector(`#atlasSelectionType`),l=[],u=Math.sqrt(t*n/grid.points.length);function d(){o.replaceChildren();let e=document.createElementNS(a,`path`),t=``;for(let e of r){let[n,r]=grid.points[e],i=u*.65;t+=`M${n-i},${r}a${i},${i} 0 1,0 ${2*i},0a${i},${i} 0 1,0 ${-2*i},0`}if(e.setAttribute(`d`,t),e.setAttribute(`fill`,`#f4ce76`),e.setAttribute(`opacity`,`.65`),o.append(e),l.length){let e=document.createElementNS(a,`polyline`);e.setAttribute(`points`,l.map(e=>e.join(`,`)).join(` `)),e.setAttribute(`fill`,`none`),e.setAttribute(`stroke`,`#fff`),e.setAttribute(`stroke-width`,`2`),e.setAttribute(`vector-effect`,`non-scaling-stroke`),e.setAttribute(`stroke-dasharray`,`5 3`),o.append(e)}s.querySelector(`#atlasSelectionCount`).textContent=r.size+` cells selected`,s.querySelector(`#atlasAcceptSelection`).disabled=!r.size}function f(e){let t=new Set([e]),n=[e];for(let e=0;e<n.length;e++)for(let r of grid.cells.c[n[e]])t.has(r)||grid.cells.h[r]<20||(t.add(r),n.push(r));return t}function p(e,t){let n=!1;for(let r=0,i=l.length-1;r<l.length;i=r++){let[a,o]=l[r],[s,c]=l[i];o>t!=c>t&&e<(s-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function m(t){t.preventDefault(),t.stopImmediatePropagation();let n=e.getScreenCTM();if(!n)return;let i=new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse());if(c.value===`outline`){l.push([i.x,i.y]),d();return}let a=-1,o=1/0;if(grid.points.forEach(([e,t],n)=>{let r=(e-i.x)**2+(t-i.y)**2;r<o&&(o=r,a=n)}),a<0||grid.cells.h[a]<20)return;let s=f(a);c.value===`single`?(r.clear(),s.forEach(e=>r.add(e))):r.has(a)?s.forEach(e=>r.delete(e)):s.forEach(e=>r.add(e)),d()}c.onchange=()=>{r.clear(),l.length=0,s.querySelector(`#atlasSelectionHelp`).textContent=c.value===`outline`?`Tap around the area, then finish the outline.`:c.value===`multi`?`Tap several landmasses. Tap again to deselect.`:`Tap any connected landmass.`,d()},s.querySelector(`#atlasFinishOutline`).onclick=()=>{l.length<3?alert(`Draw at least three outline points.`):(r.clear(),grid.points.forEach(([e,t],n)=>{grid.cells.h[n]>=20&&p(e,t)&&r.add(n)}),l.length=0,d())},s.querySelector(`#atlasClearSelection`).onclick=()=>{r.clear(),l.length=0,d()};function h(t){e.removeEventListener(`click`,m,!0),o.remove(),s.remove(),i(t)}s.querySelector(`#atlasAcceptSelection`).onclick=()=>{r.size&&h(!0)},s.querySelector(`#atlasCancelSelection`).onclick=()=>h(!1),document.body.append(s),e.addEventListener(`click`,m,!0),d()})||!r.size)return;let i=Array.from(r),a=i.map(e=>grid.points[e]),o=a.reduce((e,t)=>e+t[0],0)/a.length,s=a.reduce((e,t)=>e+t[1],0)/a.length,c=`http://www.w3.org/2000/svg`,l=document.createElementNS(c,`g`);l.style.touchAction=`none`,l.style.pointerEvents=`all`,l.style.visibility=`visible`,l.style.cursor=`move`;let u=Math.sqrt(t*n/grid.points.length);for(let[e,t]of a){let n=document.createElementNS(c,`circle`);n.setAttribute(`cx`,String(e)),n.setAttribute(`cy`,String(t)),n.setAttribute(`r`,String(u*.73)),n.setAttribute(`fill`,`#edc879`),l.append(n)}l.setAttribute(`opacity`,`.7`),e.append(l);let d=0,f=0,p=0,m=1,h=1,_=1,v=!1,y=!1,b=document.createElement(`section`);b.style.cssText=`position:fixed;right:12px;top:12px;z-index:100000;width:min(300px,40vw);max-height:calc(100dvh - 100px);overflow:auto;background:#253441;color:white;padding:16px;border-radius:12px;font:14px system-ui`,b.id=`atlasTransformPanel`,b.innerHTML=`
    <h3>Transform landmass</h3>
    <p>Drag the highlighted island.</p>
    <p>${r.size} selected land cells</p>
    <label>Rotation</label>
    <input id="atlasMoveAngle" type="range"
      min="-180" max="180" value="0">
    <label>Scale</label>
    <input id="atlasMoveScale" type="range"
      min="25" max="200" value="100">
    <label>
      <input id="atlasMoveCopy" type="checkbox"> Duplicate instead of move
    </label>
    <button id="atlasFlipX">Mirror horizontally</button>
    <button id="atlasFlipY">Mirror vertically</button>
    <button id="atlasTransformReset">Reset transformation</button>
    <button id="atlasDeleteLand">Delete landmass</button>

    <label>
      <input type="checkbox" id="atlasAllowConnection">
      Allow connection to existing land
    </label>
    <button id="atlasMoveApply">Apply transformation</button>
    <button id="atlasMoveCancel">Cancel</button>
  `,b.querySelectorAll(`button,label,input[type=range]`).forEach(e=>{e.style.display=`block`,e.style.width=`100%`,e.style.margin=`10px 0`}),b.querySelectorAll(`button`).forEach(e=>{e.style.minHeight=`44px`});function x(){l.setAttribute(`transform`,`translate(${d} ${f}) translate(${o} ${s}) rotate(${p}) scale(${m*h} ${m*_}) translate(${-o} ${-s})`)}let S=null,C=null;function w(t){let n=e.getScreenCTM();return n?new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse()):null}l.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),S=e.pointerId,C=w(e),l.setPointerCapture(e.pointerId)}),l.addEventListener(`pointermove`,e=>{if(S!==e.pointerId||!C)return;e.preventDefault(),e.stopPropagation();let t=w(e);t&&(d+=t.x-C.x,f+=t.y-C.y,C=t,x())}),l.addEventListener(`pointerup`,()=>{S=null,C=null}),l.addEventListener(`pointercancel`,()=>{S=null,C=null}),l.addEventListener(`touchstart`,e=>e.stopPropagation(),{passive:!0}),l.addEventListener(`touchmove`,e=>e.stopPropagation(),{passive:!0}),l.addEventListener(`mousedown`,e=>e.stopPropagation()),b.querySelector(`#atlasMoveAngle`).oninput=e=>{p=+e.target.value,x()},b.querySelector(`#atlasMoveScale`).oninput=e=>{m=e.target.value/100,x()},b.querySelector(`#atlasFlipX`).onclick=()=>{h*=-1,x()},b.querySelector(`#atlasFlipY`).onclick=()=>{_*=-1,x()},b.querySelector(`#atlasTransformReset`).onclick=()=>{d=0,f=0,p=0,m=1,h=1,_=1,b.querySelector(`#atlasMoveAngle`).value=`0`,b.querySelector(`#atlasMoveScale`).value=`100`,b.querySelector(`#atlasMoveCopy`).checked=!1,x()};let T=await new Promise(e=>{b.querySelector(`#atlasMoveApply`).onclick=()=>e(!0),b.querySelector(`#atlasMoveCancel`).onclick=()=>e(!1),b.querySelector(`#atlasDeleteLand`).onclick=()=>{confirm(`Remove this entire connected landmass? Save your map first.`)&&(v=!0,e(!0))},document.body.append(b)}),E=b.querySelector(`#atlasMoveCopy`).checked;if(y=b.querySelector(`#atlasAllowConnection`).checked,b.remove(),l.remove(),!T)return;let D=new Uint8Array(grid.cells.h),O=new Uint8Array(D);if(v){if(D.reduce((e,t,n)=>e+ +(t>=20&&!r.has(n)),0)<200){alert(`Too little land would remain to regenerate the world safely.`);return}for(let e of i)O[e]=0;J({mode:`risk`}),grid.cells.h=O,P.set(e=>{e.app.heightmapEditor.allowErosion=!1}),g(`allowErosion`).checked=!1,Z(),Q(),await Y();return}let k=p*Math.PI/180,A=document.createElement(`canvas`);A.width=Math.min(4096,Math.ceil(t*2)),A.height=Math.min(4096,Math.ceil(n*2));let j=A.getContext(`2d`);if(!j)return;j.scale(A.width/t,A.height/n);for(let e of i){let[t,n]=grid.points[e];j.fillStyle=`rgb(${D[e]},0,0)`,j.beginPath(),j.arc(t,n,u*.73,0,Math.PI*2),j.fill()}let M=j.getImageData(0,0,A.width,A.height).data;if(!E)for(let e of i)O[e]=0;for(let[e,r]of a){let i=(e-o)*m*h,a=(r-s)*m*_,c=o+d+i*Math.cos(k)-a*Math.sin(k),l=s+f+i*Math.sin(k)+a*Math.cos(k);if(c<0||l<0||c>t||l>n){alert(`The island extends beyond the editable world.`);return}}let N=0,ee=0;grid.points.forEach(([e,i],a)=>{let c=e-o-d,l=i-s-f,u=o+(c*Math.cos(k)+l*Math.sin(k))/m*h,p=s+(-c*Math.sin(k)+l*Math.cos(k))/m*_,g=Math.floor(u/t*A.width),v=Math.floor(p/n*A.height);if(g<0||v<0||g>=A.width||v>=A.height)return;let y=(v*A.width+g)*4;M[y+3]<128||(D[a]>=20&&(E||!r.has(a))?N++:(O[a]=Math.max(20,M[y]),ee++))}),N&&!y?alert(`The selected island overlaps existing geography. Try another position.`):ee<3?alert(`The new island is too small for the current map resolution.`):confirm(`Apply terrain transformation? Existing settlements and political data may be regenerated or relocated incorrectly. Only proceed if you have saved a map backup.`)&&(J({mode:`risk`}),grid.cells.h=O,P.set(e=>{e.app.heightmapEditor.allowErosion=!1}),g(`allowErosion`).checked=!1,Z(),Q(),await Y())}async function Zn(){if(options.app.mode||document.getElementById(`atlasSelectionPanel`)||document.getElementById(`atlasTransformPanel`)||document.getElementById(`atlasPlacementPreview`)||document.getElementById(`atlasSculptPanel`)){alert(`Finish the current editing operation first.`);return}let e=document.querySelector(`#viewbox`);if(!e)return;let t=new Uint8Array(grid.cells.h),n=new Uint8Array(t),r=options.map.graph.width,i=options.map.graph.height,a=Math.sqrt(r*i/grid.points.length),o=1,s=!1,c=[],l=[],u=`http://www.w3.org/2000/svg`,d=document.createElementNS(u,`g`);d.style.pointerEvents=`none`,e.append(d);let f=document.createElementNS(u,`circle`);f.setAttribute(`fill`,`#ffffff`),f.setAttribute(`fill-opacity`,`.12`),f.setAttribute(`stroke`,`#ffffff`),f.setAttribute(`stroke-width`,`2`),f.setAttribute(`vector-effect`,`non-scaling-stroke`),f.style.pointerEvents=`none`,f.style.visibility=`hidden`,e.append(f);let p=document.createElementNS(u,`rect`);p.setAttribute(`x`,`0`),p.setAttribute(`y`,`0`),p.setAttribute(`width`,String(r)),p.setAttribute(`height`,String(i)),p.setAttribute(`fill`,`transparent`),p.style.pointerEvents=`all`,p.style.touchAction=`none`,p.style.cursor=`crosshair`,e.append(p);let m=document.createElement(`section`);m.id=`atlasSculptPanel`,m.style.cssText=`
    position:fixed;
    right:12px;
    top:12px;
    width:min(300px,42vw);
    max-height:calc(100dvh - 110px);
    overflow:auto;
    background:#253441;
    color:#edf2f6;
    padding:14px;
    border-radius:12px;
    box-shadow:0 8px 25px #0006;
    z-index:100000;
    font:14px system-ui,sans-serif;
  `,m.innerHTML=`
    <h3 style="margin-top:0">Terrain sculpting</h3>
    <button id="atlasSculptCollapse">Collapse controls</button>
    <button id="atlasSculptNavigate">Navigate map</button>
    <div id="atlasSculptControls">

    <label>Brush</label>
    <select id="atlasSculptMode">
      <option value="land">Add land</option>
      <option value="erase">Erase land</option>
      <option value="raise">Raise land</option>
      <option value="lower">Lower land</option>
      <option value="mountain">Mountains</option>
      <option value="smooth">Smooth terrain</option>
      <option value="coast">Build coastline</option>
      <option value="channel">Sea channel</option>
      <option value="plateau">Plateau</option>
      <option value="ocean">Deep ocean</option>
      <option value="rough">Roughen terrain</option>
    </select>

    <label>Brush radius: <output id="atlasRadiusValue"></output></label>
    <input id="atlasSculptRadius" type="range"
      min="1" max="500" value="45">

    <label>Strength: <output id="atlasStrengthValue"></output></label>
    <input id="atlasSculptStrength" type="range"
      min="1" max="25" value="8">

    <label>Softness: <output id="atlasSoftnessValue"></output>%</label>
    <input id="atlasSculptSoftness" type="range"
      min="0" max="100" value="65">

    <label>Elevation: <output id="atlasElevationValue"></output></label>
    <input id="atlasSculptElevation" type="range"
      min="0" max="100" value="55">

    <label>
      <input type="checkbox" id="atlasSculptLandOnly"
        style="appearance:auto;display:inline-block;width:22px;height:22px">
      Affect existing land only
    </label>

    <label style="display:flex;gap:8px;align-items:center">
      <input type="checkbox" id="atlasSculptPressure" checked
        style="appearance:auto;display:inline-block;width:22px;height:22px">
      Apple Pencil pressure
    </label>

    </div>

    <p id="atlasSculptStatus">
      Paint directly onto the map.
    </p>

    <button id="atlasSculptUndo">Undo stroke</button>
    <button id="atlasSculptRedo">Redo stroke</button>
    <button id="atlasSculptReset">Reset all edits</button>
    <button id="atlasSculptApply">Apply terrain</button>
    <button id="atlasSculptCancel">Cancel</button>
  `,m.querySelectorAll(`button,select,input[type=range]`).forEach(e=>{e.style.display=`block`,e.style.width=`100%`,e.style.margin=`8px 0`}),m.querySelectorAll(`button,select`).forEach(e=>{e.style.minHeight=`44px`,e.style.borderRadius=`8px`});let h=e=>m.querySelector(`#`+e);function _(e){return+h(e).value}function v(){h(`atlasRadiusValue`).textContent=String(_(`atlasSculptRadius`)),h(`atlasStrengthValue`).textContent=String(_(`atlasSculptStrength`)),h(`atlasSoftnessValue`).textContent=String(_(`atlasSculptSoftness`)),h(`atlasElevationValue`).textContent=String(_(`atlasSculptElevation`))}m.querySelectorAll(`input[type=range]`).forEach(e=>{e.addEventListener(`input`,v)}),v(),h(`atlasSculptCollapse`).onclick=()=>{let e=h(`atlasSculptControls`),t=e.style.display===`none`;e.style.display=t?`block`:`none`,h(`atlasSculptCollapse`).textContent=t?`Collapse controls`:`Expand controls`},h(`atlasSculptNavigate`).onclick=()=>{T===null&&(s=!s,p.style.pointerEvents=s?`none`:`all`,f.style.visibility=`hidden`,h(`atlasSculptNavigate`).textContent=s?`Resume sculpting`:`Navigate map`,h(`atlasSculptStatus`).textContent=s?`Pan and zoom freely.`:`Sculpting active.`)};let y=grid,b=[];for(let e=0;e<grid.points.length;e++){let t=y.cells.v?.[e];if(t?.length&&y.vertices?.p){let n=t.map(e=>y.vertices.p[e]).filter(Boolean);if(n.length>=3){b[e]=`M`+n.map(e=>e.join(`,`)).join(`L`)+`Z`;continue}}let[n,r]=grid.points[e],i=a*.7;b[e]=`M${n-i},${r-i}h${2*i}v${2*i}h${-2*i}Z`}function x(){d.replaceChildren();let e=new Map,r=0;for(let i=0;i<n.length;i++){if(n[i]===t[i])continue;r++;let a=n[i],o=a<10?`#476f92`:a<20?`#7295b4`:a<35?`#b5c7a5`:a<50?`#93aa84`:a<70?`#a69d82`:a<85?`#8d8882`:`#e2e5dc`,s=e.get(o)||``;e.set(o,s+b[i])}for(let[t,n]of e){let e=document.createElementNS(u,`path`);e.setAttribute(`d`,n),e.setAttribute(`fill`,t),e.setAttribute(`opacity`,`1`),e.setAttribute(`stroke`,t),e.setAttribute(`stroke-width`,`.2`),d.append(e)}h(`atlasSculptStatus`).textContent=r+` terrain cells modified`,h(`atlasSculptUndo`).disabled=!c.length,h(`atlasSculptRedo`).disabled=!l.length,h(`atlasSculptApply`).disabled=!r}function S(){c.push(new Uint8Array(n)),c.length>60&&c.shift(),l.length=0}function C(t){let n=e.getScreenCTM();return n?new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse()):null}function w(e,t){let r=_(`atlasSculptRadius`),i=_(`atlasSculptStrength`)*o,a=_(`atlasSculptSoftness`)/100,s=_(`atlasSculptElevation`),c=h(`atlasSculptMode`).value,l=h(`atlasSculptLandOnly`).checked,u=new Uint8Array(n);f.setAttribute(`cx`,String(e)),f.setAttribute(`cy`,String(t)),f.setAttribute(`r`,String(r)),f.style.visibility=`visible`,grid.points.forEach(([o,d],f)=>{let p=Math.hypot(o-e,d-t);if(p>r||l&&u[f]<20)return;let m=Math.max(0,1-p/r)**(.2+a*2.8),h=i*m,g=Math.min(1,h/12),_=u[f];switch(c){case`land`:m>.08&&(_=Math.max(_,20+s*.35*m));break;case`erase`:m>.08&&(_=Math.min(_,19-Math.round(m*18)));break;case`raise`:_+=h;break;case`lower`:_-=h;break;case`mountain`:_=Math.max(_,20)+h*1.6;break;case`coast`:_+=(25-_)*g;break;case`channel`:_+=(8-_)*g;break;case`plateau`:_+=(s-_)*g;break;case`ocean`:_+=(2-_)*g;break;case`rough`:_+=(Math.random()*2-1)*h;break;case`smooth`:{let e=grid.cells.c[f],t=_,n=1;for(let r of e)t+=u[r],n++;_+=(t/n-_)*g;break}}n[f]=Math.round(Math.max(0,Math.min(100,_)))})}let T=null,E=null,D=0;function O(){D||=requestAnimationFrame(()=>{D=0,x()})}function k(e){o=h(`atlasSculptPressure`).checked&&e.pointerType===`pen`?Math.max(.08,Math.min(1,e.pressure)):1}p.addEventListener(`pointerdown`,e=>{if(s||T!==null||e.button>0)return;k(e),e.preventDefault(),e.stopPropagation();let t=C(e);t&&(S(),T=e.pointerId,E=t,p.setPointerCapture(e.pointerId),w(t.x,t.y),O())}),p.addEventListener(`pointermove`,e=>{let t=C(e);if(!t||(f.setAttribute(`cx`,String(t.x)),f.setAttribute(`cy`,String(t.y)),f.setAttribute(`r`,String(_(`atlasSculptRadius`))),f.style.visibility=`visible`,T!==e.pointerId||!E))return;k(e),e.preventDefault(),e.stopPropagation();let n=Math.hypot(t.x-E.x,t.y-E.y),r=Math.max(2,_(`atlasSculptRadius`)*.3),i=Math.min(30,Math.floor(n/r));if(!(i<1)){for(let e=1;e<=i;e++){let n=e/i;w(E.x+(t.x-E.x)*n,E.y+(t.y-E.y)*n)}E=t,O()}});function A(e){T===e.pointerId&&(T=null,E=null,o=1,f.style.visibility=`hidden`,x())}p.addEventListener(`pointerup`,A),p.addEventListener(`pointercancel`,A),p.addEventListener(`lostpointercapture`,A),p.addEventListener(`click`,e=>{e.preventDefault(),e.stopImmediatePropagation()}),p.addEventListener(`mousedown`,e=>e.stopPropagation()),p.addEventListener(`touchstart`,e=>e.stopPropagation(),{passive:!0}),p.addEventListener(`touchmove`,e=>e.stopPropagation(),{passive:!0}),h(`atlasSculptUndo`).onclick=()=>{let e=c.pop();e&&(l.push(new Uint8Array(n)),n.set(e),x())},h(`atlasSculptRedo`).onclick=()=>{let e=l.pop();e&&(c.push(new Uint8Array(n)),n.set(e),x())},h(`atlasSculptReset`).onclick=()=>{S(),n.set(t),x()};let j=await new Promise(e=>{h(`atlasSculptApply`).onclick=()=>{if(T!==null)return;let t=0;for(let e of n)e>=20&&t++;t<200?alert(`Too little land remains for safe regeneration.`):confirm(`Apply terrain edits? Save a map backup first. Existing world information may be recalculated.`)&&e(!0)},h(`atlasSculptCancel`).onclick=()=>{e(!1)},document.body.append(m),x()});D&&cancelAnimationFrame(D),p.remove(),d.remove(),f.remove(),m.remove(),j&&(J({mode:`risk`}),grid.cells.h=n,P.set(e=>{e.app.heightmapEditor.allowErosion=!1}),g(`allowErosion`).checked=!1,Z(),Q(),await Y())}var Qn={sculptAtlasTerrain:Zn,moveAtlasIsland:Xn,open:J,redrawDrainage:Lt,importAuralis:Yn};export{Qn as HeightmapEditor};
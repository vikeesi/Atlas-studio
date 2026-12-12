import{t as e}from"./d3-drag-B27IT3DK.js";import{I as t,i as n,t as r}from"./pack-generator-Cqr2yQ6c.js";import{F as i}from"./d3-scale-CsvLxqvl.js";import{i as a,o,p as s}from"./node-utils-DhWtuQhr.js";import{t as c}from"./controllers-Bt1G1WcP.js";import{Bn as l,er as u,g as d}from"./options-model-CueWZV0Q.js";import{A as f,j as p,t as m}from"./layers-B8Mmwceo.js";import{n as h,t as g}from"./brush-circle-BNWTrHUz.js";import{t as _}from"./dialog-GHRgLD6j.js";import{f as v}from"./app-BSI78c6H.js";import{o as y,s as b,t as x}from"./tooltips-DvZ2wGQx.js";import{t as S}from"./brush-utils-B5xtY9tr.js";import{D as C,r as w}from"./index-Db2ruN-Q.js";import{a as T,t as E}from"./relief-previews-DxvlWf-o.js";var D=null,O=0,ee=()=>`<option value="">${w(`Default (style)`)}</option>`+l.sets.map(e=>`<option value="${e}">${u[e]}</option>`).join(``),k=e=>l.types.flatMap(({type:t,label:n,variants:r})=>i(1,r+1).map(r=>{let i=l.symbolId({type:t,variant:r},e);return T(i,` data-type="${t}" data-variant="${r}" data-symbol="${i}" data-tip="${w(`Select {{icon}}`,{icon:n})}"`)})).join(``),A=()=>a(`reliefEditorSet`).value||styles.relief.options.set;function j(e){let t=e.dataset.type;if(!t)return null;let n=a(`reliefEditorSet`).value;return l.ref(t,Number(e.dataset.variant)||1,n||void 0)}function M(e,t){return!t||`type`in e&&l.symbolId(e,styles.relief.options.set)===t}function te(t){options.app.mode||(_.closeAll(`.stable`),m.show(`relief`),D=$(t),s(m.get(`relief`).getEl()).call(e().on(`start`,P)).classed(`draggable`,!0),N(),F(),a(`reliefEditorSet`).value=D&&`set`in D&&D.set||``,q(),L(),_.open(`reliefEditor`,{title:w(`Edit Relief Icons`),width:`27em`,position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:re}))}function N(){_.destroy(`reliefEditor`);let e={Size:`${w(`Size`)}:`,Radius:`${w(`Radius`)}:`,Spacing:`${w(`Spacing`)}:`},t=(t,n,r,i,a,o=!1)=>`
    <div id="relief${t}Div" class="reliefRow" data-tip="${n}"${o?` hidden`:``}>
      <div class="reliefEditorLabel">${e[t]}</div>
      <input id="relief${t}" type="range" min="${r}" max="${i}" value="${a}" />
      <input id="relief${t}Number" type="number" min="${r}" value="${a}" />
    </div>`,n=`<div id="reliefEditor" class="dialog">
    <style>
      #reliefEditor { display: flex; flex-direction: column; gap: 4px; }
      #reliefEditor > div { width: auto; }
      #reliefEditor [hidden] { display: none !important; }
      #reliefEditor .reliefRow { display: flex; align-items: center; gap: 4px; }
      #reliefEditor .reliefEditorLabel { flex: none; width: 4em; font-style: italic; }
      #reliefEditor .reliefRow input[type="range"] { flex: 1; min-width: 0; }
      #reliefEditor .reliefRow input[type="number"] { flex: none; width: 4em; }
      #reliefEditor .reliefSet { display: flex; align-items: center; gap: 4px; margin-left: auto; min-width: 0; }
      #reliefEditor .reliefSet .reliefEditorLabel { width: auto; }
      #reliefEditorSet { min-width: 0; }
      #reliefIconsDiv { display: grid; grid-template-columns: repeat(auto-fill, minmax(36px, 1fr)); gap: 3px; }
      #reliefSetIcons { display: contents; }
      #reliefIconsSeletionAny { text-anchor: middle; dominant-baseline: central; font-size: 12px; }
      #reliefBottom { margin: 6px 0 0 6px; }
      #reliefIconsDiv svg {
        box-sizing: border-box;
        width: 100%;
        height: auto;
        aspect-ratio: 1;
        padding: 3px;
        background-color: #e7e6e4;
        border: 1px solid #a9a9a9;
        border-radius: 2px;
        cursor: pointer;
      }
      #reliefIconsDiv svg:hover { border-color: #5c5c5c; background-color: #eef6fb; }
      #reliefIconsDiv svg.pressed { border-color: #b3352c; background-color: #f2f2f2; }
    </style>
    <div id="reliefTools" class="reliefRow">
      <div class="reliefEditorLabel">${w(`Mode`)}:</div>
      <button id="reliefIndividual" data-tip="${w(`Edit individual selected icon`)}" class="icon-info pressed"></button>
      <button id="reliefBulkAdd" data-tip="${w(`Place icons in a bulk`)}" class="icon-brush"></button>
      <button id="reliefBulkRemove" data-tip="${w(`Remove icons in a bulk`)}" class="icon-eraser"></button>
      <label class="reliefSet" data-tip="${w(`Relief set the icons are drawn in: the style's, or one pinned for the icon`)}">
        <span class="reliefEditorLabel">${w(`Set`)}:</span>
        <select id="reliefEditorSet">${ee()}</select>
      </label>
    </div>
    ${t(`Size`,w(`Set icon size for individual icon or for bulk placement`),2,50,5)}
    ${t(`Radius`,w(`Set brush radius for icons placement on deletion`),1,100,15,!0)}
    ${t(`Spacing`,w(`Set spacing between relief icons`),2,20,5,!0)}
    <div id="reliefIconsDiv" data-tip="${w(`Select icon`)}">
      <div id="reliefSetIcons"></div>
      <svg id="reliefIconsSeletionAny" hidden viewBox="0 0 40 40" data-tip="${w(`Select any type of icons`)}"><text x="20" y="20">${w(`Any`)}</text></svg>
    </div>
    <div id="reliefBottom">
      <button id="reliefEditStyle" data-tip="${w(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="reliefEditRules" data-tip="${w(`Edit the relief rules: hills, mountains and other relief placed by elevation`)}" class="icon-mountain"></button>
      <button id="reliefPickIcon" data-tip="${w(`Select own your own relief icon`)}" class="icon-plus"></button>
      <button id="reliefCopy" data-tip="${w(`Copy selected relief icon`)}" class="icon-clone"></button>
      <button id="reliefMoveFront" data-tip="${w(`Move selected relief icon to front`)}" class="icon-level-up"></button>
      <button id="reliefMoveBack" data-tip="${w(`Move selected relief icon back`)}" class="icon-level-down"></button>
      <button
        id="reliefRemove"
        data-tip="${w(`Remove selected relief icon or icon type`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>
  </div>`;a(`dialogs`).insertAdjacentHTML(`beforeend`,n);for(let e of document.querySelectorAll(`#reliefEditor .reliefRow input[type=range]`)){let t=a(`${e.id}Number`);e.addEventListener(`input`,()=>t.value=e.value),t.addEventListener(`input`,()=>e.value=t.value)}a(`reliefIndividual`).addEventListener(`click`,z),a(`reliefBulkAdd`).addEventListener(`click`,B),a(`reliefBulkRemove`).addEventListener(`click`,U),a(`reliefSize`).addEventListener(`input`,G),a(`reliefSizeNumber`).addEventListener(`input`,G),a(`reliefEditorSet`).addEventListener(`change`,K),a(`reliefIconsDiv`).addEventListener(`click`,e=>{let t=e.target.closest(`svg`);t&&J.call(t)}),a(`reliefEditStyle`).addEventListener(`click`,()=>void c.StyleEditor.open(`relief`)),a(`reliefEditRules`).addEventListener(`click`,()=>void c.ReliefRulesEditor.open()),a(`reliefPickIcon`).addEventListener(`click`,Y),a(`reliefCopy`).addEventListener(`click`,Z),a(`reliefMoveFront`).addEventListener(`click`,()=>Q(`front`)),a(`reliefMoveBack`).addEventListener(`click`,()=>Q(`back`)),a(`reliefRemove`).addEventListener(`click`,ne)}function P(e){let t=$(e.sourceEvent?.target);if(!t)return;let n=t.x-e.x,r=t.y-e.y;e.on(`drag`,e=>{t.x=C(n+e.x,2),t.y=C(r+e.y,2),p()})}function F(){a(`reliefTools`).querySelector(`button.pressed`)?a(`reliefBulkAdd`).classList.contains(`pressed`)?B():a(`reliefBulkRemove`).classList.contains(`pressed`)&&U():z()}function I(e){let t=a(`reliefIconsDiv`);if(t.querySelectorAll(`svg.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),!D)return;let n=l.symbolId(D,e);t.querySelector(`svg[data-symbol="${n}"]`)?.classList.add(`pressed`)}function L(){if(!D)return;let e=C(D.s*styles.relief.options.size);a(`reliefSize`).value=a(`reliefSizeNumber`).value=String(e)}function R(e){a(`reliefSizeDiv`).hidden=!e.size,a(`reliefRadiusDiv`).hidden=!e.radius,a(`reliefSpacingDiv`).hidden=!e.spacing,a(`reliefIconsSeletionAny`).toggleAttribute(`hidden`,!e.any)}function z(){a(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),a(`reliefIndividual`).classList.add(`pressed`),R({size:!0,radius:!1,spacing:!1,any:!1}),h(),L(),v(),x()}function B(){a(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),a(`reliefBulkAdd`).classList.add(`pressed`),R({size:!0,radius:!0,spacing:!0,any:!1});let t=a(`reliefIconsDiv`);t.querySelector(`svg.pressed`)?.id===`reliefIconsSeletionAny`&&(a(`reliefIconsSeletionAny`).classList.remove(`pressed`),t.querySelector(`svg[data-type]`)?.classList.add(`pressed`)),s(`#viewbox`).style(`cursor`,`crosshair`).call(e().on(`start`,H)).on(`touchmove mousemove`,V),b(w(`Drag to place relief icons within radius`),!0)}function V(e){y();let t=o(e,this),n=+a(`reliefRadiusNumber`).value;g(t[0],t[1],n)}function H(e){let n=a(`reliefIconsDiv`).querySelector(`svg.pressed`),s=n&&j(n);if(!s){b(w(`Select icon`),!1,`error`);return}let c=+a(`reliefRadiusNumber`).value,u=+a(`reliefSpacingNumber`).value,d=+a(`reliefSizeNumber`).value,f=styles.relief.options.size,m=t(pack.relief.map(({x:e,y:t,s:n})=>[e+n/2,t+n/2])),h=S(c/2,(e,t)=>{i(Math.ceil(c/10)).forEach(()=>{let n=Math.PI*2*Math.random(),i=c*Math.random(),a=e+i*Math.cos(n),o=t+i*Math.sin(n);if(m.find(a,o,u)||pack.cells.h[r.findCell(a,o)]<20)return;let p=C(d/f/2*(Math.random()*.4+.8),2);m.add([a,o]),l.insert({...s,x:C(a-p,2),y:C(o-p,2),s:C(p*2,2)})})}),[_,v]=o(e,this),y=!1;e.on(`drag`,function(e){let[t,n]=o(e,this);g(t,n,c),y||(y=!0,h.moveTo(_,v)),h.moveTo(t,n),p()})}function U(){a(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),a(`reliefBulkRemove`).classList.add(`pressed`),R({size:!1,radius:!0,spacing:!1,any:!0}),s(`#viewbox`).style(`cursor`,`crosshair`).call(e().on(`start`,W)).on(`touchmove mousemove`,V),b(w(`Drag to remove relief icons in radius`),!0)}function W(e){let r=a(`reliefIconsDiv`).querySelector(`svg.pressed`);if(!r){b(w(`Select icon`),!1,`error`);return}let i=+a(`reliefRadiusNumber`).value,s=r.dataset.symbol,c=t();for(let e of pack.relief)M(e,s)&&c.add([e.x+e.s/2,e.y+e.s/2,e]);let l=S(i/2,(e,t)=>{let r=n(e,t,i,c);if(!r.length)return;let a=new Set(r.map(e=>e[2]));for(let e of r)c.remove(e);pack.relief=pack.relief.filter(e=>!a.has(e)),D&&a.has(D)&&(D=null),p()}),[u,d]=o(e,this),f=!1;e.on(`drag`,function(e){let[t,n]=o(e,this);g(t,n,i),f||(f=!0,l.moveTo(u,d)),l.moveTo(t,n)})}function G(){if(!D||!a(`reliefIndividual`).classList.contains(`pressed`))return;let e=+a(`reliefSizeNumber`).value/styles.relief.options.size,t=(e-D.s)/2;D.s=e,D.x=C(D.x-t,2),D.y=C(D.y-t,2),p()}function K(){if(D&&`type`in D&&a(`reliefIndividual`).classList.contains(`pressed`)){let e=a(`reliefEditorSet`).value;e?D.set=e:delete D.set,p()}q()}async function q(){let e=++O,t=a(`reliefSetIcons`);t.replaceChildren();let n=A();try{if(await d.retry(l.iconSetId(n)),e!==O||!t.isConnected)return;t.innerHTML=k(n),I(n),await E(t,n)}catch{}}function J(){if(!this.classList.contains(`pressed`)&&(a(`reliefIconsDiv`).querySelectorAll(`svg.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),this.classList.add(`pressed`),a(`reliefIndividual`).classList.contains(`pressed`)&&D)){let e=j(this);if(!e)return;X({...e,x:D.x,y:D.y,s:D.s})}}function Y(){if(!D)return void b(w(`Please select a relief icon on the map`),!1,`error`);let e=D;c.IconPicker.open({current:`icon`in e?e.icon:``,live:!0,onPick:t=>{if(!D)return;let{x:n,y:r,s:i}=e;X(t?{icon:t,x:n,y:r,s:i}:e),I(A())}})}function X(e){let t=pack.relief.indexOf(D);t>=0&&(pack.relief[t]=e),D=e,p()}function Z(){if(!D)return;let{x:e,y:t}=D;do e-=3,t-=3;while(pack.relief.some(n=>n.x===e&&n.y===t));let n={...D,x:e,y:t};pack.relief.push(n),D=n,p()}function Q(e){if(!D)return;let t=pack.relief.indexOf(D);t<0||(pack.relief.splice(t,1),e===`front`?pack.relief.push(D):pack.relief.unshift(D),p())}function ne(){let e=a(`reliefTools`).querySelector(`button.pressed`)?.id===`reliefIndividual`,t=a(`reliefIconsDiv`).querySelector(`svg.pressed`)?.dataset.symbol,n=e?new Set(D?[D]:[]):new Set(pack.relief.filter(e=>M(e,t))),r=e?w(`Are you sure you want to remove the icon?`):t?w(`Are you sure you want to remove all {{icon}} icons ({{icons}})?`,{icon:t,icons:n.size}):w(`Are you sure you want to remove all icons ({{icons}})?`,{icons:n.size});_.confirm({title:w(`Remove`),message:r,confirm:w(`Remove`),onConfirm:()=>{pack.relief=pack.relief.filter(e=>!n.has(e)),D=null,p(),_.close(`reliefEditor`)}})}function $(e){if(e?.tagName!==`use`)return null;let t=e.dataset.id;return t&&f(t)||null}function re(){O++;let e=!a(`reliefIndividual`).classList.contains(`pressed`);s(m.get(`relief`).find()).on(`.drag`,null).classed(`draggable`,!1),D=null,h(),e&&v(),x(),_.destroy(`reliefEditor`)}var ie={open:te};export{ie as ReliefEditor};
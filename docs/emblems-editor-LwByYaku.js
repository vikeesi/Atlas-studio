import{t as e}from"./d3-drag-B27IT3DK.js";import{a as t,i as n,p as r}from"./node-utils-DhWtuQhr.js";import{IconPicker as i}from"./icon-picker-C-fQlZny.js";import{n as a,t as o}from"./pictures-3hmQkJo1.js";import{t as s}from"./tinctures-CEJsRLZ2.js";import{Cr as c,Er as l,br as u,g as d,m as f,rt as p}from"./options-model-CueWZV0Q.js";import{at as m,dt as h,t as g,ut as ee,yt as _}from"./layers-B8Mmwceo.js";import{cloneEmblem as te,emblemURL as ne,loadEmblemIcons as v}from"./emblem-image-CrFbLoG-.js";import{n as y}from"./file-name-B95gRTjS.js";import{t as b}from"./dialog-GHRgLD6j.js";import{r as re}from"./highlight-VgfVUfSO.js";import{s as x,t as ie}from"./tooltips-DvZ2wGQx.js";import{m as ae}from"./notices-CIZXw_BD.js";import{r as oe}from"./local-db-BzaJs2nr.js";import{D as se,p as ce,r as S,u as C,w}from"./index-Db2ruN-Q.js";import{t as T}from"./drawability-CM7AwqcN.js";var le=c({type:u(`armoria:coa`),version:u(1),session:l(),coa:a.schema,svg:l()}),ue=class{sessions=new Map;start(e,t,n,r=new URL(a.GUI).origin){for(let[e,n]of this.sessions)n.key===t&&this.sessions.delete(e);let i=crypto.randomUUID();return this.sessions.set(i,{target:e,key:t,map:n,origin:r}),i}receive(e,t){let n=le.safeParse(e.data);if(!n.success)return null;let{session:r,coa:i,svg:a}=n.data,o=this.sessions.get(r);return!o||e.origin!==o.origin||o.map!==t?null:{target:o.target,coa:i,svg:a}}},E=S(`Size of this emblem, 0 hides it. Change a whole category in Menu ⭢ Style ⭢ Emblems`),de=`
  #emblemEditor { padding: .5em .7em .6em; }
  #emblemEditor > div { width: auto; }
  #emblemEditor .preview { width: 12em; height: 12em; margin: 0 auto .2em; }
  #emblemEditor .preview svg { width: 100%; height: 100%; overflow: visible; }
  #emblemArmiger { display: block; margin-bottom: .5em; text-align: center; }
  #emblemEditor .fields { display: grid; grid-template-columns: 6.4em minmax(0, 1fr); align-items: center; gap: .3em .4em; }
  #emblemEditor .fields .row { display: contents; }
  #emblemEditor .fields .row.hidden { display: none; }
  #emblemEditor .tincture { display: flex; align-items: center; gap: .35em; }
  #emblemEditor .tincture select { flex: 1; min-width: 0; }
  #emblemEditor .swatch { flex: none; width: 1.1em; height: 1.1em; border: 1px solid #0006; border-radius: 2px; }
  #emblemEditor .fields label { white-space: nowrap; padding: .15em .35em; border-radius: 3px; transition: background-color .3s ease-out; }
  #emblemEditor .fields label.active { background-color: #54ca7733; font-weight: bold; }
  #emblemEditor .fields select { width: 100%; min-width: 0; margin: 0; }
  #emblemEditor .fields hr { grid-column: 1 / -1; width: 100%; margin: .2em 0; border: 0; border-top: 1px solid #0000001f; }
  #emblemEditor .size { display: flex; align-items: center; gap: .4em; }
  #emblemEditor .size input[type="range"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .size input[type="number"] { width: 3.8em; margin: 0; }
  #emblemEditor .armoria { margin-top: .6em; }
  #emblemEditor .armoria button { width: 100%; margin: 0; padding: .4em; font-weight: bold; }
  #emblemEditor .armoria p { margin: .3em 0 0; font-size: .85em; opacity: .75; text-align: center; }
  #emblemEditor .toolbar { display: grid; grid-template-columns: repeat(7, 1fr); gap: .25em; margin-top: .7em; }
  #emblemEditor .control { display: flex; align-items: center; gap: .3em; margin-top: .4em; }
  #emblemEditor .control.hidden { display: none; }
  #emblemEditor .control input[type="text"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .control input[type="number"] { width: 4.6em; margin: 0; }
  #emblemEditor .control button { margin: 0; }
  #emblemEditor #emblemDownloadControl button { flex: 1; }
  #emblemEditor #emblemPasteControl { flex-direction: column; align-items: stretch; }
  #emblemPaste { box-sizing: border-box; width: 100%; height: 18em; margin: 0; resize: vertical; font: .85em/1.3 monospace; white-space: pre; tab-size: 2; }
`,D,O,k,A,j=new ue,M=a.GUI;async function fe(){let e=pack.states.find(e=>e.i&&!e.removed&&e.coa),t=pack.burgs.find(e=>e.i&&!e.removed&&e.coa),n=e?`state`:`burg`,r=e??t;if(!r?.coa){x(S(`No emblems to edit, please generate states and burgs first`),!1,`error`);return}let i=`${n}COA${r.i}`;await h.trigger(i,r.coa),N(n,i,r)}function N(e,t,n,r){if(!options.app.mode){if(!t&&r)me(r);else{if(!e||!t||!n?.coa)return;D=e,O=t,k=n}pe(),Pe(),A?.(),A=ee(Pe),P(),b.open(`emblemEditor`,{title:S(`Edit Emblem`),resizable:!0,width:`22em`,height:`auto`,position:{my:`left top`,at:`left+10 top+10`,of:`svg`},onClose:Fe})}}function pe(){b.destroy(`emblemEditor`);let e=`<div id="emblemEditor" class="dialog stable">
      <style>${de}</style>
      <div class="preview"><svg viewBox="0 0 200 200"><use id="emblemImage"></use></svg></div>
      <b id="emblemArmiger"></b>
      <div class="fields">
        <label for="emblemStates" data-tip="${S(`Select state`)}">${S(`State`)}</label>
        <select id="emblemStates" data-tip="${S(`Select state`)}"></select>
        <label for="emblemProvinces" data-tip="${S(`Select province in state`)}">${S(`Province`)}</label>
        <select id="emblemProvinces" data-tip="${S(`Select province in state`)}"></select>
        <label for="emblemBurgs" data-tip="${S(`Select burg in province or state`)}">${S(`Burg`)}</label>
        <select id="emblemBurgs" data-tip="${S(`Select burg in province or state`)}"></select>
        <hr />
        <div id="emblemShapeRow" class="row">
        <label for="emblemShapeSelector" data-tip="${S(`Select shape of the emblem`)}">${S(`Shape`)}</label>
          <select id="emblemShapeSelector" data-tip="${S(`Select shape of the emblem`)}">
            <option value="">${S(`None`)}</option>
            <optgroup label="${S(`Basic`)}">
              <option value="heater">${S(`Heater`)}</option>
              <option value="spanish">${S(`Spanish`)}</option>
              <option value="french">${S(`French`)}</option>
            </optgroup>
            <optgroup label="${S(`Regional`)}">
              <option value="horsehead">${S(`Horsehead`)}</option>
              <option value="horsehead2">${S(`Horsehead Edgy`)}</option>
              <option value="polish">${S(`Polish`)}</option>
              <option value="hessen">${S(`Hessen`)}</option>
              <option value="swiss">${S(`Swiss`)}</option>
            </optgroup>
            <optgroup label="${S(`Historical`)}">
              <option value="boeotian">${S(`Boeotian`)}</option>
              <option value="roman">${S(`Roman`)}</option>
              <option value="kite">${S(`Kite`)}</option>
              <option value="oldFrench">${S(`Old French`)}</option>
              <option value="renaissance">${S(`Renaissance`)}</option>
              <option value="baroque">${S(`Baroque`)}</option>
            </optgroup>
            <optgroup label="${S(`Specific`)}">
              <option value="targe">${S(`Targe`)}</option>
              <option value="targe2">${S(`Targe`)} 2</option>
              <option value="pavise">${S(`Pavise`)}</option>
              <option value="wedged">${S(`Wedged`)}</option>
              <option value="embowed">${S(`Embowed`)}</option>
            </optgroup>
            <optgroup label="${S(`Banner`)}">
              <option value="flag">${S(`Flag`)}</option>
              <option value="pennon">${S(`Pennon`)}</option>
              <option value="guidon">${S(`Guidon`)}</option>
              <option value="banner">${S(`Banner`)}</option>
              <option value="dovetail">${S(`Dovetail`)}</option>
              <option value="gonfalon">${S(`Gonfalon`)}</option>
              <option value="pennant">${S(`Pennant`)}</option>
            </optgroup>
            <optgroup label="${S(`Simple`)}">
              <option value="round">${S(`Round`)}</option>
              <option value="oval">${S(`Oval`)}</option>
              <option value="vesicaPiscis">${S(`Vesica Piscis`)}</option>
              <option value="square">${S(`Square`)}</option>
              <option value="diamond">${S(`Diamond`)}</option>
              <option value="hexagon">${S(`Hexagon`)}</option>
            </optgroup>
            <optgroup label="${S(`Fantasy`)}">
              <option value="fantasy1">${S(`Fantasy`)} 1</option>
              <option value="fantasy2">${S(`Fantasy`)} 2</option>
              <option value="fantasy3">${S(`Fantasy`)} 3</option>
              <option value="fantasy4">${S(`Fantasy`)} 4</option>
              <option value="fantasy5">${S(`Fantasy`)} 5</option>
            </optgroup>
            <optgroup label="${S(`Middle Earth`)}">
              <option value="noldor">${S(`Noldor`)}</option>
              <option value="gondor">${S(`Gondor`)}</option>
              <option value="easterling">${S(`Easterling`)}</option>
              <option value="erebor">${S(`Erebor`)}</option>
              <option value="ironHills">${S(`Iron Hills`)}</option>
              <option value="urukHai">${S(`UrukHai`)}</option>
              <option value="moriaOrc">${S(`Moria Orc`)}</option>
            </optgroup>
          </select>
        </div>
        <div id="emblemFieldRow" class="row">
          <label for="emblemField" data-tip="${S(`Tincture of the field`)}">${S(`Field`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemField"></select></div>
        </div>
        <div id="emblemChargeRows" class="row">
          <label for="emblemChargeTincture" data-tip="${S(`Tincture of the main charge. A raster picture keeps its own colours`)}">${S(`Charge`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemChargeTincture"></select></div>
          <label for="emblemChargeSizeNumber" data-tip="${S(`Size of the main charge`)}">${S(`Charge size`)}</label>
          <div class="size" data-tip="${S(`Size of the main charge`)}">
            <input id="emblemChargeSizeSlider" type="range" min=".2" max="3" step=".05" />
            <input id="emblemChargeSizeNumber" type="number" min=".2" max="3" step=".05" />
          </div>
        </div>
        <label for="emblemSizeNumber" data-tip="${E}">${S(`Map size`,{context:`emblem`})}</label>
        <div class="size" data-tip="${E}">
          <input id="emblemSizeSlider" type="range" min="0" max="5" step=".1" />
          <input id="emblemSizeNumber" type="number" min="0" max="5" step=".1" />
        </div>
      </div>
      <div class="armoria">
        <button id="emblemsArmoria" type="button" data-tip="${S(`Open the emblem in Armoria, the heraldry editor: your changes show on the map as you make them`)}"><span class="icon-font"></span> ${S(`Edit in Armoria`)}</button>
      </div>
      <div class="toolbar">
        <button id="emblemsPaste" data-tip="${S(`Edit the COA string by hand, or paste an Armoria edit link, API link or COA string`)}" class="icon-pencil"></button>
        <button id="emblemsCharge" data-tip="${S(`Set the charge: choose, link or upload a picture to place on the field`)}" class="icon-chess-knight"></button>
        <button id="emblemsUpload" data-tip="${S(`Replace the whole emblem with a picture: choose, link or upload an image, such as a ready coat of arms`)}" class="icon-shield-alt"></button>
        <button id="emblemsDownload" data-tip="${S(`Download the emblem as an image`)}" class="icon-download"></button>
        <button id="emblemsGallery" data-tip="${S(`Download all emblems as an HTML gallery (open it in a browser; preparing takes a while)`)}" class="icon-layer-group"></button>
        <button id="emblemsRegenerate" data-tip="${S(`Regenerate the emblem`)}" class="icon-shuffle"></button>
        <button id="emblemsFocus" data-tip="${S(`Show the area or place of the emblem`)}" class="icon-target"></button>
      </div>
      <div id="emblemPasteControl" class="control hidden">
        <textarea id="emblemPaste" spellcheck="false" placeholder="${S(`Armoria link or COA string`)}" data-tip="${S(`The emblem's COA string: edit it, or replace it with an Armoria link or COA string, then Apply`)}"></textarea>
        <button id="emblemPasteApply" type="button" data-tip="${S(`Apply the pasted emblem`)} (Ctrl+Enter)">${S(`Apply`)}</button>
      </div>
      <div id="emblemDownloadControl" class="control hidden">
        <input id="emblemsDownloadSize" data-tip="${S(`Image size in pixels`)}" type="number" value="500" step="100" min="100" max="10000" />
        <span>px</span>
        <button id="emblemsDownloadSVG" data-tip="${S(`Scalable vector image: best quality, opens in a browser or Inkscape`)}">SVG</button>
        <button id="emblemsDownloadPNG" data-tip="${S(`Lossless raster image with a transparent background`)}">PNG</button>
        <button id="emblemsDownloadJPG" data-tip="${S(`Compressed raster image on a white background`)}">JPG</button>
      </div>
    </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`emblemStates`).oninput=he,n(`emblemProvinces`).oninput=ge,n(`emblemBurgs`).oninput=_e,n(`emblemShapeSelector`).oninput=ve,n(`emblemField`).oninput=ye,n(`emblemChargeTincture`).oninput=be,n(`emblemChargeSizeSlider`).oninput=R,n(`emblemChargeSizeNumber`).oninput=R,n(`emblemSizeSlider`).oninput=H,n(`emblemSizeNumber`).oninput=H,n(`emblemsRegenerate`).onclick=we,n(`emblemsArmoria`).onclick=Te,n(`emblemsCharge`).onclick=()=>De(`charge`),n(`emblemsUpload`).onclick=()=>De(`whole`),n(`emblemsPaste`).onclick=()=>Y(`emblemPasteControl`),n(`emblemPasteApply`).onclick=()=>void G();let t=n(`emblemPaste`);t.onkeydown=e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&G()},t.onpaste=()=>setTimeout(W),t.onchange=W,n(`emblemsDownload`).onclick=()=>Y(`emblemDownloadControl`),n(`emblemsDownloadSVG`).onclick=()=>X(`svg`),n(`emblemsDownloadPNG`).onclick=()=>X(`png`),n(`emblemsDownloadJPG`).onclick=()=>X(`jpeg`),n(`emblemsGallery`).onclick=Ae,n(`emblemsFocus`).onclick=Ce}function me(e){let t=e.parentNode,n=t.dataset.group===`burgEmblems`?`burg`:t.dataset.group===`provinceEmblems`?`province`:`state`,r=+e.dataset.i,i=Q(n,r);if(!i)throw Error(`Cannot edit ${n} emblem ${r}`);D=n,O=`${D}COA${r}`,k=i}function P(){let e=D,t=k,r=n(`emblemStates`),i=n(`emblemProvinces`),a=n(`emblemBurgs`),o=0,s=0,c=0;for(let[t,n]of[[r,`state`],[i,`province`],[a,`burg`]])t.previousElementSibling?.classList.toggle(`active`,e===n);e===`state`?o=t.i:e===`province`?(s=t.i,o=pack.states[t.state].i):(c=t.i,s=pack.cells.province[t.cell]?pack.provinces[pack.cells.province[t.cell]].i:0,o=t.state??0);let l=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);r.options.length=0,l.filter(e=>!e.state).length&&r.options.add(new Option(pack.states[0].name,`0`,!1,!o)),pack.states.filter(e=>e.i&&!e.removed).forEach(e=>{r.options.add(new Option(e.name,String(e.i),!1,e.i===o))}),i.options.length=0,i.options.add(new Option(``,`0`,!1,!s)),pack.provinces.filter(e=>!e.removed&&e.state===o).forEach(e=>{i.options.add(new Option(e.name,String(e.i),!1,e.i===s))}),a.options.length=0,a.options.add(new Option(``,`0`,!1,!c)),l.filter(e=>s?pack.cells.province[e.cell]===s:e.state===o).forEach(e=>{a.options.add(new Option(e.capital?`👑 ${e.name}`:e.name,String(e.i),!1,e.i===c))}),a.options[0].disabled=!0,h.trigger(O,t.coa),F()}function F(){let e=k;if(!e.coa)return;n(`emblemImage`).setAttribute(`href`,`#${O}`);let t=e.fullName||e.name;D===`burg`&&(t=S(`Burg of {{- burg}}`,{burg:t})),n(`emblemArmiger`).textContent=t??``;let r=n(`emblemShapeSelector`);r.value=e.coa.shield??(`icon`in e.coa?``:`heater`);let i=e.coa,a=L(),o=!!a&&!p.chargeIcon(a.charge)&&!!d.kind(a.charge);n(`emblemShapeRow`).classList.toggle(`hidden`,!o&&!(`icon`in i)),n(`emblemFieldRow`).classList.toggle(`hidden`,!o),n(`emblemChargeRows`).classList.toggle(`hidden`,!o),o&&!(`icon`in i)&&V(`emblemField`,i.t1),o&&a&&(V(`emblemChargeTincture`,a.t),n(`emblemChargeSizeSlider`).value=String(a.size??1),n(`emblemChargeSizeNumber`).value=String(a.size??1));let s=n(`emblemPaste`);if(document.activeElement!==s){let e=U(i);s.value=e?JSON.stringify(e,null,2):``}let c=e.coa.size??1;n(`emblemSizeSlider`).value=String(c),n(`emblemSizeNumber`).value=String(c)}function he(){let e=+n(`emblemStates`).value;if(e){if(!$(`state`,e))return}else{let e=pack.burgs.filter(e=>e.i&&!e.removed&&!e.state);if(!e.length||!$(`burg`,e[0].i))return}P()}function ge(){let e=+n(`emblemProvinces`).value;if(e){if(!$(`province`,e))return}else if(!$(`state`,+n(`emblemStates`).value))return;P()}function _e(){$(`burg`,+n(`emblemBurgs`).value)&&P()}function ve(){let e=n(`emblemShapeSelector`),r=e.value,i=k.coa;if(r)`icon`in i?k.coa=I(i.icon,r,i):i.shield=r;else if(!(`icon`in i)){let t=i.charges?.[0]&&p.chargeArt(i.charges[0].charge);if(!t){e.value=i.shield??`heater`,x(S(`Only an emblem with a charge can show it without a shield`),!1,`warn`);return}k.coa={icon:t,...p.placement(i)}}q(i),t(O)?.remove(),h.trigger(O,k.coa),m(D,k.i),F()}function I(e,t,n){return{t1:`argent`,shield:t,charges:[{charge:p.chargeOf(e),t:`gules`,p:`e`,size:1.5}],...p.placement(n)}}function L(){let e=k.coa;return`icon`in e?void 0:e.charges?.[0]}function ye(){let e=k.coa;`icon`in e||(e.t1=n(`emblemField`).value,z())}function be(){let e=L();e&&(e.t=n(`emblemChargeTincture`).value,z())}function R(e){let t=L(),n=+e.currentTarget.value;t&&n>0&&(t.size=n,z())}function z(){h.trigger(O,k.coa),F()}var B=[[S(`Metals`),s.metals],[S(`Colours`),s.colours],[S(`Stains`),s.stains]];function V(e,t){let r=n(e);r.innerHTML=(B.some(([,e])=>t in e)?``:`<option value="${ce(t)}">${ce(xe(t))}</option>`)+B.map(([e,t])=>`<optgroup label="${e}">${Object.keys(t).map(e=>`<option value="${e}">${C(e)}</option>`).join(``)}</optgroup>`).join(``),r.value=t,r.previousElementSibling.style.background=Se(t)}function xe(e){let[t,n,r]=e.split(`-`);return r?`${C(t.replace(`semy_of_`,`semy of `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase())}: ${n} and ${r}`:e}function Se(e){let[,t,n]=e.split(`-`);return n?`repeating-linear-gradient(45deg, ${_[t]??t} 0 3px, ${_[n]??n} 3px 6px)`:_[e]??e}function Ce(){re(D,k)}function H(e){let t=w(+e.currentTarget.value||0,0,5);n(`emblemSizeSlider`).value=String(t),n(`emblemSizeNumber`).value=String(t);let{x:r,y:i}=k.coa;p.place(`${D}:${k.i}`,r??null,i??null,t),m(D,k.i)}function we(){let e=k.coa;p.regenerateOne(`${D}:${k.i}`),q(e),h.trigger(O,k.coa),m(D,k.i),F()}function U(e){if(`icon`in e)return a.pictureCoa(f.get(e.icon));let{size:t,x:n,y:r,...i}=e;return i}function Te(){let e=U(k.coa)??{t1:`sable`};e.charges?.some(({charge:e})=>!p.chargeIcon(e)&&d.kind(e))&&x(S(`Armoria cannot show pictures from the icon library: those charges are missing there`),!1,`warn`,6e3);let t=j.start({type:D,id:k.i,entity:k,queue:Promise.resolve()},`${D}:${k.i}`,options.map,new URL(M).origin),n=new URL(M);n.searchParams.set(`coa`,JSON.stringify(e)),n.searchParams.set(`from`,`FMG`),n.searchParams.set(`session`,t),n.searchParams.set(`returnOrigin`,location.origin),ae(n.href)}function W(){let e=n(`emblemPaste`);try{e.value=JSON.stringify(a.parse(e.value),null,2)}catch{}}async function G(){try{let e=n(`emblemPaste`).value;await K(D,k.i,a.parse(e))}catch(e){x(e.message,!1,`error`,6e3)}}async function K(e,t,n,r){let i=Q(e,t);if(!i)return;let a=options.map,s=i.coa;if(T(n))i.coa={...n,...p.placement(s)};else{if(!r)throw Error(S(`This COA uses art FMG cannot draw`));let t=Ee(s),c=t??f.newId(),l=new File([r],`armoria.svg`,{type:`image/svg+xml`}),u=await o.fromFile(l,c,`emblem`);if(options.map!==a||Q(e,i.i)!==i)return;t?f.update(t,{...u,coa:n}):f.add({id:c,...u,coa:n}),i.coa={icon:c,...p.placement(i.coa)},t||x(S(`This COA uses art FMG cannot draw`),!1,`warn`,5e3)}q(s),J(e,t)&&(h.trigger(O,i.coa),F()),m(e,t)}function Ee(e){if(`icon`in e&&a.pictureCoa(f.get(e.icon)))return Object.values(d.uses(e.icon)).reduce((e,t)=>e+(t??0),0)===1?e.icon:void 0}function q(e){`icon`in e&&a.pictureCoa(f.get(e.icon))&&(Object.keys(d.uses(e.icon)).length||f.remove(e.icon))}function J(e,t){return b.isOpen(`emblemEditor`)&&D===e&&k.i===t}window.addEventListener(`message`,e=>{let t=j.receive(e,options.map);if(!t)return;let n=t.target;n.queue=n.queue.then(async()=>{Q(n.type,n.id)===n.entity&&await K(n.type,n.id,t.coa,t.svg)}).catch(e=>x(e.message,!1,`error`,6e3))});function De(e){let t=k,n=D,r=O,o=options.map,s=t.coa,c=`icon`in s?``:s.charges?.[0]?p.chargeArt(s.charges[0].charge)??``:``;i.open({current:`icon`in s?s.icon:e===`charge`?c:``,preferCustom:!0,profile:`emblem`,onPick:i=>{if(!i||options.map!==o||Q(n,t.i)!==t)return;let s=t.coa,c=a.pictureCoa(f.get(i));if(c&&T(c))t.coa={...c,...p.placement(s)},q({icon:i});else if(e===`whole`||c)t.coa={icon:i,...p.placement(s)};else if(`icon`in s){let e=s.shield??p.getShield(t.culture??0,t.state);t.coa=I(i,e,s)}else{let e=p.chargeOf(i);s.charges?.length?s.charges[0]={...s.charges[0],charge:e}:s.charges=[{charge:e,t:/^(argent|or)$/.test(s.t1)?`gules`:`or`,p:`e`,size:1.5}]}q(s),h.trigger(r,t.coa),m(n,t.i),J(n,t.i)&&F()}})}function Y(e){for(let[t,r]of Object.entries({emblemPasteControl:`emblemsPaste`,emblemDownloadControl:`emblemsDownload`})){let i=t===e&&n(t).classList.contains(`hidden`);if(n(t).classList.toggle(`hidden`,!i),n(r).classList.toggle(`pressed`,i),!i)continue;let a=n(t).querySelector(`input, textarea`);a instanceof HTMLTextAreaElement&&a.setSelectionRange(0,0),a?.focus()}}async function X(e){await h.trigger(O,k.coa);let t=n(O);await v([t]);let r=+n(`emblemsDownloadSize`).value,i=await ne(t,r,e!==`svg`),a=document.createElement(`a`);a.download=`${y(`Emblem ${k.fullName||k.name}`)}.${e}`,e===`svg`?Oe(i,a):ke(e,i,a,r),Y(`emblemDownloadControl`)}function Oe(e,t){t.href=e,t.click()}function ke(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`);i.width=r,i.height=r;let o=new Image;o.src=t,o.onload=()=>{e===`jpeg`&&(a.fillStyle=`#fff`,a.fillRect(0,0,i.width,i.height)),a.drawImage(o,0,0,i.width,i.height);let t=i.toDataURL(`image/${e}`,.92);n.href=t,n.click(),window.setTimeout(()=>window.URL.revokeObjectURL(t),6e3)}}function Z(e,t){return new XMLSerializer().serializeToString(te(e,t))}async function Ae(){let e=y(`Emblems Gallery`),r=pack.states.filter(e=>e.i&&!e.removed&&e.coa),i=pack.provinces.filter(e=>e.i&&!e.removed&&e.coa),a=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);await je(r,i,a),await v([...document.querySelectorAll(`#coas > svg`)]);let o=`<a href="javascript:history.back()">${S(`Go Back`)}</a>`,s=`<div><h2>${S(`States`)}</h2>${r.map(e=>{let t=n(`stateCOA${e.i}`);return`<figure id="state_${e.i}"><a href="#provinces_${e.i}"><figcaption>${e.fullName}</figcaption>${Z(t,200)}</a></figure>`}).join(``)}</div>`,c=r.map(e=>{let t=i.filter(t=>t.state===e.i),r=t.map(e=>{let t=n(`provinceCOA${e.i}`);return`<figure id="province_${e.i}"><a href="#burgs_${e.i}"><figcaption>${e.fullName}</figcaption>${Z(t,200)}</a></figure>`}).join(``);return t.length?`<div id="provinces_${e.i}">${o}<h2>${e.fullName} provinces</h2>${r}</div>`:``}).join(``),l=r.map(e=>{let n=a.filter(t=>t.state===e.i),r=i.filter(t=>t.state===e.i).map(e=>{let r=n.filter(t=>pack.cells.province[t.cell]===e.i),i=r.map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``);return r.length?`<div id="burgs_${e.i}">${o}<h2>${e.fullName} burgs</h2>${i}</div>`:``}).join(``),s=n.filter(e=>!pack.cells.province[e.cell]).map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``);return s&&(r+=`<div><h2>${e.fullName} burgs under direct control</h2>${s}</div>`),r}).join(``),u=a.filter(e=>!e.state),d=u.length?`<div><h2>${S(`Independent burgs`)}</h2>${u.map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``)}</div>`:``,f=`<a href="https://azgaar.github.io/Fantasy-Map-Generator" target="_blank">${S(`Azgaar's Fantasy Map Generator`)}</a>`,p=`<a target="_blank" href="https://github.com/Azgaar/Armoria#license">${S(`the license`)}</a>`,m=`<!DOCTYPE html>
    <html>
      <head>
        <title>${S(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</title>
      </head>
      <style type="text/css">
        body { margin: 0; padding: 1em; font-family: serif; }
        h1, h2 { font-family: "Forum"; }
        div { width: 100%; max-width: 1018px; margin: 0 auto; border-bottom: 1px solid #ddd; }
        figure { margin: 0 0 2em; display: inline-block; transition: 0.2s; }
        figure:hover { background-color: #f6f6f6; }
        figcaption { text-align: center; margin: 0.4em 0; width: 200px; font-family: "Overlock SC"; }
        address { width: 100%; max-width: 1018px; margin: 0 auto; }
        a { color: black; }
        figure > a { text-decoration: none; }
        div > a { float: right; font-family: var(--monospace); margin-top: 0.8em; }
      </style>
      <link href="https://fonts.googleapis.com/css2?family=Forum&family=Overlock+SC" rel="stylesheet" />
      <body>
        <div><h1>${S(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</h1></div>
        ${s} ${c} ${l} ${d}
        <address>${S(`Generated by {{- generator}}. The tool is free, but images may be copyrighted, see {{- license}}`,{generator:f,license:p})}</address>
      </body>
    </html>`;oe(m,`${e}.html`,`text/plain`)}async function je(e,t,n){x(S(`Preparing for download...`),!0,`warn`);let r=e.map(e=>h.trigger(`stateCOA${e.i}`,e.coa)),i=t.map(e=>h.trigger(`provinceCOA${e.i}`,e.coa)),a=n.map(e=>h.trigger(`burgCOA${e.i}`,e.coa)),o=[...r,...i,...a];await Promise.allSettled(o),ie()}function Me(e){let t=Number(this.getAttribute(`x`))-e.x,n=Number(this.getAttribute(`y`))-e.y;e.on(`drag`,function(e){this.setAttribute(`x`,String(t+e.x)),this.setAttribute(`y`,String(n+e.y))}),e.on(`end`,function(e){let r=Number(this.parentNode.getAttribute(`font-size`))*Number.parseFloat(this.getAttribute(`width`)||`1`)/2,i=Ne(this.parentElement?.dataset.group),a=Number(this.dataset.i),o=i&&Number.isInteger(a)?Q(i,a):void 0;if(!i||!o)return;let{width:s,height:c}=options.map.graph,l=w(se(t+e.x+r,2),0,s),u=w(se(n+e.y+r,2),0,c);p.place(`${i}:${a}`,l,u,o.coa.size??null),m(i,a)})}function Ne(e){if(e===`burgEmblems`)return`burg`;if(e===`provinceEmblems`)return`province`;if(e===`stateEmblems`)return`state`}function Q(e,t){let n=e===`burg`?pack.burgs[t]:e===`province`?pack.provinces[t]:pack.states[t];return n?.coa?n:void 0}function $(e,t){let n=Q(e,t);return n?(D=e,O=`${e}COA${t}`,k=n,!0):!1}function Pe(){r(g.get(`emblems`).find()).selectAll(`use`).call(e().on(`drag`,Me)).classed(`draggable`,!0)}function Fe(){A?.(),A=void 0,r(g.get(`emblems`).find()).selectAll(`use`).on(`.drag`,null).attr(`class`,null),k=null,b.destroy(`emblemEditor`)}var Ie={open:N,openDefault:fe};export{Ie as EmblemsEditor};
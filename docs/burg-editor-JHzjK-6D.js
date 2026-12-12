import{i as e,o as t,p as n}from"./node-utils-DhWtuQhr.js";import{t as r}from"./controllers-Bt1G1WcP.js";import{n as i}from"./named-places-Bu_Kp2WL.js";import{A as a,Ft as o,cn as s,k as c,v as l}from"./options-model-CueWZV0Q.js";import{n as ee}from"./prosperity-BFtCcN7P.js";import{h as u,n as te,w as ne}from"./units-CBPffymp.js";import{dt as re,st as d,t as f}from"./layers-B8Mmwceo.js";import{i as ie}from"./development-view-BhV88-oB.js";import{t as p}from"./dialog-GHRgLD6j.js";import{S as ae,_ as oe,b as se,f as ce,v as m,y as le}from"./app-BSI78c6H.js";import{M as ue,N as de,i as h}from"./economy-view-UZRVGAog.js";import{m as fe}from"./zoom-CRr-lTZH.js";import{s as g,t as _}from"./tooltips-DvZ2wGQx.js";import{m as v}from"./notices-CIZXw_BD.js";import{D as y,f as pe,n as b,r as x,w as S}from"./index-Db2ruN-Q.js";var C={k:1,x:0,y:0};function w({k:e,x:t,y:n},r){return{k:e,x:S(t,r.width*(1-e),0),y:S(n,r.height*(1-e),0)}}function T(e,t,n,r,i=32){let a=S(e.k*n,1,Math.max(1,i)),o=a/e.k;return w({k:a,x:t.x-(t.x-e.x)*o,y:t.y-(t.y-e.y)*o},r)}function me(e,t,n,r){return w({k:e.k,x:e.x+t,y:e.y+n},r)}var E=null,D=null,O={...C},k=32,A=1,j=0,M=!1;function N(t){options.app.mode||(p.closeAll(`.stable`),f.show(`burgIcons`,`labels`),D=+t,E=n(f.get(`labels`).find()).select(`[data-label-type='burg'][data-id='${t}']`),E.size()||(E=n(f.get(`burgIcons`).find()).select(`[data-id='${t}']`)),P(),e(`burgEditor`).dataset.entity=`burg:${D}`,I(),p.open(`burgEditor`,{title:x(`Edit Burg`),onClose:He,position:{my:`left top`,at:`left+10 top+10`,of:`svg`}}),L())}function P(){p.destroy(`burgEditor`);let t=`<div id="burgEditor" class="dialog" data-burg-id="${F()}">
      <style>
        #burgBody > div > div { padding: 0.1em; }
        #burgBody div.label { display: inline-block; width: 6.5em; }
        #burgBody select,
        #burgBody input { width: 9em; }
        #burgEditor .burgFeature { padding: 1px; }
        #burgPreviewObject > iframe { position: absolute; border: none; pointer-events: none; transform-origin: 0 0; }
        #burgEditor .burgFeature.inactive { color: #ddd }
        #burgEditor .burgFeature.inactive:hover { color: #abaaaa }
      </style>
      <div id="burgBody" style="padding-bottom: 0.3em">
        <div style="display: flex; align-items: center">
          <svg data-tip="${b(x(`Burg emblem`),x(`Click to edit`))}" class="pointer" viewBox="0 0 200 200" width="13em" height="13em">
            <use id="burgEmblem"></use>
          </svg>
          <div style="display: grid; grid-auto-rows: minmax(2em, auto)">
            <div id="burgProvinceAndState" style="font-weight: bold; max-width: 16em"></div>
            <div>
              <div class="label">${x(`Name`)}:</div>
              <div id="burgNameBlock" style="display: inline-block; vertical-align: top; max-width: 10.5em">
                <span id="burgName"></span>
                ${le(`burgNameEdit`)}
                <div id="burgMeaning" style="font-size: 0.9em; font-style: italic; color: #666" data-tip="${x(`Meaning`)}"></div>
              </div>
            </div>
            <div data-tip="${x(`Select burg group. Groups defines burg icon, label size and style`)}">
              <div class="label">${x(`Group`)}:</div>
              <select id="burgGroup"></select>
              <span id="burgGroupConfigure" data-tip="${x(`Configure burg groups`)}" class="icon-cog pointer"></span>
            </div>
            <div data-tip="${x(`Select burg type. Type slightly affects emblem generation`)}">
              <div class="label">${x(`Type`)}:</div>
              <select id="burgType">
                <option value="Generic">${x(`Generic`)}</option>
                <option value="River">${x(`River`)}</option>
                <option value="Lake">${x(`Lake`)}</option>
                <option value="Naval">${x(`Naval`)}</option>
                <option value="Nomadic">${x(`Nomadic`)}</option>
                <option value="Hunting">${x(`Hunting`)}</option>
                <option value="Highland">${x(`Highland`)}</option>
              </select>
            </div>
            <div data-tip="${x(`Select dominant culture`)}">
              <div class="label">${x(`Culture`)}:</div>
              <select id="burgCulture"></select>
            </div>
            <div data-tip="${x(`Set burg population`)}">
              <div class="label">${x(`Population`)}:</div>
              <input id="burgPopulation" type="number" min="0" step="1" />
            </div>
            <div data-tip="${x(`Burg average yearly temperature`)}" style="display: flex; justify-content: space-between">
              <div>
                <div class="label">${x(`Temperature`)}:</div>
                <span id="burgTemperature"></span>
              </div>
              <div style="display: flex; gap: 0.5em">
                <i class="icon-info-circled" id="burgTemperatureLikeIn"></i>
                <i
                  id="burgTemperatureGraph"
                  data-tip="${x(`Show temperature graph for the burg`)}"
                  class="icon-chart-area pointer"
                ></i>
              </div>
            </div>
            <div data-tip="${x(`Burg height above mean sea level`)}">
              <div class="label">${x(`Elevation`)}:</div>
              <span id="burgElevation"></span> ${x(`above sea level`)}
            </div>
            <div>
              <div class="label">${x(`Features`,{context:`burg`})}:</div>
              <span
                id="burgCapital"
                data-tip="${b(x(`Shows whether the burg is a state capital`),x(`Click to toggle`))}"
                data-feature="capital"
                class="burgFeature icon-star pointer"
              ></span>
              <span
                id="burgPort"
                data-tip="${b(x(`Shows whether the burg is a port`),x(`Click to toggle`))}"
                data-feature="port"
                class="burgFeature icon-anchor pointer"
              ></span>
              <span
                id="burgCitadel"
                data-tip="${b(x(`Shows whether the burg has a citadel (castle)`),x(`Click to toggle`))}"
                data-feature="citadel"
                class="burgFeature icon-chess-rook pointer"
                style="font-size: 1.1em"
              ></span>
              <span
                id="burgWalls"
                data-tip="${b(x(`Shows whether the burg is walled`),x(`Click to toggle`))}"
                data-feature="walls"
                class="burgFeature icon-fort-awesome pointer"
              ></span>
              <span
                id="burgPlaza"
                data-tip="${b(x(`Shows whether the burg is a trade center (market center)`),x(`Click to toggle`))}"
                data-feature="plaza"
                class="burgFeature icon-store pointer"
                style="font-size: 1em"
              ></span>
              <span
                id="burgTemple"
                data-tip="${b(x(`Shows whether the burg is a religious center`),x(`Click to toggle`))}"
                data-feature="temple"
                class="burgFeature icon-chess-bishop pointer"
                style="font-size: 1.1em; margin-left: 3px"
              ></span>
              <span
                id="burgShanty"
                data-tip="${b(x(`Shows whether the burg has a shanty town`),x(`Click to toggle`))}"
                data-feature="shanty"
                class="burgFeature icon-campground pointer"
                style="font-size: 1em"
              ></span>
            </div>
            <div id="burgDevelopmentLine" data-tip="${x(`Development of the burg's land, 0–100, and its era: what it can make`)}">
              <div class="label">${x(`Development`)}:</div>
              <span id="burgDevelopment"></span>
            </div>
            <div id="burgProsperityLine">
              <div class="label">${x(`Prosperity`)}:</div>
              <span id="burgProsperity"></span>
            </div>
            <div data-tip="${b(h.wealth(),h.product())}">
              <div class="label">${x(`Wealth`)}:</div>
              <span id="burgWealth"></span>
              <span id="burgWealthEconomy" data-tip="${h.open()}" class="icon-chart-bar pointer" style="margin-left: 0.3em"></span>
            </div>
            <div data-tip="${x(`Burg tags (comma-separated)`)}">
              <div class="label"><label for="burgTags">${x(`Tags`)}:</label></div>
              <input
                id="burgTags"
                placeholder="${x(`Tags`)}"
                autocorrect="off"
                spellcheck="false"
              />
            </div>
          </div>
        </div>
        <div id="burgPreviewSection" data-tip="${x(`Burg map preview: scroll to zoom, drag to pan`)}" style="display: flex; flex-direction: column">
          <div style="display: flex; justify-content: space-between">
            <span>${x(`Burg preview`)}:</span>
            <div style="display: flex; gap: 0.5em">
              <i id="burgPreviewReset" data-tip="${x(`Reset preview zoom`)}" class="icon-ccw pointer"></i>
              <i id="burgLinkOpen" data-tip="${x(`Open burg map in a new tab`)}" class="icon-link-ext pointer"></i>
            </div>
          </div>
          <div
            id="burgPreviewObject"
            style="overflow: hidden; position: relative; touch-action: none; height: 320px; max-width: 60vw; max-height: 60vh"
          ></div>
        </div>
      </div>
      <div id="burgBottom">
        <button id="burgStyleShow" data-tip="${x(`Show`)}" class="icon-brush"></button>
        <div id="burgStyleSection" style="display: none">
          <button id="burgStyleHide" data-tip="${x(`Hide`)}" class="icon-brush"></button>
          <button
            id="burgEditLabelStyle"
            data-tip="${x(`Edit label style for burg group in Style Editor`)}"
            class="icon-font"
          ></button>
          <button
            id="burgEditGroupStyle"
            data-tip="${x(`Edit icon and anchor style for the burg group in Style Editor`)}"
            class="icon-dot-circled"
          ></button>
        </div>
        <button id="burgEditLabel" data-tip="${x(`Edit this burg label`)}" class="icon-font"></button>
        <button id="burgEditEmblem" data-tip="${x(`Edit Emblem`)}" class="icon-shield-alt"></button>
        <button id="burgSetPreviewLink" data-tip="${x(`Set custom burg map URL`)}" class="icon-map-o"></button>
        <button id="burgLocate" data-tip="${x(`Zoom map and center view in the burg`)}" class="icon-target"></button>
        <button
          id="burgEconomyButton"
          data-tip="${h.open()}"
          class="icon-chart-bar"
        ></button>
        <button
          id="burgRelocate"
          data-tip="${x(`Relocate burg. Click on map to move the burg`)}"
          class="icon-map-pin"
        ></button>
        ${se(`burglLegend`,x(`Edit free text notes (legend)`))}
        <button id="burgLock" class="icon-lock-open" data-lock-tip></button>
        <button
          id="burgRemove"
          data-tip="${x(`Remove`)}"
          data-shortcut="Delete"
          class="icon-trash fastDelete"
        ></button>
      </div>
    </div>`;e(`dialogs`).insertAdjacentHTML(`beforeend`,t),e(`burgNameEdit`).addEventListener(`click`,z),e(`burgGroup`).addEventListener(`change`,he),e(`burgGroupConfigure`).addEventListener(`click`,Ve),e(`burgType`).addEventListener(`change`,ge),e(`burgCulture`).addEventListener(`change`,_e),e(`burgPopulation`).addEventListener(`change`,ve),e(`burgWealthEconomy`).addEventListener(`click`,$),e(`burgTags`).addEventListener(`change`,ye),e(`burgBody`).querySelectorAll(`.burgFeature`).forEach(e=>void e.addEventListener(`click`,be)),e(`burgLinkOpen`).addEventListener(`click`,Fe),e(`burgPreviewReset`).addEventListener(`click`,G),e(`burgPreviewObject`).addEventListener(`wheel`,Ae,{passive:!1}),e(`burgPreviewObject`).addEventListener(`dblclick`,je),e(`burgPreviewObject`).addEventListener(`pointerdown`,Me),e(`burgStyleShow`).addEventListener(`click`,Te),e(`burgStyleHide`).addEventListener(`click`,Ee),e(`burgEditLabelStyle`).addEventListener(`click`,De),e(`burgEditGroupStyle`).addEventListener(`click`,ke),e(`burgEmblem`).addEventListener(`click`,Y),e(`burgSetPreviewLink`).addEventListener(`click`,Ie),e(`burgEditEmblem`).addEventListener(`click`,Y),e(`burgLocate`).addEventListener(`click`,Le),e(`burgEditLabel`).addEventListener(`click`,Oe),e(`burgRelocate`).addEventListener(`click`,Z),e(`burglLegend`).addEventListener(`click`,Q),e(`burgLock`).addEventListener(`click`,we),e(`burgRemove`).addEventListener(`click`,Be),e(`burgTemperatureGraph`).addEventListener(`click`,ze),e(`burgEconomyButton`).addEventListener(`click`,$)}function F(){return D??+E.attr(`data-id`)}function I(){let t=e(`burgGroup`);t.options.length=0;for(let{name:e}of options.map.burgs.groups)t.options.add(new Option(e,e))}function L(){let t=F(),n=pack.burgs[t],r=pack.cells.province[n.cell],i=r?`${pack.provinces[r].fullName}, `:``,a=pack.states[n.state].fullName||pack.states[n.state].name;e(`burgProvinceAndState`).textContent=i+a,R(n),e(`burgGroup`).value=n.group,e(`burgType`).value=n.type||`Generic`,e(`burgPopulation`).value=String(y(n.population*options.map.units.population.scale*options.map.units.population.urbanization.rate)),e(`burgWealth`).innerHTML=`🟡 ${y(n.population>0?(n.product||0)/n.population:0,2)}`,e(`burgTags`).value=o.format(n.tags);let s=e(`burgCulture`);s.options.length=0,pack.cultures.filter(e=>!e.removed).forEach(e=>void s.options.add(new Option(e.name,String(e.i),!1,e.i===n.culture)));let c=grid.cells.temp[pack.cells.g[n.cell]];e(`burgTemperature`).innerHTML=te(c),e(`burgTemperatureLikeIn`).dataset.tip=x(`Average yearly temperature is like in {{place}}`,{place:ne(c)}),e(`burgElevation`).innerHTML=u(pack.cells.h[n.cell]),e(`burgCapital`).classList.toggle(`inactive`,!n.capital),e(`burgPort`).classList.toggle(`inactive`,!n.port),e(`burgCitadel`).classList.toggle(`inactive`,!n.citadel),e(`burgWalls`).classList.toggle(`inactive`,!n.walls),e(`burgPlaza`).classList.toggle(`inactive`,!n.plaza),e(`burgTemple`).classList.toggle(`inactive`,!n.temple),e(`burgShanty`).classList.toggle(`inactive`,!n.shanty);let l=ee.getBurg(n.i);e(`burgProsperity`).innerHTML=l?de(l.prosperity):`—`,e(`burgProsperityLine`).dataset.tip=l?ue(l.prosperity):h.noData();let d=pack.cells.development?.[n.cell];e(`burgDevelopment`).textContent=d===void 0?`—`:ie(d),V();let f=`burgCOA${t}`;re.trigger(f,n.coa),e(`burgEmblem`).setAttribute(`href`,`#${f}`),J(n)}function R(t){e(`burgName`).textContent=t.name;let n=t.meaning&&(t.meaning.pattern!==`proper`||t.meaning.gloss);e(`burgMeaning`).textContent=n?a.gloss(t.meaning):``}function z(){let e=pack.burgs[F()];r.NameEditor.openPlace(`burg`,e.i,{owner:`burgEditor`,onApply:()=>{R(e),f.draw(`labels`)}})}function he(){let e=F(),t=pack.burgs[e],n=t.group;l.changeGroup(t,this.value),f.draw(`burgIcons`,`labels`);let r=c.regrouped(t,n);if(!r)return void p.close(oe);ae(t.name,r.name,()=>{l.setName(t.i,r),p.isOpen(`burgEditor`)&&F()===t.i&&R(t),f.draw(`labels`)})}function ge(){let e=F();l.setType(e,this.value)}function _e(){let e=pack.burgs[F()],{base:t}=pack.cultures[e.culture];l.setCulture(e.i,+this.value),i([{type:`burg`,id:e.i}],t,()=>{p.isOpen(`burgEditor`)&&F()===e.i&&R(e),f.draw(`labels`)})}function ve(){let t=F(),n=pack.burgs[t],r=e(`burgPopulation`).valueAsNumber;Number.isFinite(r)&&r>=0&&l.setPopulation(t,r),J(n)}function ye(){let t=pack.burgs[F()];if(!t)return;let n=e(`burgTags`);o.set(t,n.value),n.value=o.format(t.tags)}function be(){let e=F(),t=pack.burgs[e],n=this.dataset.feature,r=Number(this.classList.contains(`inactive`));if(n===`plaza`&&!r){let t=pack.markets?.find(t=>t.centerBurgId===e);if(t){xe(t);return}}n===`port`?Se(e):n===`capital`?Ce(e):l.setBuilding(e,n,!!r),this.classList.toggle(`inactive`,!t[n]),J(t)}function xe(e){p.confirm({title:x(`Remove`),message:`${x(`This burg is the center of the market “{{market}}”. Remove the market?`,{market:s.getName(e)})}<br>${x(`This action cannot be reverted`)}`,confirm:x(`Remove`),onConfirm:()=>{s.removeMarket(e.i),m(),f.draw(`markets`,`goods`,`trade`),L()}})}function Se(e){B(()=>l.setPort(e,!pack.burgs[e].port))&&f.draw(`burgIcons`)}function Ce(e){pack.burgs[e].capital?g(x(`To change capital please assign a capital status to another burg of this state`),!1,`error`):B(()=>l.setCapital(e))&&f.draw(`burgIcons`,`labels`)}function B(e){try{return e(),!0}catch(e){return g(pe(e),!1,`error`),!1}}function we(){let e=F();l.setLocked(e,!pack.burgs[e].lock),V()}function V(){let t=F();pack.burgs[t].lock?(e(`burgLock`).classList.remove(`icon-lock-open`),e(`burgLock`).classList.add(`icon-lock`)):(e(`burgLock`).classList.remove(`icon-lock`),e(`burgLock`).classList.add(`icon-lock-open`))}function Te(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`none`}),e(`burgStyleSection`).style.display=`inline-block`}function Ee(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`inline-block`}),e(`burgStyleSection`).style.display=`none`}function De(){let e=pack.burgs[F()];p.closeAll(`.stable`),r.StyleEditor.open(`labels`,e.label?.group||e.group)}function Oe(){let e=F();p.close(`burgEditor`),r.LabelsEditor.open(`burg`,e)}function ke(){let e=pack.burgs[F()];p.closeAll(`.stable`),r.StyleEditor.open(`burgIcons`,e.group)}function H(){let t=e(`burgPreviewObject`);return{width:t.clientWidth,height:t.clientHeight}}function U(){let t=e(`burgPreviewObject`),n=t.querySelector(`iframe`);if(!n)return;let{k:r,x:i,y:a}=O;n.style.transform=`translate(${i}px, ${a}px) scale(${r/A})`,n.style.left=`0`,n.style.top=`0`,t.style.cursor=r>1?`grab`:`default`,clearTimeout(j),M||(j=window.setTimeout(W,200))}function W(){if(M)return;let t=e(`burgPreviewObject`).querySelector(`iframe`);if(!t)return;let{k:n,x:r,y:i}=O;A=n,t.style.width=`${n*100}%`,t.style.height=`${n*100}%`,t.style.transform=`none`,t.style.left=`${r}px`,t.style.top=`${i}px`}function G(){O={...C},clearTimeout(j),M?U():W(),e(`burgPreviewObject`).style.cursor=`default`}function K(t){let n=e(`burgPreviewObject`).getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}}function Ae(e){e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002));O=T(O,K(e),t,H(),k),U()}function je(e){O=T(O,K(e),2,H(),k),U()}function Me(t){if(O.k<=1)return;t.preventDefault();let n=e(`burgPreviewObject`);n.setPointerCapture(t.pointerId),n.style.cursor=`grabbing`;let r={x:t.clientX,y:t.clientY},i=e=>{let t=e;O=me(O,t.clientX-r.x,t.clientY-r.y,H()),r={x:t.clientX,y:t.clientY},U()},a=()=>{n.removeEventListener(`pointermove`,i),n.removeEventListener(`pointerup`,a),n.removeEventListener(`pointercancel`,a),n.style.cursor=`grab`};n.addEventListener(`pointermove`,i),n.addEventListener(`pointerup`,a),n.addEventListener(`pointercancel`,a)}var q=0;function Ne(){if(!q){let e=document.createElement(`canvas`).getContext(`webgl`);q=e?e.getParameter(e.MAX_TEXTURE_SIZE):4096}return q}function Pe(){let{width:e,height:t}=H(),n=Math.max(e,t,1);return Ne()/2/(devicePixelRatio*n)}function J(t){let n=l.getPreview(t).preview;if(!n){e(`burgPreviewSection`).style.display=`none`;return}e(`burgPreviewSection`).style.display=`block`;let r=e(`burgPreviewObject`);r.innerHTML=``;let i=document.createElement(`iframe`);if(i.setAttribute(`sandbox`,`allow-scripts allow-same-origin`),i.src=n,r.insertBefore(i,null),M=n.includes(`watabou.github.io`)){let e=Math.max(1,Math.min(4,Pe()));A=e,i.style.width=`${e*100}%`,i.style.height=`${e*100}%`,k=Math.min(32,e*2.5)}else A=1,k=32;G()}function Fe(){let e=F(),t=pack.burgs[e],n=l.getPreview(t).link;n&&v(n)}function Ie(){let e=F(),t=pack.burgs[e];p.prompt(x(`Provide custom URL to the burg map. It can be a link to a generator or just an image. Leave empty to use the default map preview`),{default:l.getPreview(t).link||``,required:!1},n=>{try{l.setLink(e,String(n??``))}catch(e){g(e.message,!1,`error`)}J(t)})}function Y(){let e=F(),t=pack.burgs[e];r.EmblemsEditor.open(`burg`,`burgCOA${e}`,t)}function Le(){let e=F(),t=pack.burgs[e];fe(t.x,t.y,8,2e3)}var X=!1;function Z(){e(`burgRelocate`).classList.toggle(`pressed`),e(`burgRelocate`).classList.contains(`pressed`)?(n(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,Re),g(x(`Click on map to relocate burg. Hold Shift for continuous move`),!0),f.isOn(`cells`)||(f.show(`cells`),X=!0)):(_(),ce(),X&&=(f.hide(`cells`),!1))}function Re(e){let[n,r]=t(e,this);B(()=>l.move(F(),n,r))&&(f.draw(`burgIcons`,`labels`,`routes`,`goods`,`markets`,`trade`),e.shiftKey===!1&&Z())}function Q(){r.NotesEditor.open({type:`burg`,id:F()})}function ze(){let e=F();r.TemperatureGraph.open(e)}function $(){let e=F();r.BurgEconomyOverview.open(e)}function Be(){let e=F();pack.burgs[e].capital?p.message({message:`${b(x(`You cannot remove the capital`),x(`You must change the state capital first`))}`,title:x(`Remove`)}):pack.markets?.some(t=>t.centerBurgId===e)?p.message({message:`${x(`You cannot remove a market center burg. Please remove the market first`)}`,title:x(`Remove`)}):p.confirm({title:x(`Remove`),message:`${x(`Are you sure you want to remove the burg?`)}<br>${x(`This action cannot be reverted`)}`,confirm:x(`Remove`),onConfirm:()=>{l.remove(e),m(),d(`burg`,e),f.draw(`burgIcons`,`labels`,`goods`,`trade`),p.close(`burgEditor`)}})}function Ve(){r.BurgGroupEditor.open()}function He(){clearTimeout(j),e(`burgRelocate`).classList.contains(`pressed`)&&Z(),E=null,e(`burgPreviewObject`).replaceChildren(),p.destroy(`burgEditor`)}var Ue={open:N,refreshName:()=>R(pack.burgs[F()])};export{Ue as BurgEditor};
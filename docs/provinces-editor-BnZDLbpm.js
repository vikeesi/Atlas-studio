import{g as e,m as t}from"./d3-scale-CsvLxqvl.js";import{a as n,n as r}from"./d3-transition-XJOzsGm-.js";import{a as i,i as a,n as o,o as s,p as c}from"./node-utils-DhWtuQhr.js";import{r as l,t as u}from"./d3-hierarchy-CeFSMQzF.js";import{t as d}from"./controllers-Bt1G1WcP.js";import{n as f}from"./military-generator-C6F8AT4c.js";import{c as p}from"./prosperity-BFtCcN7P.js";import{$ as m,A as h,Ft as g,R as _}from"./options-model-CueWZV0Q.js";import{n as v}from"./stability-Dywdos8A.js";import{o as y,s as ee}from"./units-CBPffymp.js";import{at as b,c as x,dt as S,ot as C,s as w,st as T,t as E}from"./layers-B8Mmwceo.js";import{t as D}from"./csv-UkoCDOTV.js";import{H as te,T as ne,f as re,o as ie,s as ae,t as oe,v as se,x as ce,y as le}from"./app-BSI78c6H.js";import{t as ue}from"./development-view-BhV88-oB.js";import{a as de,i as fe,o as pe,r as me,t as O}from"./dialog-GHRgLD6j.js";import{t as he}from"./highlighting-Do51S_Xl.js";import{t as k}from"./state-B2hBYDzv.js";import{F as ge,M as _e,a as A,b as ve,i as j}from"./economy-view-UZRVGAog.js";import{t as ye}from"./annex-mode-8ehp0Apl.js";import{i as be,n as xe}from"./highlight-VgfVUfSO.js";import{m as Se}from"./zoom-CRr-lTZH.js";import{s as M,t as Ce}from"./tooltips-DvZ2wGQx.js";import{S as N,b as we}from"./notices-CIZXw_BD.js";import{c as Te}from"./color-utils-CTVC9aDx.js";import{s as Ee}from"./pack-generator-Cqr2yQ6c.js";import{D as P,O as F,f as I,n as L,r as R}from"./index-Db2ruN-Q.js";var z=`provincesEditor`,B={my:`right top`,at:`right-10 top+10`,of:`svg`},V,H=[],De=[`Id`,`Province`,`Meaning`,`Full Name`,`Form`,`State`,`Color`,`Capital`,`Area`,`Total Population`,`Rural Population`,`Urban Population`,`Burgs`,`Tags`],U=e=>y(e.area);function Oe(e,t=v.getProvince(e.i)?.province){let n=pack.states[e.state];return t&&n?p.ofProvince(n,t,n.economy.collected):null}function ke(e){let t=f.ofProvince(e.i)?.prosperity,n=t==null?`<div data-tip="${j.noData()}" class="placeholder" data-col="prosperity"></div>`:`<div data-tip="${L(_e(t),R(`Click to open the province's economy`))}" class="provinceEconomy pointer" data-col="prosperity">${ge(t)}</div>`,r=v.getProvince(e.i),i=r?Oe(e,r.province):null;return!r||i===null?`${n}<div data-tip="${j.noData()}" class="placeholder" data-col="corruption"></div><div class="placeholder" data-col="stability"></div>`:`${n}
      <div data-tip="${L(j.corruption(),R(`Click to open the province's economy`))}" class="provinceEconomy pointer" data-col="corruption">${P(i)}%</div>
      <div data-tip="${L(j.stability(),R(`Click to open the stability overview`))}" class="provinceStability pointer" data-col="stability">${P(r.stability*100)}%</div>`}var W=e=>P(e.rural*options.map.units.population.scale+e.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),G=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:R(`Province`),width:`7em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`emblem`,width:`1.4em`},{key:`form`,label:R(`Form`),width:`7em`,mobileHidden:!0,sortBy:e=>e.formName||``,sortType:`alpha`},{key:`capital`,label:R(`Capital`),width:`7em`,sortBy:e=>e.burg&&pack.burgs[e.burg]?.name||``,sortType:`alpha`},{key:`state`,label:R(`State`),width:`7em`,permanent:!0,sortBy:e=>pack.states[e.state]?.name||``,sortType:`alpha`},{key:`burgs`,label:R(`Burgs`),width:`5em`,mobileHidden:!0,sortBy:e=>e.burgs?.length||0},{key:`area`,label:R(`Area`),width:`7em`,mobileHidden:!0,defaultSort:`desc`,sortBy:U},{key:`population`,label:R(`Population`),width:`6em`,sortBy:W},{key:`prosperity`,label:R(`Prosperity`),width:`6em`,mobileHidden:!0,tip:L(j.prosperity(),R(`Click a value to open the province's economy`)),sortBy:e=>f.ofProvince(e.i)?.prosperity??-1},{key:`corruption`,label:R(`Corruption`),width:`6em`,hidden:!0,tip:j.corruption(),sortBy:e=>Oe(e)??-1},{key:`stability`,label:R(`Stability`),width:`6em`,mobileHidden:!0,tip:L(j.stability(),R(`Click a value to open the stability overview`)),sortBy:e=>v.getProvince(e.i)?.stability??-1},{key:`development`,label:R(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:R(`Development: the people's average technology, 0–100, and its era`),sortBy:e=>H[e.i]??-1},{key:`tags`,label:R(`Tags`),width:`10em`,hidden:!0,sortBy:e=>g.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`independence`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`focus`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],K=fe({dialogId:z,getData:Y,onUpdate:Fe});function Ae(){options.app.mode||(V=k.get(z,`filters`,()=>({stateId:1,search:``})),O.closeAll(`#provincesEditor, .stable`),E.show(`provinces`,`borders`),E.hide(`states`,`cultures`),Me(),q(),O.open(`provincesEditor`,{title:R(`Provinces Editor`),width:`fit-content`,onClose:ut,position:B}))}function je(){V.search=a(`provincesSearch`).value,k.set(z,`filters`,V),K.reset()}function Me(){O.destroy(`provincesEditor`);let e=`<div id="provincesEditor" class="dialog stable editorDialog">
      <div id="provincesBodySection" class="table" data-type="absolute">
        ${de({dialogId:z,columns:G})}
      </div>
      <div id="provincesFilters" data-tip="${R(`Apply a filter`)}" class="editorFilters">
        <label for="provincesSearch" data-tip="${R(`Filter by name, form, capital, state, or tag`)}">
          ${R(`Search`)}: <input id="provincesSearch" type="search" />
        </label>
      </div>
      <div id="provincesFooter" class="totalLine">
        <div data-tip="${R(`Provinces displayed`)}" style="margin-left: 4px">
          ${R(`Provinces`)}:&nbsp;<span id="provincesFooterNumber">0</span>
        </div>
        <div data-tip="${R(`Number of burgs`)}" style="margin-left: 12px" data-col="burgs">
          ${R(`Burgs`)}:&nbsp;<span id="provincesFooterBurgs">0</span>
        </div>
        <div data-tip="${R(`Average area`)}" style="margin-left: 14px" data-col="area">
          ${R(`Mean area`)}:&nbsp;<span id="provincesFooterArea">0</span>
        </div>
        <div data-tip="${R(`Average population`)}" style="margin-left: 14px" data-col="population">
          ${R(`Mean population`)}:&nbsp;<span id="provincesFooterPopulation">0</span>
        </div>
      </div>
      <div id="provincesBottom" class="editorToolbar">
        <button id="provincesEditorRefresh" data-tip="${R(`Refresh`)}" class="icon-cw"></button>
        <button id="provincesEditStyle" data-tip="${R(`Edit style in Style Editor`)}" class="icon-adjust"></button>
        <button
          id="provincesRecolor"
          data-tip="${R(`Recolor listed provinces based on state color`)}"
          class="icon-paint-roller"
        ></button>
        <button
          id="provincesPercentage"
          data-tip="${R(`Toggle percentage / absolute values views`)}"
          class="icon-percent"
        ></button>
        <button id="provincesChart" data-tip="${R(`Provinces chart`)}" class="icon-chart-area"></button>
        <button
          id="regenerateProvinceNames"
          data-tip="${R(`Regenerate province names based on assigned culture`)}"
          class="icon-retweet"
        ></button>
        <button
          id="provincesExport"
          data-tip="${R(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
        <button id="provincesImport" data-tip="${R(`Upload data from a CSV file`)}" class="icon-upload"></button>
        <button id="provincesManually" data-tip="${R(`Manually re-assign provinces`)}" class="icon-brush"></button>
        <button
          id="provincesRelease"
          data-tip="${R(`Release all provinces. It will make all provinces with burgs independent`)}"
          class="icon-flag"
        ></button>
        <button
          id="provincesAdd"
          data-tip="${L(R(`Add`),R(`Hold Shift to add multiple`))}"
          class="icon-plus"
        ></button>
        <button id="provincesMerge" data-tip="${R(`Merge several provinces into one`)}" class="icon-layer-group"></button>
        <button
          id="provincesAnnex"
          data-tip="${L(R(`Annex provinces: click the annexing province, then the provinces of the same state it absorbs`),R(`Hold Shift to keep annexing`))}"
          class="icon-crown"
        ></button>
        <button
          id="provincesRemoveAll"
          data-tip="${L(R(`Remove all provinces`),R(`States will remain as they are`))}"
          class="icon-trash"
        ></button>
        <span>${R(`State`)}: </span>
        <select id="provincesFilterState"></select>
      </div>
    </div>`;a(`dialogs`).insertAdjacentHTML(`beforeend`,e);let t=a(`provincesSearch`);t.value=V.search??``,t.addEventListener(`input`,je),ie(z,K.reset),me({dialogId:z,columns:G,onUpdate:()=>O.update(z,{width:`fit-content`,position:B})}),he(`provincesEditor`,({cellId:e})=>pack.cells.province[e]),a(`provincesEditorRefresh`).addEventListener(`click`,q),a(`provincesEditStyle`).addEventListener(`click`,()=>void d.StyleEditor.open(`provinces`)),a(`provincesFilterState`).addEventListener(`change`,e=>{V.stateId=+e.target.value,k.set(z,`filters`,V),K.reset()}),a(`provincesPercentage`).addEventListener(`click`,et),a(`provincesChart`).addEventListener(`click`,tt),a(`regenerateProvinceNames`).addEventListener(`click`,Ne),a(`provincesExport`).addEventListener(`click`,ct),a(`provincesImport`).addEventListener(`click`,()=>D.pick(_t)),a(`provincesRemoveAll`).addEventListener(`click`,lt),a(`provincesManually`).addEventListener(`click`,rt),a(`provincesRelease`).addEventListener(`click`,nt),a(`provincesAdd`).addEventListener(`click`,at),a(`provincesMerge`).addEventListener(`click`,dt),a(`provincesAnnex`).addEventListener(`click`,$.toggle),a(`provincesRecolor`).addEventListener(`click`,st),a(`provincesBodySection`).addEventListener(`click`,e=>{if(options.app.mode)return;let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=+r.dataset.id,a=pack.provinces[i].state;t.tagName===`FILL-BOX`?ze(t):t.dataset.col===`form`?Je(i):n.contains(`name`)?qe(i):n.contains(`coaIcon`)?d.EmblemsEditor.open(`province`,`provinceCOA${i}`,pack.provinces[i]):n.contains(`icon-star-empty`)?Be(i):n.contains(`icon-flag-empty`)?Ve(i):n.contains(`icon-dot-circled`)?d.BurgsOverview.open({stateId:a}):n.contains(`culturePopulation`)?We(i):n.contains(`provinceStability`)?d.StabilityOverview.open(a):n.contains(`provinceEconomy`)?d.EconomyOverview.open(`province`,i):n.contains(`icon-target`)?xe(c(E.get(`provinces`).find()).select(`#province${i}`).node(),8):n.contains(`icon-pin`)?Ge(i,n):n.contains(`icon-book`)?d.NotesEditor.open({type:`province`,id:i}):n.contains(`icon-trash-empty`)?Ke(i):(n.contains(`icon-lock`)||n.contains(`icon-lock-open`))&&gt(i,n)}),a(`provincesBodySection`).addEventListener(`change`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=+r.dataset.id;n.contains(`cultureBase`)&&$e(i,r,t.value)})}function q(){J(),Pe(),K.reset()}function Ne(){_.regenerateNames(Y().filter(({lock:e})=>!e)),K.refresh(),E.draw(`labels`)}function J(){let{cells:e,provinces:t,burgs:n}=pack;t.forEach(e=>{e.i&&!e.removed&&(e.area=e.rural=e.urban=0,e.burgs=[],(e.burg&&!n[e.burg]||n[e.burg]?.removed)&&(e.burg=0))});for(let r of e.i){let i=e.province[r];i&&(t[i].area+=e.area[r],t[i].rural+=e.pop[r],e.burg[r]&&(t[i].urban+=n[e.burg[r]].population??0,t[i].burgs.push(e.burg[r])))}t.forEach(e=>{e.i&&!e.removed&&!e.burg&&e.burgs.length&&(e.burg=e.burgs[0])})}function Pe(){let e=a(`provincesFilterState`);V.stateId!==-1&&!pack.states.some(e=>e.i===V.stateId&&!e.removed)&&(V.stateId=-1),e.options.length=0,e.options.add(new Option(R(`All`),`-1`,!1,V.stateId===-1)),pack.states.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(t=>{e.options.add(new Option(t.name,String(t.i),!1,t.i===V.stateId))}),k.set(z,`filters`,V)}function Y(){H=m.getAverages(pack.cells.province);let e=pack.provinces.filter(e=>e.i&&!e.removed),t=V.stateId===-1?e:e.filter(e=>e.state===V.stateId),n=V?.search?.toLowerCase().trim();return n&&(t=t.filter(e=>{let t=e.burg?pack.burgs[e.burg]?.name:``,r=pack.states[e.state]?.name;return g.matches(n,e.name,e.tags,[e.formName,t,r])})),ae(z,t,G)}function Fe(e){let t=a(`provincesBodySection`),n=` ${ee()}`,r=e.all.reduce((e,t)=>({area:e.area+U(t),population:e.population+W(t),burgs:e.burgs+t.burgs.length}),{area:0,population:0,burgs:0}),i=t.dataset.type===`percentage`,o=e.rows.map(e=>{let t=U(e),a=e.rural*options.map.units.population.scale,o=e.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate,s=W(e),l=L(`${R(`Total population`)}: ${F(s)}`,`${R(`Rural population`)}: ${F(a)}`,`${R(`Urban population`)}: ${F(o)}`),u=pack.states[e.state].name,d=e.burg&&e.burg!==pack.states[e.state].capital,f=c(`#deftemp`).select(`#fog #focusProvince${e.i}`).size();return S.trigger(`provinceCOA${e.i}`,e.coa),`<div class="states" data-id=${e.i}>
      <fill-box data-col="color" fill="${e.color}"></fill-box>
      <input data-col="name" data-tip="${L(R(`Name`),R(`Click to change`))}" class="name pointer" value="${e.name}" readonly />
      <svg data-col="emblem" data-tip="${R(`Edit Emblem`)}" class="coaIcon pointer" viewBox="0 0 200 200"><use href="#provinceCOA${e.i}"></use></svg>
      <input data-col="form" data-tip="${L(R(`Form name`),R(`Click to change`))}" class="name pointer" value="${e.formName}" readonly />
      <div data-col="capital">
        <span data-tip="${L(R(`Province capital`),R(`Click to zoom`))}" class="icon-star-empty pointer ${e.burg?``:`placeholder`}"></span>
        <select data-tip="${L(R(`Province capital`),R(`Click to select from burgs within the state`),R(`No capital means the province is governed from the state capital`))}" class="cultureBase ${e.burgs.length?``:`placeholder`}">${e.burgs.length?Le(e.burgs,e.burg):``}</select>
      </div>
      <input data-col="state" data-tip="${R(`Province owner`)}" class="provinceOwner" value="${u}" disabled>
      <div data-col="burgs">
        <span data-tip="${R(`Click to overview province burgs`)}" class="icon-dot-circled pointer"></span>
        <span data-tip="${R(`Number of burgs`)}" class="provinceBurgs">${i?`${P(r.burgs?e.burgs.length/r.burgs*100:0)}%`:e.burgs.length}</span>
      </div>
      <div data-col="area">
        <span data-tip="${R(`Province area`)}" class="icon-map-o" style="padding-right: 4px"></span>
        <span data-tip="${R(`Province area`)}" class="biomeArea">${i?`${P(r.area?t/r.area*100:0)}%`:F(t)+n}</span>
      </div>
      <div data-col="population">
        <span data-tip="${l}" class="icon-male"></span>
        <span data-tip="${l}" class="culturePopulation">${i?`${P(r.population?s/r.population*100:0)}%`:F(s)}</span>
      </div>
      ${ke(e)}
      ${H[e.i]===void 0?`<div class="placeholder" data-col="development"></div>`:`<div data-tip="${ue(H[e.i])}" data-col="development">${P(H[e.i])}</div>`}
      <div data-col="tags">
        <input
          data-tip="${R(`Tags (comma-separated)`)}"
          class="provinceTags"
          value="${g.format(e.tags)}"
          placeholder="${R(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      ${ce(R(`Edit free text notes (legend)`))}
      <span data-col="independence" data-tip="${R(`Declare province independence (turn non-capital province with burgs into a new state)`)}" class="icon-flag-empty ${d?``:`placeholder`}"></span>
      <span data-col="locate" data-tip="${R(`Locate on map`)}" class="icon-target"></span>
      <span data-col="focus" data-tip="${R(`Toggle province focus`)}" class="icon-pin ${f?``:` inactive`}"></span>
      <span data-col="lock" data-tip="${R(`Lock`)}" class="icon-lock${e.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${R(`Remove`)}" class="icon-trash-empty"></span>
    </div>`}).join(``);t.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),t.insertAdjacentHTML(`beforeend`,o),a(`provincesFooterNumber`).innerHTML=String(e.all.length),a(`provincesFooterBurgs`).innerHTML=String(r.burgs),a(`provincesFooterArea`).innerHTML=e.all.length?F(r.area/e.all.length)+n:`0${n}`,a(`provincesFooterPopulation`).innerHTML=e.all.length?F(r.population/e.all.length):`0`,a(`provincesFooterArea`).dataset.area=String(r.area),a(`provincesFooterPopulation`).dataset.population=String(r.population),pe(a(`provincesFooter`),e,K.goto),t.querySelectorAll(`div.states`).forEach(e=>{e.addEventListener(`mouseenter`,Re),e.addEventListener(`mouseleave`,X)}),t.querySelectorAll(`input.provinceTags`).forEach(e=>{e.addEventListener(`change`,Ie)}),O.update(z,{width:`fit-content`,position:B})}function Ie(){let e=this.closest(`.states`),t=Number(e.dataset.id),n=pack.provinces[t];n&&(g.set(n,this.value),this.value=g.format(n.tags),V.search&&K.refresh())}function Le(e,t){let n=``;return e.forEach(e=>{n+=`<option ${e===t?`selected`:``} value="${e}">${pack.burgs[e].name}</option>`}),n}function Re(e){let t=+e.target.dataset.id,i=a(`provincesBodySection`).querySelector(`div[data-id='${t}']`);if(i&&i.classList.add(`active`),!E.isOn(`provinces`)||options.app.mode)return;let o=r().duration(2e3).ease(n);c(E.get(`provinces`).find()).select(`#province${t}`).raise().transition(o).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`)}function X(e){let t=(e?.target)?.dataset?.id,n=t?+t:null;if(n){let e=a(`provincesBodySection`).querySelector(`div[data-id='${n}']`);e&&e.classList.remove(`active`)}!E.isOn(`provinces`)||!n||c(E.get(`provinces`).find()).select(`#province${n}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),c(E.get(`debug`).find()).selectAll(`.highlight`).remove()}function ze(e){let t=e.getAttribute(`fill`),n=+e.closest(`.states`).dataset.id;d.ColorPicker.open(t,t=>{e.fill=t,pack.provinces[n].color=t,E.draw(`provinces`)})}function Be(e){let t=pack.provinces[e].burg,{x:n,y:r}=pack.burgs[t];Se(n,r,8,2e3)}function Ve(e){O.confirm({title:R(`Declare independence`),message:`${R(`Are you sure you want to declare province independence?`)}<br>${R(`It will turn province into a new state`)}`,confirm:R(`Declare`),onConfirm:()=>{let t=He(e);if(!t)return;let[n,r]=t;Ue([n],[r])}})}function He(e){let t=pack.provinces[e].state;try{let n=_.declareIndependence(e);return T(`province`,e),[t,n]}catch(e){M(I(e),!1,`error`)}}function Ue(e,t){let n=N([...e,...t]);E.hide(`provinces`),E.show(`states`,`borders`),E.draw(`burgIcons`,`labels`),C(n.map(e=>[`state`,e])),x(),O.closeAll(),d.StatesEditor.open()}function We(e){let t=pack.provinces[e];if(!pack.cells.i.filter(t=>pack.cells.province[t]===e).length){M(R(`No cells, cannot change population`),!1,`error`);return}let n=P(t.rural*options.map.units.population.scale),r=P(t.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),i=n+r,o=e=>Number(e).toLocaleString();O.message({message:` ${R(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${n} style="width:6em" /> ${R(`Urban`)}:
    <input type="number" min="0" step="1" id="urbanPop" value=${r} style="width:6em" ${t.burgs.length?``:`disabled`} />
    <p>${R(`Total population`)}: ${o(i)} ⇒ <span id="totalPop">${o(i)}</span> (<span id="totalPopPerc">100</span>%)</p>`,title:R(`Change province population`),width:`24em`,buttons:[{label:R(`Apply`),onClick:()=>{u()}},{label:R(`Cancel`)}]});let s=a(`ruralPop`),c=a(`urbanPop`),l=()=>{let e=s.valueAsNumber+c.valueAsNumber;Number.isNaN(e)||(a(`totalPop`).innerHTML=o(e),a(`totalPopPerc`).innerHTML=String(P(e/i*100)))};s.oninput=()=>l(),c.oninput=()=>l();function u(){try{_.setPopulation(e,+s.value||0,+c.value||0)}catch(e){M(I(e),!1,`error`);return}E.draw(`population`),q()}}function Ge(e,t){let n=c(E.get(`provinces`).find()).select(`#province${e}`).attr(`d`),r=`focusProvince${e}`;t.contains(`inactive`)?w(r,n):x(r),t.toggle(`inactive`)}function Ke(e){O.confirm({title:R(`Remove`),message:`${R(`Are you sure you want to remove the province?`)}<br>${R(`This action cannot be reverted`)}`,confirm:R(`Remove`),onConfirm:()=>{_.remove(e),se(),x(`focusProvince${e}`),T(`province`,e);let t=c(E.get(`provinces`).find()).select(`#provincesBody`);t.select(`#province${e}`).remove(),t.select(`#province-gap${e}`).remove(),E.draw(`borders`),E.draw(`labels`),q()}})}function qe(e){let t=pack.provinces[e];d.NameEditor.openPlace(`province`,e,{owner:z,full:{name:t.fullName,edit:()=>Je(e)},onApply:()=>{E.draw(`provinces`),E.draw(`labels`),q()}})}function Je(e){Ye();let t=pack.provinces[e];a(`provinceFormEditor`).dataset.province=String(e),a(`provinceFormEditorName`).textContent=t.name,a(`provinceFormEditorNameEdit`).addEventListener(`click`,()=>{Qe(t),O.close(`provinceFormEditor`),qe(e)}),o(a(`provinceFormEditorSelect`),t.formName),a(`provinceFormEditorFull`).value=t.fullName,O.open(`provinceFormEditor`,{title:R(`Form and full name`),buttons:[{label:R(`Apply`),onClick:()=>{Qe(t),O.close(`provinceFormEditor`)}},{label:R(`Cancel`),onClick:()=>O.close(`provinceFormEditor`)}],position:{my:`center`,at:`center`,of:`svg`}})}function Ye(){O.destroy(`provinceFormEditor`);let e=`<div id="provinceFormEditor" class="dialog" data-province="0">
      <style>
        #provinceFormEditor div.label { display: inline-block; width: 5.5em; padding: 0.3em 0; }
      </style>
      <div>
        <div class="label">${R(`Short name`)}:</div>
        <span id="provinceFormEditorName"></span>
        ${le(`provinceFormEditorNameEdit`)}
      </div>
      <div data-tip="${R(`Select form name`)}">
        <div data-tip="${R(`Form name`)}" class="label">${R(`Form name`)}:</div>
        <select id="provinceFormEditorSelect" style="display: inline-block; width: 11em; height: 1.645em">
          <option value="">${R(`blank`)}</option>
          <option value="Area">${R(`Area`)}</option>
          <option value="Autonomy">${R(`Autonomy`)}</option>
          <option value="Barony">${R(`Barony`)}</option>
          <option value="Canton">${R(`Canton`)}</option>
          <option value="Captaincy">${R(`Captaincy`)}</option>
          <option value="Chiefdom">${R(`Chiefdom`)}</option>
          <option value="Clan">${R(`Clan`)}</option>
          <option value="Colony">${R(`Colony`)}</option>
          <option value="Council">${R(`Council`)}</option>
          <option value="County">${R(`County`)}</option>
          <option value="Deanery">${R(`Deanery`)}</option>
          <option value="Department">${R(`Department`)}</option>
          <option value="Dependency">${R(`Dependency`)}</option>
          <option value="Diaconate">${R(`Diaconate`)}</option>
          <option value="District">${R(`District`)}</option>
          <option value="Earldom">${R(`Earldom`)}</option>
          <option value="Governorate">${R(`Governorate`)}</option>
          <option value="Island">${R(`Island`)}</option>
          <option value="Islands">${R(`Islands`)}</option>
          <option value="Land">${R(`Land`)}</option>
          <option value="Landgrave">${R(`Landgrave`)}</option>
          <option value="Mandate">${R(`Mandate`)}</option>
          <option value="Margrave">${R(`Margrave`)}</option>
          <option value="Municipality">${R(`Municipality`)}</option>
          <option value="Occupation zone">${R(`Occupation zone`)}</option>
          <option value="Parish">${R(`Parish`)}</option>
          <option value="Prefecture">${R(`Prefecture`)}</option>
          <option value="Province">${R(`Province`)}</option>
          <option value="Region">${R(`Region`)}</option>
          <option value="Republic">${R(`Republic`)}</option>
          <option value="Reservation">${R(`Reservation`)}</option>
          <option value="Seneschalty">${R(`Seneschalty`)}</option>
          <option value="Shire">${R(`Shire`)}</option>
          <option value="State">${R(`State`)}</option>
          <option value="Territory">${R(`Territory`)}</option>
          <option value="Tribe">${R(`Tribe`)}</option>
        </select>
        <input
          id="provinceFormEditorCustom"
          placeholder="${R(`Enter custom form name`)}"
          data-tip="${R(`Create custom province form name`)}"
          style="display: none; width: 11em"
        />
        <span
          id="provinceFormEditorAdd"
          data-tip="${R(`Click to add custom province form name to the list`)}"
          class="icon-plus pointer"
        ></span>
      </div>
      <div>
        <div data-tip="${R(`Full name`)}" class="label">${R(`Full name`)}:</div>
        <input
          id="provinceFormEditorFull"
          data-tip="${R(`Type to change the full name`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 11em"
        />
        ${ne(`provinceFormEditorFullSpeak`)}
        <span
          id="provinceFormEditorFullRegenerate"
          data-tip="${R(`Click to re-generate full name`)}"
          class="icon-arrows-cw pointer"
        ></span>
      </div>
    </div>`;a(`dialogs`).insertAdjacentHTML(`beforeend`,e),a(`provinceFormEditorAdd`).addEventListener(`click`,Xe),a(`provinceFormEditorFullRegenerate`).addEventListener(`click`,Ze),a(`provinceFormEditorFullSpeak`).addEventListener(`click`,()=>oe(a(`provinceFormEditorFull`).value))}function Xe(){let e=a(`provinceFormEditorCustom`),t=a(`provinceFormEditorSelect`),n=e.value,r=e.style.display===`inline-block`;e.style.display=r?`none`:`inline-block`,t.style.display=r?`inline-block`:`none`,r&&o(t,n)}function Ze(){let{name:e}=pack.provinces[+a(`provinceFormEditor`).dataset.province],t=a(`provinceFormEditorSelect`).value;a(`provinceFormEditorFull`).value=t?`${e} ${t}`:e}function Qe(e){let t=a(`provinceFormEditorSelect`).value,n=a(`provinceFormEditorFull`).value.trim();t!==(e.formName??``)&&_.setForm(e.i,t),n&&n!==e.fullName&&_.setFullName(e.i,n),E.draw(`provinces`),E.draw(`labels`),q()}function $e(e,t,n){_.setCapital(e,+n),t.dataset.capital=pack.burgs[+n].name}function et(){let e=a(`provincesBodySection`);e.dataset.type=e.dataset.type===`absolute`?`percentage`:`absolute`,K.refresh()}function tt(){J();let t=t=>!t.i||t.removed||t.color?.[0]!==`#`?`#666`:String(e(t.color).darker()),n=pack.states.map(e=>({id:e.i,state:e.i?0:null,color:t(e)})),r=pack.provinces.filter(e=>e.i&&!e.removed).map(e=>({id:e.i+n.length-1,i:e.i,state:e.state,color:e.color,name:e.name,fullName:e.fullName,area:e.area,urban:e.urban,rural:e.rural})),o=[...n,...r],s=l().id(e=>String(e.id)).parentId(e=>e.state==null?null:String(e.state))(o).sum(e=>e.area??0),d=+a(`uiSize`).value,f=300+300*d,p=90+90*d,m={top:10,right:10,bottom:0,left:10},h=f-m.left-m.right,g=p-m.top-m.bottom,_=u().size([h,g]).padding(2),v=document.createElement(`div`);v.innerHTML=`<style>
    #provincesTree text { pointer-events: none; user-select: none; stroke: none; font-size: 11px }
    #provincesTree .selected { stroke: #c13119; stroke-width: 2 }
  </style>
  <select id="provincesTreeType" style="display:block; margin-left:13px; font-size:11px">
    <option value="area" selected>${R(`Area`)}</option>
    <option value="population">${R(`Total population`)}</option>
    <option value="rural">${R(`Rural population`)}</option>
    <option value="urban">${R(`Urban population`)}</option>
  </select><div id='provinceInfo' style="text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px">&#8205;</div>`;let b=c(v).insert(`svg`,`#provinceInfo`).attr(`id`,`provincesTree`).attr(`width`,f).attr(`height`,p).attr(`font-size`,`10px`).append(`g`).attr(`transform`,`translate(10, 0)`);v.querySelector(`#provincesTreeType`).addEventListener(`change`,T);let x=b.selectAll(`g`).data(_(s).leaves()).enter().append(`g`).attr(`data-id`,e=>e.data.i??null).on(`mouseenter`,(e,t)=>S(e,t)).on(`mouseleave`,e=>C(e));function S(e,t){c(e.currentTarget).select(`rect`).classed(`selected`,!0);let n=t.data.fullName,r=pack.states[t.data.state].fullName,i=`${y(t.data.area)} ${ee()}`,o=P(t.data.rural*options.map.units.population.scale),s=P(t.data.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),l=a(`provincesTreeType`).value,u=l===`area`?`${R(`Area`)}: ${i}`:l===`rural`?`${R(`Rural population`)}: ${F(o)}`:l===`urban`?`${R(`Urban population`)}: ${F(s)}`:`${R(`Population`)}: ${F(o+s)}`;a(`provinceInfo`).innerHTML=`${n}. ${r}. ${u}`,Re(e)}function C(e){X(e),i(`provinceInfo`)&&(a(`provinceInfo`).innerHTML=`&#8205;`,c(e.currentTarget).select(`rect`).classed(`selected`,!1))}x.append(`rect`).attr(`stroke`,e=>e.parent.data.color??null).attr(`stroke-width`,1).attr(`fill`,e=>e.data.color??null).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0).attr(`width`,e=>e.x1-e.x0).attr(`height`,e=>e.y1-e.y0),x.append(`text`).attr(`text-rendering`,`optimizeSpeed`).attr(`dx`,`.2em`).attr(`dy`,`1em`).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0);function w(){x.select(`text`).each(function(e){this.innerHTML=e.data.name??``;let t=this.getBBox();t.y+t.height>e.y1+1&&(this.innerHTML=``);for(let n=0;n<15&&t.width>0&&t.x+t.width>e.x1;n++){if(this.innerHTML.length<3){this.innerHTML=``;break}this.innerHTML=`${this.innerHTML.slice(0,-2)}…`,t=this.getBBox()}})}function T(){let e=this.value===`area`?e=>e.area??0:this.value===`rural`?e=>e.rural??0:this.value===`urban`?e=>e.urban??0:e=>(e.rural??0)+(e.urban??0);s.sum(e),x.data(_(s).leaves()),x.select(`rect`).transition().duration(1500).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0).attr(`width`,e=>e.x1-e.x0).attr(`height`,e=>e.y1-e.y0),x.select(`text`).transition().duration(1500).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0),setTimeout(w,2e3)}O.message({message:v,title:R(`Provinces chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]}),w()}function nt(){O.confirm({title:R(`Release provinces`),message:`${R(`Are you sure you want to release all provinces?`)}<br>${R(`It will turn all separable provinces into independent states.`)}<br>${R(`Capital province and provinces without any burgs will state as they are`)}`,confirm:R(`Release`),onConfirm:()=>{let e=[],t=[];Y().forEach(n=>{if(!n.burg||n.burg===pack.states[n.state].capital||n.burgs.some(e=>pack.burgs[e].capital))return;let r=He(n.i);r&&(e.push(r[0]),t.push(r[1]))}),Ue(N(e),t)}})}function rt(){E.show(`provinces`,`borders`),d.PaintEditor.open({title:R(`Paint Provinces`),parentDialogId:z,onClose:Ae,items:Y().map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`})),getValue:e=>pack.cells.province[e],filterCell:(e,t,n)=>!Ee(e,pack)||!pack.cells.state[e]||pack.cells.state[e]!==pack.provinces[n].state?!1:!t||e!==pack.provinces[t].center||(M(R(`Province center cannot be assigned to a different region. Please remove the province first`),!1,`error`),!1),dontOverrideControl:!0,onApply:it})}function it(e){for(let[t,n]of we(e))_.setCells(t,n);E.draw(`borders`,`provinces`),E.draw(`labels`),i(z)&&q()}function at(){this.classList.contains(`pressed`)?Z():(options.app.mode=`addProvince`,this.classList.add(`pressed`),M(R(`Click on the map to place a new province center`),!0),c(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ot),a(`provincesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function ot(e){let[t,n]=s(e,this),r;try{r=_.add(t,n)}catch(e){M(I(e),!1,`error`);return}e.shiftKey===!1&&Z(),b(`province`,r),E.draw(`borders`,`provinces`,`labels`),J(),V.stateId=pack.provinces[r].state,k.set(z,`filters`,V),a(`provincesFilterState`).value=String(V.stateId),K.reset()}function Z(){options.app.mode=null,re(),Ce(),a(`provincesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=a(`provincesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}function st(){let n=V.stateId;pack.provinces.forEach(r=>{if(!r||r.removed||n!==-1&&r.state!==n)return;let i=pack.states[r.state].color,a=Te();r.color=i[0]===`#`?e(t(i,a)(.2)).hex():a}),E.draw(`provinces`),K.refresh()}function ct(){let e=options.map.units.area.unit===`square`?`${options.map.units.distance.unit}2`:options.map.units.area.unit,{scale:t,urbanization:n}=options.map.units.population,r=[...De,...A].map(t=>t===`Area`?`Area ${e}`:t),i=Y().map(e=>[e.i,e.name,e.meaning?h.write(e.meaning):``,e.fullName,e.formName,pack.states[e.state].name,e.color,e.burg?pack.burgs[e.burg].name:``,U(e),W(e),Math.round(e.rural*t),Math.round(e.urban*t*n.rate),e.burgs.length,g.format(e.tags),...ve(e.i)]);D.download(`Provinces`,r,i)}function lt(){O.confirm({title:R(`Remove all provinces`),message:`${R(`Are you sure you want to remove all provinces?`)}<br>${R(`This action cannot be reverted`)}`,confirm:R(`Remove`),onConfirm:()=>{pack.provinces.forEach(e=>{e.i&&T(`province`,e.i)}),pack.provinces=[0],pack.cells.province=new Uint16Array(pack.cells.i.length),pack.states.forEach(e=>{e.provinces=[]}),x(),E.draw(`borders`),c(E.get(`provinces`).find()).select(`#provincesBody`).remove(),E.hide(`provinces`),E.draw(`labels`),K.reset()}})}function ut(){options.app.mode===`addProvince`&&Z(),$.exit(),d.ColorPicker.close(),H=[],O.destroy(`provincesEditor`)}function dt(){let e=V.stateId;if(e===-1){O.message({message:R(`Please select a specific state from the filter to merge provinces within that state.`),title:R(`Merge Provinces`)});return}let t=pack.provinces.filter(t=>t.i&&!t.removed&&t.state===e);if(t.length<2){O.message({message:R(`Not enough provinces in the selected state to merge.`),title:R(`Merge Provinces`)});return}let n=t.map(e=>`
    <div data-id="${e.i}" data-tip="${e.fullName||e.name}" style="cursor:default">
      <input type="radio" name="rulingProvince" value="${e.i}" />
      ${te(`selectProvince${e.i}`,`<fill-box fill="${e.color}" disabled></fill-box>${Q(e.i)}${e.name}`,`name="provincesToMerge" value="${e.i}"`)}
    </div>
  `).join(``);O.message({id:`mergeProvinces`,message:`
    <form id='mergeProvincesForm' style="overflow: hidden; display: flex; flex-direction: column; gap: 1em;">
      <p style="margin:0">
        ${R(`Check the checkbox next to each province you want to merge. Use the radio button to pick the primary province that will absorb all others. Hover over a row to highlight the province on the map.`)}
      </p>
      <main style='display: grid; grid-template-columns: 1fr 1fr; gap: .3em;'>
        ${n}
      </main>
    </form>
  `,width:600,title:R(`Merge Provinces`),onClose:()=>X(),buttons:[{label:R(`Merge`),onClick:()=>{let e=new FormData(a(`mergeProvincesForm`)),t=Number(e.get(`rulingProvince`));if(!t)return M(R(`Please select a province to merge into`),!1,`error`),!1;let n=e.getAll(`provincesToMerge`).map(Number).filter(e=>e!==t);return n.length?(ft(n,t,()=>O.close(`mergeProvinces`)),!1):(M(R(`Please select several provinces to merge`),!1,`error`),!1)}},{label:R(`Cancel`)}]}),a(`mergeProvincesForm`).querySelectorAll(`div[data-id]`).forEach(e=>{e.addEventListener(`mouseenter`,pt),e.addEventListener(`mouseleave`,X)})}var Q=e=>`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#provinceCOA${e}"></use></svg>`;function ft(e,t,n){O.confirm({title:R(`Merge Provinces`),message:`
      <p>${R(`The following provinces will be removed`)}: ${e.map(e=>`${Q(e)}${pack.provinces[e].name}`).join(`, `)}.</p>
      <p>${R(`Removed provinces data (burgs and cells) will be assigned to {{- province}}.`,{province:`${Q(t)}${pack.provinces[t].name}`})}</p>
      <p>${L(R(`Are you sure you want to merge provinces?`),R(`This action cannot be reverted`))}</p>`,confirm:R(`Merge`),onConfirm:()=>{ht(e,t),n?.()}})}var $=ye({buttonId:`provincesAnnex`,bodySectionId:`provincesBodySection`,tips:{start:L(R(`Click the province that annexes, then the provinces it absorbs`),R(`Hold Shift to keep annexing`)),pickLand:R(`Click on a land cell to pick a province`),nothingHere:R(`There is no province here`),annexing:e=>L(R(`Annexing into {{province}}`,{province:e}),R(`Click the provinces to annex`),R(`Hold Shift to keep annexing`)),isParent:e=>R(`{{province}} is the annexing province`,{province:e})},ownerOf:e=>pack.cells.province[e],colorOf:e=>pack.provinces[e].color,nameOf:e=>pack.provinces[e].name,rejectReason:(e,t)=>pack.provinces[t].state===pack.provinces[e].state?void 0:R(`{{province}} belongs to another state. Merge states first, or pick a province of {{state}}`,{province:pack.provinces[t].name,state:pack.states[pack.provinces[e].state].name}),commit:(e,t)=>ft(t,e)});function pt(e){if(!E.isOn(`provinces`))return;let t=+e.currentTarget.dataset.id;if(!t)return;let n=c(E.get(`provinces`).find()).select(`#province${t}`).attr(`d`);n&&(X(e),be(n))}function mt(e){x(`focusProvince${e}`),T(`province`,e)}function ht(e,t){for(let n of e)n!==t&&mt(n);_.merge(t,e),J(),E.draw(`provinces`,`borders`,`labels`),x(),c(E.get(`debug`).find()).selectAll(`.highlight`).remove(),q()}function gt(e,t){_.setLocked(e,!pack.provinces[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}async function _t(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>{let t=pack.provinces[e];return e&&t&&!t.removed?t:void 0},i=[`Province`,`Meaning`,`Full Name`,`Form`,`Tags`];await d.CsvUpload.update(e,[...De,...A],{find:r,units:[`Area`],text:i},(e,i)=>{let a=r(e),o=a.fullName;i.named(`Province`,`province`,a),i.apply(`Form`,t=>_.setForm(e,t),a.formName),i.apply(`Full Name`,t=>_.setFullName(e,t),o),i.apply(`Color`,t=>_.recolor(e,t),a.color),i.apply(`State`,t=>_.setState(e,D.byName(pack.states,t).i),pack.states[a.state].name);let s=t=>pack.cells.province[t.cell]===e;i.apply(`Capital`,t=>_.setCapital(e,D.byName(pack.burgs,t,s).i),pack.burgs[a.burg]?.name),i.assign(`Tags`,e=>g.set(a,e),g.format(a.tags)),i.population([(a.rural??0)*t,(a.urban??0)*t*n.rate],(t,n)=>_.setPopulation(e,t,n))})&&(E.draw(`states`,`provinces`,`borders`,`burgIcons`,`labels`,`emblems`,`population`),q())}var vt={open:Ae,showChart:tt};export{vt as ProvincesEditor};
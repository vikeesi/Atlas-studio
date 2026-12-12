import{n as e,r as t}from"./d3-hierarchy-CeFSMQzF.js";import{a as n,i as r,p as i}from"./node-utils-DhWtuQhr.js";import{t as a}from"./controllers-Bt1G1WcP.js";import{A as o,Ft as s,cn as c,v as l}from"./options-model-CueWZV0Q.js";import{n as u}from"./prosperity-BFtCcN7P.js";import{h as d,n as f,w as p}from"./units-CBPffymp.js";import{st as m,t as h}from"./layers-B8Mmwceo.js";import{t as g}from"./csv-UkoCDOTV.js";import{t as _}from"./development-view-BhV88-oB.js";import{a as v,i as y,o as b,r as ee,t as x}from"./dialog-GHRgLD6j.js";import{o as S,s as C,v as w}from"./app-BSI78c6H.js";import{t as te}from"./highlighting-Do51S_Xl.js";import{t as T}from"./state-B2hBYDzv.js";import{F as E,M as ne,_ as re,c as ie,i as D,l as O,n as k,y as ae}from"./economy-view-UZRVGAog.js";import{m as A}from"./zoom-CRr-lTZH.js";import{s as j}from"./tooltips-DvZ2wGQx.js";import{l as oe,u as se}from"./notices-CIZXw_BD.js";import{D as M,O as N,n as P,r as F}from"./index-Db2ruN-Q.js";var I=`burgsOverview`,L=`Id.Burg.Meaning.Province.Province Full Name.State.State Full Name.Culture.Religion.Group.Type.Population.Market.Product.Wealth.Prosperity.Balance.Adjustments.X.Y.Latitude.Longitude.Elevation.Temperature.Temperature likeness.Capital.Port.Citadel.Walls.Plaza.Temple.Shanty Town.Emblem.Preview link.Tags`.split(`.`),R={my:`right top`,at:`right-10 top+10`,of:`svg`},z,B=[{key:`locate`,width:`0.8em`,permanent:!0},{key:`name`,label:F(`Burg`),width:`8em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`province`,label:F(`Province`),width:`8em`,hidden:!0,mobileHidden:!0,sortType:`alpha`,sortBy:e=>{let t=pack.cells.province[e.cell];return t&&pack.provinces[t]?.name||``}},{key:`state`,label:F(`State`),width:`7em`,sortBy:e=>pack.states[e.state]?.name||``,sortType:`alpha`},{key:`culture`,label:F(`Culture`),width:`7em`,mobileHidden:!0,sortBy:e=>pack.cultures[e.culture]?.name||``,sortType:`alpha`},{key:`group`,label:F(`Group`),width:`7em`,mobileHidden:!0,sortBy:e=>e.group||``,sortType:`alpha`},{key:`population`,label:F(`Population`),width:`7em`,defaultSort:`desc`,sortBy:e=>e.population*options.map.units.population.scale*options.map.units.population.urbanization.rate},{key:`grossproduct`,label:F(`Product`),width:`6.5em`,hidden:!0,mobileHidden:!0,sortBy:e=>M(e.product||0,2)},{key:`prosperity`,label:F(`Prosperity`),width:`6.5em`,mobileHidden:!0,tip:P(D.prosperity(),D.openValue()),sortBy:e=>u.getBurg(e.i)?.prosperity??-1},{key:`development`,label:F(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:F(`Development of the burg's land, 0–100, and its era`),sortBy:e=>pack.cells.development?.[e.cell]??-1},{key:`productpercapita`,label:F(`Wealth`),width:`6.5em`,mobileHidden:!0,tip:P(D.wealth(),D.openValue()),sortBy:e=>M(e.population>0?(e.product||0)/e.population:0,2)},{key:`treasury`,label:F(`Balance`),width:`6.5em`,hidden:!0,mobileHidden:!0,sortBy:e=>M(e.treasury||0,2)},{key:`capital`,label:F(`Capital`),icon:`icon-star-empty`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!e.capital},{key:`port`,label:F(`Port`),icon:`icon-anchor`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!e.port},{key:`market`,label:F(`Market`),icon:`icon-store`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!J(e)},{key:`tags`,label:F(`Tags`),width:`10em`,hidden:!0,sortBy:e=>s.format(e.tags),sortType:`alpha`},{key:`edit`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],V=y({dialogId:I,getData:()=>C(I,q(),B),onUpdate:le});function ce(e={}){options.app.mode||(z=T.get(I,`filters`,()=>({search:``,stateId:-1,cultureId:-1})),x.closeAll(`#${I}, .stable`),h.show(`burgIcons`,`labels`),e.stateId!=null&&(z.stateId=e.stateId),e.cultureId!=null&&(z.cultureId=e.cultureId),H(),G(),ve(),V.reset(),x.open(I,{title:F(`Burgs Overview`),onClose:U,width:`fit-content`,position:R}))}function H(){x.destroy(`burgsOverview`);let e=`<div id="burgsOverview" class="dialog stable editorDialog">
      <div id="burgsBody" class="table">${v({dialogId:I,columns:B})}</div>
      <div id="burgsFilters" data-tip="${F(`Apply a filter`)}" class="editorFilters">
        <label for="burgsSearch" data-tip="${F(`Filter by name, province, state, culture, group, or tag`)}"
          >${F(`Search`)}: <input id="burgsSearch" type="search"
        /></label>
        <label for="burgsFilterState"
          >${F(`State`)}:
          <select id="burgsFilterState"></select
        ></label>
        <label for="burgsFilterCulture"
          >${F(`Culture`)}:
          <select id="burgsFilterCulture"></select
        ></label>
      </div>
      <div id="burgsFooter" class="totalLine">
        <div data-tip="${F(`Burgs displayed`)}" style="margin-left: 5px">
          ${F(`Burgs`)}:&nbsp;<span id="burgsFooterBurgs">${F(`{{shown}} of {{total}}`,{shown:0,total:0})}</span>
        </div>
        <div data-tip="${F(`Average population`)}" style="margin-left: 12px" data-col="population">
          ${F(`Avg population`)}:&nbsp;<span id="burgsFooterPopulation" style="line-height: 1.4em">0</span>
        </div>
        <div data-tip="${D.prosperity()}" style="margin-left: 12px" data-col="prosperity">
          ${F(`Avg prosperity`)}:&nbsp;<span id="burgsFooterProsperity">0</span>
        </div>
        <div data-tip="${D.product()}" style="margin-left: 12px" data-col="grossproduct">
          ${F(`Avg product`)}:&nbsp;<span id="burgsFooterGrossProduct">0</span> 🟡
        </div>
        <div data-tip="${D.wealth()}" style="margin-left: 12px" data-col="productpercapita">
          ${F(`Avg wealth`)}:&nbsp;<span id="burgsFooterProductPerCapita">0</span> 🟡
        </div>
        <div data-tip="${D.treasury()}" style="margin-left: 12px" data-col="treasury">
          ${F(`Avg balance`)}:&nbsp;<span id="burgsFooterTreasury">0</span> 🟡
        </div>
      </div>
      <div id="burgsBottom" class="editorToolbar">
        <button id="burgsOverviewRefresh" data-tip="${F(`Refresh`)}" class="icon-cw"></button>
        <button id="burgsGroupsEditorButton" data-tip="${F(`Edit burg groups`)}" class="icon-cog"></button>
        <button id="burgsChart" data-tip="${F(`Burgs bubble chart`)}" class="icon-chart-area"></button>
        <button
          id="regenerateBurgNames"
          data-tip="${F(`Regenerate burg names based on assigned culture`)}"
          class="icon-retweet"
        ></button>
        <button id="addNewBurg" data-tip="${P(F(`Add`),F(`Hold Shift to add multiple`))}" class="icon-plus"></button>
        <button
          id="burgsExport"
          data-tip="${F(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
        <button id="burgsImport" data-tip="${F(`Upload data from a CSV file`)}" class="icon-upload"></button>
        <button id="burgsLockAll" data-tip="${F(`Lock or unlock all burgs`)}" class="icon-lock"></button>
        <button
          id="burgsRemoveAll"
          data-tip="${F(`Remove all unlocked burgs except for capitals. To remove a capital remove its state first`)}"
          class="icon-trash"
        ></button>
      </div>
    </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),r(`burgsSearch`).value=z.search,S(I,V.reset),te(I,({target:e,cellId:t})=>{let n=pack.cells.burg[t];if(n)return n;let r=e.closest(`[data-layer=labels] [data-label-type='burg'][data-id], [data-layer=burgIcons] [data-id]`);return r?Number(r.dataset.id):void 0}),ee({dialogId:I,columns:B,onUpdate:()=>x.update(I,{width:`fit-content`,position:R})}),r(`burgsOverviewRefresh`).addEventListener(`click`,W),r(`burgsGroupsEditorButton`).addEventListener(`click`,()=>a.BurgGroupEditor.open()),r(`burgsChart`).addEventListener(`click`,Q),r(`burgsFilterState`).addEventListener(`change`,K),r(`burgsFilterCulture`).addEventListener(`change`,K),r(`burgsSearch`).addEventListener(`input`,K),r(`regenerateBurgNames`).addEventListener(`click`,he),r(`addNewBurg`).addEventListener(`click`,()=>void a.BurgCreator.toggle()),r(`burgsExport`).addEventListener(`click`,$),r(`burgsImport`).addEventListener(`click`,()=>g.pick(be)),r(`burgsLockAll`).addEventListener(`click`,_e),r(`burgsRemoveAll`).addEventListener(`click`,ge)}function U(){n(`addBurgTool`)?.classList.contains(`pressed`)&&a.BurgCreator.stop(),x.destroy(`burgsOverview`)}function W(){G(),V.reset()}function G(){let e=r(`burgsFilterState`);new Set(pack.states.filter(e=>!e.removed).map(e=>e.i)).has(z.stateId)||(z.stateId=-1),e.options.length=0,e.options.add(new Option(F(`All`),`-1`,!1,z.stateId===-1)),e.options.add(new Option(pack.states[0].name,`0`,!1,z.stateId===0)),pack.states.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(t=>void e.options.add(new Option(t.name,String(t.i),!1,t.i===z.stateId)));let t=r(`burgsFilterCulture`);new Set(pack.cultures.filter(e=>!e.removed).map(e=>e.i)).has(z.cultureId)||(z.cultureId=-1),t.options.length=0,t.options.add(new Option(F(`All`),`-1`,!1,z.cultureId===-1)),t.options.add(new Option(pack.cultures[0].name,`0`,!1,z.cultureId===0)),pack.cultures.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(e=>void t.options.add(new Option(e.name,String(e.i),!1,e.i===z.cultureId))),T.set(I,`filters`,z)}function K(){z.search=r(`burgsSearch`).value,z.stateId=+r(`burgsFilterState`).value,z.cultureId=+r(`burgsFilterCulture`).value,T.set(I,`filters`,z),V.reset()}function q(){let e=z.search.toLowerCase().trim(),t=pack.burgs.filter(e=>e.i&&!e.removed);return e&&(t=t.filter(t=>{let n=pack.states[t.state]?.name||``,r=pack.cells.province[t.cell],i=r&&pack.provinces[r]?.name||``,a=pack.cultures[t.culture]?.name||``;return s.matches(e,t.name,t.tags,[n,i,a,t.group])})),z.stateId!==-1&&(t=t.filter(e=>e.state===z.stateId)),z.cultureId!==-1&&(t=t.filter(e=>e.culture===z.cultureId)),t}function le(e){let t=r(`burgsBody`),n=pack.burgs.filter(e=>e.i&&!e.removed).length;t.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()});let i=``,o=0,l=0,d=0,f=0,p=0,m=0;for(let t of e.all){let e=t.population*options.map.units.population.scale*options.map.units.population.urbanization.rate,n=M(t.product||0,2),r=M(t.population>0?(t.product||0)/t.population:0,2),i=M(t.treasury||0,2);o+=e,l+=n,d+=r,f+=i;let a=u.getBurg(t.i);a&&(p+=a.prosperity,m++)}let h=D.treasury(),g=D.open();for(let t of e.rows){let e=t.population*options.map.units.population.scale*options.map.units.population.urbanization.rate,n=M(t.product||0,2),r=M(t.population>0?(t.product||0)/t.population:0,2),a=M(t.treasury||0,2),o=u.getBurg(t.i),l=J(t),d=pack.states[t.state].name,f=pack.cells.province[t.cell],p=f?pack.provinces[f].name:``,m=pack.cultures[t.culture].name;i+=`<div
        class="states"
        data-id=${t.i}
        data-name="${t.name}"
        data-state="${d}"
        data-province="${p}"
        data-culture="${m}"
        data-group="${t.group}"
        data-population=${e}
        data-grossproduct=${n}
        data-productpercapita=${r}
        data-prosperity="${o?M(o.prosperity*100):``}"
        data-treasury=${a}
      >
        <span data-tip="${F(`Click to zoom`)}" class="icon-dot-circled pointer" data-col="locate"></span>
        <input data-tip="${F(`Name`)}" class="burgName" value="${t.name}" data-col="name" disabled />
        <input data-tip="${F(`Burg province`)}" value="${p}" data-col="province" disabled />
        <input data-tip="${F(`Burg state`)}" value="${d}" data-col="state" disabled />
        <input data-tip="${F(`Dominant culture`)}" value="${m}" data-col="culture" disabled />
        <input data-tip="${F(`Burg group`)}" value="${t.group}" data-col="group" disabled />
        <div data-col="population">
          <span data-tip="${F(`Burg population`)}" class="icon-male"></span>
          <input data-tip="${F(`Burg population`)}" value=${N(e)} disabled />
        </div>
        <div data-col="grossproduct" class="burgEconomy pointer" data-tip="${P(D.product(),g)}">
          <span>🟡</span>
          <input class="pointer" value=${n} readonly />
        </div>
        <div data-col="prosperity" class="burgEconomy pointer" data-tip="${o?P(ne(o.prosperity),g):D.noData()}">
          ${o?E(o.prosperity):`—`}
        </div>
        ${pack.cells.development?`<div data-tip="${_(pack.cells.development[t.cell])}" data-col="development">${pack.cells.development[t.cell]}</div>`:`<div class="placeholder" data-col="development"></div>`}
        <div data-col="productpercapita" class="burgEconomy pointer" data-tip="${P(D.wealth(),g)}">
          <span>🟡</span>
          <input class="pointer" value=${r} readonly />
        </div>
        <div data-col="treasury" class="burgEconomy pointer" data-tip="${P(h,g)}">
          <span>🟡</span>
          <input class="pointer" value=${a} readonly />
        </div>
        <span data-col="capital"
          data-tip="${t.capital?F(`This burg is a state capital`):F(`This burg is NOT a state capital`)}"
          class="icon-star-empty${t.capital?``:` inactive`}"></span>
        <span data-col="port" data-tip="${t.port?F(`This burg is a port`):F(`This burg is NOT a port`)}"
          class="icon-anchor${t.port?``:` inactive`}"></span>
        <span data-col="market"
          data-tip="${l?F(`Center of the {{market}} market. Click to open`,{market:c.getName(l)}):F(`This burg is NOT a market center`)}"
          class="icon-store${l?` pointer`:` inactive`}" data-market="${l?.i??``}"></span>
        <div data-col="tags">
          <input
            data-tip="${F(`Tags (comma-separated)`)}"
            class="burgTags"
            value="${s.format(t.tags)}"
            placeholder="${F(`Tags`)}"
            autocorrect="off"
            spellcheck="false"
          />
        </div>
        <span data-col="edit" data-tip="${F(`Edit Burg`)}" class="icon-pencil"></span>
        <span data-col="lock" class="locks pointer ${t.lock?`icon-lock`:`icon-lock-open inactive`}" data-lock-tip></span>
        <span data-col="remove" data-tip="${F(`Remove`)}" class="icon-trash-empty"></span>
      </div>`}t.insertAdjacentHTML(`beforeend`,i),r(`burgsFooterBurgs`).innerHTML=F(`{{shown}} of {{total}}`,{shown:e.all.length,total:n}),r(`burgsFooterPopulation`).innerHTML=e.all.length?N(o/e.all.length):`0`,r(`burgsFooterGrossProduct`).innerHTML=e.all.length?String(M(l/e.all.length,2)):`0`,r(`burgsFooterProductPerCapita`).innerHTML=e.all.length?String(M(d/e.all.length,2)):`0`,r(`burgsFooterTreasury`).innerHTML=e.all.length?String(M(f/e.all.length,2)):`0`,r(`burgsFooterProsperity`).innerHTML=m?E(p/m):`—`,b(r(`burgsFooter`),e,V.goto),t.querySelectorAll(`div.states`).forEach(e=>void e.addEventListener(`mouseenter`,e=>Y(e))),t.querySelectorAll(`div.states`).forEach(e=>void e.addEventListener(`mouseleave`,()=>X())),t.querySelectorAll(`div > span.icon-dot-circled`).forEach(e=>void e.addEventListener(`click`,de)),t.querySelectorAll(`div > span.locks`).forEach(e=>void e.addEventListener(`click`,fe)),t.querySelectorAll(`div > span.icon-pencil`).forEach(e=>void e.addEventListener(`click`,pe)),t.querySelectorAll(`.burgEconomy`).forEach(e=>{e.addEventListener(`click`,()=>a.BurgEconomyOverview.open(+e.closest(`.states`).dataset.id))}),t.querySelectorAll(`span.icon-store[data-market]`).forEach(e=>{e.dataset.market&&e.addEventListener(`click`,()=>a.MarketOverview.open(+e.dataset.market))}),t.querySelectorAll(`div > input.burgTags`).forEach(e=>void e.addEventListener(`change`,ue)),t.querySelectorAll(`div > span.icon-trash-empty`).forEach(e=>void e.addEventListener(`click`,me))}function J(e){return pack.markets.find(t=>t.centerBurgId===e.i)}function ue(){let e=this.closest(`.states`),t=Number(e.dataset.id),n=pack.burgs[t];n&&(s.set(n,this.value),this.value=s.format(n.tags),z.search&&V.refresh())}function Y(e){let t=+e.target.dataset.id,n=i(h.get(`labels`).find()).select(`[data-label-type='burg'][data-id='${t}']`);n.size()&&n.classed(`drag`,!0)}function X(){i(h.get(`labels`).find()).selectAll(`text[data-label-type='burg'].drag`).classed(`drag`,!1)}function de(){let e=+this.closest(`.states`).dataset.id,{x:t,y:n}=pack.burgs[e];A(t,n,8,2e3)}function fe(){let e=+this.closest(`.states`).dataset.id;l.setLocked(e,!pack.burgs[e].lock),this.classList.contains(`icon-lock`)?(this.classList.remove(`icon-lock`),this.classList.add(`icon-lock-open`),this.classList.add(`inactive`)):(this.classList.remove(`icon-lock-open`),this.classList.add(`icon-lock`),this.classList.remove(`inactive`))}function pe(){let e=+this.closest(`.states`).dataset.id;a.BurgEditor.open(e)}function me(){let e=+this.closest(`.states`).dataset.id;pack.burgs[e].capital?j(P(F(`You cannot remove the capital`),F(`You must change the state capital first`)),!1,`error`):pack.markets?.some(t=>t.centerBurgId===e)?j(F(`You cannot remove a market center burg. Please remove the market first`),!1,`error`):x.confirm({title:F(`Remove`),message:`${F(`Are you sure you want to remove the burg?`)}<br>${F(`This action cannot be reverted`)}`,confirm:F(`Remove`),onConfirm:()=>{l.remove(e),w(),m(`burg`,e),V.refresh(),h.draw(`burgIcons`,`labels`,`goods`,`trade`)}})}function he(){l.regenerateNames(q().filter(({lock:e})=>!e)),V.refresh(),h.draw(`labels`)}var Z=(e,n)=>t().id(e=>String(e.id)).parentId(e=>{let t=n(e);return t==null?t:String(t)})(e).sum(e=>e.population??0).sort((e,t)=>t.value-e.value);function Q(){let t=pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,state:e.i?0:null,color:t,name:n}}),n=pack.burgs.filter(e=>e.i&&!e.removed).map(e=>{let n=e.i+t.length-1,r=e.population,i=e.capital,a=pack.cells.province[e.cell],o=a?a+t.length-1:e.state;return{id:n,i:e.i,state:e.state,culture:e.culture,province:a,parent:o,name:e.name,population:r,capital:i,x:e.x,y:e.y}}),a=[...t,...n];if(a.length<2){j(F(`No burgs to show`),!1,`error`);return}let o=Z(a,e=>e.state),s=r(`uiSize`).valueAsNumber,c=150+200*s,l=150+200*s,u={top:0,right:-50,bottom:-10,left:-50},d=c-u.left-u.right,f=l-u.top-u.bottom,p=e().size([d,f]).padding(3),m=document.createElement(`div`);m.innerHTML=`<select id="burgsTreeType" style="display:block; margin-left:13px; font-size:11px">
      <option value="states" selected>${F(`Group by state`)}</option>
      <option value="cultures">${F(`Group by culture`)}</option>
      <option value="parent">${F(`Group by province and state`)}</option>
      <option value="provinces">${F(`Group by province`)}</option>
    </select><div id='burgsInfo' style='text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px'>&#8205;</div>`;let h=i(m).insert(`svg`,`#burgsInfo`).attr(`id`,`burgsTree`).attr(`width`,c).attr(`height`,l-10).attr(`stroke-width`,2).append(`g`).attr(`transform`,`translate(-50, -10)`);m.querySelector(`#burgsTreeType`).addEventListener(`change`,y);let g=h.selectAll(`circle`).data(p(o).leaves()).join(`circle`).attr(`data-id`,e=>e.data.i??null).attr(`r`,e=>e.r).attr(`fill`,e=>e.parent.data.color).attr(`cx`,e=>e.x).attr(`cy`,e=>e.y).on(`mouseenter`,(e,t)=>_(e,t)).on(`mouseleave`,e=>v(e)).on(`click`,(e,t)=>A(t.data.x,t.data.y,8,2e3));function _(e,t){i(e.target).transition().duration(1500).attr(`stroke`,`#c13119`);let n=t.data.name,a=t.parent.data.name,o=N(t.value*options.map.units.population.scale*options.map.units.population.urbanization.rate);r(`burgsInfo`).innerHTML=`${n}. ${a}. ${F(`Population`)}: ${o}`,Y(e),j(F(`Click to zoom`))}function v(e){X(),r(`burgsInfo`)&&(r(`burgsInfo`).innerHTML=`&#8205;`,i(e.target).transition().attr(`stroke`,null),j(``))}function y(){let e=()=>pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,state:e.i?0:null,color:t,name:n}}),t=()=>pack.cultures.map(e=>{let t=e.color?e.color:`#ccc`;return{id:e.i,culture:e.i?0:null,color:t,name:e.name}}),r=()=>{let e=pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,parent:e.i?0:null,color:t,name:n}}),t=pack.provinces.filter(e=>e.i&&!e.removed).map(t=>({id:t.i+e.length-1,parent:t.state,color:t.color,name:t.fullName}));return[...e,...t]},i=()=>pack.provinces.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i?e.i:0,province:e.i?0:null,color:t,name:n}}),a=e=>{if(this.value===`states`)return e.state;if(this.value===`cultures`)return e.culture;if(this.value===`parent`)return e.parent;if(this.value===`provinces`)return e.province},o={states:e,cultures:t,parent:r,provinces:i}[this.value]();n.forEach(e=>{e.id=e.i+o.length-1});let s=Z([...o,...n],a);g.data(p(s).leaves()).transition().duration(2e3).attr(`data-id`,e=>e.data.i??null).attr(`fill`,e=>e.parent.data.color).attr(`cx`,e=>e.x).attr(`cy`,e=>e.y).attr(`r`,e=>e.r)}x.message({message:m,title:F(`Burgs bubble chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]})}function $(){let{coordinates:e}=options.map.geography,{scale:t,urbanization:n}=options.map.units.population,r=ae(),i=[...L,...k].map(e=>e===`Elevation`?`Elevation (${options.map.units.height.unit})`:e),a=pack.burgs.filter(e=>e.i&&!e.removed).map(i=>{let a=pack.provinces[pack.cells.province[i.cell]],m=grid.cells.temp[pack.cells.g[i.cell]],h=c.ofBurg(i);return[i.i,i.name,i.meaning?o.write(i.meaning):``,a?.i?a.name:``,a?.i?a.fullName:``,pack.states[i.state].name,pack.states[i.state].fullName,pack.cultures[i.culture].name,pack.religions[pack.cells.religion[i.cell]].name,i.group,i.type,M(i.population*t*n.rate),h?c.getName(h):``,M(i.product||0,2),M(i.population>0?(i.product||0)/i.population:0,2),u.getBurg(i.i)?M(u.getBurg(i.i).prosperity*100):``,M(i.treasury||0,2),O(i.adjustments),i.x,i.y,oe(i.y,e,options.map.graph.height,2),se(i.x,e,options.map.graph.width,2),parseInt(d(pack.cells.h[i.cell]),10),f(m),p(m),i.capital?`capital`:``,i.port?`port`:``,i.citadel?`citadel`:``,i.walls?`walls`:``,i.plaza?`plaza`:``,i.temple?`temple`:``,i.shanty?`shanty town`:``,i.coa?JSON.stringify(i.coa).replace(/"/g,``).replace(/,/g,`;`):``,l.getPreview(i).link,s.format(i.tags),...re(i,r)]});g.download(`Burgs`,i,a)}function ge(){let e=()=>pack.burgs.filter(e=>e.i&&!e.removed&&!(e.capital||e.lock)&&!pack.markets?.some(t=>t.centerBurgId===e.i));x.confirm({title:F(`Remove burgs ({{burgs}})`,{burgs:e().length}),message:`${F(`Are you sure you want to remove all unlocked burgs except for capitals and market centers?`)}<br><i>${F(`To remove a capital you have to remove its state first`)}</i>`,confirm:F(`Remove`),onConfirm:()=>{for(let t of e())l.remove(t.i),m(`burg`,t.i);w(),V.refresh(),h.draw(`burgIcons`,`labels`,`goods`,`trade`)}})}function _e(){let e=pack.burgs.filter(e=>e.i&&!e.removed),t=e.every(e=>e.lock);for(let n of e)l.setLocked(n.i,!t);V.refresh(),r(`burgsLockAll`).className=t?`icon-lock`:`icon-lock-open`}function ve(){let e=pack.burgs.every(({lock:e,i:t,removed:n})=>e||!t||n);r(`burgsLockAll`).className=e?`icon-lock-open`:`icon-lock`}var ye=[[`Citadel`,`citadel`],[`Walls`,`walls`],[`Plaza`,`plaza`],[`Temple`,`temple`],[`Shanty Town`,`shanty`]];async function be(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>e&&pack.burgs[e]&&!pack.burgs[e].removed?pack.burgs[e]:void 0,i=pack.burgs.filter(e=>e?.i&&!e.removed),o=new Set(i.filter(e=>e.capital).map(e=>e.i)),c=new Map(i.map(e=>[e.i,l.getPreview(e).link]));await a.CsvUpload.update(e,[...L,...k],{find:r,units:[`Elevation`],text:[`Burg`,`Meaning`,`Tags`]},(e,i)=>{let a=r(e);i.apply(`Culture`,t=>l.setCulture(e,g.byName(pack.cultures,t).i),pack.cultures[a.culture]?.name),i.named(`Burg`,`burg`,a),i.apply(`Group`,t=>l.setGroup(e,t),a.group),i.apply(`Type`,t=>l.setType(e,t),a.type),i.apply(`Population`,t=>l.setPopulation(e,+t),M(a.population*t*n.rate)),i.assign(`Adjustments`,t=>l.setAdjustments(e,ie(t)),O(a.adjustments)),i.apply(`Capital`,()=>l.setCapital(e),o.has(e)?`capital`:``),i.assign(`Port`,t=>l.setPort(e,!!t),a.port?`port`:``);for(let[t,n]of ye)i.assign(t,t=>l.setBuilding(e,n,!!t),a[n]?t.toLowerCase():``);i.apply(`Preview link`,t=>l.setLink(e,t),c.get(e)),i.assign(`Tags`,e=>s.set(a,e),s.format(a.tags))})&&(h.draw(`burgIcons`,`labels`,`emblems`,`population`),W())}var xe={open:ce,showChart:Q,exportCsv:$};export{xe as BurgsOverview};
import{k as e}from"./d3-scale-CsvLxqvl.js";import{n as t,r as n}from"./d3-hierarchy-CeFSMQzF.js";import{a as r,i,n as a,o,p as s}from"./node-utils-DhWtuQhr.js";import{t as c}from"./controllers-Bt1G1WcP.js";import{n as l}from"./named-places-Bu_Kp2WL.js";import{$ as u,A as d,F as f,Ft as p,P as m,gn as h,jt as g,v as _,vt as v,yn as y}from"./options-model-CueWZV0Q.js";import{n as b}from"./military-generator-C6F8AT4c.js";import{c as x}from"./prosperity-BFtCcN7P.js";import{s as ee,t as te}from"./pack-generator-Cqr2yQ6c.js";import{n as ne}from"./stability-Dywdos8A.js";import{o as S,s as C}from"./units-CBPffymp.js";import{at as re,c as w,dt as ie,n as ae,s as oe,st as T,t as E}from"./layers-B8Mmwceo.js";import{t as D}from"./csv-UkoCDOTV.js";import{C as se,H as O,T as ce,f as le,o as ue,s as de,t as fe,v as pe,x as me,y as he}from"./app-BSI78c6H.js";import{t as ge}from"./development-view-BhV88-oB.js";import{a as _e,i as ve,o as ye,r as be,t as k}from"./dialog-GHRgLD6j.js";import{t as A}from"./highlighting-Do51S_Xl.js";import{t as j}from"./state-B2hBYDzv.js";import{F as M,M as xe,c as Se,i as N,l as P,s as F,x as Ce}from"./economy-view-UZRVGAog.js";import{t as we}from"./annex-mode-8ehp0Apl.js";import{i as Te,n as Ee}from"./highlight-VgfVUfSO.js";import{m as De}from"./zoom-CRr-lTZH.js";import{s as I,t as Oe}from"./tooltips-DvZ2wGQx.js";import{b as ke}from"./notices-CIZXw_BD.js";import{D as L,O as R,f as Ae,n as z,p as je,r as B}from"./index-Db2ruN-Q.js";var V=`statesEditor`,H={my:`right top`,at:`right-10 top+10`,of:`svg`},U,W=[],G=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:B(`State`),width:`7em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`emblem`,width:`1.4em`},{key:`form`,label:B(`Form`),width:`8em`,mobileHidden:!0,sortBy:e=>e.i&&e.formName||``,sortType:`alpha`},{key:`capital`,label:B(`Capital`),width:`10em`,sortBy:e=>e.i&&pack.burgs[e.capital]?.name||``,sortType:`alpha`},{key:`culture`,label:B(`Culture`),width:`6em`,mobileHidden:!0,sortBy:e=>e.i&&pack.cultures[e.culture]?.name||``,sortType:`alpha`},{key:`burgs`,label:B(`Burgs`),width:`5em`,mobileHidden:!0,sortBy:e=>e.burgs||0},{key:`cells`,label:B(`Cells`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.cells||0},{key:`area`,label:B(`Area`),width:`7em`,mobileHidden:!0,defaultSort:`desc`,sortBy:e=>S(e.area||0)},{key:`population`,label:B(`Population`),width:`6em`,sortBy:e=>L((e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate)},{key:`treasury`,label:B(`Balance`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(N.stateTreasury(),N.openValue()),sortBy:e=>e.economy.treasury||0},{key:`burden`,label:B(`Tax burden`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(B(`Tax burden: the taxes' share of the product`),N.openValue()),sortBy:e=>{let t=e.i?b.ofState(e.i):null;return t?.product?t.taxes/t.product*100:-1}},{key:`corruption`,label:B(`Corruption`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(N.corruption(),N.openValue()),sortBy:e=>e.i?x.ofState(e,e.economy.collected):0},...v.map(e=>({key:e,label:y[e],width:`6em`,hidden:!0,mobileHidden:!0,tip:z(N.expenseTip(e),N.openValue()),sortBy:t=>t.i?t.economy.budget[e]:-1})),{key:`prosperity`,label:B(`Prosperity`),width:`6em`,mobileHidden:!0,tip:z(N.prosperity(),N.openValue()),sortBy:e=>b.ofState(e.i)?.prosperity??-1},{key:`stability`,label:B(`Stability`),width:`6em`,mobileHidden:!0,tip:z(N.stability(),B(`Click a value to open the stability overview`)),sortBy:e=>ne.get(e.i)?.stability??-1},{key:`product`,label:B(`Product`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(N.stateProduct(),N.openValue()),sortBy:e=>b.ofState(e.i)?.product??0},{key:`wealth`,label:B(`Wealth`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(N.wealth(),N.openValue()),sortBy:e=>b.ofState(e.i)?.wealth??0},{key:`development`,label:B(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:B(`Development: the people's average technology, 0–100, and its era`),sortBy:e=>W[e.i]??-1},{key:`type`,label:B(`Type`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.type||``,sortType:`alpha`},{key:`expansionism`,label:B(`Expansion`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.expansionism||0},{key:`tags`,label:B(`Tags`),width:`10em`,hidden:!0,sortBy:e=>p.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`focus`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],Me=`Id.State.Meaning.Full Name.Form.Color.Capital.Culture.Type.Expansionism.Cells.Burgs.Area.Total Population.Rural Population.Urban Population.Provinces.Neighbors.Sales Tax.Poll Tax.Market License.Adjustments.Court.Administration.Infrastructure.Military.Corruption.Treasury.Tags`.split(`.`);function Ne(){let e=U?.search,t=pack.states.filter(e=>!e.removed);return e?t.filter(t=>t.i?p.matches(e,t.name,t.tags,[t.fullName]):p.matches(e,t.name)):t}var K=ve({dialogId:V,getData:()=>(W=u.getAverages(pack.cells.state),de(V,Ne(),G)),onUpdate:Re});function q(){options.app.mode||(U=j.get(V,`filters`,()=>({search:``})),k.closeAll(`#${V}, .stable`),E.show(`states`,`borders`),E.hide(`cultures`,`biomes`,`religions`),Pe(),f.collectStatistics(),K.reset(),k.open(V,{title:B(`States Editor`),resizable:!1,position:H,onClose:Le}))}function Pe(){k.destroy(V);let e=`<div id="${V}" class="dialog stable editorDialog">
    <div id="statesBodySection" class="table" data-type="absolute">
      ${_e({dialogId:V,columns:G})}
    </div>

    <div id="statesFilters" class="editorFilters">
      <label for="statesSearch" data-tip="${B(`Filter by name or tag`)}">${B(`Search`)}: <input id="statesSearch" type="search" autocomplete="off" /></label>
    </div>

    <div id="statesFooter" class="totalLine">
      <div data-tip="${B(`States number`)}" style="margin-left: 5px">${B(`States`)}:&nbsp;<span id="statesFooterStates">0</span></div>
      <div data-tip="${B(`Number of burgs`)}" style="margin-left: 12px" data-col="burgs">${B(`Burgs`)}:&nbsp;<span id="statesFooterBurgs">0</span></div>
      <div data-tip="${B(`Total land area`)}" style="margin-left: 12px" data-col="area">${B(`Land area`)}:&nbsp;<span id="statesFooterArea">0</span></div>
      <div data-tip="${B(`Total population`)}" style="margin-left: 12px" data-col="population">${B(`Population`)}:&nbsp;<span id="statesFooterPopulation">0</span></div>
      <div data-tip="${N.stateTreasury()}" style="margin-left: 12px" data-col="treasury">${B(`Avg balance`)}:&nbsp;<span id="statesFooterTreasury">0</span></div>
      <div data-tip="${N.prosperity()}" style="margin-left: 12px" data-col="prosperity">${B(`Avg prosperity`)}:&nbsp;<span id="statesFooterProsperity">—</span></div>
    </div>

    <div id="statesBottom" class="editorToolbar">
      <button id="statesEditorRefresh" data-tip="${B(`Refresh`)}" class="icon-cw"></button>
      <button id="statesEditStyle" data-tip="${B(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="statesLegend" data-tip="${B(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="statesPercentage" data-tip="${B(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="statesChart" data-tip="${B(`States bubble chart`)}" class="icon-chart-area"></button>

      <button id="statesRegenerate" data-tip="${B(`Show`)}" class="icon-cog-alt"></button>
      <div id="statesRegenerateButtons" style="display: none">
        <button id="statesRegenerateBack" data-tip="${B(`Hide`)}" class="icon-cog-alt"></button>
        <button id="statesRandomize" data-tip="${B(`Randomize states Expansion value and re-calculate states and provinces`)}" class="icon-shuffle"></button>
        <button id="statesRecalculate" data-tip="${B(`Recalculate states based on current values of growth-related attributes`)}" class="icon-retweet"></button>
        <div data-tip="${B(`Allow states neutral distance, expansion and type changes to take an immediate effect`)}" style="display: inline-block">
          ${O(`statesAutoChange`,`<i>${B(`auto-apply changes`)}</i>`)}
        </div>
        <div data-tip="${B(`Allow system to change state labels when states data is change`)}" style="display: inline-block">
          ${O(`adjustLabels`,`<i>${B(`auto-change labels`)}</i>`)}
        </div>
      </div>

      <button id="statesManually" data-tip="${B(`Manually re-assign states`)}" class="icon-brush"></button>

      <button id="statesAdd" data-tip="${z(B(`Add`),B(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="statesMerge" data-tip="${B(`Merge several states into one`)}" class="icon-layer-group"></button>
      <button id="statesAnnex" data-tip="${z(B(`Annex states: click the annexing state, then the states it absorbs`),B(`Hold Shift to keep annexing`))}" class="icon-crown"></button>
      <button id="statesExport" data-tip="${B(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="statesImport" data-tip="${B(`Upload data from a CSV file`)}" class="icon-upload"></button>
    </div>
  </div>`;i(`dialogs`).insertAdjacentHTML(`beforeend`,e),i(`statesSearch`).value=U.search,ue(V,K.reset),A(V,({cellId:e})=>pack.cells.h[e]<20?void 0:pack.cells.state[e]),be({dialogId:V,columns:G,onUpdate:()=>k.update(V,{width:`fit-content`,position:H})}),i(`statesSearch`).addEventListener(`input`,Fe),i(`statesEditorRefresh`).addEventListener(`click`,J),i(`statesEditStyle`).addEventListener(`click`,()=>void c.StyleEditor.open(`states`)),i(`statesLegend`).addEventListener(`click`,et),i(`statesPercentage`).addEventListener(`click`,tt),i(`statesChart`).addEventListener(`click`,nt),i(`statesRegenerate`).addEventListener(`click`,rt),i(`statesRegenerateBack`).addEventListener(`click`,at),i(`statesRecalculate`).addEventListener(`click`,()=>X(!0)),i(`statesRandomize`).addEventListener(`click`,it),i(`statesManually`).addEventListener(`click`,ot),i(`statesAdd`).addEventListener(`click`,ct),i(`statesMerge`).addEventListener(`click`,ut),i(`statesAnnex`).addEventListener(`click`,$.toggle),i(`statesExport`).addEventListener(`click`,pt),i(`statesImport`).addEventListener(`click`,()=>D.pick(mt)),i(`statesBodySection`).addEventListener(`click`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=Number(r.dataset.id);t.tagName===`FILL-BOX`?He(t):n.contains(`stateForm`)?We(i):n.contains(`name`)?Ue(i):n.contains(`coaIcon`)?c.EmblemsEditor.open(`state`,`stateCOA${i}`,pack.states[i]):n.contains(`icon-star-empty`)?qe(i):n.contains(`icon-dot-circled`)?c.BurgsOverview.open({stateId:i}):n.contains(`statePopulation`)?Ke(i):t.closest(`.stateEconomy`)?c.EconomyOverview.open(`state`,i):t.closest(`.stateStability`)?c.StabilityOverview.open(i):n.contains(`icon-book`)?c.NotesEditor.open({type:`state`,id:i}):n.contains(`icon-pin`)?Ze(i,n):n.contains(`icon-target`)?Ee(s(E.get(`states`).find()).select(`#state${i}`).node(),4):n.contains(`icon-trash-empty`)?Qe(i):(n.contains(`icon-lock`)||n.contains(`icon-lock-open`))&&ht(i,n)}),i(`statesBodySection`).addEventListener(`change`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=+r.dataset.id;n.contains(`stateCulture`)?Je(i,r,t.value):n.contains(`cultureType`)?Ye(i,r,t.value):n.contains(`statePower`)?Xe(i,r,t.value):n.contains(`stateTags`)&&Ie(i,r,t)})}function Fe(e){U.search=e.target.value,j.set(V,`filters`,U),K.reset()}function Ie(e,t,n){let r=pack.states[e];r&&(p.set(r,n.value),n.value=p.format(r.tags),t.dataset.tags=p.format(r.tags),U.search&&K.refresh())}function Le(){options.app.mode===`addState`&&Z(),$.exit(),c.ColorPicker.close(),s(E.get(`debug`).find()).selectAll(`.highlight`).remove(),W=[]}function J(){f.collectStatistics(),k.isOpen(V)&&K.refresh()}function Re(e){let t=C(),n=0,r=0,a=0;for(let t of e.all){n+=S(t.area||0);let e=(t.rural||0)*options.map.units.population.scale,i=(t.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate;r+=L(e+i),a+=t.burgs||0}let o=``;for(let n of e.rows){let e=S(n.area||0),r=(n.rural||0)*options.map.units.population.scale,i=(n.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,a=L(r+i),c=z(`${B(`Total population`)}: ${R(a)}`,`${B(`Rural population`)}: ${R(r)}`,`${B(`Urban population`)}: ${R(i)}`,B(`Click to edit`)),l=s(`#deftemp`).select(`#fog #focusState${n.i}`).size(),u=z(N.stateTreasury(),B(`Sales tax: {{rate}}%`,{rate:L((n.economy.salesTax||0)*100,1)}),B(`Poll tax: {{rate}} a head`,{rate:L(n.economy.pollTax||0,2)}),B(`Market license: {{fee}}`,{fee:L(n.economy.marketFee||0,2)}),B(`Corruption: {{rate}}%`,{rate:L(x.ofState(n,n.economy.collected))}),N.open()),d=n.i?b.ofState(n.i):null,f=ne.get(n.i),m=n.economy.budget,h=n.i?null:b.ofState(0);if(!n.i){o+=`<div
        class="states"
        data-id=${n.i}
        data-name="${n.name}"
        data-cells=${n.cells}
        data-area=${e}
        data-population=${a}
        data-burgs=${n.burgs}
        data-treasury="0"
        data-prosperity="${h?.prosperity??``}"
        data-product="${h?.product??``}"
        data-wealth="${h?.wealth??``}"
        data-color=""
        data-form=""
        data-capital=""
        data-culture=""
        data-type=""
        data-expansionism=""
        data-tags=""
      >
        <svg width="1em" height="1em" class="placeholder" data-col="color"></svg>
        <input data-tip="${z(B(`Neutral lands name`),B(`Click to change`))}" class="stateName name pointer italic" value="${n.name}" readonly data-col="name" />
        <svg class="coaIcon placeholder" viewBox="0 0 200 200" data-col="emblem"></svg>
        <input class="stateForm placeholder" value="none" data-col="form" />
        <div data-col="capital">
          <span class="icon-star-empty placeholder"></span>
          <div class="stateCapital placeholder"></div>
        </div>
        <select class="stateCulture placeholder" data-col="culture">${ze(0)}</select>
        <div data-col="burgs">
          <span data-tip="${B(`Click to overview neutral burgs`)}" class="icon-dot-circled pointer" style="padding-right: 1px"></span>
          <div data-tip="${B(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
        </div>
        <div data-col="cells">
          <span data-tip="${B(`Number of cells`)}" class="icon-check-empty"></span>
          <div data-tip="${B(`Number of cells`)}" class="stateCells">${n.cells}</div>
        </div>
        <div data-col="area">
          <span data-tip="${B(`Neutral lands area`)}" style="padding-right: 4px" class="icon-map-o"></span>
          <div data-tip="${B(`Neutral lands area`)}" class="stateArea">${R(e)} ${t}</div>
        </div>
        <div data-col="population">
          <span data-tip="${c}" class="icon-male"></span>
          <div data-tip="${c}" class="statePopulation pointer">${R(a)}</div>
        </div>
        <div data-tip="${B(`Neutrals collect no taxes`)}" class="stateTreasury placeholder" data-col="treasury"></div>
        <div data-tip="${B(`Neutrals collect no taxes`)}" class="placeholder" data-col="burden"></div>
        <div data-tip="${B(`Neutrals collect no taxes`)}" class="placeholder" data-col="corruption"></div>
        ${v.map(e=>`<div data-tip="${B(`Neutrals collect no taxes`)}" class="placeholder" data-col="${e}"></div>`).join(``)}
        ${n.cells||n.burgs?`<div data-tip="${z(N.prosperity(),N.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${h?.prosperity==null?`—`:M(h.prosperity)}</div>
        <div data-tip="${B(`Neutral lands have no government`)}" class="placeholder" data-col="stability"></div>
        <div data-tip="${z(N.stateProduct(),N.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${R(h?.product??0)}</div>
        <div data-tip="${z(N.wealth(),N.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${L(h?.wealth??0,2)}</div>`:`<div class="stateProsperity placeholder" data-col="prosperity"></div>
        <div class="placeholder" data-col="stability"></div>
        <div class="stateProduct placeholder" data-col="product"></div>
        <div class="stateWealth placeholder" data-col="wealth"></div>`}
        <div class=${W[0]?``:`placeholder`} data-tip="${ge(W[0])}" data-col="development">${W[0]?L(W[0]):``}</div>
        <select class="cultureType placeholder" data-col="type">${Be(0)}</select>
        <div data-col="expansionism">
          <span class="icon-resize-full placeholder"></span>
          <input class="statePower placeholder" type="number" value="0" />
        </div>
        <div data-col="tags" class="placeholder"></div>
        <div data-col="note"></div>
        <div data-col="locate"></div>
        <div data-col="focus"></div>
        <div data-col="lock"></div>
        <div data-col="remove"></div>
      </div>`;continue}let g=pack.burgs[n.capital].name;ie.trigger(`stateCOA${n.i}`,n.coa);let _=d?.product?d.taxes/d.product*100:null,y=W[n.i];o+=`<div
      class="states"
      data-id=${n.i}
      data-name="${n.name}"
      data-form="${n.formName||``}"
      data-capital="${g}"
      data-color="${n.color}"
      data-cells=${n.cells}
      data-area=${e}
      data-population=${a}
      data-burgs=${n.burgs}
      data-treasury="${n.economy.treasury}"
      data-prosperity="${d?.prosperity??``}"
      data-product="${d?.product??``}"
      data-wealth="${d?.wealth??``}"
      data-culture=${pack.cultures[n.culture].name}
      data-type=${n.type}
      data-expansionism=${n.expansionism}
      data-tags="${p.format(n.tags)}"
    >
      <fill-box fill="${n.color}" data-col="color"></fill-box>
      <input data-tip="${z(B(`Name`),B(`Click to change`))}" class="stateName name pointer" value="${n.name}" readonly data-col="name" />
      <svg data-tip="${B(`Edit Emblem`)}" class="coaIcon pointer" viewBox="0 0 200 200" data-col="emblem"><use href="#stateCOA${n.i}"></use></svg>
      <input data-tip="${z(B(`Form name`),B(`Click to change`))}" class="stateForm name pointer" value="${n.formName||``}" readonly data-col="form" />
      <div data-col="capital">
        <span data-tip="${z(B(`State capital`),B(`Click to zoom`))}" class="icon-star-empty pointer"></span>
        <div data-tip="${B(`Capital name`)}" class="stateCapital">${je(g??``)}</div>
      </div>
      <select data-tip="${z(B(`Dominant culture`),B(`Click to change`))}" class="stateCulture" data-col="culture">${ze(n.culture)}</select>
      <div data-col="burgs">
        <span data-tip="${B(`Click to overview state burgs`)}" style="padding-right: 1px" class="icon-dot-circled pointer"></span>
        <div data-tip="${B(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
      </div>
      <div data-col="cells">
        <span data-tip="${B(`Number of cells`)}" class="icon-check-empty"></span>
        <div data-tip="${B(`Number of cells`)}" class="stateCells">${n.cells}</div>
      </div>
      <div data-col="area">
        <span data-tip="${B(`State area`)}" style="padding-right: 4px" class="icon-map-o"></span>
        <div data-tip="${B(`State area`)}" class="stateArea">${R(e)} ${t}</div>
      </div>
      <div data-col="population">
        <span data-tip="${c}" class="icon-male"></span>
        <div data-tip="${c}" class="statePopulation pointer">${R(a)}</div>
      </div>
      <div data-tip="${u}" class="stateTreasury stateEconomy pointer" data-col="treasury">🟡 ${R(n.economy.treasury)}</div>
      <div data-tip="${z(B(`Tax burden: the taxes' share of the product`),N.open())}" class="stateEconomy pointer" data-col="burden">${_===null?`—`:`${L(_,1)}%`}</div>
      <div data-tip="${z(N.corruption(),B(`Before administration: {{rate}}%`,{rate:L(x.getStateTendency(n))}),N.open())}" class="stateEconomy pointer" data-col="corruption">${L(x.ofState(n,n.economy.collected))}%</div>
      ${v.map(e=>`<div data-tip="${z(N.expenseTip(e),N.open())}" class="stateEconomy pointer" data-col="${e}">${m[e]}%</div>`).join(``)}
      <div data-tip="${d?.prosperity==null?N.noData():z(xe(d.prosperity),N.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${d?.prosperity==null?`—`:M(d.prosperity)}</div>
      <div data-tip="${f?z(N.stability(),B(`Click to open the stability overview`)):N.noData()}" class="stateStability pointer" data-col="stability">${f?`${L(f.stability*100)}%`:`—`}</div>
      <div data-tip="${z(N.stateProduct(),N.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${R(d?.product??0)}</div>
      <div data-tip="${z(N.wealth(),N.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${L(d?.wealth??0,2)}</div>
      <div class=${y?``:`placeholder`} data-tip="${ge(y??0)}" data-col="development">${y?L(y):``}</div>
      <select data-tip="${z(B(`State type`),B(`Defines growth model`),B(`Click to change`))}" class="cultureType" data-col="type">${Be(n.type)}</select>
      <div data-col="expansionism">
        <span data-tip="${B(`State expansionism`)}" class="icon-resize-full"></span>
        <input data-tip="${B(`Expansionism (defines competitive size). Change to re-calculate states based on new value`)}"
          class="statePower" type="number" min="0" max="99" step=".1" value=${n.expansionism} />
      </div>
      <div data-col="tags">
        <input data-tip="${z(B(`State tags`),B(`Comma-separated list of tags`))}" class="stateTags" placeholder="${B(`none`)}" value="${p.format(n.tags)}" />
      </div>
      ${me(B(`Edit free text notes (legend)`))}
      <span data-col="locate" data-tip="${B(`Locate on map`)}" class="icon-target"></span>
      <span data-col="focus" data-tip="${B(`Toggle state focus`)}" class="icon-pin ${l?``:` inactive`}"></span>
      <span data-col="lock" data-tip="${B(`Lock`)}" class="icon-lock${n.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${B(`Remove`)}" class="icon-trash-empty"></span>
    </div>`}let c=i(`statesBodySection`);c.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),c.insertAdjacentHTML(`beforeend`,o);let l=pack.states.filter(e=>e.i&&!e.removed).length,u=e.all.filter(e=>e.i&&!e.removed).length;i(`statesFooterStates`).innerHTML=u===l?String(l):B(`{{shown}} of {{total}}`,{shown:u,total:l}),i(`statesFooterBurgs`).innerHTML=String(a),i(`statesFooterArea`).innerHTML=R(n)+t,i(`statesFooterArea`).dataset.area=String(n),i(`statesFooterPopulation`).innerHTML=R(r),i(`statesFooterPopulation`).dataset.population=String(r);let d=e.all.filter(e=>e.i&&!e.removed),f=d.reduce((e,t)=>e+(t.economy.treasury||0),0);i(`statesFooterTreasury`).innerHTML=`🟡 ${R(d.length?f/d.length:0)}`;let m=d.flatMap(e=>{let t=b.ofState(e.i);return t?.prosperity==null?[]:[{people:t.people,prosperity:t.prosperity}]}),h=m.reduce((e,t)=>e+t.people,0);i(`statesFooterProsperity`).innerHTML=h?M(m.reduce((e,t)=>e+t.people*t.prosperity,0)/h):`—`,ye(i(`statesFooter`),e,K.goto),i(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(e=>{e.addEventListener(`mouseenter`,Ve),e.addEventListener(`mouseleave`,Y)}),i(`statesBodySection`).dataset.type===`percentage`&&(i(`statesBodySection`).dataset.type=`absolute`,tt()),k.update(V,{width:`fit-content`,position:H})}function ze(e){let t=``;return pack.cultures.forEach(n=>{n.removed||(t+=`<option ${n.i===e?`selected`:``} value="${n.i}">${n.name}</option>`)}),t}function Be(e){let t=``;return[`Generic`,`River`,`Lake`,`Naval`,`Nomadic`,`Hunting`,`Highland`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${h[n]??n}</option>`}),t}function Ve(e){if(!E.isOn(`states`)||s(`#deftemp`).select(`#fog path`).size())return;let t=Number(e.target.dataset.id);!options.app.mode&&t&&Te(s(E.get(`states`).find()).select(`#state${t}`).attr(`d`))}function Y(){s(E.get(`debug`).find()).selectAll(`.highlight`).each(function(){s(this).transition().duration(1e3).attr(`opacity`,0).remove()})}function He(e){let t=e.getAttribute(`fill`)||`#ffffff`,n=+e.closest(`.states`).dataset.id;c.ColorPicker.open(t,t=>{e.fill=t,pack.states[n].color=t,E.draw(`states`),E.draw(`military`)})}function Ue(e){let t=pack.states[e];c.NameEditor.openPlace(`state`,e,{owner:V,full:e?{name:t.fullName??t.name,edit:()=>We(e)}:void 0,onApply:()=>{E.draw(`labels`),J()}})}function We(e){Ge();let t=pack.states[e],n=i(`stateFormEditorSelect`),r=i(`stateFormEditorCustom`),o=i(`stateFormEditorFull`);i(`stateFormEditor`).dataset.state=String(e),i(`stateFormEditorName`).textContent=t.name,a(n,t.formName||``),o.value=t.fullName||``,k.open(`stateFormEditor`,{resizable:!1,title:B(`Form and full name`),buttons:[{label:B(`Apply`),onClick:()=>{l(),k.close(`stateFormEditor`)}},{label:B(`Cancel`),onClick:()=>k.close(`stateFormEditor`)}],position:{my:`center`,at:`center`,of:`svg`}}),i(`stateFormEditorNameEdit`).addEventListener(`click`,()=>{l(),k.close(`stateFormEditor`),Ue(e)}),i(`stateFormEditorAdd`).addEventListener(`click`,s),r.addEventListener(`change`,s),i(`stateFormEditorFullRegenerate`).addEventListener(`click`,c),i(`stateFormEditorFullSpeak`).addEventListener(`click`,()=>fe(o.value));function s(){let e=r.value,t=r.style.display===`inline-block`;r.style.display=t?`none`:`inline-block`,n.style.display=t?`inline-block`:`none`,e&&t&&a(n,e),r.value=``}function c(){let e=n.value,r=i(`stateFormEditorFullRegenerate`),a=+r.dataset.tick;r.dataset.tick=String(a+1),o.value=e?a%2?`${g(t.name)} ${e}`:`${e} of ${t.name}`:t.name}function l(){let e=n.value,r=o.value.trim(),a=e!==(t.formName??``)||r!==t.fullName;e!==(t.formName??``)&&f.setForm(t.i,e),r&&r!==t.fullName&&f.setFullName(t.i,r),a&&i(`stateFormEditorUpdateLabel`).checked&&(t.label?.text&&delete t.label.text,E.draw(`labels`)),J()}}function Ge(){k.destroy(`stateFormEditor`);let e=`<div id="stateFormEditor" class="dialog" data-state="0">
      <style>
        #stateFormEditor div.label { display: inline-block; width: 5.5em; padding: 0.3em 0; }
      </style>
      <div>
        <div class="label">${B(`Short name`)}:</div>
        <span id="stateFormEditorName"></span>
        ${he(`stateFormEditorNameEdit`)}
      </div>
      <div data-tip="${B(`Select form name`)}">
        <div data-tip="${B(`Form name`)}" class="label">${B(`Form name`)}:</div>
        <select id="stateFormEditorSelect" style="width: 11em">
          <option value="">${B(`blank`)}</option>
          ${Object.entries(m).map(([e,t])=>`<optgroup label="${e}">${t.map(e=>`<option value="${e}">${e}</option>`).join(``)}</optgroup>`).join(``)}
        </select>
        <input
          id="stateFormEditorCustom"
          placeholder="${B(`Enter custom form name`)}"
          data-tip="${B(`Enter custom form name`)}"
          style="display: none; width: 11em"
        />
        <span
          id="stateFormEditorAdd"
          data-tip="${B(`Click to add custom state form name to the list`)}"
          class="icon-plus pointer"
        ></span>
      </div>
      <div>
        <div data-tip="${B(`Full name`)}" class="label">${B(`Full name`)}:</div>
        <input
          id="stateFormEditorFull"
          data-tip="${B(`Type to change the full name`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 11em"
        />
        ${ce(`stateFormEditorFullSpeak`)}
        <span
          id="stateFormEditorFullRegenerate"
          data-tip="${B(`Click to re-generate full name`)}"
          data-tick="0"
          class="icon-arrows-cw pointer"
        ></span>
      </div>
      <div data-tip="${B(`Uncheck to not update state label on name change`)}" style="padding-block: 0.2em">
        ${O(`stateFormEditorUpdateLabel`,`<i>${B(`Update label on Apply`)}</i>`,`checked`)}
      </div>
    </div>`;i(`dialogs`).insertAdjacentHTML(`beforeend`,e)}function Ke(e){let t=pack.states[e];if(!t.cells){I(B(`No cells, cannot change population`),!1,`error`);return}let n=L((t.rural||0)*options.map.units.population.scale),r=L((t.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),a=n+r,o=e=>Number(e).toLocaleString();k.message({message:`<div>
    <i>${B(`Change population of all cells assigned to the state`)}</i>
    <div style="margin: 0.5em 0">
      ${B(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${n} style="width:6em" />
      ${B(`Urban`)}: <input type="number" min="0" step="1" id="urbanPop" value=${r} style="width:6em" />
    </div>
    <div>${B(`Total population`)}: ${o(a)} ⇒ <span id="totalPop">${o(a)}</span>
      (<span id="totalPopPerc">100</span>%)
    </div>
  </div>`,title:B(`Change state population`),width:`24em`,buttons:[{label:B(`Apply`),onClick:()=>{p()}},{label:B(`Cancel`)}]});let s=i(`ruralPop`),c=i(`urbanPop`),l=i(`totalPop`),u=i(`totalPopPerc`),d=()=>{let e=s.valueAsNumber+c.valueAsNumber;Number.isNaN(e)||(l.innerHTML=o(e),u.innerHTML=String(L(e/a*100)))};s.oninput=()=>d(),c.oninput=()=>d();function p(){try{f.setPopulation(e,+s.value||0,+c.value||0)}catch(e){I(Ae(e),!1,`error`);return}E.draw(`population`),J()}}function qe(e){let t=pack.states[e].capital,{x:n,y:r}=pack.burgs[t];De(n,r,8,2e3)}function Je(e,t,n){let r=pack.states[e],{base:i}=pack.cultures[r.culture];f.setCulture(e,+n),t.dataset.base=String(+n),l([{type:`state`,id:e}],i,()=>{J(),E.draw(`labels`)})}function Ye(e,t,n){f.setType(e,n),t.dataset.type=n,X()}function Xe(e,t,n){let r=Number(n);r>=0&&r<=99&&(f.setExpansionism(e,r),t.dataset.expansionism=n,X())}function Ze(e,t){if(options.app.mode)return;let n=s(E.get(`states`).find(document,`statesBody`)).select(`#state${e}`).attr(`d`),r=`focusState${e}`;t.contains(`inactive`)?oe(r,n):w(r),t.toggle(`inactive`)}function Qe(e){options.app.mode||k.confirm({title:B(`Remove`),message:`${B(`Are you sure you want to remove the state?`)}<br>${B(`This action cannot be reverted`)}`,confirm:B(`Remove`),onConfirm:()=>$e(e)})}function $e(e){w(`focusState${e}`),T(`state`,e);for(let t of pack.states[e].provinces||[])T(`province`,t);f.remove(e),pe(),s(E.get(`debug`).find()).selectAll(`.highlight`).remove(),E.draw(`burgIcons`,`labels`,`military`,`borders`,`provinces`,`states`),se()}function et(){ae.toggle(`States`,()=>pack.states.filter(e=>e.i&&!e.removed&&e.cells).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color??``,e.name]),B(`No states to show`))}function tt(){if(i(`statesBodySection`).dataset.type===`absolute`){i(`statesBodySection`).dataset.type=`percentage`;let e=+i(`statesFooterBurgs`).textContent,t=+i(`statesFooterArea`).dataset.area,n=+i(`statesFooterPopulation`).dataset.population,r=pack.states.reduce((e,t)=>e+(t.i&&!t.removed?Math.abs(t.economy.treasury||0):0),0),a=b.getWorld(),o=pack.states.reduce((e,t)=>e+(t.i&&!t.removed&&t.cells||0),0);i(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(i=>{let{burgs:s,area:c,population:l,treasury:u,cells:d}=i.dataset;i.querySelector(`.stateBurgs`).textContent=`${L(+s/e*100)}%`,i.querySelector(`.stateCells`).textContent=`${L(+d/o*100)}%`,i.querySelector(`.stateArea`).textContent=`${L(+c/t*100)}%`,i.querySelector(`.statePopulation`).textContent=`${L(+l/n*100)}%`,i.querySelector(`.stateTreasury`).textContent=`${L(+u/(r||1)*100,2)}%`;let{prosperity:f,product:p,wealth:m}=i.dataset,h=(e,t)=>e&&t?`${L(+e/t*100,1)}%`:`—`,g=e=>i.querySelector(e);g(`.stateProduct`)&&(g(`.stateProduct`).textContent=h(p,a?.product)),g(`.stateWealth`)&&(g(`.stateWealth`).textContent=h(m,a?.wealth)),g(`.stateProsperity`)&&(g(`.stateProsperity`).textContent=h(f,a?.prosperity))})}else i(`statesBodySection`).dataset.type=`absolute`,K.refresh()}function nt(){let a=pack.states.filter(e=>!e.removed);if(a.length<2){I(B(`No states to show`),!1,`error`);return}let o=n().id(e=>String(e.i)).parentId(e=>e.i?`0`:null)(a).sum(e=>e.area??0).sort((e,t)=>t.value-e.value),c=150+200*i(`uiSize`).valueAsNumber,l={top:0,right:-50,bottom:0,left:-50},u=c-l.left-l.right,d=c-l.top-l.bottom,f=t().size([u,d]).padding(3),p=document.createElement(`div`);p.innerHTML=`<style>
    #statesTree { font-family: "Almendra SC" }
    #statesTree text { pointer-events: none; user-select: none; stroke: none }
    #statesTree circle { filter: url(#dropShadow05); stroke: #666666; stroke-width: 1 }
    #statesTree circle.selected { stroke: #c13119; stroke-width: 2 }
  </style>
  <select id="statesTreeType" style="display:block; margin-left:13px; font-size:11px">
    <option value="area" selected>${B(`Area`)}</option>
    <option value="population">${B(`Total population`)}</option>
    <option value="rural">${B(`Rural population`)}</option>
    <option value="urban">${B(`Urban population`)}</option>
    <option value="burgs">${B(`Number of burgs`)}</option>
  </select><div id='statesInfo' style="text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px">&#8205;</div>`;let m=s(p).insert(`svg`,`#statesInfo`).attr(`id`,`statesTree`).attr(`width`,c).attr(`height`,c).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).append(`g`).attr(`transform`,`translate(-50, 0)`);p.querySelector(`#statesTreeType`).addEventListener(`change`,b);let h=m.selectAll(`g`).data(f(o).leaves()).enter().append(`g`).attr(`transform`,e=>`translate(${e.x},${e.y})`).attr(`data-id`,e=>e.data.i).on(`mouseenter`,(e,t)=>v(e,t)).on(`mouseleave`,e=>y(e));h.append(`circle`).attr(`fill`,e=>e.data.color??null).attr(`r`,e=>e.r);let g=/(?=[A-Z][^A-Z])/g,_=t=>(e(t.split(g).map(e=>e.length))??0)+1;h.append(`text`).attr(`text-rendering`,`optimizeSpeed`).style(`font-size`,e=>`${L(e.r**.97*4/_(e.data.name),2)}px`).selectAll(`tspan`).data(e=>e.data.name.split(g)).join(`tspan`).attr(`x`,0).text(e=>e).attr(`dy`,(e,t,n)=>`${t?1:(n.length-1)/-2}em`);function v(e,t){s(e.target).select(`circle`).classed(`selected`,!0);let n=t.data.fullName,r=`${S(t.data.area)} ${C()}`,a=L(t.data.rural*options.map.units.population.scale),o=L(t.data.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),c=i(`statesTreeType`).value,l=c===`area`?`${B(`Area`)}: ${r}`:c===`rural`?`${B(`Rural population`)}: ${R(a)}`:c===`urban`?`${B(`Urban population`)}: ${R(o)}`:c===`burgs`?B(`Burgs number: {{burgs}}`,{burgs:t.data.burgs}):`${B(`Population`)}: ${R(a+o)}`;i(`statesInfo`).innerHTML=`${n}. ${l}`,Ve(e)}function y(e){Y(),r(`statesInfo`)&&(i(`statesInfo`).innerHTML=`&#8205;`,s(e.target).select(`circle`).classed(`selected`,!1))}function b(){let e=this.value===`area`?e=>e.area??0:this.value===`rural`?e=>e.rural??0:this.value===`urban`?e=>e.urban??0:this.value===`burgs`?e=>e.burgs??0:e=>(e.rural??0)+(e.urban??0);o.sum(e),h.data(f(o).leaves()),h.transition().duration(1500).attr(`transform`,e=>`translate(${e.x},${e.y})`),h.select(`circle`).transition().duration(1500).attr(`r`,e=>e.r),h.select(`text`).transition().duration(1500).style(`font-size`,e=>`${L(e.r**.97*4/_(e.data.name),2)}px`)}k.message({message:p,title:B(`States bubble chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]})}function rt(){i(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`none`}),i(`statesRegenerateButtons`).style.display=`block`}function X(e){if(e||i(`statesAutoChange`).checked){if(f.recalculate(),E.draw(`states`,`borders`,`provinces`,`goods`,`emblems`),i(`adjustLabels`).checked){for(let e of pack.states)e.label&&(e.label.pathPoints=void 0);E.draw(`labels`)}J()}}function it(){pack.states.forEach(e=>{if(!e.i||e.removed)return;let t=L(Math.random()*4+1,1);e.expansionism=t;let n=i(`statesBodySection`).querySelector(`div.states[data-id='${e.i}'] input.statePower`);n&&(n.value=String(t))}),X(!0)}function at(){i(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`inline-block`}),i(`statesRegenerateButtons`).style.display=`none`}function ot(){E.show(`states`);let e=i(`adjustLabels`).checked;c.PaintEditor.open({title:B(`Paint States`),parentDialogId:V,onClose:q,items:pack.states.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`,lock:!!e.lock})),dontOverrideControl:!0,getValue:e=>pack.cells.state[e],filterCell:(e,t)=>ee(e,pack)&&e!==pack.states[t].center,onApply:t=>st(t,e)})}function st(e,t){if(!e.size)return;let n=new Set;for(let[t,r]of ke(e)){for(let e of r)n.add(pack.cells.state[e]).add(t);f.setCells(t,r)}if(E.draw(`states`,`borders`,`provinces`,`emblems`),t){for(let e of n)delete pack.states[e].label;E.draw(`labels`)}r(V)&&J()}function ct(){this.classList.contains(`pressed`)?Z():(options.app.mode=`addState`,this.classList.add(`pressed`),I(B(`Click on the map to create a new capital or promote an existing burg`),!0),s(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,lt),i(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function lt(e){let[t,n]=o(e,this),r=pack.cells.burg[te.findCell(t,n)],i;try{i=f.add(t,n)}catch(e){I(Ae(e),!1,`error`);return}e.shiftKey===!1&&Z(),r||re(`burg`,pack.states[i].capital),re(`state`,i),E.hide(`provinces`),E.draw(`burgIcons`,`labels`,`routes`,`states`,`borders`),K.refresh()}function Z(){options.app.mode=null,le(),Oe(),i(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=i(`statesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}var Q=e=>`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#stateCOA${e}"></use></svg>`;function ut(){let e=pack.states.filter(e=>e.i&&!e.removed).map(e=>`
      <div data-id="${e.i}" style="cursor:default">
        <input type="radio" name="rulingState" value="${e.i}" />
        ${O(`selectState${e.i}`,`<fill-box fill="${e.color}" disabled></fill-box>${Q(e.i)}${e.fullName}`,`name="statesToMerge" value="${e.i}"`)}
      </div>
    `).join(``);k.message({id:`mergeStates`,message:`
    <form id='mergeStatesForm' style="overflow: hidden; display: flex; flex-direction: column; gap: 1em;">
      <style>
        #mergeStatesForm div[data-id].hovered { background-image: linear-gradient(to right, #dedede 100%, #f2f2f2 50%, #fcfcfc 0%) }
      </style>
      <p style="margin:0">
        ${B(`Check the checkbox next to each state you want to merge. Use the radio button to pick the ruling state that will absorb all others (its name, color, and capital will be kept). Hover over a row to highlight the state on the map.`)}
      </p>
      <main style='display: grid; grid-template-columns: 1fr 1fr; gap: .3em;'>
        ${e}
      </main>
    </form>
  `,width:600,title:B(`Merge states`),onClose:Y,buttons:[{label:B(`Merge`),onClick:()=>{let e=new FormData(i(`mergeStatesForm`)),t=Number(e.get(`rulingState`));if(!t)return I(B(`Please select a state to merge into`),!1,`error`),!1;let n=e.getAll(`statesToMerge`).map(Number).filter(e=>e!==t);return n.length?(dt(n,t,()=>k.close(`mergeStates`)),!1):(I(B(`Please select several states to merge`),!1,`error`),!1)}},{label:B(`Cancel`)}]}),i(`mergeStatesForm`).querySelectorAll(`div[data-id]`).forEach(e=>{e.addEventListener(`mouseenter`,t),e.addEventListener(`mouseleave`,Y)}),A(`mergeStates`,({cellId:e})=>pack.cells.state[e]);function t(e){if(!E.isOn(`states`))return;let t=Number(e.currentTarget.dataset.id);if(!t)return;let n=s(E.get(`states`).find()).select(`#state${t}`).attr(`d`);n&&(Y(),Te(n))}}function dt(e,t,n){let r=pack.states[t],a=`${Q(r.i)}${r.name}`;k.confirm({title:B(`Merge states`),message:`
      <p>${B(`The following states will be removed`)}: ${e.map(e=>`${Q(e)}${pack.states[e].name}`).join(`, `)}.</p>
      <p>${B(`Removed states data (burgs, provinces, regiments) will be assigned to {{- ruler}}.`,{ruler:a})}</p>
      <label style="display: flex; align-items: center"><input id="mergeStatesAsProvinces" class="checkbox native" type="checkbox"> ${B(`Keep each removed state as a province of {{- ruler}}, replacing its own provinces`,{ruler:a})}</label>
      <p>${z(B(`Are you sure you want to merge states?`),B(`This action cannot be reverted`))}</p>`,confirm:B(`Merge`),onConfirm:()=>{ft(e,t,i(`mergeStatesAsProvinces`).checked),n?.()}})}var $=we({buttonId:`statesAnnex`,bodySectionId:`statesBodySection`,tips:{start:z(B(`Click the state that annexes, then the states it absorbs`),B(`Hold Shift to keep annexing`)),pickLand:B(`Click on a land cell to pick a state`),nothingHere:B(`There is no state here`),annexing:e=>z(B(`Annexing into {{state}}`,{state:e}),B(`Click the states to annex`),B(`Hold Shift to keep annexing`)),isParent:e=>B(`{{state}} is the annexing state`,{state:e})},ownerOf:e=>pack.cells.state[e],colorOf:e=>pack.states[e].color??`#999999`,nameOf:e=>pack.states[e].name,commit:(e,t)=>dt(t,e)});function ft(e,t,n=!1){for(let t of e)T(`state`,t);f.merge(t,e,n),pe(),w(),s(E.get(`debug`).find()).selectAll(`.highlight`).remove(),E.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`),n&&E.show(`provinces`),se()}function pt(){let{scale:e,urbanization:t}=options.map.units.population,n=[...Me,...F].map(e=>e===`Area`?`Area ${C(`2`)}`:e),r=K.view().all.map(n=>{let r=Math.round((n.rural||0)*e),i=Math.round((n.urban||0)*e*t.rate),a=(n.neighbors||[]).filter(e=>e&&!pack.states[e]?.removed);return[n.i,n.name,n.i&&n.meaning?d.write(n.meaning):``,n.i&&n.fullName||``,n.i&&n.formName||``,n.i&&n.color||``,n.i&&pack.burgs[n.capital].name||``,n.i?pack.cultures[n.culture].name:``,n.i?n.type:``,n.i?n.expansionism:``,n.cells||0,n.burgs||0,S(n.area||0),r+i,r,i,n.i?(n.provinces||[]).filter(e=>!pack.provinces[e]?.removed).length:``,n.i?a.map(e=>pack.states[e].name).join(`;`):``,n.i?n.economy.salesTax||0:``,n.i?n.economy.pollTax||0:``,n.i?n.economy.marketFee||0:``,n.i?P(n.economy.adjustments):``,...v.map(e=>n.i?n.economy.budget[e]:``),n.i?n.economy.budget.corruption||0:``,n.i?n.economy.treasury||0:``,n.i?(n.tags||[]).join(`;`):``,...Ce(n.i)]});D.download(`States`,n,r)}async function mt(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>pack.states[e]?.removed?void 0:pack.states[e];await c.CsvUpload.update(e,[...Me,...F],{find:r,units:[`Area`],text:[`State`,`Meaning`,`Full Name`,`Form`,`Tags`]},(e,i)=>{let a=r(e),o=a.fullName;if(e){i.apply(`Culture`,t=>f.setCulture(e,D.byName(pack.cultures,t).i),pack.cultures[a.culture]?.name),i.named(`State`,`state`,a),i.apply(`Form`,t=>f.setForm(e,t),a.formName),i.apply(`Full Name`,t=>f.setFullName(e,t),o),i.apply(`Color`,t=>f.recolor(e,t),a.color),i.apply(`Capital`,t=>_.setCapital(D.byName(pack.burgs,t,t=>t.state===e).i),pack.burgs[a.capital]?.name),i.apply(`Type`,t=>f.setType(e,t),a.type),i.apply(`Expansionism`,t=>f.setExpansionism(e,+t),a.expansionism),i.apply(`Sales Tax`,t=>f.setTaxes(e,+t,a.economy.pollTax||0),a.economy.salesTax||0),i.apply(`Poll Tax`,t=>f.setTaxes(e,a.economy.salesTax||0,+t),a.economy.pollTax||0),i.apply(`Market License`,t=>f.setMarketFee(e,+t),a.economy.marketFee||0);let t=a.economy.budget,n={court:`Court`,administration:`Administration`,infrastructure:`Infrastructure`,military:`Military`};for(let r of v)i.apply(n[r],t=>f.setBudget(e,{[r]:+t}),t[r]);i.apply(`Corruption`,t=>f.setCorruption(e,+t),a.economy.budget.corruption||0),i.assign(`Adjustments`,t=>f.setAdjustments(e,Se(t)),P(a.economy.adjustments)),i.assign(`Tags`,t=>f.setTags(e,t),(a.tags??[]).join(`;`))}else{i.apply(`State`,t=>f.rename(e,t),a.name);for(let e of[`Meaning`,`Full Name`,`Form`,`Color`,`Capital`,`Culture`,`Type`,`Expansionism`,`Sales Tax`,`Poll Tax`,`Market License`,`Adjustments`,`Court`,`Administration`,`Infrastructure`,`Military`,`Corruption`,`Tags`])i.apply(e,()=>{throw Error(B(`Neutral lands have no government`))})}i.population([Math.round((a.rural||0)*t),Math.round((a.urban||0)*t*n.rate)],(t,n)=>f.setPopulation(e,t,n))})&&(E.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`,`population`),J())}function ht(e,t){f.setLocked(e,!pack.states[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}var gt={open:q,showChart:nt,refresh:J};export{gt as StatesEditor};
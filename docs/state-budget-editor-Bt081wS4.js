import{z as e}from"./d3-scale-CsvLxqvl.js";import{t}from"./controllers-Bt1G1WcP.js";import{F as n,ot as r,vt as i,yn as a}from"./options-model-CueWZV0Q.js";import{n as o,t as s}from"./military-generator-C6F8AT4c.js";import{c,i as l}from"./prosperity-BFtCcN7P.js";import{i as u}from"./units-CBPffymp.js";import{lt as d,nt as f}from"./layers-B8Mmwceo.js";import{D as p}from"./app-BSI78c6H.js";import{t as m}from"./dialog-GHRgLD6j.js";import{n as h}from"./limitation-picker-BjvrHmOz.js";import{B as g,O as _,d as v,h as y,i as b,u as x}from"./economy-view-UZRVGAog.js";import{D as S,n as C,p as w,r as T,w as E}from"./index-Db2ruN-Q.js";import{a as D,i as O}from"./node-utils-DhWtuQhr.js";var k=`
  #stateBudgetForm { width: auto; max-height: 70vh; overflow: auto; margin: 0.2em 0 0.4em }
  #stateBudgetForm table { width: 100%; border-collapse: collapse; table-layout: fixed }
  #stateBudgetForm td, #stateBudgetForm th { padding: 0.15em 0; vertical-align: middle; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
  #stateBudgetForm th { text-align: left; border-bottom: 1px solid var(--dark-solid); padding-top: 0.7em }
  #stateBudgetForm tbody:first-child th { padding-top: 0 }
  #stateBudgetForm th.actions, #stateBudgetForm td.amount { text-align: right }
  #stateBudgetForm td.amount { font-variant-numeric: tabular-nums }
  #stateBudgetForm td.amount input { width: 100%; text-align: right }
  #stateBudgetForm input[type="number"] { width: 4em; margin: 0 }
  #stateBudgetForm button { font-size: 0.9em; padding: 0 0.4em; }
  #stateBudgetForm button::before { margin-right: 0.2em; }
  #stateBudgetForm .muted { color: #666 }
  #stateBudgetForm tr.total td { font-weight: bold; border-top: 1px solid #ccc }
  #stateBudgetForm tr.minor td { color: #666; }
  #stateBudgetForm input[type="range"] { appearance: none; width: 100%; height: 0.7em; margin: 0; padding: 0; border: 0; border-radius: 2px; vertical-align: middle }
  #stateBudgetForm input[type="range"]::-webkit-slider-thumb { appearance: none; width: 0.6em; height: 1.2em; border-radius: 2px; background: var(--light-solid); border: 1px solid var(--dark-solid); cursor: pointer }
  #stateBudgetForm input[type="range"]::-moz-range-thumb { width: 0.5em; height: 1.1em; border-radius: 2px; background: var(--light-solid); border: 1px solid var(--dark-solid); cursor: pointer }
  #stateBudgetForm input[type="range"]::-moz-range-track { background: transparent }
  #stateBudgetForm select { width: 100%; margin: 0 }
  #stateBudgetForm .scroll { max-height: 13em; overflow-y: auto }
  #stateBudgetForm .pick { width: 100%; white-space: nowrap; overflow: hidden; padding: 0 0.2em }
  #stateBudgetForm .pick svg { vertical-align: middle; margin: -0.2em 0 }
  #stateBudgetForm tr.columns th { border: 0; padding: 0.3em 0 0; font-weight: normal; color: #666 }
  #stateBudgetForm #stateTariffRules td { padding: 0.1em 0.2em 0.1em 0 }
  #stateBudgetForm #stateTariffRules input.rate { width: 3.2em }
`,A=`stateBudgetEditor`,j=0,M,N;function P(e,t){let n=pack.states[e];e&&n&&!n.removed&&(j=e,M=t,F(),I(),L(),m.open(A,{title:T(`Budget: {{- state}}`,{state:n.name}),width:`32em`,position:{my:`center`,at:`center`,of:`svg`},footer:y(`stateTaxesWiki`),buttons:[{label:T(`Apply`),tip:T(`Set the changes`),onClick:R},{label:T(`Close`),onClick:()=>m.close(A)}],onClose:z}),x(`stateTaxesWiki`))}function F(){m.destroy(A),O(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${A}" class="dialog"><style>${k}</style><div id="stateBudgetForm"></div></div>`)}function I(){let e=O(`stateBudgetForm`);e.addEventListener(`input`,Y),e.addEventListener(`change`,X),e.addEventListener(`click`,Z)}function L(){m.close(`limitationPicker`);let e=pack.states[j],t=o.getBudget(j);N={budget:{...e.economy.budget},rules:Q(e.economy.tariffs),adjustments:[...e.economy.adjustments],collected:t.salesTax+t.tariffs+t.pollTax+t.marketFees},O(`stateBudgetForm`).innerHTML=V(e),_(O(`stateAdjustments`),N.adjustments,b.adjustments(),e=>{N.adjustments=e,H()}),H(),U(),q()}function R(){let e=pack.states[j],r=e=>O(e).valueAsNumber,i=E(r(`stateSalesTax`)/100,0,1),a=Math.max(0,r(`statePollTax`)),o=Math.max(0,r(`stateMarketFee`));n.setTaxes(j,Number.isFinite(i)?i:e.economy.salesTax,Number.isFinite(a)?a:e.economy.pollTax),Number.isFinite(o)&&n.setMarketFee(j,o);let{corruption:s,...c}=N.budget;n.setCorruption(j,s),n.setBudget(j,c),n.setTariffs(j,N.rules),n.setAdjustments(j,N.adjustments),D(`statesEditor`)&&t.StatesEditor.refresh(),M?.(),L(),p.openEconomyRegeneration([`production`])}function z(){m.destroy(`limitationPicker`),m.destroy(A),j=0,M=void 0,N=null}var B=(e,t=``,n=``,r=``)=>`<td ${r?`id="${r}"`:``} class="amount ${t}" data-tip="${n}">${u(e)}</td>`;function V(e){let{salesTax:t,tariffs:n,pollTax:r,pollTaxOwed:u,marketFees:d,markets:f,corruption:p}=o.getBudget(e.i),{budget:m}=e.economy,h=(e,t,n=1,r=100)=>`<td><input id="${e}" type="number" min="0" max="${r}" step="${n}" value="${t}"/>%</td>`,_=(e,t,n,r,i)=>`<tr class="${e===`corruption`?`minor`:``}"><td data-tip="${n}">${t}</td>
      <td><input class="share" data-key="${e}" type="range" min="0" max="100" step="1" value="${r}"/></td>
      <td><input class="share" data-key="${e}" type="number" min="0" max="100" step="1" value="${r}"/>%</td>${i}</tr>`,v=(e,t,n)=>`<tr><td colspan="3" data-tip="${n}">${e}</td><td class="amount" data-tip="${n}">${t}</td></tr>`,y=e=>`${S(e*100)}%`,x=S(c.ofState(e,e.economy.collected)),C=S(c.getStateTendency(e));return`<table><colgroup><col style="width: 8.5em"/><col/><col style="width: 5.2em"/><col style="width: 6.5em"/></colgroup>
      <tbody>
        <tr><th colspan="4" data-tip="${T(`State taxes. Changes apply on regeneration`)}">${T(`Revenue`)}</th></tr>
        <tr><td>${T(`Sales Tax`)}</td><td></td>${h(`stateSalesTax`,S(e.economy.salesTax*100,2),.5)}${B(t,`positive`)}</tr>
        <tr><td>${T(`Poll Tax`)}</td><td></td><td><input id="statePollTax" type="number" min="0" max="10" step="0.01" value="${e.economy.pollTax}"/></td>${B(r,`positive`,u?b.collected(r,u):``)}</tr>
        <tr><td data-tip="${T(`Paid a day by each market centered in the state, from its margin`)}">${T(`Market License`)}</td><td class="muted">${T(`Markets: {{markets}}`,{markets:f})}</td><td><input id="stateMarketFee" type="number" min="0" step="1" value="${e.economy.marketFee||0}"/></td>${B(d,`positive`)}</tr>
        <tr><td>${T(`Import Tariffs`)}</td><td></td><td></td>${B(n,`positive`)}</tr>
        <tr><td colspan="4" id="stateAdjustments"></td></tr>
        <tr class="total"><td colspan="3">${T(`Collected`)}</td>${B(t+n+r+d,``,``,`stateCollected`)}</tr>
      </tbody>
      <tbody id="stateBudget">
        <tr><th colspan="3" data-tip="${b.budget()}">${T(`Expenses`)}</th><th class="actions"><button id="stateBudgetReset" type="button" class="icon-arrows-cw" data-tip="${T(`Reset the budget to the state's defaults`)}">${T(`Reset`)}</button></th></tr>
        ${i.map(t=>_(t,a[t],b.expenseTip(t),m[t],B(-e.economy.spent[t],`negative`))).join(``)}
        <tr class="total"><td data-tip="${b.stateTreasury()}">${T(`Day Balance`)}</td><td></td><td id="stateBudgetBalance"></td>${B(e.economy.treasury,g(e.economy.treasury),b.stateTreasury())}</tr>
        ${_(`corruption`,T(`Corruption`),b.corruption(),m.corruption,B(-p,`negative`))}
      </tbody>
      <tbody>
        <tr><th colspan="4" data-tip="${T(`What the state's expenses achieved in the last run`)}">${T(`Effects`)}</th></tr>
        ${v(T(`Army upkeep`),y(s.getUpkeep(e.i)),b.upkeep())}
        ${v(T(`Corruption curbed`),`${C}% → ${x}%`,b.expenseTip(`administration`))}
        ${v(T(`Infrastructure served`),y(l.getProvision(e,`infrastructure`)),b.expenseTip(`infrastructure`))}
        ${v(T(`Court and clergy served`),y(l.getProvision(e,`court`)),b.expenseTip(`court`))}
      </tbody>
    </table>
    <table>${W}
      <tbody>
        <tr><th colspan="2" data-tip="${T(`Specific rules override general ones`)}">${T(`Tariffs and Embargoes`)}</th><th class="actions" colspan="3"><button id="stateTariffReset" type="button" class="icon-arrows-cw" data-tip="${T(`Reset tariffs based on current diplomatic relations`)}">${T(`Reset`)}</button> <button id="stateTariffAdd" type="button" class="icon-plus" data-tip="${T(`Add tariff or embargo rule`)}">${T(`Add`)}</button></th></tr>
        <tr class="columns"><th>${T(`States`)}</th><th>${T(`Goods`)}</th><th>${T(`Policy`)}</th><th>${T(`Rate`)}</th><th></th></tr>
      </tbody>
    </table>
    <div class="scroll"><table>${W}<tbody id="stateTariffRules"></tbody></table></div>`}function H(){O(`stateCollected`).innerHTML=u(N.collected+e(N.adjustments,e=>e.value))}function U(){let{economy:t}=pack.states[j],n=t.budget.corruption,r=n?c.ofState(pack.states[j],t.collected)/n:1;for(let e of O(`stateBudget`).querySelectorAll(`input.share`)){let t=e.dataset.key;e.value=String(N.budget[t]),e.type===`range`&&(e.style.background=v(N.budget[t],t===`corruption`?100:N.budget.corruption*r))}let a=100-e(i.map(e=>N.budget[e]));O(`stateBudgetBalance`).innerHTML=`<span class="${g(a)}">${a}%</span>`}var W=`<colgroup><col/><col/><col style="width: 6em"/><col style="width: 4.6em"/><col style="width: 1.2em"/></colgroup>`,G=4;function K(e,t){let n=t=>(e===`states`?pack.states[t]?.name:r.get(t)?.name)||String(t),i=t=>{if(e===`states`)return d(t);let n=r.get(t);return n?`<svg width="1.2em" height="1.2em">${f(n)}</svg>`:``},a=!Array.isArray(t),o=a?T(`All`):t.map(n).join(`, `)||T(`None`),s=a?T(`All`):t.slice(0,G).map(i).join(``)+(t.length>G?` +${t.length-G}`:``);return`<button type="button" class="pick ${e}" data-tip="${C(w(o),T(`Click to select`))}">${s||T(`None`)}</button>`}function q(){O(`stateTariffRules`).innerHTML=N.rules.map((e,t)=>{let n=e.rate===`embargo`,r=S((e.rate===`embargo`?.1:e.rate)*100,2);return`<tr data-index="${t}">
          <td>${K(`states`,e.states)}</td>
          <td>${K(`goods`,e.goods)}</td>
          <td><select class="policy"><option value="tariff" ${n?``:`selected`}>${T(`Tariff`)}</option><option value="embargo" ${n?`selected`:``}>${T(`Embargo`)}</option></select></td>
          <td>${n?``:`<input class="rate" type="number" min="0" max="1000" step="1" value="${r}" data-tip="${T(`Import tariff rate`)}"/>%`}</td>
          <td><span class="icon-trash-empty pointer remove" data-tip="${T(`Remove rule`)}"></span></td></tr>`}).join(``)||`<tr><td colspan="5" class="muted"><i>${T(`None`)}</i></td></tr>`}var J=e=>e.closest(`#stateTariffRules tr[data-index]`);function Y(e){let t=e.target;t.matches(`#stateBudget input.share`)&&(N.budget[t.dataset.key]=E(Math.round(t.valueAsNumber||0),0,100),U())}function X(e){let t=J(e.target),n=t&&N.rules[+t.dataset.index];if(!n)return;let r=t.querySelector(`input.rate`)?.valueAsNumber;n.rate=t.querySelector(`select.policy`).value===`embargo`?`embargo`:E(Number.isFinite(r)?S(r/100,4):.1,0,10),q()}function Z(e){let t=e.target,r=pack.states[j];if(t.closest(`#stateBudgetReset`))N.budget={...n.defineExpenses(r),corruption:n.defineCorruption(r)},U();else if(t.closest(`#stateTariffAdd`))N.rules.push({states:`all`,goods:`all`,rate:.1}),q();else if(t.closest(`#stateTariffReset`))m.close(`limitationPicker`),N.rules=Q(n.defineTariffs(r)),q();else{let e=J(t),n=e&&N.rules[+e.dataset.index];if(!n)return;t.classList.contains(`remove`)?(m.close(`limitationPicker`),N.rules.splice(+e.dataset.index,1),q()):t.classList.contains(`states`)?ee(n):t.classList.contains(`goods`)&&te(n)}}var Q=e=>(e??[]).map(e=>({...e,states:$(e.states),goods:$(e.goods)})),$=e=>Array.isArray(e)?[...e]:`all`;function ee(e){h({title:T(`Select States`),heading:T(`States`),items:pack.states.filter(e=>e.i!==j),allowed:Array.isArray(e.states)?e.states:[],badge:e=>`<span style="color:${w(e.color??``)}">⬤</span>${d(e.i)}`,onApply:t=>{e.states=t.length?t:`all`,q()}})}function te(e){h({title:T(`Select Goods`),heading:T(`Goods`),items:options.map.goods,allowed:Array.isArray(e.goods)?e.goods:[],badge:e=>`<svg width="1.4em" height="1.4em" style="vertical-align: middle">${f(e)}</svg>`,onApply:t=>{e.goods=t.length?t:`all`,q()}})}var ne={open:P};export{ne as StateBudgetEditor};
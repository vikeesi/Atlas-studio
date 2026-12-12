import{n as e,r as t}from"./d3-axis-ChvWZg1j.js";import{a as n,i as r,l as i}from"./node-utils-DhWtuQhr.js";import{A as a,F as o,I as s,N as c,k as l,n as u,t as d,w as f,z as p}from"./d3-scale-CsvLxqvl.js";import{D as m,O as ee,b as h,c as g,x as _}from"./pack-generator-Cqr2yQ6c.js";import{cn as v,ot as y}from"./options-model-CueWZV0Q.js";import{l as b}from"./prosperity-BFtCcN7P.js";import{t as x}from"./production-generator-uxv03s5y.js";import{t as S}from"./map-history-agx5pkdg.js";import{S as C,h as w,i as T,n as E,o as D,s as O}from"./units-CBPffymp.js";import{t as k}from"./csv-UkoCDOTV.js";import{n as A}from"./file-name-B95gRTjS.js";import{t as j}from"./dialog-GHRgLD6j.js";import{s as M}from"./tooltips-DvZ2wGQx.js";import{r as N}from"./local-db-BzaJs2nr.js";import{D as P,O as F,r as I}from"./index-Db2ruN-Q.js";var L={states:{label:I(`State`),getId:e=>pack.cells.state[e],getName:Q(`states`),getColors:$(`states`),landOnly:!0},cultures:{label:I(`Culture`),getId:e=>pack.cells.culture[e],getName:Q(`cultures`),getColors:$(`cultures`),landOnly:!0},religions:{label:I(`Religion`),getId:e=>pack.cells.religion[e],getName:Q(`religions`),getColors:$(`religions`),landOnly:!0},provinces:{label:I(`Province`),getId:e=>pack.cells.province[e],getName:Q(`provinces`),getColors:$(`provinces`),landOnly:!0},biomes:{label:I(`Biome`),getId:e=>pack.cells.biome[e],getName:le,getColors:ue,landOnly:!1},markets:{label:I(`Market`),getId:e=>pack.cells.market[e],getName:de,getColors:fe,landOnly:!1},goods:{label:I(`Good`),requires:`good`,getId:(e,t)=>t.good,getName:pe,getColors:me,landOnly:!1}},R={total_population:{label:I(`Total population`),quantize:e=>ge(e)+_e(e),aggregate:e=>P(p(e)),formatTicks:e=>F(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},urban_population:{label:I(`Urban population`),quantize:ge,aggregate:e=>P(p(e)),formatTicks:e=>F(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},rural_population:{label:I(`Rural population`),quantize:_e,aggregate:e=>P(p(e)),formatTicks:e=>F(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},area:{label:I(`Land area`),quantize:e=>D(pack.cells.area[e]),aggregate:e=>P(p(e)),formatTicks:e=>`${F(e)} ${O()}`,stringify:e=>`${e.toLocaleString()} ${O()}`,stackable:!0,landOnly:!0},cells:{label:I(`Cells`),hint:I(`Number of land cells`),quantize:()=>1,aggregate:e=>p(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},burgs_number:{label:I(`Burgs`),hint:I(`Number of burgs`),quantize:e=>+!!pack.cells.burg[e],aggregate:e=>p(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},average_elevation:{label:I(`Average elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>a(e),formatTicks:e=>w(e),stringify:e=>w(e),stackable:!1,landOnly:!1},max_elevation:{label:I(`Maximum mean elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>l(e),formatTicks:e=>w(e),stringify:e=>w(e),stackable:!1,landOnly:!1},min_elevation:{label:I(`Minimum mean elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>c(e),formatTicks:e=>w(e),stringify:e=>w(e),stackable:!1,landOnly:!1},average_temperature:{label:I(`Annual mean temperature`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>a(e),formatTicks:e=>E(e),stringify:e=>E(e),stackable:!1,landOnly:!1},max_temperature:{label:I(`Annual max temperature`),hint:I(`Highest mean temperature of the year`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>l(e),formatTicks:e=>E(e),stringify:e=>E(e),stackable:!1,landOnly:!1},min_temperature:{label:I(`Annual min temperature`),hint:I(`Lowest mean temperature of the year`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>c(e),formatTicks:e=>E(e),stringify:e=>E(e),stackable:!1,landOnly:!1},average_precipitation:{label:I(`Annual mean precipitation`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>P(a(e)),formatTicks:e=>C(P(e)),stringify:e=>C(P(e)),stackable:!1,landOnly:!0},max_precipitation:{label:I(`Annual max precipitation`),hint:I(`Highest mean precipitation of the year`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>P(l(e)),formatTicks:e=>C(P(e)),stringify:e=>C(P(e)),stackable:!1,landOnly:!0},min_precipitation:{label:I(`Annual min precipitation`),hint:I(`Lowest mean precipitation of the year`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>P(c(e)),formatTicks:e=>C(P(e)),stringify:e=>C(P(e)),stackable:!1,landOnly:!0},coastal_cells:{label:I(`Number of coastal cells`),quantize:e=>+(pack.cells.t[e]===1),aggregate:e=>p(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},river_cells:{label:I(`Number of river cells`),quantize:e=>+!!pack.cells.r[e],aggregate:e=>p(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},production_value:{label:I(`Production value`),hint:I(`Worth of produced goods`),provides:[`good`],prepare:()=>({rural:b.getRural()}),getContributions:(e,{rural:t})=>{let n=he(e,t),r=[];for(let[e,t]of Object.entries(n)){let n=y.get(+e);n&&r.push({good:+e,value:t*n.value})}return r},aggregate:e=>P(p(e)),formatTicks:e=>F(e),stringify:e=>T(e),stackable:!0,landOnly:!0},production_units:{label:I(`Production volume`),hint:I(`Units of goods produced`),provides:[`good`],prepare:()=>({rural:b.getRural()}),getContributions:(e,{rural:t})=>{let n=he(e,t),r=[];for(let[e,t]of Object.entries(n))r.push({good:+e,value:t});return r},aggregate:e=>P(p(e)),formatTicks:e=>F(e),stringify:e=>`${e.toLocaleString()} units`,stackable:!0,landOnly:!0},burgs_profit:{label:I(`Burgs profit`),hint:I(`Burgs profit from trade and manufacturing`),quantize:e=>{let t=pack.cells.burg[e];return t&&pack.burgs[t].product||0},aggregate:e=>P(p(e)),formatTicks:e=>F(e),stringify:e=>T(e),stackable:!0,landOnly:!0}},z={stackedBar:{offset:h},normalizedStackedBar:{offset:_,formatX:e=>`${P(e*100)}%`}},B=[],V;function H(){if(options.app.mode)return;te(),q(),U(),j.closeAll(`#chartsOverview, .stable`);let e=S.at(-1)?.created;if(V!==e&&(B=[],V=e),!B.length)W();else for(let e of B)G(e);j.open(`chartsOverview`,{resizable:!0,title:I(`Data Charts`),width:`60vw`,height:`auto`,position:{my:`center`,at:`center`,of:`svg`},onClose:re})}function te(){j.destroy(`chartsOverview`);let e=Object.entries(L).map(([e,{label:t}])=>[e,t]),t=Object.entries(R).map(([e,{label:t}])=>[e,t]),i=([e,t])=>`<option value="${e}">${t}</option>`,a=e=>e.map(i).join(``),o=`<div id="chartsOverview" class="dialog stable">
    <form id="chartsOverview__form">
      <div>
        <button data-tip="${I(`Add`)}" type="submit">${I(`Plot`)}</button>

        <select data-tip="${I(`Select entity (y axis)`)}" id="chartsOverview__entitiesSelect">
          ${a(e)}
        </select>

        <label for="chartsOverview__plotBySelect" data-tip="${I(`Select metric to plot (x axis)`)}">
          <span>${I(`by`)}</span>
          <select id="chartsOverview__plotBySelect">
            ${a(t)}
          </select>
          <i id="chartsOverview__plotByInfo" class="icon-info-circled" style="display: none"></i>
        </label>

        <label for="chartsOverview__groupBySelect" data-tip="${I(`Select entity to group by. If you don't need grouping, set it the same as the entity`)}">
          <span>${I(`grouped by`)}</span>
          <select id="chartsOverview__groupBySelect">
            ${a(e)}
          </select>
        </label>

        <label data-tip="${I(`Sorting type`)}" for="chartsOverview__sortingSelect">
          <span>${I(`sorted`)}</span>
          <select id="chartsOverview__sortingSelect">
            <option value="value">${I(`by value`)}</option>
            <option value="name">${I(`by name`)}</option>
            <option value="natural">${I(`naturally`)}</option>
          </select>
        </label>
      </div>

      <div>
        <label data-tip="${I(`Select chart type`)}" for="chartsOverview__chartType">
          <span>${I(`Type`)}</span>
          <select id="chartsOverview__chartType">
            <option value="stackedBar" selected>${I(`Stacked Bar`)}</option>
            <option value="normalizedStackedBar">${I(`Normalized Bar`)}</option>
          </select>
        </label>

        <label data-tip="${I(`Show the charts in 1, 2, 3 or 4 columns`)}" for="chartsOverview__viewColumns">
          <span>${I(`Columns`)}</span>
          <select id="chartsOverview__viewColumns">
            <option value="1" selected>1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </label>

        <label data-tip="${I(`Exclude zero element from the results (id 0, e.g. the neutral state)`)}" for="chartsOverview__excludeNeutral">
          <input id="chartsOverview__excludeNeutral" type="checkbox" class="native" />
          <span>${I(`Exclude neutral`)}</span>
        </label>
      </div>
    </form>

    <section id="chartsOverview__charts"></section>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,o),r(`chartsOverview__entitiesSelect`).value=`states`,r(`chartsOverview__plotBySelect`).value=`total_population`,r(`chartsOverview__groupBySelect`).value=`cultures`,r(`chartsOverview__form`).addEventListener(`submit`,W),r(`chartsOverview__viewColumns`).addEventListener(`change`,q),r(`chartsOverview__plotBySelect`).addEventListener(`change`,U),n(`chartsOverviewStyle`)?.remove();let s=document.createElement(`style`);s.id=`chartsOverviewStyle`,s.textContent=`
    #chartsOverview {
      max-width: 90vw !important;
      max-height: 90vh !important;
      overflow: hidden;
      display: grid;
      grid-template-rows: auto 1fr;
    }

    #chartsOverview__form {
      display: grid;
      font-size: 1.1em;
      margin: 0.3em 0;
    }

    #chartsOverview__form > div:first-child {
      display: flex;
      align-items: center;
      gap: 0.2em;
    }

    #chartsOverview__form > div:nth-child(2) {
      display: flex;
      align-items: center;
      gap: 1em;
    }

    #chartsOverview__form label {
      display: inline-flex;
      align-items: center;
    }

    #chartsOverview__charts {
      overflow: auto;
      scroll-behavior: smooth;
      display: grid;
    }

    #chartsOverview__charts figure {
      margin: 0;
      padding: 0.6em 0 1em;
      border-top: 1px solid rgba(128, 128, 128, 0.4);
    }

    #chartsOverview__charts figcaption {
      font-size: 1.2em;
      margin: 0 1% 0.4em 4%;
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
    }

    #chartsOverview__plotByInfo {
      margin-left: 0.3em;
      cursor: help;
      opacity: 0.6;
    }
  `,document.head.appendChild(s)}function U(){let e=r(`chartsOverview__plotBySelect`).value,t=r(`chartsOverview__plotByInfo`),{hint:n}=R[e];n?(t.dataset.tip=n,t.style.display=``):t.style.display=`none`}function W(e){e&&e.preventDefault();let t=r(`chartsOverview__entitiesSelect`).value,n=r(`chartsOverview__plotBySelect`).value,i=r(`chartsOverview__groupBySelect`).value,a=r(`chartsOverview__sortingSelect`).value,o=r(`chartsOverview__chartType`).value,s=r(`chartsOverview__excludeNeutral`).checked,{label:c,stackable:l,provides:u=[]}=R[n],d=[t,i].find(e=>{let t=L[e].requires;return t?!u.includes(t):!1});if(d){M(I(`{{plot}} cannot be broken down by {{group}}`,{plot:c,group:L[d].label.toLowerCase()}),!1,`error`,4e3);return}!l&&i!==t&&(M(I(`Grouping is not supported for {{plot}}`,{plot:n}),!1,`warn`,4e3),i=t);let f={id:Date.now(),entity:t,plotBy:n,groupBy:i,sorting:a,type:o,excludeNeutral:s};B.push(f),G(f),J()}function G({id:e,entity:t,plotBy:n,groupBy:i,sorting:a,type:o,excludeNeutral:s}){let{label:c,stringify:l,quantize:u,getContributions:d,prepare:f,aggregate:p,formatTicks:m,landOnly:ee}=R[n],h=i===t,{label:_,getName:v,getId:y,landOnly:b}=L[t],{label:x,getName:S,getId:C,getColors:w}=L[i],T=f?f():void 0,E=d?e=>d(e,T):e=>[{value:u(e)}],D=h?I(`{{- metric}} by {{- entity}}`,{metric:c,entity:_}):I(`{{- metric}} by {{- entity}}, grouped by {{- group}}`,{metric:c,entity:_,group:x}),O=(e,t,n,r)=>{let i=`${_}: ${e}`,a=h?``:`${x}: ${t}`,o=`${c}: ${l(n)}`;return h||(o+=` (${P(r*100)}%)`),[i,a,o].filter(Boolean)},k={},A=new Set;for(let e of pack.cells.i)if(!((b||ee)&&g(e,pack)))for(let t of E(e)){let n=y(e,t),r=C(e,t);if(s&&(n===0||r===0))continue;let{value:i}=t;k[n]?k[n][r]?k[n][r].push(i):k[n][r]=[i]:k[n]={[r]:[i]},A.add(r)}let j=ve(Object.entries(k).flatMap(([e,t])=>{let n=v(e);return Object.entries(t).map(([e,t])=>{let r=S(e),i=p(t);return{name:n,group:r,value:i}})}),a),M=w(),{offset:N,formatX:F=m}=z[o];ne(e,j,K(j,{colors:M,tooltip:O,offset:N,formatX:F}),D),r(`chartsOverview__charts`).lastElementChild?.scrollIntoView()}function K(n,{colors:r,tooltip:a,offset:c,formatX:l}){let h=n.map(e=>e.value),g=n.map(e=>e.name),_=n.map(e=>e.group),v=new Set(g),y=new Set(_),b=o(h.length).filter(e=>v.has(g[e])&&y.has(_[e])),x=Array.from(v),S=Array.from(y),C=se(x),w=ce(S,Z-C-15),T={top:30,right:15,bottom:w*20+10,left:C},E=[T.left,Z-T.right],D=v.size*25+T.top+T.bottom,O=[D-T.bottom,T.top],k=s(b,([e])=>e,e=>g[e],e=>_[e]),A=ee().keys(S).value(([,e],t)=>h[new Map(e).get(t)]).order(m).offset(c)(k).map(e=>{let t=e.filter(e=>!Number.isNaN(e[1])).map(t=>Object.assign(t,{i:new Map(t.data[1]).get(e.key)}));return{key:e.key,data:t}}),j=A.flatMap(e=>e.data.flatMap(e=>[e[0],e[1]])),N=f(j),P=u(N,E),F=d(x,O).paddingInner(ie),I=t(P).ticks(Z/80,null),L=e(F).tickSizeOuter(0),R=i(`svg`).attr(`version`,`1.1`).attr(`xmlns`,`http://www.w3.org/2000/svg`).attr(`viewBox`,`0 0 ${Z} ${D}`).attr(`style`,`max-width: 100%; height: auto; height: intrinsic;`);R.append(`g`).attr(`transform`,`translate(0,${T.top})`).call(I).call(e=>e.select(`.domain`).remove()).call(e=>e.selectAll(`text`).text(e=>l(e))).call(e=>e.selectAll(`.tick line`).clone().attr(`y2`,D-T.top-T.bottom).attr(`stroke-opacity`,.1));let z=R.append(`g`).attr(`stroke`,`#666`).attr(`stroke-width`,.5).selectAll(`g`).data(A).join(`g`).attr(`fill`,e=>r[e.key]).selectAll(`rect`).data(e=>e.data.filter(([e,t])=>e!==t)).join(`rect`).attr(`x`,([e,t])=>Math.min(P(e),P(t))).attr(`y`,({i:e})=>F(g[e])).attr(`width`,([e,t])=>Math.abs(P(e)-P(t))).attr(`height`,F.bandwidth()),B=Object.fromEntries(s(b,e=>p(e,e=>h[e]),e=>g[e])),V=({i:e})=>a(g[e],_[e],h[e],h[e]/B[g[e]]);z.append(`title`).text(e=>V(e).join(`\r
`)),z.on(`mouseover`,(e,t)=>M(V(t).join(`. `))),R.append(`g`).attr(`transform`,`translate(${P(0)},0)`).call(L);let H=Math.ceil(S.length/w),te=Z/(H+.5),U=(e,t)=>t%H*te,W=(e,t)=>U(e,t)+oe,G=(e,t)=>Math.floor(t/H)*20,K=R.append(`g`).attr(`stroke`,`#666`).attr(`stroke-width`,.5).attr(`dominant-baseline`,`central`).attr(`transform`,`translate(${T.left},${D-T.bottom+15})`);return K.selectAll(`circle`).data(S).join(`rect`).attr(`x`,U).attr(`y`,G).attr(`width`,10).attr(`height`,10).attr(`transform`,`translate(-5, -5)`).attr(`fill`,e=>r[e]),K.selectAll(`text`).data(S).join(`text`).attr(`x`,W).attr(`y`,G).text(e=>e),R.node()}function ne(e,t,n,i){let a=r(`chartsOverview__charts`),o=document.createElement(`figure`),s=document.createElement(`figcaption`),c=a.childElementCount+1;s.innerHTML=`
    <div>
      <strong>${I(`Figure {{number}}`,{number:c})}</strong>. ${i}
    </div>
    <div>
      <button data-tip="${I(`Download the chart data as a CSV file`)}" class="icon-download"></button>
      <button data-tip="${I(`Download the chart as a PNG image`)}" class="icon-export"></button>
      <button data-tip="${I(`Download the chart in SVG format (vector, opens in a browser or Inkscape)`)}" class="icon-chart-bar"></button>
      <button data-tip="${I(`Remove`)}" class="icon-trash"></button>
    </div>
  `,o.appendChild(s),o.appendChild(n),a.appendChild(o),o.querySelector(`button.icon-download`)?.addEventListener(`click`,()=>{let e=t.map(({name:e,group:t,value:n})=>[e,t,n]);k.download(i,[`Name`,`Group`,`Value`],e)}),o.querySelector(`button.icon-export`)?.addEventListener(`click`,()=>{let{width:e,height:t}=n.viewBox.baseVal,r=n.cloneNode(!0);r.setAttribute(`width`,String(e)),r.setAttribute(`height`,String(t));let a=new XMLSerializer().serializeToString(r),o=URL.createObjectURL(new Blob([a],{type:`image/svg+xml;charset=utf-8`})),s=new Image;s.onload=()=>{let n=document.createElement(`canvas`);n.width=e*2,n.height=t*2;let r=n.getContext(`2d`);r&&(r.fillStyle=`#fff`,r.fillRect(0,0,n.width,n.height),r.drawImage(s,0,0,n.width,n.height),n.toBlob(e=>e&&N(e,`${A(i)}.png`,`image/png`))),URL.revokeObjectURL(o)},s.src=o}),o.querySelector(`button.icon-chart-bar`)?.addEventListener(`click`,()=>{let e=`${A(i)}.svg`;N(n.outerHTML,e)}),o.querySelector(`button.icon-trash`)?.addEventListener(`click`,()=>{o.remove(),B=B.filter(t=>t.id!==e),J()})}function q(){let e=r(`chartsOverview__viewColumns`).value,t=r(`chartsOverview__charts`);t.style.gridTemplateColumns=`repeat(${e}, 1fr)`,J()}function J(){j.update(`chartsOverview`,{position:{my:`center`,at:`center`,of:`svg`}})}function re(){j.destroy(`chartsOverview`),n(`chartsOverviewStyle`)?.remove()}var Y=`#ccc`,X=`no`,Z=800,ie=.2,ae=7,oe=10;function se(e){return l(e.map(e=>e.length))*ae}function ce(e,t){if(!e.length)return 0;let n=oe+se(e),r=Math.max(1,Math.floor(t/n));return Math.ceil(e.length/r)}function Q(e){return t=>pack[e][+t]?.name||X}function $(e){return()=>Object.fromEntries(pack[e].map(e=>[e.name||X,e.color||Y]))}function le(e){return pack.biomes[+e]?.name||X}function ue(){return Object.fromEntries(pack.biomes.map(({name:e,color:t})=>[e,t]))}function de(e){let t=v.get(+e);return t?t.name||pack.burgs[t.centerBurgId]?.name||`Market ${t.i}`:X}function fe(){return Object.fromEntries((pack.markets||[]).map(e=>[de(e.i),e.color||Y]))}function pe(e){return y.get(+e)?.name||X}function me(){return Object.fromEntries(options.map.goods.map(e=>[e.name||X,e.color||Y]))}function he(e,t){let n={...t[e]},r=pack.cells.burg[e];if(r){let e=x.getBurgProduction(pack.burgs[r]);for(let[t,r]of Object.entries(e))n[+t]=(n[+t]||0)+r}return n}function ge(e){let t=pack.cells.burg[e];return t?(pack.burgs[t].population||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate:0}function _e(e){return pack.cells.pop[e]*options.map.units.population.scale}function ve(e,t){if(t===`natural`)return e;if(t===`name`)return e.sort((e,t)=>e.name===t.name?e.group.localeCompare(t.group):t.name.localeCompare(e.name));if(t===`value`){let t={},n={};for(let{name:r,group:i,value:a}of e)t[r]=(t[r]||0)+a,n[i]=(n[i]||0)+a;return e.sort((e,r)=>e.name===r.name?n[r.group]-n[e.group]:t[e.name]-t[r.name])}return e}var ye={open:H};export{ye as ChartsOverview};
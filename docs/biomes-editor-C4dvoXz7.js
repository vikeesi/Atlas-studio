import{a as e,n as t}from"./d3-transition-XJOzsGm-.js";import{a as n,i as r,p as i}from"./node-utils-DhWtuQhr.js";import{z as a}from"./d3-scale-CsvLxqvl.js";import{t as o}from"./controllers-Bt1G1WcP.js";import{t as s}from"./relief-pool-editor-XG-BgnGI.js";import{i as c,t as l}from"./relief-previews-DxvlWf-o.js";import{t as u}from"./biomes-generator-D0utzBJz.js";import{F as d,Q as f}from"./options-model-CueWZV0Q.js";import{o as p,s as m}from"./units-CBPffymp.js";import{n as h,t as g}from"./layers-B8Mmwceo.js";import{t as _}from"./csv-UkoCDOTV.js";import{a as v,i as y,o as ee,r as te,t as b}from"./dialog-GHRgLD6j.js";import{o as x,s as S,x as C}from"./app-BSI78c6H.js";import{t as w}from"./highlighting-Do51S_Xl.js";import{s as T}from"./tooltips-DvZ2wGQx.js";import{b as ne,m as re}from"./notices-CIZXw_BD.js";import{c as E}from"./color-utils-CTVC9aDx.js";import{s as D}from"./pack-generator-Cqr2yQ6c.js";import{D as O,O as k,n as A,r as j}from"./index-Db2ruN-Q.js";var M=`biomesEditor`,N=[`Id`,`Biome`,`Color`,`Habitability`,`Development`,`Cells`,`Area`,`Population`],P=`Biomes`,F={my:`right top`,at:`right-10 top+10`,of:`svg`},I=[],L=[{key:`name`,label:j(`Biome`),width:`15em`,permanent:!0,sortBy:e=>e.name,sortType:`alpha`},{key:`habitability`,label:j(`Habitability`),width:`6.5em`,sortBy:e=>e.habitability},{key:`development`,label:j(`Development`),width:`7em`,hidden:!0,tip:j(`What the biome adds to its people's development, in points`),sortBy:e=>e.development??0},{key:`relief`,label:j(`Relief`),width:`6.5em`,sortBy:e=>e.iconsDensity},{key:`cells`,label:j(`Cells`),width:`5em`,sortBy:e=>I[e.i]?.cells??0,defaultSort:`desc`},{key:`area`,label:j(`Area`),width:`7em`,mobileHidden:!0,sortBy:e=>I[e.i]?.area??0},{key:`population`,label:j(`Population`),width:`6.2em`,mobileHidden:!0,sortBy:e=>{let t=I[e.i];return t?t.rural+t.urban:0}},{key:`note`,width:`1.1em`},{key:`wiki`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],R=y({dialogId:M,getData:()=>S(M,pack.biomes.filter(e=>e.i&&!e.removed),L),onUpdate:e=>W(e,I)});function z(){options.app.mode||(b.closeAll(`#${M}, .stable`),g.show(`biomes`),g.hide(`states`,`cultures`),g.hide(`religions`,`provinces`),B(),I=U(),R.reset(),b.open(M,{title:j(`Biomes Editor`),onClose:pe,position:F}))}function B(){b.destroy(M);let e=`<div id="${M}" class="dialog stable editorDialog">
      <style>
        #${M} .biomeRelief { display: inline-flex; align-items: center; gap: 0.15em; font-size: 1.2em; }
        #${M} .biomeRelief svg { width: 1em; height: 1em; overflow: visible; pointer-events: none; }
        #${M} .biomeRelief small { font-size: 0.6em; opacity: 0.7; }
      </style>
      ${v({dialogId:M,columns:L})}
      <div id="biomesBody" class="table" data-type="absolute"></div>
      <div id="biomesFooter" class="totalLine">
        <div data-tip="${j(`Number of land biomes`)}" style="margin-left: 12px">
          ${j(`Biomes`)}:&nbsp;<span id="biomesFooterBiomes">0</span>
        </div>
        <div data-col="cells" data-tip="${j(`Number of land cells`)}" style="margin-left: 12px">
          ${j(`Cells`)}:&nbsp;<span id="biomesFooterCells">0</span>
        </div>
        <div data-col="area" data-tip="${j(`Total land area`)}" style="margin-left: 12px">
          ${j(`Land area`)}:&nbsp;<span id="biomesFooterArea">0</span>
        </div>
        <div data-col="population" data-tip="${j(`Total population`)}" style="margin-left: 12px">
          ${j(`Population`)}:&nbsp;<span id="biomesFooterPopulation">0</span>
        </div>
      </div>
      <div id="biomesBottom">
        <button id="biomesEditorRefresh" data-tip="${j(`Refresh`)}" class="icon-cw"></button>
        <button id="biomesEditStyle" data-tip="${j(`Edit style in Style Editor`)}" class="icon-adjust"></button>
        <button id="biomesLegend" data-tip="${j(`Toggle Legend box`)}" class="icon-list-bullet"></button>
        <button
          id="biomesPercentage"
          data-tip="${j(`Toggle percentage / absolute values views`)}"
          class="icon-percent"
        ></button>
        <button
          id="biomesManually"
          data-tip="${j(`Manually re-assign biomes to not follow the default moisture/temperature pattern`)}"
          class="icon-brush"
        ></button>
        <button id="biomesReliefRules" data-tip="${j(`Edit the relief rules: hills, mountains and other relief placed by elevation`)}" class="icon-mountain"></button>
        <button id="biomesAdd" data-tip="${j(`Add`)}" class="icon-plus"></button>
        <button
          id="biomesRestore"
          data-tip="${j(`Restore the defaults and re-define biomes based on current moisture and temperature`)}"
          class="icon-history"
        ></button>
        <button
          id="biomesExport"
          data-tip="${j(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
        <button id="biomesImport" data-tip="${j(`Upload data from a CSV file`)}" class="icon-upload"></button>
      </div>
    </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),te({dialogId:M,columns:L,onUpdate:()=>b.update(M,{width:`fit-content`,position:F})}),r(`biomesEditorRefresh`).addEventListener(`click`,V),r(`biomesEditStyle`).addEventListener(`click`,()=>void o.StyleEditor.open(`biomes`)),r(`biomesLegend`).addEventListener(`click`,ce),r(`biomesPercentage`).addEventListener(`click`,X),r(`biomesManually`).addEventListener(`click`,ue),r(`biomesRestore`).addEventListener(`click`,fe),r(`biomesReliefRules`).addEventListener(`click`,()=>void o.ReliefRulesEditor.open()),r(`biomesAdd`).addEventListener(`click`,Z),r(`biomesExport`).addEventListener(`click`,Q),r(`biomesImport`).addEventListener(`click`,()=>_.pick(he)),x(M,R.reset),w(M,({cellId:e})=>e&&pack.cells.biome[e]),r(`biomesBody`).addEventListener(`click`,e=>{let t=e.target,n=t.classList;t.tagName===`FILL-BOX`?ie(t):n.contains(`icon-book`)?oe(t):n.contains(`icon-info-circled`)?se(t):n.contains(`icon-trash-empty`)?le(t):t.closest(`.biomeRelief`)&&K(t)}),r(`biomesBody`).addEventListener(`change`,e=>{let t=e.target,n=t.classList;n.contains(`biomeName`)?Y(t):n.contains(`biomeHabitability`)?ae(t):n.contains(`biomeDevelopment`)&&me(t)})}function V(){I=U(),R.refresh()}function H(e=pack){let{cells:t}=e,n=e.biomes.map(()=>({cells:0,area:0,rural:0,urban:0}));for(let r of t.i){if(t.h[r]<20)continue;let i=n[t.biome[r]];i.cells++,i.area+=t.area[r],i.rural+=t.pop[r];let a=t.burg[r]?e.burgs[t.burg[r]]:null;a&&(i.urban+=a.population??0)}return n}function U(){return H(pack)}function W(e,t){let n=` ${m()}`,i=``,o=0,s=0;for(let r of e.rows){let{i:e,name:a,color:o,habitability:s}=r,{cells:c,area:l,rural:u,urban:d}=t[e],f=p(l),m=u*options.map.units.population.scale,h=d*options.map.units.population.scale*options.map.units.population.urbanization.rate,g=O(m+h),_=A(`${j(`Total population`)}: ${k(g)}`,`${j(`Rural population`)}: ${k(m)}`,`${j(`Urban population`)}: ${k(h)}`);i+=`
      <div
        class="states biomes"
        data-id="${e}"
        data-name="${a}"
        data-habitability="${s}"
        data-cells=${c}
        data-area=${f}
        data-population=${g}
        data-color=${o}
      >
        <div data-col="name">
          <fill-box fill="${o}"></fill-box>
          <input data-tip="${A(j(`Name`),j(`Click and type to change`))}" class="biomeName" value="${a}" autocorrect="off" spellcheck="false" />
        </div>
        <div data-col="habitability" class="hide">
          <span data-tip="${j(`Biome habitability percent`)}">%</span>
          <input data-tip="${A(j(`Biome habitability percent`),j(`Click and type to change`))}" type="number" min="0" max="9999" class="biomeHabitability" value=${s} style="width: 4em; -moz-appearance: textfield" />
        </div>
        <div data-col="development" class="hide">
          <input data-tip="${A(j(`What the biome adds to its people's development, in points, negative for harsh lands`),j(`Regenerate development in the Development Editor to apply`))}" type="number" min="-50" max="50" step="1" class="biomeDevelopment" value=${r.development??0} />
        </div>
        <div data-col="relief" class="hide">${G(r)}</div>
        <div data-col="cells" class="hide"><span data-tip="${j(`Number of cells`)}" class="icon-check-empty"></span><span data-tip="${j(`Number of cells`)}" class="biomeCells">${c}</span></div>
        <div data-col="area" class="hide"><span data-tip="${j(`Biome area`)}" class="icon-map-o" style="padding-right: 2px"></span><span data-tip="${j(`Biome area`)}" class="biomeArea">${k(f)+n}</span></div>
        <div data-col="population" class="hide"><span data-tip="${_}" class="icon-male"></span><span data-tip="${_}" class="biomePopulation">${k(g)}</span></div>
        ${C(j(`Edit free text notes (legend)`))}
        <span data-col="wiki" data-tip="${j(`Open Wikipedia article about the biome`)}" class="icon-info-circled pointer"></span>
        <span data-col="remove" ${e>12&&!c?`data-tip="${j(`Remove`)}" class="icon-trash-empty"`:``}></span>
      </div>
    `}let c=r(`biomesBody`);c.innerHTML=i,l(c,styles.relief.options.set);for(let n of e.all){let e=t[n.i];o+=p(e.area),s+=O(e.rural*options.map.units.population.scale+e.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate)}let u=p(a(pack.cells.area));r(`biomesFooterBiomes`).innerHTML=String(e.all.length),r(`biomesFooterCells`).innerHTML=String(pack.cells.h.filter(e=>e>=20).length);let d=r(`biomesFooterArea`);d.innerHTML=k(o)+n,r(`biomesFooterPopulation`).innerHTML=k(s),d.dataset.area=String(o),d.dataset.mapArea=String(u),r(`biomesFooterPopulation`).dataset.population=String(s),ee(r(`biomesFooter`),e,R.goto),c.querySelectorAll(`div.biomes`).forEach(e=>{e.addEventListener(`mouseenter`,q)}),c.querySelectorAll(`div.biomes`).forEach(e=>{e.addEventListener(`mouseleave`,J)}),c.dataset.type===`percentage`&&(c.dataset.type=`absolute`,X()),b.update(M,{width:`fit-content`,position:F})}function G({icons:e,iconsDensity:t}){return c(e,t,`biomeRelief`)}function K(e){let t=Number(e.closest(`.biomes`).dataset.id);s.open({biome:t,onApply:V})}function q(n){let r=+n.target.dataset.id,a=t().duration(2e3).ease(e);i(g.get(`biomes`).find()).select(`:scope > #biome${r}`).raise().transition(a).attr(`stroke-width`,2).attr(`stroke`,`#cd4c11`)}function J(e){let t=+e.target.dataset.id,n=pack.biomes[t].color;i(g.get(`biomes`).find()).select(`:scope > #biome${t}`).transition().attr(`stroke-width`,.7).attr(`stroke`,n)}function ie(e){let t=e.getAttribute(`fill`),n=+e.closest(`.biomes`).dataset.id;o.ColorPicker.open(t,t=>{e.fill=t,pack.biomes[n].color=t,g.draw(`biomes`)})}function Y(e){let t=e.closest(`.biomes`),n=+t.dataset.id;e.value.trim()?(u.rename(n,e.value),t.dataset.name=pack.biomes[n].name):e.value=pack.biomes[n].name}function ae(e){let t=e.closest(`.biomes`),n=+t.dataset.id;Number.isNaN(+e.value)||+e.value<0||+e.value>9999?(e.value=String(pack.biomes[n].habitability),T(j(`Please provide a valid number in range 0-9999`),!1,`error`)):(u.setHabitability(n,+e.value),t.dataset.habitability=e.value,$(),V())}function oe(e){let t=+(e.closest(`.biomes`)?.dataset.id||0);o.NotesEditor.open({type:`biome`,id:t})}function se(e){let t=e.closest(`.biomes`)?.dataset.name;if(t===`Custom`||!t){T(j(`Please fill in the biome name`),!1,`error`);return}let n={"Hot desert":`Desert_climate#Hot_desert_climates`,"Cold desert":`Desert_climate#Cold_desert_climates`,Savanna:`Tropical_and_subtropical_grasslands,_savannas,_and_shrublands`,Grassland:`Temperate_grasslands,_savannas,_and_shrublands`,"Tropical seasonal forest":`Seasonal_tropical_forest`,"Temperate deciduous forest":`Temperate_deciduous_forest`,"Tropical rainforest":`Tropical_rainforest`,"Temperate rainforest":`Temperate_rainforest`,Taiga:`Taiga`,Tundra:`Tundra`,Glacier:`Glacier`,Wetland:`Wetland`},r=`https://en.wikipedia.org/w/index.php?search=${t}`,i=n[t]?`https://en.wikipedia.org/wiki/`+n[t]:r;re(i)}function ce(){h.toggle(P,()=>{let e=U();return pack.biomes.filter(({i:t})=>e[t].cells).sort((t,n)=>e[n.i].area-e[t.i].area).map(({i:e,color:t,name:n})=>[e,t,n])},j(`No biomes to show`))}function X(){let e=r(`biomesBody`);if(e.dataset.type===`absolute`){e.dataset.type=`percentage`;let t=+r(`biomesFooterCells`).innerHTML,n=r(`biomesFooterArea`),i=+n.dataset.area,a=+n.dataset.mapArea,o=+r(`biomesFooterPopulation`).dataset.population;e.querySelectorAll(`:scope > div`).forEach(e=>{e.querySelector(`.biomeCells`).innerHTML=`${O(+e.dataset.cells/t*100)}%`,e.querySelector(`.biomeArea`).innerHTML=`${O(+e.dataset.area/i*100)}%`,e.querySelector(`.biomePopulation`).innerHTML=`${O(+e.dataset.population/o*100)}%`}),n.innerHTML=`${O(i/a*100)}%`}else e.dataset.type=`absolute`,R.refresh()}function Z(){try{u.add(`Custom`,E(),50)}catch{T(j(`Maximum number of biomes reached (255), data cleansing is required`),!1,`error`);return}I=U(),R.refresh()}function le(e){let t=+e.closest(`.biomes`).dataset.id;try{u.remove(t)}catch{return}I=U(),R.refresh()}function Q(){let e=options.map.units.area.unit===`square`?`${options.map.units.distance.unit}2`:options.map.units.area.unit,{scale:t,urbanization:n}=options.map.units.population,r=U(),i=pack.biomes.filter(e=>e.i&&!e.removed).map(e=>{let{cells:i,area:a,rural:o,urban:s}=r[e.i],c=O(o*t+s*t*n.rate);return[e.i,e.name,e.color,`${e.habitability}%`,e.development??0,i,p(a),c]});_.download(`Biomes`,N.map(t=>t===`Area`?`Area ${e}`:t),i)}function ue(){g.show(`biomes`),o.PaintEditor.open({title:j(`Paint Biomes`),parentDialogId:M,onClose:z,items:pack.biomes.filter(e=>e.i&&!e.removed).map(e=>({id:e.i,name:e.name,color:e.color})),getValue:e=>pack.cells.biome[e],filterCell:e=>D(e,pack),onApply:de})}function de(e){for(let[t,n]of ne(e))u.setCells(t,n);e.size&&(g.draw(`biomes`),n(M)&&V())}function fe(){u.restore(),g.draw(`biomes`),$(),V()}function pe(){I=[],b.destroy(`biomesEditor`)}function $(){f.regenerate(),d.collectStatistics(),g.draw(`population`,`goods`)}function me(e){let t=pack.biomes[+e.closest(`.biomes`).dataset.id],n=Math.round(+e.value);n>=-50&&n<=50&&u.setDevelopment(t.i,n),e.value=String(t.development??0)}async function he(e){let t=e=>e&&pack.biomes[e]&&!pack.biomes[e].removed?pack.biomes[e]:void 0;await o.CsvUpload.update(e,N,{find:t,units:[`Area`],text:[`Biome`]},(e,n)=>{let r=t(e);n.apply(`Biome`,e=>u.rename(r.i,e),r.name),n.apply(`Color`,e=>u.recolor(r.i,e),r.color),n.apply(`Habitability`,e=>u.setHabitability(r.i,Number.parseFloat(e)),`${r.habitability}%`),n.apply(`Development`,e=>u.setDevelopment(r.i,+e),r.development??0)})&&(g.draw(`biomes`),V())}var ge={open:z,exportCsv:Q};export{ge as BiomesEditor};
import{A as e,N as t}from"./d3-scale-CsvLxqvl.js";import{F as n}from"./pack-generator-Cqr2yQ6c.js";import{i as r,p as i}from"./node-utils-DhWtuQhr.js";import{t as a}from"./controllers-Bt1G1WcP.js";import{E as o,Ft as s,bn as c,w as l}from"./options-model-CueWZV0Q.js";import{t as u}from"./styles-BC8JId1N.js";import{h as d,o as f,s as p}from"./units-CBPffymp.js";import{t as m}from"./layers-B8Mmwceo.js";import{t as h}from"./dialog-GHRgLD6j.js";import{b as g,y as _}from"./app-BSI78c6H.js";import{s as v}from"./tooltips-DvZ2wGQx.js";import{O as y,n as b,r as x}from"./index-Db2ruN-Q.js";var S;function C(e){options.app.mode||(h.closeAll(`.stable`),m.hide(`cells`),w(),S=i(e),E(),j(),h.open(`lakeEditor`,{title:x(`Edit Lake`),position:{my:`center top+20`,at:`top`,of:`svg`},onClose:z}))}function w(){h.destroy(`lakeEditor`);let e=`<div id="lakeEditor" class="dialog">
    <style>
      #lakeBody > div { padding: 0.1em; }
      #lakeBody div.label { display: inline-block; width: 7em; line-height: 1.65em; }
      #lakeBody input { display: inline-block; width: 7em; }
      #lakeBody select { min-width: 7em; }
    </style>
    <div id="lakeBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${x(`Name`)}:</div>
        <span id="lakeName"></span>
        ${_(`lakeNameEdit`)}
      </div>
      <div data-tip="${x(`Lake subtype. Generators read it: burgs cannot port on dry, frozen or lava lakes`)}">
        <div class="label">${x(`Subtype`)}:</div>
        <select id="lakeSubtype" data-tip="${x(`Select lake subtype`)}">
          ${o.map(e=>`<option value="${e}">${c[e]??e}</option>`).join(``)}
        </select>
      </div>
      <div data-tip="${b(x(`Rendering group: the svg group the lake is drawn in`),x(`Does not affect generation`))}">
        <div class="label" style="width: 4.8em">${x(`Group`)}:</div>
        <span id="lakeGroupRemove" data-tip="${x(`Remove`)}" class="icon-trash-empty pointer"></span>
        <span id="lakeGroupAdd" data-tip="${x(`Create a new group for the lake`)}" class="icon-plus pointer"></span>
        <select id="lakeGroup" data-tip="${x(`Select lake rendering group`)}"></select>
        <input id="lakeGroupName" placeholder="${x(`Group name`)}" data-tip="${x(`Provide a name for the new group`)}" style="display: none" />
        <span id="lakeEditStyle" data-tip="${x(`Edit style in Style Editor`)}" class="icon-brush pointer"></span>
      </div>
      <div data-tip="${x(`Lake tags (comma-separated)`)}">
        <div class="label" style="width: 4.8em">${x(`Tags`)}:</div>
        <input
          id="lakeTags"
          placeholder="${x(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${x(`Lake area in selected units`)}">
        <div class="label">${x(`Area`)}:</div>
        <span id="lakeArea"></span>
      </div>
      <div data-tip="${x(`Lake shore length in selected units`)}">
        <div class="label">${x(`Shore length`)}:</div>
        <span id="lakeShoreLength"></span>
      </div>
      <div data-tip="${x(`Lake elevation in selected units`)}">
        <div class="label">${x(`Elevation`)}:</div>
        <span id="lakeElevation"></span>
      </div>
      <div data-tip="${x(`Lake average depth in selected units`)}">
        <div class="label">${x(`Average depth`)}:</div>
        <span id="lakeAverageDepth"></span>
      </div>
      <div data-tip="${x(`Lake maximum depth in selected units`)}">
        <div class="label">${x(`Max depth`)}:</div>
        <span id="lakeMaxDepth"></span>
      </div>
      <div data-tip="${x(`Lake water supply. If supply > evaporation and there is an outlet, the lake water is fresh. If supply is very low, the lake becomes dry`)}">
        <div class="label">${x(`Supply`)}:</div>
        <span id="lakeFlux"></span>
      </div>
      <div data-tip="${x(`Evaporation from lake surface. If evaporation > supply, the lake water is saline. If difference is high, the lake becomes dry`)}">
        <div class="label">${x(`Evaporation`)}:</div>
        <span id="lakeEvaporation"></span>
      </div>
      <div data-tip="${x(`Number of lake inlet rivers`)}">
        <div class="label">${x(`Inlets`)}:</div>
        <span id="lakeInlets"></span>
      </div>
      <div data-tip="${x(`Lake outlet river`)}">
        <div class="label">${x(`Outlet`)}:</div>
        <span id="lakeOutlet"></span>
      </div>
    </div>
    <div id="lakeBottom">
      ${g(`lakeLegend`,x(`Edit free text notes (legend)`))}
    </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),r(`lakeNameEdit`).addEventListener(`click`,D),r(`lakeSubtype`).addEventListener(`change`,O),r(`lakeGroup`).addEventListener(`change`,M),r(`lakeGroupAdd`).addEventListener(`click`,N),r(`lakeGroupName`).addEventListener(`change`,P),r(`lakeGroupRemove`).addEventListener(`click`,F),r(`lakeEditStyle`).addEventListener(`click`,I),r(`lakeTags`).addEventListener(`change`,L),r(`lakeLegend`).addEventListener(`click`,R)}function T(){let e=+S.attr(`data-f`);return pack.features.find(t=>t.i===e)}function E(){let{cells:i,vertices:a,rivers:o}=pack,c=T();r(`lakeName`).textContent=c.name,r(`lakeSubtype`).value=c.subtype||`freshwater`,r(`lakeTags`).value=s.format(c.tags),r(`lakeArea`).textContent=`${y(f(c.area))} ${p()}`;let l=n(c.vertices.map(e=>a.p[e]));r(`lakeShoreLength`).textContent=`${y(l*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;let u=Array.from(i.i.filter(e=>i.f[e]===c.i)).map(e=>i.h[e]);r(`lakeElevation`).textContent=d(c.height),r(`lakeAverageDepth`).textContent=d(e(u)??0,!0),r(`lakeMaxDepth`).textContent=d(t(u)??0,!0),r(`lakeFlux`).textContent=String(c.flux),r(`lakeEvaporation`).textContent=String(c.evaporation);let m=c.inlets?.map(e=>o.find(t=>t.i===e)?.name),h=c.outlet?o.find(e=>e.i===c.outlet)?.name:`no`,g=r(`lakeInlets`);g.textContent=m?String(m.length):`no`,g.title=m?m.join(`, `):``,r(`lakeOutlet`).textContent=h??`no`}function D(){a.NameEditor.openPlace(`feature`,T().i,{owner:`lakeEditor`,onApply:e=>{r(`lakeName`).textContent=e}})}function O(){l.setSubtype(T().i,this.value)}var k=e=>e in u.defaults.lakes.groups,A=e=>pack.features.filter(t=>t?.type===`lake`&&t.group===e);function j(){let e=T().group,t=r(`lakeGroup`);t.options.length=0;for(let n of Object.keys(styles.lakes.groups))t.options.add(new Option(n,n,!1,n===e))}function M(){T().group=this.value,m.draw(`lakes`)}function N(){let e=r(`lakeGroupName`),t=r(`lakeGroup`);e.style.display===`none`?(e.style.display=`inline-block`,e.focus(),t.style.display=`none`):(e.style.display=`none`,t.style.display=`inline-block`)}function P(){if(!this.value){v(x(`Invalid group name`));return}let e=this.value.toLowerCase().replace(/ /g,`_`).replace(/[^\w\s]/gi,``);if(Object.hasOwn(styles.lakes.groups,e)){v(x(`Element with this name already exists. Provide a unique name`),!1,`error`);return}if(Number.isFinite(+e.charAt(0))){v(x(`Group name should start with a letter`),!1,`error`);return}let t=T(),n=t.group,i=styles.lakes.groups,a=r(`lakeGroup`);if(!k(n)&&A(n).length===1){let t=Object.entries(i);for(let[e]of t)delete i[e];for(let[r,a]of t)i[r===n?e:r]=a;a.selectedOptions[0].remove()}else i[e]=structuredClone(i[n]||i.freshwater);a.options.add(new Option(e,e,!1,!0)),t.group=e,m.draw(`lakes`),N(),r(`lakeGroupName`).value=``}function F(){let e=T().group;if(k(e)){v(x(`This is one of the default groups, it cannot be removed`),!1,`error`);return}let t=A(e).length;h.confirm({title:x(`Remove`),message:b(x(`Are you sure you want to remove the group?`),x(`All lakes of the group ({{lakes}}) will be turned into Freshwater`,{lakes:t})),confirm:x(`Remove`),onConfirm:()=>{for(let t of A(e))t.group=`freshwater`;delete styles.lakes.groups[e],m.draw(`lakes`),r(`lakeGroup`).selectedOptions[0].remove(),r(`lakeGroup`).value=`freshwater`}})}function I(){a.StyleEditor.open(`lakes`,T().group)}function L(){let e=T();e&&(s.set(e,this.value),this.value=s.format(e.tags))}function R(){a.NotesEditor.open({type:`feature`,id:T().i})}function z(){h.destroy(`lakeEditor`),S=null}var B={open:C};export{B as LakesEditor};
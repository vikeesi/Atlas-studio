import{t as e}from"./d3-drag-B27IT3DK.js";import{a as t,i as n,o as r,p as i}from"./node-utils-DhWtuQhr.js";import{t as a}from"./controllers-Bt1G1WcP.js";import{t as o}from"./pack-generator-Cqr2yQ6c.js";import{C as s,Ft as c}from"./options-model-CueWZV0Q.js";import{D as l,O as u,t as d}from"./layers-B8Mmwceo.js";import{t as f}from"./dialog-GHRgLD6j.js";import{b as p,y as m}from"./app-BSI78c6H.js";import{n as h,t as g}from"./control-points-ywnMQ5PB.js";import{s as _,t as v}from"./tooltips-DvZ2wGQx.js";import{d as y}from"./notices-CIZXw_BD.js";import{D as b,n as x,r as S}from"./index-Db2ruN-Q.js";var C,w=!1;function T(e){if(options.app.mode||t(`riverEditor`)&&e===C.attr(`id`))return;f.closeAll(`.stable`),d.show(`rivers`),w=!d.isOn(`cells`),d.show(`cells`),u(Number(e.slice(5))),C=i(`#${e}`).on(`click`,z),_(x(S(`Drag control points to change the river course`),S(`Click on point to remove it`),S(`Click on river to add additional control point`),S(`For major changes please create a new river instead`)),!0),g(),h(),E(),n(`riverEditor`).dataset.entity=`river:${Number(e.slice(5))}`,A();let{cells:r,points:a}=k();F(s.getRiverPoints(r,a??null)),I(r),f.open(`riverEditor`,{title:S(`Edit River`),position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:Z})}function E(){f.destroy(`riverEditor`);let e=`<div id="riverEditor" class="dialog">
    <style>
      #riverBody > div { padding: 0.1em; }
      #riverBody div.label,
      #riverBody input,
      #riverBody select { display: inline-block; width: 7em; }
      #riverBody div.label { line-height: 1.65em; }
    </style>
    <div id="riverBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${S(`Name`)}:</div>
        <span id="riverName"></span>
        ${m(`riverNameEdit`)}
      </div>
      <div data-tip="${S(`Type to change river type (e.g. fork, creek, river, brook, stream)`)}">
        <div class="label">${S(`Type`)}:</div>
        <input id="riverType" autocorrect="off" spellcheck="false" />
      </div>
      <div data-tip="${x(S(`Rendering group: the svg group the river is drawn in`),S(`Does not affect generation`))}">
        <div class="label">${S(`Group`)}:</div>
        <select id="riverGroup"></select>
        <span id="riverGroupEdit" data-tip="${S(`Edit river groups`)}" class="icon-pencil pointer"></span>
      </div>
      <div data-tip="${S(`River tags (comma-separated)`)}">
        <div class="label">${S(`Tags`)}:</div>
        <input
          id="riverTags"
          placeholder="${S(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${S(`Select parent river`)}">
        <div class="label">${S(`Mainstem`)}:</div>
        <select id="riverMainstem"></select>
      </div>
      <div data-tip="${S(`River drainage basin (watershed)`)}">
        <div class="label">${S(`Basin`)}:</div>
        <span id="riverBasin"></span>
      </div>
      <div data-tip="${S(`River discharge (flux power)`)}">
        <div class="label">${S(`Discharge`)}:</div>
        <span id="riverDischarge"></span>
      </div>
      <div data-tip="${S(`River length in selected units`)}">
        <div class="label">${S(`Length`)}:</div>
        <span id="riverLength"></span>
      </div>
      <div data-tip="${S(`River mouth width in selected units`)}">
        <div class="label">${S(`Mouth width`)}:</div>
        <span id="riverWidth"></span>
      </div>
      <div data-tip="${S(`River source additional width. Default value is 0`)}">
        <div class="label">${S(`Source width`)}:</div>
        <input id="riverSourceWidth" type="number" min="0" max="3" step=".01" />
      </div>
      <div data-tip="${S(`River width multiplier. Default value is 1`)}">
        <div class="label">${S(`Width modifier`)}:</div>
        <input id="riverWidthFactor" type="number" min=".1" max="4" step=".1" />
      </div>
    </div>
    <div id="riverBottom">
      <button id="riverCreateSelectingCells" data-tip="${S(`Create a new river selecting river cells`)}" class="icon-map-pin"></button>
      <button id="riverEditStyle" data-tip="${S(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="riverElevationProfile" data-tip="${S(`Elevation profile`)}" class="icon-chart-area"></button>
      ${p(`riverLegend`,S(`Edit free text notes (legend)`))}
      <button id="riverLock" class="icon-lock-open" data-lock-tip></button>
      <button id="riverRemove" data-tip="${S(`Remove`)}" data-shortcut="Delete" class="icon-trash fastDelete"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`riverCreateSelectingCells`).addEventListener(`click`,D),n(`riverEditStyle`).addEventListener(`click`,O),n(`riverElevationProfile`).addEventListener(`click`,J),n(`riverLegend`).addEventListener(`click`,Y),n(`riverLock`).addEventListener(`click`,j),n(`riverRemove`).addEventListener(`click`,X),n(`riverNameEdit`).addEventListener(`click`,W),n(`riverType`).addEventListener(`input`,V),n(`riverGroup`).addEventListener(`change`,H),n(`riverGroupEdit`).addEventListener(`click`,()=>void a.RiverGroupsEditor.open()),n(`riverTags`).addEventListener(`change`,U),n(`riverMainstem`).addEventListener(`change`,G),n(`riverSourceWidth`).addEventListener(`input`,K),n(`riverWidthFactor`).addEventListener(`input`,q)}function D(){a.RiverCreator.open()}function O(){a.StyleEditor.open(`rivers`,k().group)}function k(){let e=+C.attr(`id`).slice(5);return pack.rivers.find(t=>t.i===e)}function A(){let e=k();n(`riverName`).textContent=e.name,n(`riverType`).value=e.type;let t=n(`riverGroup`);t.options.length=0;for(let n of Object.keys(styles.rivers.groups))t.options.add(new Option(n,n,!1,n===e.group));n(`riverTags`).value=c.format(e.tags),M(e);let r=n(`riverMainstem`);r.options.length=0;let i=e.parent||e.i;pack.rivers.slice().sort((e,t)=>e.name>t.name?1:-1).forEach(e=>{let t=new Option(e.name,String(e.i),!1,e.i===i);r.options.add(t)}),n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name,n(`riverDischarge`).textContent=`${e.discharge} m³/s`,n(`riverSourceWidth`).value=String(e.sourceWidth),n(`riverWidthFactor`).value=String(e.widthFactor),N(e),s.updateWidth(e),P(e)}function j(){let e=k();s.setLocked(e.i,!e.lock),M(e)}function M(e){n(`riverLock`).className=e.lock?`icon-lock`:`icon-lock-open`}function N(e){e.length=b(C.node().getTotalLength()/2,2);let t=`${b(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;n(`riverLength`).textContent=t}function P(e){let t=`${b(e.width*options.map.units.distance.scale,3)} ${options.map.units.distance.unit}`;n(`riverWidth`).textContent=t}function F(t){i(`#controlPoints`).selectAll(`circle`).data(t).join(`circle`).attr(`cx`,e=>e[0]).attr(`cy`,e=>e[1]).call(e().on(`start`,L)).on(`click`,B)}function I(e){let t=[...new Set(e)].filter(e=>pack.cells.i[e]);i(`#controlCells`).selectAll(`polygon`).data(t).join(`polygon`).attr(`points`,e=>String(o.getPolygon(e)))}function L(e){let{r:t,fl:n}=pack.cells,r=k(),{x:a,y:s}=e,c=o.findCell(a,s),l=null;e.on(`drag`,function(e){let{x:t,y:n}=e,a=o.findCell(t,n);l=c===a?null:a,this.setAttribute(`cx`,String(t)),this.setAttribute(`cy`,String(n)),i(this).datum([b(t,1),b(n,1)]),R(),I(r.cells)}),e.on(`end`,()=>{if(l&&!t[l]){t[c]=0,t[l]=r.i;let e=n[c];n[c]=n[l],n[l]=e,R()}})}function R(){let e=k();e.points=i(`#controlPoints`).selectAll(`circle`).data(),e.cells=e.points.map(([e,t])=>o.findCell(e,t)),l(e),N(e),d.draw(`labels`),t(`elevationProfile`)&&J()}function z(e){let[t,n]=r(e,this),a=[b(t,1),b(n,1)],o=k();o.points||=i(`#controlPoints`).selectAll(`circle`).data();let s=y(o.points,a,2);o.points.splice(s,0,a),F(o.points),R()}function B(){if(k().cells.length<=2)return void _(S(`A path needs at least two points.`),!1,`error`);this.remove(),R();let{cells:e}=k();I(e)}function V(){this.value.trim()&&(s.setType(k().i,this.value),d.draw(`labels`))}function H(){let e=k();s.setGroup(e.i,this.value),l(e)}function U(){let e=k();e&&(c.set(e,this.value),this.value=c.format(e.tags))}function W(){let e=k();a.NameEditor.openPlace(`river`,e.i,{owner:`riverEditor`,onApply:e=>{n(`riverName`).textContent=e,d.draw(`labels`)}})}function G(){let e=k();try{s.setParent(e.i,+this.value)}catch(t){_(t.message,!1,`error`),this.value=String(e.parent||e.i);return}n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name}function K(){let e=k();s.setWidth(e.i,Math.max(0,+this.value||0),e.widthFactor),P(e),R()}function q(){let e=k();s.setWidth(e.i,e.sourceWidth??0,Math.max(0,+this.value||0)),P(e),R()}function J(){let e=i(`#controlPoints`).selectAll(`circle`).data().map(([e,t])=>o.findCell(e,t)),t=k(),n=b(t.length*options.map.units.distance.scale);a.ElevationProfile.open(e,n,!0)}function Y(){a.NotesEditor.open({type:`river`,id:k().i})}function X(){f.confirm({title:S(`Remove`),message:S(`Are you sure you want to remove the river? All tributaries will be auto-removed`),confirm:S(`Remove`),width:`22em`,onConfirm:()=>{let e=+C.attr(`id`).slice(5);s.remove(e),f.close(`riverEditor`),d.draw(`rivers`,`labels`)}})}function Z(){i(`#controlPoints`).remove(),i(`#controlCells`).remove(),C.on(`click`,null),u(null),v(),w&&d.hide(`cells`),w=!1,f.destroy(`riverEditor`),C=null}var Q={open:T};export{Q as RiverEditor};
import{t as e}from"./d3-drag-B27IT3DK.js";import{a as t,i as n,o as r,p as i}from"./node-utils-DhWtuQhr.js";import{t as a}from"./controllers-Bt1G1WcP.js";import{Ft as o,b as s}from"./options-model-CueWZV0Q.js";import{t as c}from"./pack-generator-Cqr2yQ6c.js";import{C as l,t as u,w as d}from"./layers-B8Mmwceo.js";import{t as f}from"./dialog-GHRgLD6j.js";import{b as p,y as m}from"./app-BSI78c6H.js";import{n as h,t as g}from"./control-points-ywnMQ5PB.js";import{s as _,t as v}from"./tooltips-DvZ2wGQx.js";import{d as y}from"./notices-CIZXw_BD.js";import{D as b,n as x,r as S}from"./index-Db2ruN-Q.js";var C,w=!1;function T(e){if(!options.app.mode&&!(t(`routeEditor`)&&e===C.attr(`id`))){f.closeAll(`.stable`),u.show(`routes`),w=!u.isOn(`cells`),u.show(`cells`),d(Number(e.slice(5))),C=i(`#${e}`).on(`click`,F),_(x(S(`Drag control points to change the route`),S(`Click on point to remove it`),S(`Click on the route to add additional control point`),S(`For major changes please create a new route instead`)),!0),g(),h(),E();{let e=O();k(e),j(e.points),M(e.points),Y()}f.open(`routeEditor`,{title:S(`Edit Route`),position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:Z})}}function E(){f.destroy(`routeEditor`);let e=`<div id="routeEditor" class="dialog">
    <style>
      #routeBody > div { padding: 0.1em; }
      #routeBody div.label { display: inline-block; width: 7em; line-height: 1.65em; }
      #routeBody input,
      #routeBody select { display: inline-block; width: 10em; }
    </style>
    <div id="routeBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${S(`Name`)}:</div>
        <span id="routeName"></span>
        ${m(`routeNameEdit`)}
      </div>
      <div data-tip="${S(`Select route group`)}">
        <div class="label">${S(`Group`)}:</div>
        <select id="routeGroup"></select>
        <span id="routeGroupEdit" data-tip="${S(`Edit route groups`)}" class="icon-pencil pointer"></span>
        <span id="routeEditStyle" data-tip="${S(`Edit style`)}" class="icon-brush pointer"></span>
      </div>
      <div data-tip="${S(`Route tags (comma-separated)`)}">
        <div class="label">${S(`Tags`)}:</div>
        <input
          id="routeTags"
          placeholder="${S(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${S(`Route length in selected units`)}">
        <div class="label">${S(`Length`)}:</div>
        <span id="routeLength"></span>
      </div>
    </div>
    <div id="routeBottom">
      <button id="routeCreateSelectingCells" data-tip="${S(`Create a new route selecting route cells`)}" class="icon-map-pin"></button>
      <button id="routeJoin" data-tip="${S(`Click to join the route to another route that starts or ends at the same cell`)}" class="icon-link"></button>
      <button id="routeSplit" data-tip="${S(`Click on a control point to split the route there`)}" class="icon-unlink"></button>
      <button id="routeElevationProfile" data-tip="${S(`Elevation profile`)}" class="icon-chart-area"></button>
      ${p(`routeLegend`,S(`Edit free text notes (legend)`))}
      <button id="routeLock" class="icon-lock-open" data-lock-tip></button>
      <button id="routeRemove" data-tip="${S(`Remove`)}" data-shortcut="Delete" class="icon-trash fastDelete"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`routeCreateSelectingCells`).addEventListener(`click`,z),n(`routeSplit`).addEventListener(`click`,B),n(`routeJoin`).addEventListener(`click`,L),n(`routeElevationProfile`).addEventListener(`click`,G),n(`routeLegend`).addEventListener(`click`,K),n(`routeLock`).addEventListener(`click`,J),n(`routeRemove`).addEventListener(`click`,X),n(`routeNameEdit`).addEventListener(`click`,H),n(`routeGroup`).addEventListener(`input`,U),n(`routeTags`).addEventListener(`change`,W),n(`routeGroupEdit`).addEventListener(`click`,D),n(`routeEditStyle`).addEventListener(`click`,q)}function D(){a.RouteGroupsEditor.open()}function O(){let e=+C.attr(`id`).slice(5);return pack.routes.find(t=>t.i===e)}function k(e){e.name=e.name||s.generateName(e)||`Unnamed route segment`,n(`routeName`).textContent=e.name,n(`routeTags`).value=o.format(e.tags);let t=n(`routeGroup`);t.options.length=0;for(let n of Object.keys(styles.routes.groups))t.options.add(new Option(n,n,!1,n===e.group));A(e);let r=e.points.some(([e,t,n])=>pack.cells.h[n]<20);n(`routeElevationProfile`).style.display=r?`none`:`inline-block`}function A(e){e.length=s.getLength(e.i),n(`routeLength`).textContent=`${b(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`}function j(t){i(`#controlPoints`).selectAll(`circle`).data(t).join(`circle`).attr(`cx`,e=>e[0]).attr(`cy`,e=>e[1]).call(e().on(`start`,N)).on(`click`,I)}function M(e){i(`#controlCells`).selectAll(`polygon`).data(e).join(`polygon`).attr(`points`,e=>String(c.getPolygon(e[2])))}function N(e){let t=O(),n=t.points.indexOf(e.subject);e.on(`drag`,function(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y));let r=b(e.x,2),a=b(e.y,2),o=c.findCell(r,a);t.points[n]=[r,a,o],i(this).datum(t.points[n]),P(t),M(t.points)}),e.on(`end`,V)}function P(e){l(e),A(e),t(`elevationProfile`)&&G(),u.draw(`labels`)}function F(e){let t=O(),[n,i]=r(e,this),a=c.findCell(n,i),o=[b(n,2),b(i,2),a],s=y(t.points,o,2);t.points.splice(s,0,o),M(t.points),j(t.points),P(t),V()}function I(){let e=i(this),t=e.datum(),r=O();if(r.points.length<3)return;let a=r.points.indexOf(t);n(`routeSplit`).classList.contains(`pressed`)?o():c(e);function o(){if(a<1||a>r.points.length-2)return void _(S(`A route cannot be split at its end point`),!1,`error`);let e=s.split(r.i,a);j(r.points),M(r.points),P(r),l(pack.routes.find(t=>t.i===e)),u.draw(`goods`,`trade`),n(`routeSplit`).classList.remove(`pressed`)}function c(e){e.remove(),r.points=r.points.filter(e=>e!==t),M(r.points),P(r),V()}}function L(){let e=O(),t=e.points.at(0)[2],n=e.points.at(-1)[2],r=pack.routes.filter(r=>r.i===e.i||r.group!==e.group?!1:r.points.at(0)[2]===n||r.points.at(-1)[2]===t||r.points.at(0)[2]===t||r.points.at(-1)[2]===n);if(r.length){let t=r.map(e=>{e.name=e.name||s.generateName(e)||`Unnamed route segment`,e.length=e.length||s.getLength(e.i);let t=`${b(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;return`<option value="${e.i}">${e.name} (${t})</option>`}),n=f.message({message:`<div>${S(`Route to join with`)}:
        <select>${t.join(``)}</select>
      </div>`,title:S(`Join routes`),width:`fit-content`,position:{my:`left top`,at:`left+10 top+150`,of:`#map`},buttons:[{label:S(`Cancel`)},{label:S(`Join`),onClick:()=>{let t=+n.querySelector(`select`).value,r=pack.routes.find(e=>e.i===t);R(e,r),_(S(`Routes joined`),!1,`success`,5e3)}}]})}else _(S(`No routes to join with. Route must start or end at current route's start or end cell`),!1,`error`,4e3)}function R(e,n){s.join(e.i,n.i),u.draw(`routes`,`goods`,`trade`),t(`routesOverviewRefresh`)?.click(),j(e.points),P(e),M(e.points)}function z(){let e=O();a.RouteCreator.open(e.group)}function B(){this.classList.toggle(`pressed`)}function V(){s.relink(),u.draw(`goods`,`trade`)}function H(){let e=O();a.NameEditor.open({entity:`route:${e.i}`,owner:`routeEditor`,name:e.name??``,baseId:pack.cultures[pack.cells.culture[e.points[0][2]]]?.base,proper:()=>s.generateName(e)||`Unnamed route segment`,onApply:({name:t})=>{s.rename(e.i,t),n(`routeName`).textContent=t,u.draw(`labels`)}})}function U(){let e=O();s.setGroup(e.i,this.value),l(e),C=i(`#route${e.i}`).on(`click`,F),u.draw(`trade`)}function W(){let e=O();e&&(o.set(e,this.value),this.value=o.format(e.tags))}function G(){let e=O(),t=b(e.length*options.map.units.distance.scale);a.ElevationProfile.open(e.points.map(e=>e[2]),t,!1)}function K(){a.NotesEditor.open({type:`route`,id:O().i})}function q(){let{group:e}=O();a.StyleEditor.open(`routes`,e)}function J(){let e=O();s.setLocked(e.i,!e.lock),Y()}function Y(){O().lock?(n(`routeLock`).classList.remove(`icon-lock-open`),n(`routeLock`).classList.add(`icon-lock`)):(n(`routeLock`).classList.remove(`icon-lock`),n(`routeLock`).classList.add(`icon-lock-open`))}function X(){f.confirm({title:S(`Remove`),message:`${S(`Are you sure you want to remove the route?`)}<br>${S(`This action cannot be reverted`)}`,confirm:S(`Remove`),onConfirm:()=>{s.remove(O().i),f.close(`routeEditor`),u.draw(`routes`,`labels`,`goods`,`trade`),t(`routesOverviewRefresh`)?.click()}})}function Z(){i(`#controlPoints`).remove(),i(`#controlCells`).remove(),C.on(`click`,null),d(null),v(),w&&u.hide(`cells`),w=!1,f.destroy(`routeEditor`),C=null}var Q={open:T};export{Q as RouteEditor};
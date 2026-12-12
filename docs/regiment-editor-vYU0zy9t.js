import{t as e}from"./d3-drag-B27IT3DK.js";import{n as t,o as n}from"./d3-transition-XJOzsGm-.js";import{a as r,i,o as a,p as o}from"./node-utils-DhWtuQhr.js";import{t as s}from"./controllers-Bt1G1WcP.js";import{t as c}from"./pack-generator-Cqr2yQ6c.js";import{Ft as l,g as u}from"./options-model-CueWZV0Q.js";import{t as d}from"./battle-site-S87h6O-n.js";import{t as f}from"./military-generator-C6F8AT4c.js";import{B as p,F as m,I as h,L as g,R as ee,V as te,t as _,z as ne}from"./layers-B8Mmwceo.js";import{C as v,T as y,b,f as x,t as S}from"./app-BSI78c6H.js";import{t as C}from"./dialog-GHRgLD6j.js";import{s as w,t as T}from"./tooltips-DvZ2wGQx.js";import{D as E,O as D,n as O,r as k,u as A}from"./index-Db2ruN-Q.js";var j=null;function M(e){if(options.app.mode||(C.closeAll(`.stable`),_.show(`military`),N(),j=document.querySelector(e),!j)||!pack.states[+j.dataset.state])return;let t=F();t&&(P(),I(t),z(),B(),C.open(`regimentEditor`,{title:k(`Edit Regiment`),onClose:fe,position:{my:`left top`,at:`left+10 top+10`,of:`#map`}}))}function N(){let t=o(_.get(`military`).find());t.selectAll(`:scope > g`).classed(`draggable`,!0),t.selectAll(`:scope > g > g`).call(e().subject(function(){let e=Q(this);return{x:e?.x??0,y:e?.y??0}}).on(`drag`,ue))}function P(){C.destroy(`regimentEditor`);let e=`<div id="regimentEditor" class="dialog">
    <style>
      #regimentEditor div.label {
        display: inline-block;
        width: 5.5em;
        padding: 0.3em 0;
      }

      #regimentEditor input[type="number"] {
        width: 5em;
      }
    </style>
    <div id="regimentBody" style="padding-bottom: 0.3em">
      <div style="padding-bottom: 0.2em">
        <button id="regimentType" data-tip="${O(k(`Regiment type (land or naval)`),k(`Click to change`))}"></button>
        <input
          id="regimentName"
          data-tip="${k(`Type to rename`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 13em"
        />
        ${y(`regimentNameSpeak`)}
        <i id="regimentNameRestore" data-tip="${k(`Reset to default`)}" class="icon-ccw pointer"></i>
      </div>
      <div data-tip="${k(`Regiment icon`)}" style="display: flex; align-items: center">
        <div class="label">${k(`Icon`)}:</div>
        <div id="regimentIcon" translate="no" style="font-size: 1.5em; width: 3.7em; display: flex"></div>
        <button id="regimentIconChange" style="padding: 0; width: 4.5em">${k(`Change`)}</button>
      </div>
      <div data-tip="${k(`Regiment tags (comma-separated)`)}">
        <div class="label">${k(`Tags`)}:</div>
        <input
          id="regimentTags"
          placeholder="${k(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 13em"
        />
      </div>
      <div id="regimentComposition" class="table"></div>
    </div>
    <div id="regimentBottom">
      <button id="regimentAttack" data-tip="${k(`Attack foreign regiment`)}" class="icon-button-melee"></button>
      <button id="regimentAdd" data-tip="${k(`Create a new regiment or fleet`)}" class="icon-user-plus"></button>
      <button id="regimentSplit" data-tip="${k(`Split regiment into 2 separate ones`)}" class="icon-half"></button>
      <button
        id="regimentAttach"
        data-tip="${k(`Attach regiment to another one (include this regiment to another one)`)}"
        class="icon-attach"
      ></button>
      <button id="regimentToggleVisibility" data-tip="${k(`Toggle regiment visibility on the map`)}" class="icon-eye"></button>
      <button id="regimentRegenerateLegend" data-tip="${k(`Regenerate legend for this regiment`)}" class="icon-retweet"></button>
      ${b(`regimentLegend`,k(`Edit free text notes (legend)`))}
      <button
        id="regimentRemove"
        data-tip="${k(`Remove`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>
  </div>`;i(`dialogs`).insertAdjacentHTML(`beforeend`,e),i(`regimentNameRestore`).addEventListener(`click`,K),i(`regimentNameSpeak`).addEventListener(`click`,()=>S(i(`regimentName`).value)),i(`regimentType`).addEventListener(`click`,U),i(`regimentName`).addEventListener(`change`,W),i(`regimentIconChange`).addEventListener(`click`,q),i(`regimentTags`).addEventListener(`change`,G),i(`regimentAttack`).addEventListener(`click`,ie),i(`regimentToggleVisibility`).addEventListener(`click`,R),i(`regimentRegenerateLegend`).addEventListener(`click`,ce),i(`regimentLegend`).addEventListener(`click`,le),i(`regimentSplit`).addEventListener(`click`,J),i(`regimentAdd`).addEventListener(`click`,Y),i(`regimentAttach`).addEventListener(`click`,oe),i(`regimentRemove`).addEventListener(`click`,Z)}function F(){if(j)return pack.states[+j.dataset.state]?.military?.find(e=>e.i===+j.dataset.id)}function I(e){i(`regimentType`).className=e.n?`icon-anchor`:`icon-users`,i(`regimentName`).value=e.name,i(`regimentIcon`).innerHTML=u.html(e.icon??``),i(`regimentTags`).value=l.format(e.tags),i(`regimentToggleVisibility`).className=e.hidden?`icon-eye-off`:`icon-eye`;let t=i(`regimentComposition`);t.innerHTML=options.map.military.units.map(t=>`<div data-tip="${k(`{{unit}} number. Input to change`,{unit:A(t.name)})}">
        <div class="label">${A(t.name)}:</div>
        <input data-u="${t.name}" type="number" min=0 step=1 value="${f.getTroops(e.u[t.name])}">
        <i>${t.type}</i></div>`).join(``),t.insertAdjacentHTML(`beforeend`,`<div data-tip="${k(`Military power as the forces fight: units number multiplied by unit power and by upkeep`)}">
      <div class="label">${k(`Power`)}:</div>
      <span id="regimentPower"></span></div>`),t.querySelectorAll(`input`).forEach(e=>{e.addEventListener(`change`,re)}),L(e)}function L(e){let t=E(f.getUpkeep(e.state)*100);i(`regimentPower`).textContent=`${D(f.getTroops(f.getRegimentPower(e)))} (${t}% ${k(`upkeep`)})`}function R(){let e=F();e&&(e.hidden=!e.hidden,i(`regimentToggleVisibility`).className=e.hidden?`icon-eye-off`:`icon-eye`,_.draw(`military`),N(),j=r(j.id)??j,B(),v())}function z(){let t=F();if(!t||!j)return;let n=pack.states[+j.dataset.state].color,r=o(`#viewbox`).insert(`g`,()=>_.get(`military`).getEl()).attr(`id`,`regimentBase`).attr(`stroke`,`#000`).attr(`cursor`,`move`).html(`<style>
    #regimentBase {
      stroke-width: var(--px);
    }

    #regimentBase circle {
      r: calc(5 * var(--px));
    }

    #regimentBase .regimentDragLine {
      marker-end: url(#end-arrow);
      stroke: #333333;
      stroke-dasharray: calc(5 * var(--px));
      stroke-dashoffset: calc(1000 * var(--px));
      animation: regimentDragDash 80s linear backwards;
    }

    #rotationControl {
      r: calc(4 * var(--px));
      stroke-width: var(--px);
      pointer-events: all;
    }

    @keyframes regimentDragDash {
      to {
        stroke-dashoffset: 0;
      }
    }
    </style>`).on(`mouseenter`,()=>w(k(`Regiment base. Drag to re-base the regiment`),!0)).on(`mouseleave`,()=>w(``,!0));r.append(`line`).attr(`x1`,t.bx).attr(`y1`,t.by).attr(`x2`,t.x).attr(`y2`,t.y).attr(`class`,`regimentDragLine`),r.append(`circle`).attr(`cx`,t.bx).attr(`cy`,t.by).attr(`fill`,n??null).call(e().on(`drag`,de))}function B(){let t=F();t&&j&&(o(`#rotationControl`).remove(),o(j).append(`circle`).attr(`id`,`rotationControl`).attr(`cx`,`${g(t)/200}em`).attr(`fill`,`yellow`).attr(`stroke`,`black`).attr(`cursor`,`alias`).on(`mouseenter`,()=>w(k(`Drag to rotate the regiment`),!0)).on(`mouseleave`,()=>w(``,!0)).call(e().container(()=>_.get(`military`).getEl()).subject(e=>({x:e.x,y:e.y})).on(`drag`,V)))}function V(e){let t=F();if(!t||!j)return;let n=E(Math.atan2(e.y-t.y,e.x-t.x)*(180/Math.PI),2);f.rotate(t.state,t.i,n),j.setAttribute(`transform`,p(t))}function H(e,t){t.innerHTML=ne(e),t===j&&B()}function U(){let e=F();e&&j&&(f.setNaval(e.state,e.i,!e.n),i(`regimentType`).className=e.n?`icon-anchor`:`icon-users`,H(e,j))}function W(){let e=F();e&&j&&this.value.trim()&&(f.rename(e.state,e.i,this.value),j.dataset.name=e.name,H(e,j))}function G(){let e=F();e&&(l.set(e,this.value),this.value=l.format(e.tags))}function K(){let e=F();if(!e||!j)return;let t=pack.states[+j.dataset.state].military;f.rename(e.state,e.i,f.getName(e,t)),j.dataset.name=i(`regimentName`).value=e.name,H(e,j)}function q(){let e=F();e&&j&&s.IconPicker.open({current:e.icon??``,live:!0,onPick:t=>{t?f.setIcon(e.state,e.i,t):e.icon=t,i(`regimentIcon`).innerHTML=u.html(t),te(j.querySelector(`.regimentIcon`),e)}})}function re(){let e=this.dataset.u,t=F();if(!t||!j)return;let n=Object.fromEntries(Object.entries(t.u).map(([e,t])=>[e,f.getTroops(t)]));f.setUnits(t.state,t.i,{...n,[e]:Math.max(0,Math.round(+this.value||0))}),H(t,j),L(t),v()}function J(){let e=F();if(!e||!j)return;let t=+j.dataset.state,n;try{n=f.split(t,e.i,h())}catch{w(k(`Not enough forces to split`),!1,`error`);return}i(`regimentComposition`).querySelectorAll(`input`).forEach(t=>{t.value=String(f.getTroops(e.u[t.dataset.u]))}),H(e,j),L(e),m(pack.states[t].military.find(e=>e.i===n),t),v()}function Y(){let e=i(`regimentAdd`);e.classList.toggle(`pressed`),e.classList.contains(`pressed`)?(o(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,X),w(k(`Click on map to create new regiment or fleet`),!0)):(T(),x())}function X(e){if(!j)return;let[t,n]=a(e,this);if(c.findCell(t,n)===void 0)return;let r=+j.dataset.state,i=f.add(r,t,n);m(pack.states[r].military.find(e=>e.i===i),r),v(),Y()}function ie(){let e=i(`regimentAttack`);e.classList.toggle(`pressed`),e.classList.contains(`pressed`)?(o(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ae),w(k(`Click on another regiment to initiate battle`),!0),o(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!1)):(T(),o(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!0),x())}async function ae(e){if(!j)return;let r=e.target.closest(`[data-layer=military] > g > g`);if(!r){w(k(`Please click on a regiment to attack`),!1,`error`);return}let i=+j.dataset.state,a=+r.dataset.state;if(r===j){w(k(`Regiment cannot attack itself`),!1,`error`);return}if(i===a){w(k(`Cannot attack fraternal regiment`),!1,`error`);return}let l=F(),u=pack.states[+r.dataset.state].military.find(e=>e.i===+r.dataset.id);if(!l||!u||!l.a||!u.a){w(k(`Regiment has no troops to battle`),!1,`error`);return}let p=(pack.cells.h[c.findCell(u.x,u.y)??-1]??20)<20,m=f.getUnitTypes(l).some(e=>e===`naval`||e===`aviation`);if(p&&!l.n&&!m){w(k(`Land troops cannot reach a fleet on the open sea`),!1,`error`);return}if(l.n&&!u.n&&!d.getShore([u.x,u.y])){w(k(`A fleet cannot reach troops away from the shore`),!1,`error`);return}l.px=l.x,l.py=l.y,u.px=u.x,u.py=u.y,ee(l,u.x,E(u.y-h(),2));let g=t().delay(300).duration(700).ease(n);o(`#map`).append(`text`).attr(`text-rendering`,`optimizeSpeed`).attr(`x`,window.innerWidth/2).attr(`y`,window.innerHeight/2).text(`⚔️`).attr(`font-size`,0).attr(`opacity`,1).attr(`dominant-baseline`,`central`).attr(`text-anchor`,`middle`).transition(g).attr(`font-size`,1e3).attr(`opacity`,.2).on(`end`,()=>s.BattleScreen.open(l,u)).remove(),T(),C.close(`regimentEditor`)}function oe(){let e=i(`regimentAttach`);e.classList.toggle(`pressed`),e.classList.contains(`pressed`)?(o(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,se),w(k(`Click on another regiment to unite both regiments. The current regiment will be removed`),!0),o(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!1)):(T(),o(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!0),x())}function se(e){if(!j)return;let t=e.target.closest(`[data-layer=military] > g > g`);if(!t){w(k(`Please click on a regiment`),!1,`error`);return}let n=+t.dataset.state;if(t===j){w(k(`Cannot attach regiment to itself. Please click on another regiment`),!1,`error`);return}let r=F();if(!r)return;let i=pack.states[n].military.find(e=>e.i===+t.dataset.id);i&&(f.attach(+j.dataset.state,r.i,n,i.i),t.querySelector(`text.regimentTotal`).textContent=String(f.getTotal(i)),j.remove(),v(),C.close(`regimentEditor`),s.RegimentEditor.open(`#${t.id}`))}function ce(){if(!j)return;let e=pack.states[+j.dataset.state],t=F();t&&f.generateNote(t,e)}function le(){let e=F();e&&j&&s.NotesEditor.open({type:`regiment`,id:e.state,sub:e.i})}function Z(){C.confirm({title:k(`Remove`),message:k(`Are you sure you want to remove the regiment?`),confirm:k(`Remove`),onConfirm:()=>{if(!j)return;let e=F();e&&(f.remove(+j.dataset.state,e.i),j.remove(),v(),C.close(`regimentEditor`))}})}function ue(e){o(this).raise(),o(this.parentNode).raise();let t=Q(this);if(!t)return;let n=j===this?o(`#viewbox`).select(`g#regimentBase > line`):null;e.on(`drag`,function(e){let{x:r,y:i}=e;$(r,i)&&(f.move(t.state,t.i,r,i),this.setAttribute(`transform`,p(t)),n?.attr(`x2`,r).attr(`y2`,i))})}function de(e){let t=o(`#viewbox`).select(`g#regimentBase > line`),n=F();n&&(e.on(`drag`,function(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y)),t.attr(`x1`,String(e.x)).attr(`y1`,String(e.y))}),e.on(`end`,e=>{$(e.x,e.y)&&f.setBase(n.state,n.i,e.x,e.y)}))}var Q=e=>pack.states[+e.dataset.state]?.military?.find(t=>t.i===+e.dataset.id),$=(e,t)=>e>=0&&t>=0&&e<=options.map.graph.width&&t<=options.map.graph.height;function fe(){o(_.get(`debug`).find()).selectAll(`*`).remove(),o(`#rotationControl`).remove(),o(`#viewbox`).selectAll(`g#regimentBase`).remove();let t=o(_.get(`military`).find());t.selectAll(`:scope > g`).classed(`draggable`,!1),t.selectAll(`g>g`).call(e().on(`drag`,null)),i(`regimentAdd`).classList.remove(`pressed`),i(`regimentAttack`).classList.remove(`pressed`),i(`regimentAttach`).classList.remove(`pressed`),x(),j=null,C.destroy(`regimentEditor`)}var pe={open:M};export{pe as RegimentEditor};
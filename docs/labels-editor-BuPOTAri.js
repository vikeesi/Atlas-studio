import{E as e,S as t,t as n}from"./pack-generator-Cqr2yQ6c.js";import{t as r}from"./d3-drag-B27IT3DK.js";import{i,o as a,p as o}from"./node-utils-DhWtuQhr.js";import{t as s}from"./controllers-Bt1G1WcP.js";import{t as c}from"./added-labels-sTOr4JzM.js";import{Mr as l,Tt as u,b as ee,et as d,k as f}from"./options-model-CueWZV0Q.js";import{d as p,l as m,m as h,p as g,t as _}from"./layers-B8Mmwceo.js";import{t as v}from"./dialog-GHRgLD6j.js";import{b as y,f as b,y as x}from"./app-BSI78c6H.js";import{n as te}from"./control-points-ywnMQ5PB.js";import{o as ne,s as S}from"./tooltips-DvZ2wGQx.js";import{D as C,g as w,n as T,r as E}from"./index-Db2ruN-Q.js";var D=``,O;function k(e,t){if(options.app.mode)return;v.closeAll(`.stable`),_.show(`labels`);let n=_.get(`labels`).find()?.querySelector(`text[data-label-type='${e}'][data-id='${t}']`);if(!n)return;let r=m(e,t);r&&(O={...r},$(n.id),o(`#viewbox`).on(`touchmove mousemove`,I),re(),v.open(`labelEditor`,{title:E(`Edit Label`),width:`fit-content`,position:{my:`center top+10`,at:`bottom`,of:n},onClose:be}),L(),A(O.group),N(),j())}function re(){v.destroy(`labelEditor`);let e=`<div id="labelEditor" class="dialog">
      <button id="labelGroupShow" data-tip="${E(`Show`)}" class="icon-tags"></button>
      <div id="labelGroupSection" style="display: none">
        <button id="labelGroupHide" data-tip="${E(`Hide`)}" class="icon-tags"></button>
        <select id="labelGroupSelect" data-tip="${E(`Select a group for this label`)}" style="width: 10em"></select>
        <button
          id="labelGroupsConfigure"
          data-tip="${E(`Open the Label Groups Configurator to create, edit and reorder groups`)}"
          class="icon-cog"
        ></button>
      </div>
      <button id="labelTextShow" data-tip="${E(`Show`)}" class="icon-pencil"></button>
      <div id="labelTextSection" style="display: none">
        <button id="labelTextHide" data-tip="${E(`Hide`)}" class="icon-pencil"></button>
        <input
          id="labelText"
          data-tip="${E(`Type to change the label. Enter “|” to move to a new line`)}"
          style="width: 12em"
        />
        ${x(`labelTextEdit`)}
      </div>
      <button id="labelEditStyle" data-tip="${E(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="labelPathToggle"></button>
      <button id="labelSizeShow" data-tip="${E(`Show`)}" class="icon-text-height"></button>
      <div id="labelSizeSection" style="display: none">
        <button id="labelSizeHide" data-tip="${E(`Hide`)}" class="icon-text-height"></button>
        <span data-tip="${E(`Set relative size for the particular label (% of group default)`)}">${E(`Size`)}:</span>
        <input
          id="labelRelativeSize"
          data-tip="${E(`Set relative size for the particular label (% of group default)`)}"
          type="number"
          min="30"
          max="300"
          step="1"
          style="width: 4.5em"
        />
      </div>
      <button id="labelOffsetShow" data-tip="${E(`Show`)}" class="icon-sliders"></button>
      <div id="labelOffsetSection" style="display: none">
        <button id="labelOffsetHide" data-tip="${E(`Hide`)}" class="icon-sliders"></button>
        <span data-tip="${E(`Set starting offset for the particular label (% along the path)`)}">${E(`Offset`)}:</span>
        <input
          id="labelStartOffset"
          data-tip="${E(`Set starting offset for the particular label (% along the path)`)}"
          type="range"
          min="20"
          max="80"
          style="width: 8em"
        />
        <input
          id="labelStartOffsetValue"
          type="number"
          min="20"
          max="80"
          step="1"
          style="width: 3.5em"
          data-tip="${E(`Set starting offset numerically`)}"
        />
      </div>
      <button id="labelLetterSpacingShow" data-tip="${E(`Show`)}" class="icon-text-width"></button>
      <div id="labelLetterSpacingSection" style="display: none">
        <button
          id="labelLetterSpacingHide"
          data-tip="${E(`Hide`)}"
          class="icon-text-width"
        ></button>
        <slider-input
          id="labelLetterSpacingSize"
          style="display: inline-block"
          data-tip="${E(`Set the letter spacing size for this label`)}"
          min="0"
          max="20"
          step=".01"
          value="0"
        ></slider-input>
      </div>
      <button id="labelVisibility"></button>
      ${y(`labelLegend`,E(`Edit free text notes (legend)`))}
      <button id="labelReset" data-tip="${E(`Reset to default`)}" class="icon-arrows-cw"></button>
      <button
        id="labelRemoveSingle"
        data-tip="${E(`Remove`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>`;i(`dialogs`).insertAdjacentHTML(`beforeend`,e),i(`labelGroupShow`).addEventListener(`click`,W),i(`labelGroupHide`).addEventListener(`click`,G),i(`labelGroupSelect`).addEventListener(`change`,K),i(`labelGroupsConfigure`).addEventListener(`click`,()=>void s.LabelGroupsConfigurator.open()),i(`labelTextShow`).addEventListener(`click`,q),i(`labelTextHide`).addEventListener(`click`,J),i(`labelText`).addEventListener(`input`,Y),i(`labelTextEdit`).addEventListener(`click`,ie),i(`labelEditStyle`).addEventListener(`click`,ae),i(`labelSizeShow`).addEventListener(`click`,oe),i(`labelSizeHide`).addEventListener(`click`,se),i(`labelOffsetShow`).addEventListener(`click`,ce),i(`labelOffsetHide`).addEventListener(`click`,le),i(`labelStartOffset`).addEventListener(`input`,fe),i(`labelStartOffsetValue`).addEventListener(`input`,pe),i(`labelRelativeSize`).addEventListener(`input`,me),i(`labelLetterSpacingShow`).addEventListener(`click`,ue),i(`labelLetterSpacingHide`).addEventListener(`click`,de),i(`labelLetterSpacingSize`).addEventListener(`input`,he),i(`labelPathToggle`).addEventListener(`click`,Z),i(`labelVisibility`).addEventListener(`click`,ge),i(`labelLegend`).addEventListener(`click`,_e),i(`labelReset`).addEventListener(`click`,ye),i(`labelRemoveSingle`).addEventListener(`click`,ve)}function A(e){D=e,G();let t=i(`labelGroupSelect`);t.options.length=0;for(let n of options.map.labels.groups)t.options.add(new Option(n.name,n.name,!1,n.name===e))}function j(){let e=M(),t=!i(`labelEditor`).classList.contains(`section-open`);i(`labelOffsetShow`).style.display=t&&e?`inline-block`:`none`,i(`labelRemoveSingle`).style.display=t&&O.type===`added`?`inline-block`:`none`,i(`labelReset`).style.display=t&&l.hasOverride(O.type,O.entityId)?`inline-block`:`none`;let n=i(`labelPathToggle`);n.className=e?`icon-resize-horizontal`:`icon-bezier-curve`,n.dataset.tip=E(e?`Remove the label path, render the label as a straight text`:`Curve the label along a path`);let r=i(`labelVisibility`);r.className=O.hidden?`icon-eye-off`:`icon-eye`,r.dataset.tip=O.hidden?E(`Show`):T(E(`Hide`),E(`You can toggle it on later in Labels Overview`))}function M(){return!!O.pathPoints?.length}function N(){let e=O.startOffset||50;i(`labelText`).value=O.text||``,i(`labelStartOffset`).value=String(e),i(`labelStartOffsetValue`).value=String(e),i(`labelRelativeSize`).value=String(O.fontSize??100),i(`labelLetterSpacingSize`).value=String(O.letterSpacing??0)}function P(){i(`labelEditor`).classList.add(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`none`})}function F(){i(`labelEditor`).classList.remove(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`inline-block`}),j()}function I(e){ne();let t=e.target,n=t.parentNode;t.closest(`#${O.id}`)?S(E(`Drag to move the label`)):n?.id===`controlPoints`&&(t.tagName===`circle`&&S(E(`Drag to move, click to delete the control point`)),t.tagName===`path`&&S(E(`Click to add a control point`)))}function L(){if(o(_.get(`debug`).find()).select(`#controlPoints`).remove(),!M())return;let e=O.dx||O.dy?`translate(${O.dx||0}, ${O.dy||0})`:null;te().attr(`transform`,e).append(`path`).attr(`d`,g(O)).on(`click`,H),O.pathPoints?.forEach(R)}function R(e){o(_.get(`debug`).find()).select(`#controlPoints`).append(`circle`).attr(`cx`,e[0]).attr(`cy`,e[1]).call(r().on(`drag`,z)).on(`click`,V)}function z(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y)),B()}function B(){let n=[];o(_.get(`debug`).find()).select(`:scope > #controlPoints`).selectAll(`circle`).each(function(){let e=C(+this.getAttribute(`cx`),2),t=C(+this.getAttribute(`cy`),2);n.push([e,t])});let r=t().curve(e),i=w(r(n)||``);o(_.get(`debug`).find()).select(`#controlPoints > path`).attr(`d`,i),O.pathPoints=n,Q(),n.length||L()}function V(){this.remove(),B()}function H(e){let t=a(e,this),n=[];o(_.get(`debug`).find()).select(`#controlPoints`).selectAll(`circle`).each(function(){let e=+this.getAttribute(`cx`),r=+this.getAttribute(`cy`);n.push((t[0]-e)**2+(t[1]-r)**2)});let i=n.length;if(n.length>1){let e=n.slice(0).sort((e,t)=>e-t),t=n.indexOf(e[0]),r=n.indexOf(e[1]);i=t<=r?t+1:r+1}let s=`:nth-child(${i+2})`;o(_.get(`debug`).find()).select(`#controlPoints`).insert(`circle`,s).attr(`cx`,t[0]).attr(`cy`,t[1]).call(r().on(`drag`,z)).on(`click`,V),B()}function U(e){let t=(O.dx||0)-e.x,n=(O.dy||0)-e.y;e.on(`drag`,e=>{O.dx=C(t+e.x,2),O.dy=C(n+e.y,2);let r=`translate(${O.dx}, ${O.dy})`;this.setAttribute(`transform`,r),o(_.get(`debug`).find()).select(`#controlPoints`).attr(`transform`,r)}),e.on(`end`,()=>Q())}function W(){P(),i(`labelGroupSection`).style.display=`inline-block`}function G(){F(),i(`labelGroupSection`).style.display=`none`}function K(){let e=this.value,t=options.map.labels.groups.find(t=>t.name===e)?.type,n=()=>{D=e,O.group=e,Q()};if(t===O.type)return void n();v.confirm({title:E(`Assign cross-type Label Group`),message:T(E(`Assign this {{type}} label to the {{targetType}} group “{{group}}”?`,{type:O.type,targetType:t,group:e}),E(`It's better to avoid such cross-type assignment`)),confirm:E(`Assign`),onConfirm:n,onCancel:()=>{this.value=O.group}})}function q(){P(),i(`labelTextSection`).style.display=`inline-block`}function J(){F(),i(`labelTextSection`).style.display=`none`}function Y(){let e=i(`labelText`).value;O.text=e,Q(),O.type===`state`&&S(E(`Use States Editor to change the actual state name, not just a label`),!1,`warn`),O.type===`province`&&S(E(`Use Provinces Editor to change the actual province name, not just a label`),!1,`warn`)}var X={burg:({entityId:e},t)=>f.properFor(`burg`,e,t),state:({entityId:e},t)=>f.properFor(`state`,e,t),province:({entityId:e},t)=>f.properFor(`province`,e,t),river:({entityId:e},t)=>f.properFor(`river`,e,t),added:(e,t)=>d.getBase(t),route:e=>{let t=pack.routes.find(t=>t.i===e.entityId)?.points??[];return ee.generateName({group:e.group,points:t})||`Unnamed route segment`}};function ie(){let e=n.findCell(...O.anchor);s.NameEditor.open({owner:`labelEditor`,name:O.text||``,baseId:pack.cultures[e?pack.cells.culture[e]:0]?.base,proper:e=>X[O.type](O,e),onApply:({name:e})=>{i(`labelText`).value=e,Y()}})}function ae(){s.StyleEditor.open(`labels`,O.group)}function oe(){P(),i(`labelSizeSection`).style.display=`inline-block`}function se(){F(),i(`labelSizeSection`).style.display=`none`}function ce(){P(),i(`labelOffsetSection`).style.display=`inline-block`}function le(){F(),i(`labelOffsetSection`).style.display=`none`}function ue(){P(),i(`labelLetterSpacingSection`).style.display=`inline-block`}function de(){F(),i(`labelLetterSpacingSection`).style.display=`none`}function fe(){if(!M())return;let e=this.value;i(`labelStartOffsetValue`).value=e,O.startOffset=+e,Q(),S(E(`Label offset: {{value}}%`,{value:e}))}function pe(){if(!M())return;let e=Math.min(80,Math.max(20,+this.value));i(`labelStartOffset`).value=String(e),this.value=String(e),O.startOffset=e,Q(),S(E(`Label offset: {{value}}%`,{value:e}))}function me(){O.fontSize=+this.value,Q(),S(E(`Label relative size: {{value}}%`,{value:this.value}))}function he(){O.letterSpacing=+this.value,Q(),S(E(`Label letter-spacing size: {{value}}px`,{value:this.value}))}function Z(){O.pathPoints=M()?[]:h(O),Q(),L()}function ge(){O.hidden?delete O.hidden:O.hidden=!0,Q()}function _e(){let e=u.resolveElement(O.id);e&&s.NotesEditor.open(e)}function ve(){v.confirm({title:E(`Remove`),message:E(`Are you sure you want to remove the label?`),confirm:E(`Remove`),onConfirm:()=>{O.type===`added`&&(c.remove(O.entityId),_.draw(`labels`),v.close(`labelEditor`))}})}function Q(){let e=l.getEntity(O.type,O.entityId);e&&(e.label=xe(),p(O),$(O.id),j())}function $(e){o(`#${e}`).call(r().on(`start`,U)).classed(`draggable`,!0)}function ye(){let{type:e,entityId:t}=O;l.reset(e,t),_.draw(`labels`),O={...m(e,t)??O},$(O.id),A(O.group),N(),j(),L()}function be(){o(_.get(`debug`).find()).select(`#controlPoints`).remove(),o(`#${O.id}`).on(`.drag`,null).classed(`draggable`,!1),b(),O=null,v.destroy(`labelEditor`)}function xe(){return{text:O.text,group:O.group,dx:O.dx,dy:O.dy,fontSize:O.fontSize,letterSpacing:O.letterSpacing,pathPoints:O.pathPoints??[],startOffset:O.startOffset,hidden:O.hidden}}var Se={open:k,getLastSelectedGroup:()=>D};export{Se as LabelsEditor};
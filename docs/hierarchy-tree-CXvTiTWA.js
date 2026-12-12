import{t as e}from"./d3-drag-B27IT3DK.js";import{A as t}from"./d3-scale-CsvLxqvl.js";import{a as n,i as r,p as i}from"./node-utils-DhWtuQhr.js";import{i as a,r as o}from"./d3-hierarchy-CeFSMQzF.js";import{r as s}from"./d3-zoom-CA3nj3dW.js";import{At as c,Z as l}from"./options-model-CueWZV0Q.js";import{B as u,H as d}from"./app-BSI78c6H.js";import{t as f}from"./dialog-GHRgLD6j.js";import{s as p}from"./tooltips-DvZ2wGQx.js";import{n as m,p as h,r as g,w as _}from"./index-Db2ruN-Q.js";var v={top:10,right:10,bottom:-5,left:10},y=s().scaleExtent([.2,1.5]).on(`zoom`,e=>S.attr(`transform`,e.transform.toString())),b=null,x,S,C,w,T,E;function D(){R(),z(),x=i(`#hierarchyTree > svg`).call(y),S=x.select(`g#hierarchyTree_viewbox`),C=S.select(`g#hierarchyTree_linksPrimary`),w=S.select(`g#hierarchyTree_linksSecondary`),T=S.select(`g#hierarchyTree_nodes`),E=S.select(`path#hierarchyTree_dragLine`)}var O,k,A,j,M,N,P;function F(e){if(f.closeAll(`#hierarchyTree, .stable`),O=e.data,k=e.type===`cultures`?l:u,A=B(O),A.filter(e=>!e.shadow).length<3){p(e.type===`cultures`?g(`Not enough cultures to show hierarchy`):g(`Not enough religions to show hierarchy`),!1,`error`),L();return}j=e.onNodeEnter,M=e.onNodeLeave,N=e.getDescription,P=e.getShape;let t=H();if(!t){L();return}let n=t.leaves().length*50,r=t.height*50,i=n-v.left-v.right,o=r+30-v.top-v.bottom,s=a().size([i,o]),c=_(n,300,innerWidth*.75),d=_(r,200,innerHeight*.75);D(),y.extent([[0,0],[c,d]]),x.attr(`viewBox`,`0, 0, ${c}, ${d}`),f.open(`hierarchyTree`,{resizable:!0,title:e.type===`cultures`?g(`Cultures tree`):g(`Religions tree`),position:{my:`left center`,at:`left+10 center`,of:`svg`},width:c,onClose:I}),Y(t,s)}function I(){f.destroy(`hierarchyTree_originSelector`),f.destroy(`hierarchyTree`),n(`hierarchyTreeStyle`)?.remove(),L()}function L(){b=null,x=null,S=null,C=null,w=null,T=null,E=null,k=null,O=null,A=null,j=null,M=null,N=null,P=null}function R(){if(n(`hierarchyTreeStyle`))return;let e=document.createElement(`style`);e.id=`hierarchyTreeStyle`,e.textContent=`
    #hierarchyTree_selectedOrigins > button {
      margin: 0 2px;
    }

    #hierarchyTree {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    #hierarchyTree > svg {
      height: 100%;
    }

    .hierarchyTree_selectedOrigins {
      margin-right: 15px;
    }

    .hierarchyTree_selectedOrigin {
      border: 1px solid #aaa;
      background: none;
      padding: 1px 4px;
    }

    .hierarchyTree_selectedOrigin:hover {
      border: 1px solid #333;
    }

    .hierarchyTree_selectedOrigin::after {
      content: "✕";
      margin-left: 8px;
      color: #999;
    }

    .hierarchyTree_selectedOrigin:hover:after {
      color: #333;
    }

    #hierarchyTree_originSelector {
      display: none;
    }

    #hierarchyTree_originSelector > form > div {
      padding: 0.3em;
      margin: 1px 0;
      border-radius: 1em;
    }

    #hierarchyTree_originSelector > form > div:hover {
      background-color: #ddd;
    }

    #hierarchyTree_originSelector > form > div[checked] {
      background-color: #c6d6d6;
    }

    #hierarchyTree_nodes > g > text {
      pointer-events: none;
      stroke: none;
      font-size: 11px;
    }

    #hierarchyTree_nodes > g.selected {
      stroke: #c13119;
      stroke-width: 1;
      cursor: move;
    }

    #hierarchyTree_dragLine {
      marker-end: url(#end-arrow);
      stroke: #333333;
      stroke-dasharray: 5;
      stroke-dashoffset: 1000;
      animation: hierarchyTreeDash 80s linear backwards;
    }

    @keyframes hierarchyTreeDash {
      to {
        stroke-dashoffset: 0;
      }
    }
  `,document.head.appendChild(e)}function z(){f.destroy(`hierarchyTree`);let e=`<div id="hierarchyTree" class="dialog" style="overflow: hidden;">
    <svg>
      <g id="hierarchyTree_viewbox" style="text-anchor: middle; dominant-baseline: central">
        <g transform="translate(10, -45)">
          <g id="hierarchyTree_links" fill="none" stroke="#aaa">
            <g id="hierarchyTree_linksPrimary"></g>
            <g id="hierarchyTree_linksSecondary" stroke-dasharray="1"></g>
          </g>
          <g id="hierarchyTree_nodes"></g>
          <path id="hierarchyTree_dragLine" path='' />
        </g>
      </g>
    </svg>

    <div id="hierarchyTree_details" style="text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px">
      <div id='hierarchyTree_infoLine' style="display: block">&#8205;</div>
      <div id='hierarchyTree_selected' style="display: none">
        <span><span id='hierarchyTree_selectedName'></span>. </span>
        <span data-name="Type short name (abbreviation)">${g(`Abbreviation`)}: <input id='hierarchyTree_selectedCode' type='text' maxlength='3' size='3' /></span>
        <span>${g(`Origins`)}: <span id='hierarchyTree_selectedOrigins'></span></span>
        <button data-tip='Edit this node's origins' class="hierarchyTree_selectedButton" id='hierarchyTree_selectedSelectButton'>Edit</button>
        <button data-tip='Unselect this node' class="hierarchyTree_selectedButton" id='hierarchyTree_selectedCloseButton'>Unselect</button>
      </div>
    </div>
    <div id="hierarchyTree_originSelector"></div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e)}function B(e){let t=e.filter(e=>!e.removed).map(e=>({...e,origins:[...e.origins||[]]}));for(let e of t)e.i===0?e.origins=[null]:e.origins.length&&t.find(t=>e.origins[0]===t.i)||(e.origins=[0]),e.origins=e.origins.filter((e,n)=>!n||t.some(t=>t.i&&t.i===e));let n=new Map;for(let e of t){if(!e.i)continue;let t=typeof e.ancestry==`string`?e.ancestry.trim():``;t&&(n.has(t)||n.set(t,[]),n.get(t).push(e))}if(n.size>0){let e=-1,r=[];for(let[i,a]of n.entries()){let n=a.filter(e=>e.origins[0]===0);if(!n.length)continue;let o=e--,s=[...t.map(e=>e.code).filter(Boolean),...r.map(e=>e.code).filter(Boolean)],l={i:o,name:i,code:c(i,s),color:`#ffffff`,type:`Generic`,origins:[0],shadow:!0,ancestry:i};r.push(l);for(let e of n)e.origins[0]=o}t.push(...r)}return t}function V(e,t){try{let n=t.map(e=>Math.max(e,0)),r=[...new Set(n)],i=r.length>1?r.filter(Boolean):r;return k.setOrigins(e,i.length?i:[0]),!0}catch(e){return p(e instanceof Error?e.message:String(e),!1,`error`,4e3),!1}}function H(){try{let e=o().id(e=>String(e.i)).parentId(e=>e.origins[0]==null?null:String(e.origins[0]))(A);return b=e,e}catch(e){return p(m(g(`Hierarchy data issue`),h(String(e))),!1,`error`,6e3),b}}function U(e){return`${e.source.id}-${e.target.id}`}function W(e){return e.id??``}function G(e){let{source:{x:t,y:n},target:{x:r,y:i}}=e;return`M${t},${n} C${t},${(n*3+i)/4} ${r},${(n*2+i)/3} ${r},${i}`}function K(e){let t=e.descendants(),n=[];for(let e of t){let r=e.data.origins;for(let i=1;i<r.length;i++){let a=t.find(e=>e.data.i===r[i]);a&&n.push({source:a,target:e})}}return n}var q={undefined:`M5,0A5,5,0,1,1,-5,0A5,5,0,1,1,5,0`,circle:`M11.3,0A11.3,11.3,0,1,1,-11.3,0A11.3,11.3,0,1,1,11.3,0`,square:`M-11,-11h22v22h-22Z`,hexagon:`M-6.5,-11.26l13,0l6.5,11.26l-6.5,11.26l-13,0l-6.5,-11.26Z`,diamond:`M0,-14L14,0L0,14L-14,0Z`,concave:`M-11,-11l11,2l11,-2l-2,11l2,11l-11,-2l-11,2l2,-11Z`,octagon:`M-4.97,-12.01 l9.95,0 l7.04,7.04 l0,9.95 l-7.04,7.04 l-9.95,0 l-7.04,-7.04 l0,-9.95Z`,pentagon:`M0,-14l14,11l-6,14h-16l-6,-14Z`},J=e=>{let n=e.descendants(),r=n.flatMap(({data:e})=>e.origins.slice(1));if(r.length>0)return t(r)??0;if(e.data.shadow){let e=n.filter(e=>!e.data.shadow&&e.data.i>0);if(e.length)return Math.min(...e.map(e=>e.data.i))}return e.data.i};function Y(t,n){n(t.sort((e,t)=>J(e)-J(t))),C.selectAll(`path`).data(t.links(),U).join(`path`).attr(`d`,G),w.selectAll(`path`).data(K(t),U).join(`path`).attr(`d`,G);let r=T.selectAll(`g`).data(t.descendants(),W).join(`g`).attr(`data-id`,e=>e.data.i).attr(`stroke`,`#333`).attr(`transform`,e=>`translate(${e.x}, ${e.y})`).on(`mouseenter`,$).on(`mouseleave`,ee).on(`click`,(e,t)=>Q(t)).call(e().on(`start`,te));r.selectAll(`path`).data(e=>[e]).join(`path`).attr(`d`,e=>q[P(e.data)??`undefined`]).attr(`fill`,e=>e.data.color||`#ffffff`).attr(`stroke-dasharray`,e=>e.data.cells?`none`:`1`),r.selectAll(`text`).data(e=>[e]).join(`text`).text(e=>e.data.code||``)}function X(e,t){e.x=t.x,e.y=t.y;for(let n of e.descendants()){let e=t.descendants().find(e=>e.data.i===n.data.i);e&&(n.x=e.x,n.y=e.y)}}function Z(){let e=b;A=B(O);let t=H();if(!t)return;e&&X(t,e);let n=1e3,r=e=>e.append(`path`).attr(`d`,G).attr(`opacity`,0).call(e=>e.transition().duration(50).attr(`opacity`,1)),i=e=>e.call(e=>e.transition().duration(50).attr(`d`,G)),o=e=>e.call(e=>e.transition().duration(50).attr(`opacity`,0).remove()),s=e=>e.selectAll(`path`);s(C).data(t.links(),U).join(r,i,o),s(w).data(K(t),U).join(r,i,o);let c=t.leaves().length*50,l=t.height*50,u=c-v.left-v.right,d=l+30-v.top-v.bottom;a().size([u,d])(t.sort((e,t)=>J(e)-J(t))),C.selectAll(`path`).data(t.links(),U).transition().duration(n).delay(50).attr(`d`,G),w.selectAll(`path`).data(K(t),U).transition().duration(n).delay(50).attr(`d`,G),T.selectAll(`g`).data(t.descendants(),W).transition().delay(50).duration(n).attr(`transform`,e=>`translate(${e.x},${e.y})`)}function Q(e){let t=e.data;if(!t.i||t.shadow){T.selectAll(`g`).style(`outline`,`none`),r(`hierarchyTree_selected`).style.display=`none`,r(`hierarchyTree_infoLine`).style.display=`block`;return}let n=T.select(`g[data-id="${e.id}"]`);T.selectAll(`g`).style(`outline`,`none`),n.style(`outline`,`1px solid #c13119`),r(`hierarchyTree_selected`).style.display=`block`,r(`hierarchyTree_infoLine`).style.display=`none`,r(`hierarchyTree_selectedName`).textContent=t.name,r(`hierarchyTree_selectedCode`).value=t.code||``,r(`hierarchyTree_selectedCode`).onchange=function(){let e=this;if(e.value.length>3)return p(g(`Abbreviation must be 3 characters or less`),!1,`error`,3e3);if(!e.value.length)return p(g(`Abbreviation cannot be empty`),!1,`error`,3e3);k.setCode(t.i,e.value),n.select(`text`).text(t.code||``)};let i=()=>{r(`hierarchyTree_selectedOrigins`).innerHTML=t.origins.filter(e=>e&&e>0).map((e,t)=>{let{name:n,code:r}=A.find(t=>t.i===e)||{};return`<button data-id="${e}" class="hierarchyTree_selectedButton hierarchyTree_selectedOrigin" data-tip="${m(g(t?`Secondary origin: {{name}}`:`Primary origin: {{name}}`,{name:n}),g(`Click to remove link to that origin`))}">${r??n??e}</button>`}).join(``),r(`hierarchyTree_selectedOrigins`).onclick=e=>{let n=e.target;if(n.tagName!==`BUTTON`)return;let r=Number(n.dataset.id),i=t.origins.filter(e=>e!==r);V(t.i,i.length?i:[0])&&(n.remove(),Z())}};i(),r(`hierarchyTree_selectedSelectButton`).onclick=()=>{let n=t.origins,a=e.descendants().map(e=>e.data.i),o=A.filter(({i:e,shadow:t})=>!a.includes(e)&&!t).map(({i:e,name:t,code:r,color:i})=>{let a=n[0]===e||e===0&&(n[0]==null||n[0]<=0)?`checked`:``,o=n.includes(e)?`checked`:``;return e===0?`
        <div ${o}>
          <input data-tip="${g(`Set as primary origin`)}" type="radio" name="primary" value="${e}" ${a} />
          ${g(`Top level`)}
        </div>
      `:`
        <div ${o}>
          <input data-tip="${g(`Set as primary origin`)}" type="radio" name="primary" value="${e}" ${a} />
          ${d(`selectElementOrigin${e}`,` <fill-box fill="${i}" size=".8em" disabled></fill-box> ${r}: ${t}`,`data-id="${e}" ${o}`,`data-tip="${g(`Check to set as a secondary origin`)}"`)}
        </div>
      `});r(`hierarchyTree_originSelector`).innerHTML=`
      <form style="max-height: 35vh">
        ${o.join(``)}
      </form>
    `,f.open(`hierarchyTree_originSelector`,{title:g(`Select origins`),position:{my:`center`,at:`center`,of:`svg`},buttons:[{label:g(`Select`),onClick:()=>{f.close(`hierarchyTree_originSelector`);let e=r(`hierarchyTree_originSelector`),n=e.querySelector(`input[type='radio']:checked`),a=e.querySelectorAll(`input[type='checkbox']:checked`),o=n?Number(n.value):0,s=Array.from(a).map(e=>Number(e.dataset.id)).filter(e=>e!==o);V(t.i,[o,...s])&&(Z(),i())}},{label:g(`Cancel`),onClick:()=>{f.close(`hierarchyTree_originSelector`)}}]})},r(`hierarchyTree_selectedCloseButton`).onclick=()=>{n.style(`outline`,`none`),r(`hierarchyTree_selected`).style.display=`none`,r(`hierarchyTree_infoLine`).style.display=`block`}}function $(e,t){t.depth!==0&&(this.classList.add(`selected`),j(t),r(`hierarchyTree_infoLine`).textContent=N(t.data),t.data.shadow?p(g(`Ancestry`)):p(g(`Drag to other node to add parent, click to edit`)))}function ee(e,t){this.classList.remove(`selected`),M(t),r(`hierarchyTree_infoLine`).innerHTML=`&#8205;`,p(``)}function te(e,t){t.data.i&&!t.data.shadow&&(E.attr(`d`,`M${t.x},${t.y}L${t.x},${t.y}`),e.on(`drag`,e=>{E.attr(`d`,`M${t.x},${t.y}L${e.x},${e.y}`)}),e.on(`end`,()=>{E.attr(`d`,``);let e=T.select(`g.selected`);if(!e.size())return;let n=t.data.i,r=e.datum()?.data;if(!r)return;let i=!!r.shadow,a=i?0:r.i;if(n===a||t.data.origins.includes(r.i)||t.descendants().some(e=>e.data.i===r.i))return;let o=O.find(({i:e})=>e===n);if(o){if(i||a===0){if(!V(n,[0]))return}else if(!V(n,[...o.origins?.[0]===0?[]:o.origins??[],a]))return;Q(t),Z()}}))}var ne={open:F};export{ne as HierarchyTree};
import{Ct as e,M as t,St as n,t as r,wt as i}from"./layers-B8Mmwceo.js";import{g as a}from"./color-utils-CTVC9aDx.js";import{F as o,r as s}from"./d3-scale-CsvLxqvl.js";import{a as c,i as l,p as u}from"./node-utils-DhWtuQhr.js";import{t as d}from"./controllers-Bt1G1WcP.js";import{C as f,b as p,n as m,o as h,s as g,w as _}from"./options-model-CueWZV0Q.js";import{t as v}from"./biomes-generator-D0utzBJz.js";import{t as y}from"./temperature-generator-2n5AXFkl.js";import{_ as b,n as x}from"./units-CBPffymp.js";import{t as S}from"./dialog-GHRgLD6j.js";import{H as C,l as w}from"./app-BSI78c6H.js";import{D as T,g as E,h as D,r as O}from"./index-Db2ruN-Q.js";var k=i().translate([100,100]).scale(100),A=e(k);function j(){options.app.mode||(M(),z(),H(),V(),U(),S.open(`worldConfigurator`,{title:O(`Configure World`),buttons:[{label:O(`Update world`),onClick:B,tip:O(`Apply current settings to the map`)}],footer:`<div data-tip="${O(`Automatically update world on input changes and button clicks`)}">
      ${C(`wcAutoChange`,`<i>${O(`auto-apply changes`)}</i>`,`checked`)}
    </div>`}))}function M(){S.destroy(`worldConfigurator`),l(`dialogs`).insertAdjacentHTML(`beforeend`,N()),P()}function N(){let e=(e,t,n)=>`<div>
    <i data-locked="0" id="lock_${e}" class="icon-lock-open"></i>
    <label data-tip="${n}">
      <i>${t}:</i>
      <input id="${e}Input" type="number" min="-50" max="50" />
      <span>°C<span id="${e}Converted"></span></span>
      <input id="${e}Output" type="range" min="-50" max="50" />
    </label>
  </div>`;return`<div id="worldConfigurator" class="dialog stable">
    <style>
      #worldControls > div { margin: 1px 0; padding: 2px 0; }
      #worldControls input[type="number"] { border: 1px solid #e5e5e5; padding: 0px; width: 4em; }
      #worldControls i[data-locked] { color: #626573; font-size: 0.8em; cursor: pointer; }
      #globeWindArrows path { stroke-width: 1.7px; fill: none; stroke: #6072a3; pointer-events: none; }
      #globeWindArrows circle { fill: #fff; fill-opacity: 0; stroke-opacity: 0.05; }
    </style>
    <div style="display: flex">
      <div id="worldControls" style="width: 18em; display: inline-block; vertical-align: top">
        ${e(`temperatureEquator`,O(`Equator`),O(`Set temperature at equator`))}
        ${e(`temperatureNorthPole`,O(`North Pole`),O(`Set the North Pole average yearly temperature`))}
        ${e(`temperatureSouthPole`,O(`South Pole`),O(`Set the South Pole average yearly temperature`))}
        <div>
          <i data-locked="0" id="lock_mapSize" class="icon-lock-open"></i>
          <label data-tip="${O(`Set map size relative to the world size`)}">
            <i>${O(`Map size`)}:</i>
            <input id="mapSizeInput" type="number" min="1" max="100" step="0.1" />%
            <input id="mapSizeOutput" type="range" min="1" max="100" step="0.1" />
          </label>
        </div>
        <div>
          <i data-locked="0" id="lock_latitude" class="icon-lock-open"></i>
          <label data-tip="${O(`Set a North-South map shift, set to 50 to make map center lie on Equator`)}">
            <i>${O(`Latitudes`)}:</i>
            <input id="latitudeInput" type="number" min="0" max="100" step="0.1" />
            <br /><i>N</i
            ><input
              id="latitudeOutput"
              type="range"
              min="0"
              max="100"
              step="0.1"
              style="width: 10.3em"
            /><i>S</i>
          </label>
        </div>
        <div>
          <i data-locked="0" id="lock_longitude" class="icon-lock-open"></i>
          <label data-tip="${O(`Set a West-East map shift, set to 50 to make map center lie on Prime meridian`)}">
            <i>${O(`Longitudes`)}:</i>
            <input id="longitudeInput" type="number" min="0" max="100" step="0.1" />
            <br /><i>W</i
            ><input
              id="longitudeOutput"
              type="range"
              min="0"
              max="100"
              step="0.1"
              style="width: 10.3em"
            /><i>E</i>
          </label>
        </div>
        <div>
          <label
            data-tip="${O(`Set precipitation - water amount clouds can bring. Defines rivers and biomes generation. Keep around 100% for default generation`)}"
          >
            <i data-locked="0" id="lock_prec" class="icon-lock-open"></i>
            <i>${O(`Precipitation`)}:</i>
            <input id="precInput" type="number" />%
            <input id="precOutput" type="range" min="0" max="500" />
          </label>
        </div>
        <div data-tip="${O(`The coordinate extent this map was generated on. The next map's is set in Options`)}">
          <i>${O(`Map size`)}:</i><br />
          <span id="mapSize"></span> px = <span id="mapSizeFriendly"></span>
        </div>
        <div>
          <i data-tip="${O(`Length of Meridian. Almost half of the equator length`)}">${O(`Meridian length`)}:</i><br />
          <span id="meridianLength" data-tip="${O(`Length of Meridian in pixels`)}"></span> px =
          <span
            id="meridianLengthFriendly"
            data-tip="${O(`Length of Meridian is friendly units (depends on user configuration)`)}"
          ></span>
          <span
            id="meridianLengthEarth"
            data-tip="${O(`Fantasy world Meridian length relative to real-world Earth (20k km)`)}"
          ></span>
        </div>
        <div data-tip="${O(`Map coordinates on globe`)}"><i>${O(`Coords`)}:</i> <span id="mapCoordinates"></span></div>
      </div>
      <div style="display: flex; flex-direction: column; align-items: flex-end">
        <svg id="globe" width="22em" viewBox="-20 -25 240 240" style="stroke: black; stroke-width: 1">
          <defs>
            <linearGradient id="temperatureGradient" x1="0" x2="0" y1="0" y2="1">
              <stop id="grad90" offset="0%" stop-color="blue" />
              <stop id="grad60" offset="16.6%" stop-color="green" />
              <stop id="grad30" offset="33.3%" stop-color="yellow" />
              <stop id="grad0" offset="50%" stop-color="red" />
              <stop id="grad-30" offset="66.6%" stop-color="yellow" />
              <stop id="grad-60" offset="83.3%" stop-color="green" />
              <stop id="grad-90" offset="100%" stop-color="blue" />
            </linearGradient>
          </defs>
          <g id="globeNoteLines" style="stroke-dasharray: 5; stroke: #bbb">
            <line x1="5" x2="220" y1="0" y2="0" />
            <line x1="5" x2="220" y1="13" y2="13" />
            <line x1="5" x2="220" y1="49.5" y2="49.5" />
            <line x1="-5" x2="220" y1="100" y2="100" />
            <line x1="5" x2="220" y1="150.5" y2="150.5" />
            <line x1="5" x2="220" y1="187" y2="187" />
            <line x1="5" x2="220" y1="200" y2="200" />
          </g>
          <g id="globeWindArrows" style="fill: none; stroke: #6072a3; cursor: pointer" data-tip="${O(`Click to change wind direction`)}" stroke-linejoin="round">
            <circle cx="210" cy="6" r="12" />
            <path data-tier="0" d="M210,11 v-10 l-3,3 m6,0 l-3,-3" transform="rotate(225 210 6)" />
            <circle cx="210" cy="30" r="12" />
            <path data-tier="1" d="M210,35 v-10 l-3,3 m6,0 l-3,-3" transform="rotate(45 210 30)" />
            <circle cx="210" cy="75" r="12" />
            <path data-tier="2" d="M210,80 v-10 l-3,3 m6,0 l-3,-3" transform="rotate(225 210 75)" />
            <circle cx="210" cy="130" r="12" />
            <path data-tier="3" d="M210,135 v-10 l-3,3 m6,0 l-3,-3" transform="rotate(315 210 130)" />
            <circle cx="210" cy="173" r="12" />
            <path data-tier="4" d="M210,178 v-10 l-3,3 m6,0 l-3,-3" transform="rotate(135 210 173)" />
            <circle cx="210" cy="194" r="12" />
            <path data-tier="5" d="M210,199 v-10 l-3,3 m6,0 l-3,-3" transform="rotate(315 210 194)" />
          </g>
          <g id="globaAxisLabels" style="font-style: italic; font-size: 9px; font-family: var(--monospace); stroke: none; fill: #001754">
            <text x="82%" y="-4%">${O(`wind`)}</text>
            <text x="-8%" y="-4%">${O(`Latitude`)}</text>
          </g>
          <g id="globeLatLabels" style="font-size: 9px; font-family: var(--monospace); stroke: none; fill: #001754">
            <text x="-15" y="5">90°</text>
            <text x="-15" y="18">60°</text>
            <text x="-15" y="53">30°</text>
            <text x="-15" y="103">0°</text>
            <text x="-15" y="153">30°</text>
            <text x="-15" y="190">60°</text>
            <text x="-15" y="204">90°</text>
          </g>
          <circle id="globeGradient" cx="100" cy="100" r="100" fill="url(#temperatureGradient)" stroke="none" />
          <line id="globePrimeMeridian" x1="100" x2="100" y1="0" y2="200" style="stroke: blue; stroke-width: 1.4" />
          <line id="globeEquator" x1="1" x2="200" y1="100" y2="100" style="stroke: red; stroke-width: 1.4" />
          <circle id="globeOutline" cx="100" cy="100" r="100" fill="none" />
          <path id="globeGraticule" style="fill: none; stroke-width: 0.2" />
          <path id="globeArea" style="fill: white; fill-opacity: 0.3" />
        </svg>
        <button id="restoreWinds" data-tip="${O(`Click to restore default (Earth-based) wind directions`)}">
          ${O(`Restore winds`)}
        </button>
      </div>
    </div>
    <div style="margin-top: 0.3em">
      <i>${O(`Presets`)}:</i>
      <button id="wcWholeWorld" data-tip="${O(`Click to set map size to cover the whole world`)}">${O(`Whole world`)}</button>
      <button id="wcNorthern" data-tip="${O(`Click to set map size to cover the Northern latitudes`)}">${O(`Northern`)}</button>
      <button id="wcTropical" data-tip="${O(`Click to set map size to cover the Tropical latitudes`)}">${O(`Tropical`)}</button>
      <button id="wcSouthern" data-tip="${O(`Click to set map size to cover the Southern latitudes`)}">${O(`Southern`)}</button>
    </div>
  </div>`}function P(){u(`#globe`).select(`#globeWindArrows`).on(`click`,W),u(`#globe`).select(`#globeGraticule`).attr(`d`,E(A(n()())??``)),l(`worldConfigurator`).addEventListener(`input`,I),l(`restoreWinds`).addEventListener(`click`,G),l(`wcWholeWorld`).addEventListener(`click`,()=>K(100,50)),l(`wcNorthern`).addEventListener(`click`,()=>K(33,25)),l(`wcTropical`).addEventListener(`click`,()=>K(33,50)),l(`wcSouthern`).addEventListener(`click`,()=>K(33,75)),w(l(`worldConfigurator`),F)}function F(e){let{temperature:t}=options.map.climate;if(e===`temperatureEquator`)return t.equator;if(e===`temperatureNorthPole`)return t.northPole;if(e===`temperatureSouthPole`)return t.southPole;if(e===`prec`)return options.map.climate.precipitation;if(e===`mapSize`)return options.map.geography.mapSize;if(e===`latitude`)return options.map.geography.latitude;if(e===`longitude`)return options.map.geography.longitude}function I(e){let t=e.target,n=t.id.match(/^(\w+?)(Input|Output)$/);if(!n||!t.value)return;let[,r,i]=n,a=Number(t.value);if(Number.isNaN(a))return;let o=c(`${r}${i===`Input`?`Output`:`Input`}`);o&&(o.value=t.value);let{geography:s,climate:l}=options.map;if(r===`temperatureEquator`)l.temperature.equator=a;else if(r===`temperatureNorthPole`)l.temperature.northPole=a;else if(r===`temperatureSouthPole`)l.temperature.southPole=a;else if(r===`prec`)l.precipitation=a;else if(r===`mapSize`||r===`latitude`||r===`longitude`)s[r]=a,h.calculate();else return;g.set(r,a),m.save(),R(),c(`wcAutoChange`)?.checked&&B()}function L(e){return options.map.units.temperature.unit===`°C`?``:` = ${x(e)}`}function R(){let{equator:e,northPole:t,southPole:n}=options.map.climate.temperature;l(`temperatureEquatorConverted`).textContent=L(e),l(`temperatureNorthPoleConverted`).textContent=L(t),l(`temperatureSouthPoleConverted`).textContent=L(n)}function z(){let{temperature:e,precipitation:t}=options.map.climate,{mapSize:n,latitude:r,longitude:i}=options.map.geography;for(let[a,o]of Object.entries({temperatureEquator:e.equator,temperatureNorthPole:e.northPole,temperatureSouthPole:e.southPole,prec:t,mapSize:n,latitude:r,longitude:i}))for(let e of[`Input`,`Output`]){let t=c(`${a}${e}`);t&&(t.value=String(o))}R()}function B(){H(),V(),y.generate(),t.generate();let e=new Uint8Array(pack.cells.h);f.generate(!0,f.getLocked()),f.specify(),p.sync(),pack.cells.h=new Float32Array(e),v.define(),_.defineGroups(),_.defineNames(),r.draw(`temperature`,`precipitation`),r.draw(`biomes`,`coordinates`,`rivers`),c(`canvas3d`)&&setTimeout(()=>d.View3d.update(),500)}function V(){let e=options.map.graph.height/2*100/options.map.geography.mapSize;h.calculate();let t=options.map.geography.coordinates,r=options.map.units.distance.unit,i=e*2*options.map.units.distance.scale*b();l(`mapSize`).innerHTML=`${options.map.graph.width}x${options.map.graph.height}`,l(`mapSizeFriendly`).innerHTML=`${T(options.map.graph.width*options.map.units.distance.scale)}x${T(options.map.graph.height*options.map.units.distance.scale)} ${r}`,l(`meridianLength`).innerHTML=String(T(e*2)),l(`meridianLengthFriendly`).innerHTML=`${T(e*2*options.map.units.distance.scale)} ${r}`,l(`meridianLengthEarth`).innerHTML=i?` = ${T(i/200)}%🌏`:``,l(`mapCoordinates`).innerHTML=`${a(t.latN)} ${Math.abs(T(t.lonW))}°W; ${a(t.latS)} ${T(t.lonE)}°E`;function a(e){return e>0?`${Math.abs(T(e))}°N`:`${Math.abs(T(e))}°S`}let o=n().extent([[t.lonW??0,t.latN??0],[t.lonE??0,t.latS??0]]);u(`#globe`).select(`#globeArea`).attr(`d`,E(A(o.outline())??``))}function H(){let e=options.map.climate.temperature.equator,t=options.map.climate.temperature.northPole,n=options.map.climate.temperature.southPole,r=s(a),i=e=>r(1-e),[o,c]=[-25,30],l=c-o;u(`#globe`).select(`#grad90`).attr(`stop-color`,i((t-o)/l)),u(`#globe`).select(`#grad60`).attr(`stop-color`,i((e-(e-t)*2/3-o)/l)),u(`#globe`).select(`#grad30`).attr(`stop-color`,i((e-(e-t)*1/4-o)/l)),u(`#globe`).select(`#grad0`).attr(`stop-color`,i((e-o)/l)),u(`#globe`).select(`#grad-30`).attr(`stop-color`,i((e-(e-n)*1/4-o)/l)),u(`#globe`).select(`#grad-60`).attr(`stop-color`,i((e-(e-n)*2/3-o)/l)),u(`#globe`).select(`#grad-90`).attr(`stop-color`,i((n-o)/l))}function U(){u(`#globe`).select(`#globeWindArrows`).selectAll(`path`).each(function(e,t){let n=D(this.getAttribute(`transform`)??``);this.setAttribute(`transform`,`rotate(${options.map.climate.winds[t]} ${n[1]} ${n[2]})`)})}function W(e){let t=e.target,n=t.tagName===`path`?t:t.nextElementSibling;if(!n?.dataset.tier)return;let r=+n.dataset.tier;options.map.climate.winds[r]=(options.map.climate.winds[r]+45)%360,m.save();let i=D(n.getAttribute(`transform`)??``);n.setAttribute(`transform`,`rotate(${options.map.climate.winds[r]} ${i[1]} ${i[2]})`);let a=o(options.map.geography.coordinates.latN,options.map.geography.coordinates.latS,-30).map(e=>(90-e)/30|0);l(`wcAutoChange`).checked&&a.includes(r)&&B()}function G(){let e=[225,45,225,315,135,315],t=o(options.map.geography.coordinates.latN,options.map.geography.coordinates.latS,-30).map(e=>(90-e)/30|0),n=l(`wcAutoChange`).checked&&t.some(t=>options.map.climate.winds[t]!==e[t]);options.map.climate.winds=e,m.save(),U(),n&&B()}function K(e,t){options.map.geography.mapSize=e,options.map.geography.latitude=t,h.calculate(),m.save(),g.set(`mapSize`,e),g.set(`latitude`,t),z(),c(`wcAutoChange`)?.checked&&B()}var q={open:j};export{q as WorldConfigurator};
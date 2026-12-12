import{Cr as e,Dr as t,Er as n,Gt as r,Sr as i,_r as a,br as o,vr as s,wr as c,yr as l}from"./options-model-CueWZV0Q.js";import{t as u}from"./dialog-GHRgLD6j.js";import{s as d}from"./tooltips-DvZ2wGQx.js";import{_ as f,n as p,p as m,r as h}from"./index-Db2ruN-Q.js";import{n as g}from"./logger-mqc6L8RD.js";var _=i().int().min(0).optional(),v=i().min(0).max(1).optional(),y=t([i(),i()]),b=s(e({match:n(),replace:n()})).optional(),x=e({names:s(n()),mode:a([`chain`,`pick`]).optional(),length:y.optional()}),S=e({form:n().min(1),weight:_,position:a([`first`,`last`,`word`,`stem`]).optional(),short:n().optional(),class:n().optional(),hyphen:l().optional()}),C=e({match:n(),replace:n(),at:o(`join`).optional(),when:a([`long`,`foreign`]).optional(),chance:v,as:n().optional()}),w=e({classes:c(n(),n()).optional(),endings:c(n(),c(n(),n())).optional(),derive:e({stem:b,first:b}).optional()}),T=e({parts:n(),weight:_}),E=e({weight:_,female:v,templates:s(T).optional()}),D=e({id:n().regex(/^[\p{L}\p{N}-]+$/u),name:n().min(1),description:n().optional(),length:y,extends:n().optional(),places:x,waters:x.optional(),people:e({male:x.optional(),female:x.optional()}).optional(),rules:s(C).optional(),joining:s(n()).optional(),grammar:w.optional(),settled:v,caps:l().optional(),lexicon:c(n(),s(S)).optional(),patterns:c(n(),E).optional()});function O(e){return`[\n${e.map(e=>JSON.stringify(e)).join(`,
`)}\n]`}function k(e){let t=[],n=/^\s*[[{]/.test(e)?N(e):P(e,t);return t.length?F(t,n.length):n.length||d(p(h(`Cannot load a namesbase`),h(`Please check the data format`)),!1,`error`),n}function A(e,t){let n=[...t];return e.map(e=>{let t=n.includes(e.id)?r.uniqueId(e.name,n):e.id;return n.push(t),{...e,id:t}})}function j(e,t){let n=t?options.map.nameBases.filter(e=>r.isChanged(e)):options.map.nameBases,i=r.ids().filter(e=>!t||r.isBuiltIn(e));return[...n,...A(e,i)]}async function M(e){let t=e=>JSON.stringify(D.parse(e)),n=await Promise.all(e.map(({id:e})=>r.asShipped(e)));return e.filter((e,r)=>!n[r]||t(n[r])!==t(e))}function N(e){let t=f(e),{data:n=[]}=s(D).safeParse(Array.isArray(t)?t:[t]);return A(n,[])}function P(e,t){let n=[];return e.replace(/\r\n|\r/g,`
`).split(`
`).filter(Boolean).flatMap((e,i)=>{try{let[t,i,a,o,,s]=e.split(`|`);if(!t)throw Error(h(`Name is missing`));if(!s)throw Error(h(`Names are missing`));let c=r.uniqueId(t,n);return n.push(c),r.compose(c,t,[+i,+a],s.split(`,`),o)}catch(n){return t.push({id:i+1,line:e,error:n.message}),g.error(n),[]}})}function F(e,t){g.error(`Namesbase upload errors`,e);let n=e.map(({id:e,line:t,error:n})=>`<li style="padding:0.6em 0;border-top:1px solid #ddd;">
            <div>
              ${h(`Line {{number}}`,{number:e})}:
              <span style="color:#8b0000">${m(n)}.</span> ${h(`Data`)}:
            </div>
            <div style="margin-top:0.35em;font-family:var(--font-monospace,monospace);line-height:1.4;word-break:break-word;color:#333;">
              ${m(t)||`<i>${h(`empty line`)}</i>`}
            </div>
          </li>`).join(``);u.message({message:`<div>
        <p style="margin:0.75em;">
          <strong>${h(`File parsing error. Only {{added}} out of {{total}} namebases added.`,{added:t,total:t+e.length})}</strong>
          ${h(`Each namebase should be on its own line and follow the format: name|min|max|duplication|m|names. Parameters should be separated with the | character, and this character should not be used within the parameters. Another prohibited character is /. The most common issue is names and other parameters being on two separate lines.`)}
          <ul style="margin:0.5em;">
            <li><code>name</code>: ${h(`name of the base.`)}</li>
            <li><code>min</code>: ${h(`minimal recommended length of generated names. It should be a number.`)}</li>
            <li><code>max</code>: ${h(`maximal recommended length of generated names. It should be a number greater than minimal length.`)}</li>
            <li><code>duplication</code>: ${h(`characters that can be duplicated in generated names. For example lkd means names like “Kalla”, “Mikkor”, “Dalddur” are possible. This parameter can be empty.`)}</li>
            <li><code>m</code>: ${h(`unused parameter, populate with 0.`)}</li>
            <li><code>names</code>: ${h(`names data, separated with commas. It should contain at least 3 names to be valid.`)}</li>
          </ul>
        </p>
        <div>
          <ul style="margin:0;padding-left:1.5em;">
            ${n}
          </ul>
        </div>
      </div>`,title:h(`Parsing error`),width:`min(72vw, 68em)`,position:{my:`center center-4em`,at:`center`,of:`svg`},buttons:[{label:h(`Continue`)}]})}var I={format:O,parse:k,merge:j,withoutShipped:M};export{I as t};
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=864e5;function t(e,t,n){return new Date(Date.UTC(e,t-1,n))}function n(e){let[n,r,i]=e.split(`-`).map(Number);return t(n,r,i)}function r(e){return e.toISOString().slice(0,10)}function i(){let e=new Date;return t(e.getFullYear(),e.getMonth()+1,e.getDate())}function a(t,n){return new Date(t.getTime()+n*e)}function o(t,n){return Math.round((n.getTime()-t.getTime())/e)}function s(e){return e%4==0&&e%100!=0||e%400==0}function c(e,n){let r=e.getUTCMonth()+1,i=e.getUTCDate();return r===2&&i===29&&!s(n)&&(i=28),t(n,r,i)}function l(e,t){return t===1?e:c(e,e.getUTCFullYear()+t-1)}function u(e,t){return a(l(e,t+1),-1)}function d(e,t,n){let r=a(l(e,t),(n-1)*7);return{start:r,end:n<52?a(r,6):u(e,t)}}function f(e,t){if(t<e)return null;let n=t.getUTCFullYear()-e.getUTCFullYear()+1;t<l(e,n)&&--n;let r=o(l(e,n),t),i=Math.min(Math.floor(r/7)+1,52);return{year:n,week:i}}function p(e,t){let n=f(e,t);return n?(n.year-1)*52+n.week:0}function m(e){return t(e,1,1)}function ee(e){return t(e,12,31)}function h(e,t){let n=a(m(e),(t-1)*7);return{start:n,end:t<52?a(n,6):ee(e)}}function te(e,t){let{start:n,end:r}=h(e,t),i=o(n,r)+1;return Array.from({length:i},(e,t)=>a(n,t))}function g(e){let t=e.getUTCFullYear(),n=o(m(t),e);return{year:t,week:Math.min(Math.floor(n/7)+1,52)}}var _=`my-day`,ne=/^\d{4}-\d{2}-\d{2}$/,re=/^\d{4}-\d{1,2}$/,ie=/^(\d{1,3})-(\d{1,2})$/;function v(){return{birthday:null,days:{},weeks:{}}}function y(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function b(e){return typeof e==`string`?e:``}function x(e){let t=v();if(!y(e))return t;if(typeof e.birthday==`string`&&ne.test(e.birthday)&&(t.birthday=e.birthday),y(e.days))for(let[n,r]of Object.entries(e.days)){if(!ne.test(n)||!y(r))continue;let e=b(r.happened),i=b(r.grateful);(e||i)&&(t.days[n]={happened:e,grateful:i})}if(y(e.weeks)){let r=t.birthday?n(t.birthday):null;for(let[n,i]of Object.entries(e.weeks)){if(typeof i!=`string`||!i)continue;if(re.test(n)){S(t.weeks,n,i);continue}let e=n.match(ie);if(!e)continue;if(!r){t.weeks[n]=i;continue}let a=g(d(r,Number(e[1]),Number(e[2])).start);S(t.weeks,`${a.year}-${a.week}`,i)}}return t}function S(e,t,n){e[t]?e[t].split(` / `).includes(n)||(e[t]=`${e[t]} / ${n}`):e[t]=n}function ae(e,t=new Date){return JSON.stringify({app:_,version:2,exportedAt:t.toISOString(),data:x(e)},null,2)}function oe(e){let t;try{t=JSON.parse(e)}catch{return{ok:!1,error:`나의 하루 백업 파일이 아니에요.`}}if(!y(t)||t.app!==_)return{ok:!1,error:`나의 하루 백업 파일이 아니에요.`};if(typeof t.version!=`number`||t.version>2)return{ok:!1,error:`더 새로운 버전의 앱에서 만든 백업이에요. 앱을 업데이트한 뒤 불러와 주세요.`};let n=x(t.data);return n.birthday?{ok:!0,data:n,exportedAt:t.exportedAt}:{ok:!1,error:`백업 파일에 생일 정보가 없어서 불러올 수 없어요.`}}function se(e=new Date){let t=e=>String(e).padStart(2,`0`);return`나의하루-백업-${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}.json`}var C=`my-day:v1`,w=`my-day:last-backup`;function ce(){try{let e=localStorage.getItem(C);if(e)return x(JSON.parse(e))}catch{}return v()}var T=ce();function E(){try{return localStorage.setItem(C,JSON.stringify(T)),!0}catch{return!1}}async function le(){try{if(navigator.storage&&navigator.storage.persist)return await navigator.storage.persist()}catch{}return!1}function D(){return T.birthday}function ue(e){return T.birthday=e,E()}function O(e){return T.days[e]||{happened:``,grateful:``}}function de(e,t){let n=t.happened.trim(),r=t.grateful.trim();return n||r?T.days[e]={happened:n,grateful:r}:delete T.days[e],E()}function k(e,t){return`${e}-${t}`}function A(e,t){return T.weeks[k(e,t)]||``}function fe(e,t,n){let r=n.trim();return r?T.weeks[k(e,t)]=r:delete T.weeks[k(e,t)],E()}function j(){return structuredClone(T)}function M(){return{days:Object.keys(T.days).length,weeks:Object.keys(T.weeks).length}}function pe(e){let t=T;return T=x(e),E()?!0:(T=t,!1)}function me(e=new Date){try{localStorage.setItem(w,e.toISOString())}catch{}}function N(){try{let e=localStorage.getItem(w);return e?new Date(e):null}catch{return null}}var P=/^(\d+)\.\s?(.*)$/;function he(e,t){let n=e.lastIndexOf(`
`,t-1)+1,r=e.indexOf(`
`,t);return{start:n,end:r===-1?e.length:r}}function ge(e,t){if(t===0)return 0;let n=t-1,r=e.lastIndexOf(`
`,n-1)+1,i=e.slice(r,n).match(P);return i?Number(i[1]):0}function _e(e,t){let{start:n,end:r}=he(e,t),i=e.slice(n,r),a=e.slice(0,n),o=e.slice(r),s=i.match(P);if(s){let i=Number(s[1]);if(s[2].trim()===``&&t===r)return{value:a+o,cursor:n};let c=`\n${i+1}. `;return{value:e.slice(0,t)+c+e.slice(t),cursor:t+c.length}}if(i.trim()===``)return{value:e.slice(0,t)+`
`+e.slice(t),cursor:t+1};let c=ge(e,n)+1,l=`${c}. `,u=t-n,d=i.slice(0,u),f=i.slice(u),p=`\n${c+1}. `;return{value:a+l+d+p+f+o,cursor:n+l.length+d.length+p.length}}function F(e){return e.split(`
`).filter(e=>{let t=e.match(P);return!t||t[2].trim()!==``}).join(`
`).trim()}var ve=/^\d{4}-\d{2}-\d{2}$/,ye=/^\d{4}-\d{1,2}$/;function be(e){let t=new Set;for(let[r,i]of Object.entries(e?.days??{})){if(!ve.test(r)||!i?.happened&&!i?.grateful)continue;let e=g(n(r));t.add(`${e.year}-${e.week}`)}for(let[n,r]of Object.entries(e?.weeks??{}))ye.test(n)&&r&&t.add(n);return t}function xe(e){let t=e.split(`/`).filter(Boolean);if(t.length===0)return null;if(t[0]===`setup`)return`/settings`;if(t[0]===`week`&&t[1])return`/year/${t[1]}`;if(t[0]===`day`&&/^\d{4}-\d{2}-\d{2}$/.test(t[1]||``)){let e=g(n(t[1]));return`/week/${e.year}/${e.week}`}return`/`}function I(e){let t=[e],n=e;for(;(n=xe(n))!==null;)t.unshift(n);return t}var L=`저장하지 못했어요. 휴대폰 저장 공간을 확인해 주세요.`,Se=30,R=document.getElementById(`app`),Ce=[`일`,`월`,`화`,`수`,`목`,`금`,`토`],z=[`하루는 길고, 한 주는 짧아요.<br>오늘도 한 칸을 채워요.`,`지나온 칸은 사라진 시간이 아니라<br>내가 채운 시간이에요.`,`평범한 하루도<br>다시 오지 않는 하루예요.`,`오늘 고마웠던 일 하나,<br>그걸로 충분해요.`];function B(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function V(e){return`${e.getUTCMonth()+1}월 ${e.getUTCDate()}일`}function we(e){return`${e.getUTCFullYear()}. ${e.getUTCMonth()+1}. ${e.getUTCDate()}.`}function H(e){return Ce[e.getUTCDay()]}function U(e){return z[e%z.length]}function W(){return location.hash.replace(/^#/,``)||`/`}function G(e){let t=W();if(e===t)return Q();if(!D())return history.replaceState({depth:0},``,`#${e}`),Q();let n=I(t),r=n.length-1,i=history.state?.depth===r,a=n.indexOf(e);if(i&&a!==-1){history.go(a-r);return}let o=I(e);if(i&&o.length===n.length+1&&o[r]===t)return q(),history.pushState({depth:r+1},``,`#${e}`),Q();K(e),Q()}function K(e){let t=I(e);history.replaceState({depth:0,base:!0},``,`#${t[0]}`),t.length>1&&q(),t.slice(1).forEach((e,t)=>history.pushState({depth:t+1},``,`#${e}`))}function q(){history.state?.base&&W()===`/`&&history.pushState({depth:0},``,`#/`)}for(let e of[`click`,`touchend`,`keydown`])window.addEventListener(e,()=>{D()&&q()},!0);var J;function Y(e,t=1800){let n=document.getElementById(`toast`);n.textContent=e,n.hidden=!1,clearTimeout(J),J=setTimeout(()=>{n.hidden=!0},t)}function X(){return n(D())}function Te(){let e=D()||``;R.innerHTML=`
    ${e?`<button class="back" data-go="/settings">← 설정</button>`:``}
    <h1 class="title">나의 하루</h1>
    <p class="setup-intro">
      네모 한 칸이 일주일이에요.<br>
      한 해는 1월 1일부터<br>
      52칸으로 채워져요.
    </p>
    <label class="field-label" for="bday">생일</label>
    <input id="bday" class="date-input" type="date" value="${B(e)}" max="${r(i())}" />
    <p id="err" class="error" hidden></p>
    <button id="start" class="primary">${e?`저장하기`:`시작하기`}</button>
    ${e?``:`
      <p class="restore-hint">예전에 쓰던 기록이 있나요?</p>
      <button id="import" class="secondary">백업 불러오기</button>
      <input id="file" type="file" accept=".json,application/json" hidden />
    `}
  `;let t=R.querySelector(`#bday`),a=R.querySelector(`#err`);e||Oe(a),t.addEventListener(`input`,()=>{a.hidden=!0}),R.querySelector(`#start`).addEventListener(`click`,()=>{let e=t.value;e?n(e)>i()?(a.textContent=`오늘보다 뒤의 날짜는 고를 수 없어요.`,a.hidden=!1):ue(e)?(le(),G(`/`)):Y(L):(a.textContent=`생일을 골라 주세요.`,a.hidden=!1)})}function Z(e){if(!e)return`아직 백업한 적이 없어요`;let t=Math.floor((Date.now()-e.getTime())/864e5);return t<=0?`마지막 백업: 오늘`:`마지막 백업: ${t}일 전`}function Ee(){let e=ae(j()),t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=se(),document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),me()}function De(){let{days:e,weeks:t}=M();R.innerHTML=`
    <button class="back" data-go="/">← 나의 해</button>
    <h1 class="title">설정</h1>
    <p class="sub">&nbsp;</p>

    <section class="panel">
      <h2 class="panel-title">생일</h2>
      <p class="panel-text">${we(X())}</p>
      <button class="secondary" data-go="/setup">생일 바꾸기</button>
    </section>

    <section class="panel">
      <h2 class="panel-title">기록 지키기</h2>
      <p class="panel-text">
        지금까지 하루 기록 ${e}개, 기억할 일 ${t}개를 남겼어요.<br>
        <span id="last-backup">${Z(N())}</span>
      </p>
      <p class="panel-note">
        기록은 이 휴대폰 안에만 있어요. 휴대폰을 바꾸거나 잃어버려도 되살릴 수 있도록,
        가끔 백업해서 구글 드라이브나 메일 같은 안전한 곳에 보관해 주세요.
      </p>
      <button id="export" class="secondary">백업하기</button>
      <button id="import" class="secondary">백업 불러오기</button>
      <input id="file" type="file" accept=".json,application/json" hidden />
      <p id="err" class="error" hidden></p>
    </section>
  `;let n=R.querySelector(`#err`);R.querySelector(`#export`).addEventListener(`click`,()=>{Ee(),R.querySelector(`#last-backup`).textContent=Z(N()),Y(`백업했어요`)}),Oe(n)}function Oe(e){let t=R.querySelector(`#file`);R.querySelector(`#import`).addEventListener(`click`,()=>{e.hidden=!0,t.value=``,t.click()}),t.addEventListener(`change`,async()=>{let n=t.files[0];if(!n)return;let r=oe(await n.text());if(!r.ok){e.textContent=r.error,e.hidden=!1;return}let i=Object.keys(r.data.days).length,a=D()||M().days>0?`백업에 하루 기록 ${i}개가 있어요.\n불러오면 지금 이 휴대폰의 기록이 백업 내용으로 바뀌어요. 계속할까요?`:`백업에 하루 기록 ${i}개가 있어요. 불러올까요?`;confirm(a)&&(pe(r.data)?(le(),Y(`기록을 되살렸어요`),G(`/`)):Y(L))})}function ke(){let{days:e}=M();if(e<7)return``;let t=N();return t&&Date.now()-t.getTime()<Se*864e5?``:`<button class="reminder" data-go="/settings">
    소중한 기록이 ${e}개 쌓였어요. 지금 백업해 둘까요?
  </button>`}function Ae(){let e=X(),t=i(),n=e.getUTCFullYear(),r=t.getUTCFullYear(),a=p(e,t),o=``;for(let e=r;e>=n;e--)o+=`<button class="${e===r?`year-card now`:`year-card`}" data-go="/year/${e}">
      <span class="n">${e}년</span>
      <span class="y">${(e===r?`올해`:e===n?`태어난 해`:``)||`&nbsp;`}</span>
    </button>`;R.innerHTML=`
    <div class="top-row">
      <span></span>
      <button class="icon-btn" data-go="/settings">설정</button>
    </div>
    <h1 class="title">나의 해</h1>
    <p class="sub">지금까지 ${a.toLocaleString()}주를 살아왔어요</p>
    ${ke()}
    <div class="year-grid">${o}</div>
    <p class="quote">${U(a)}</p>
  `}function je(e,t,n){return h(e,t).end<n}function Me(e){let t=X(),n=g(i());if(!(e>=t.getUTCFullYear()&&e<=n.year))return G(`/`);let r=be(j()),a=``,o=0;for(let i=1;i<=52;i++){let s=je(e,i,t),c=e===n.year&&i===n.week,l=!s&&(e<n.year||i<n.week);(l||c)&&o++;let u=s?`week-cell before`:c?`week-cell now`:l?r.has(`${e}-${i}`)?`week-cell`:`week-cell empty`:`week-cell future`,d=A(e,i)?`<span class="star">★</span>`:``,f=l||c?`data-go="/week/${e}/${i}"`:`disabled`;a+=`<button class="${u}" ${f}>${i}${d}</button>`}R.innerHTML=`
    <button class="back" data-go="/">← 나의 해</button>
    <h1 class="title">${e}년</h1>
    <p class="sub">${e===n.year?`올해 ${n.week}번째 주를 살고 있어요`:o===52?`52주를 모두 살아냈어요`:`이 해에 태어나 ${o}주를 살았어요`}</p>
    <div class="week-grid">${a}</div>
    <div class="legend">
      <span><span class="sw" style="background:var(--lived)"></span>기록한 주</span>
      <span><span class="sw" style="background:var(--lived-empty)"></span>안 쓴 주</span>
      <span><span class="sw" style="background:var(--now)"></span>이번 주</span>
      <span>★ 기억할 일</span>
    </div>
    <p class="quote">${U(e)}</p>
  `}function Ne(e,t){let n=X(),a=i(),o=g(a);if(!(t>=1&&t<=52&&e>=n.getUTCFullYear()&&(e<o.year||e===o.year&&t<=o.week)&&!je(e,t,n)))return G(`/`);let{start:s,end:c}=h(e,t),l=``;for(let i of te(e,t)){let e=r(i),t=O(e),o=Pe(t.happened||t.grateful),s=i>a,c=i<n,u=e===r(a),d=s||c,f=[`day-row`,u&&`today`,d&&`future`].filter(Boolean).join(` `),p=o?B(o):c?`태어나기 전`:s?`아직 오지 않은 날`:`+ 기록하기`;l+=`<button class="${f}" ${d?`disabled`:`data-go="/day/${e}"`}>
      <span class="wd">${H(i)}</span>
      <span class="date">${i.getUTCMonth()+1}/${i.getUTCDate()}</span>
      <span class="text ${o?``:`empty`}">${p}</span>
      ${t.grateful?`<span class="heart">♥</span>`:``}
    </button>`}R.innerHTML=`
    <button class="back" data-go="/year/${e}">← ${e}년</button>
    <h1 class="title">${t}번째 주</h1>
    <p class="sub">${V(s)} ~ ${V(c)}</p>
    <div class="memory">
      <label for="mem">★ 이번 주 기억할 일</label>
      <input id="mem" maxlength="60" placeholder="이번 주를 한 줄로 남겨 보세요" value="${B(A(e,t))}" />
    </div>
    <div>${l}</div>
  `;let u=R.querySelector(`#mem`);u.addEventListener(`change`,()=>{Y(fe(e,t,u.value)?`기억해 둘게요`:L)})}function Pe(e){return e.split(`
`).map(e=>e.replace(/^\d+\.\s?/,``).trim()).filter(Boolean).join(` · `)}function Fe(e){let t=()=>{e.style.height=`auto`,e.style.height=`${e.scrollHeight+2}px`};e.addEventListener(`input`,t),t(),e.addEventListener(`beforeinput`,n=>{if(n.isComposing||n.inputType!==`insertLineBreak`&&n.inputType!==`insertParagraph`||e.selectionStart!==e.selectionEnd)return;n.preventDefault();let r=_e(e.value,e.selectionStart);e.value=r.value,e.setSelectionRange(r.cursor,r.cursor),t()})}function Ie(e){let t=X(),r=n(e);if(r<t||r>i())return G(`/`);let a=g(r),o=O(e);R.innerHTML=`
    <button class="back" data-go="/week/${a.year}/${a.week}">← ${a.week}번째 주</button>
    <h1 class="title">${V(r)} ${H(r)}요일</h1>
    <p class="sub">${a.year}년 · ${a.week}번째 주</p>
    <label class="field-label" for="happened">✎ 있었던 일</label>
    <textarea id="happened" class="field" placeholder="오늘은 어떤 하루였나요?">${B(o.happened)}</textarea>
    <label class="field-label" for="grateful">♥ 감사한 일</label>
    <textarea id="grateful" class="field" placeholder="작은 것이라도 괜찮아요">${B(o.grateful)}</textarea>
    <p class="field-hint">줄을 바꾸면 1. 2. 3. 번호가 붙어요</p>
    <button id="keep" class="primary">오늘을 간직하기</button>
  `;let s=R.querySelector(`#happened`),c=R.querySelector(`#grateful`);Fe(s),Fe(c),R.querySelector(`#keep`).addEventListener(`click`,()=>{de(e,{happened:F(s.value),grateful:F(c.value)})?(Y(`간직했어요`),G(`/week/${a.year}/${a.week}`)):Y(L)})}function Q(){let e=W();if(!D()&&e!==`/setup`)return G(`/setup`);let t=e.split(`/`).filter(Boolean);return window.scrollTo(0,0),t[0]===`setup`?Te():t[0]===`settings`?De():t[0]===`year`?Me(Number(t[1])):t[0]===`week`?Ne(Number(t[1]),Number(t[2])):t[0]===`day`&&/^\d{4}-\d{2}-\d{2}$/.test(t[1]||``)?Ie(t[1]):Ae()}R.addEventListener(`click`,e=>{let t=e.target.closest(`[data-go]`);t&&G(t.dataset.go)}),window.addEventListener(`popstate`,()=>{Q(),history.state?.base&&W()===`/`&&Y(`한 번 더 누르면 나의 하루가 닫혀요`,2500)});var $=W();D()&&history.state?.depth!==I($).length-1&&K($),Q(),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{});
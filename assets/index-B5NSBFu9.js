(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=864e5;function t(e,t,n){return new Date(Date.UTC(e,t-1,n))}function n(e){let[n,r,i]=e.split(`-`).map(Number);return t(n,r,i)}function r(e){return e.toISOString().slice(0,10)}function i(){let e=new Date;return t(e.getFullYear(),e.getMonth()+1,e.getDate())}function a(t,n){return new Date(t.getTime()+n*e)}function o(t,n){return Math.round((n.getTime()-t.getTime())/e)}function s(e){return e%4==0&&e%100!=0||e%400==0}function c(e,n){let r=e.getUTCMonth()+1,i=e.getUTCDate();return r===2&&i===29&&!s(n)&&(i=28),t(n,r,i)}function l(e,t){return t===1?e:c(e,e.getUTCFullYear()+t-1)}function u(e,t){return a(l(e,t+1),-1)}function d(e,t,n){let r=a(l(e,t),(n-1)*7);return{start:r,end:n<52?a(r,6):u(e,t)}}function f(e,t){if(t<e)return null;let n=t.getUTCFullYear()-e.getUTCFullYear()+1;t<l(e,n)&&--n;let r=o(l(e,n),t),i=Math.min(Math.floor(r/7)+1,52);return{year:n,week:i}}function p(e,t){let n=f(e,t);return n?(n.year-1)*52+n.week:0}function m(e){return t(e,1,1)}function h(e){return t(e,12,31)}function g(e){return(7-m(e).getUTCDay())%7+1}function _(e){let t=s(e)?366:365;return 1+Math.ceil((t-g(e))/7)}function v(e,t){let n=g(e);if(t===1)return{start:m(e),end:a(m(e),n-1)};let r=a(m(e),n+(t-2)*7),i=a(r,6),o=h(e);return{start:r,end:i<o?i:o}}function y(e,t){let{start:n,end:r}=v(e,t),i=o(n,r)+1;return Array.from({length:i},(e,t)=>a(n,t))}function b(e){let t=e.getUTCFullYear(),n=o(m(t),e),r=g(t);return{year:t,week:n<r?1:2+Math.floor((n-r)/7)}}var x=`my-day`,S=/^\d{4}-\d{2}-\d{2}$/,C=/^\d{4}-\d{1,2}$/,ee=/^(\d{1,3})-(\d{1,2})$/;function w(){return{birthday:null,days:{},weeks:{}}}function T(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function te(e){return typeof e==`string`?e:``}function E(e){let t=w();if(!T(e))return t;if(typeof e.birthday==`string`&&S.test(e.birthday)&&(t.birthday=e.birthday),T(e.days))for(let[n,r]of Object.entries(e.days)){if(!S.test(n)||!T(r))continue;let e=te(r.happened),i=te(r.grateful);(e||i)&&(t.days[n]={happened:e,grateful:i})}if(T(e.weeks)){let r=t.birthday?n(t.birthday):null;for(let[n,i]of Object.entries(e.weeks)){if(typeof i!=`string`||!i)continue;if(C.test(n)){ne(t.weeks,n,i);continue}let e=n.match(ee);if(!e)continue;if(!r){t.weeks[n]=i;continue}let a=b(d(r,Number(e[1]),Number(e[2])).start);ne(t.weeks,`${a.year}-${a.week}`,i)}}return t}function ne(e,t,n){e[t]?e[t].split(` / `).includes(n)||(e[t]=`${e[t]} / ${n}`):e[t]=n}var re=/^data:image\/[a-z+.-]+;base64,/;function ie(e){let t={};if(!T(e))return t;for(let[n,r]of Object.entries(e)){if(!C.test(n)||!T(r)||typeof r.full!=`string`||!re.test(r.full))continue;let e=typeof r.thumb==`string`&&re.test(r.thumb)?r.thumb:r.full;t[n]={full:r.full,thumb:e}}return t}function ae(e,t=new Date,n={}){return JSON.stringify({app:x,version:3,exportedAt:t.toISOString(),data:E(e),photos:ie(n)})}function oe(e){let t;try{t=JSON.parse(e)}catch{return{ok:!1,error:`나의 하루 백업 파일이 아니에요.`}}if(!T(t)||t.app!==x)return{ok:!1,error:`나의 하루 백업 파일이 아니에요.`};if(typeof t.version!=`number`||t.version>3)return{ok:!1,error:`더 새로운 버전의 앱에서 만든 백업이에요. 앱을 업데이트한 뒤 불러와 주세요.`};let n=E(t.data);return n.birthday?{ok:!0,data:n,photos:ie(t.photos),exportedAt:t.exportedAt}:{ok:!1,error:`백업 파일에 생일 정보가 없어서 불러올 수 없어요.`}}function D(e=new Date){let t=e=>String(e).padStart(2,`0`);return`나의하루-백업-${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}.json`}var se=`my-day:v1`,ce=`my-day:last-backup`;function O(){try{let e=localStorage.getItem(se);if(e)return E(JSON.parse(e))}catch{}return w()}var k=O(),le=null;function A(){try{return localStorage.setItem(se,JSON.stringify(k)),le?.(),!0}catch{return!1}}async function j(){try{if(navigator.storage&&navigator.storage.persist)return await navigator.storage.persist()}catch{}return!1}function M(){return k.birthday}function ue(e){return k.birthday=e,A()}function de(e){return k.days[e]||{happened:``,grateful:``}}function fe(e,t){let n=t.happened.trim(),r=t.grateful.trim();return n||r?k.days[e]={happened:n,grateful:r}:delete k.days[e],A()}function N(e,t){return`${e}-${t}`}function pe(e,t){return k.weeks[N(e,t)]||``}function me(e,t,n){let r=n.trim();return r?k.weeks[N(e,t)]=r:delete k.weeks[N(e,t)],A()}function P(){return structuredClone(k)}function he(){return{days:Object.keys(k.days).length,weeks:Object.keys(k.weeks).length}}function ge(e){let t=k;return k=E(e),A()?!0:(k=t,!1)}function _e(e=new Date){try{localStorage.setItem(ce,e.toISOString())}catch{}}function ve(){try{let e=localStorage.getItem(ce);return e?new Date(e):null}catch{return null}}function ye(e){let t=e.split(`/`).filter(Boolean);if(t.length===0)return null;if(t[0]===`setup`)return`/settings`;if(t[0]===`year`&&t[1])return`/years`;if(t[0]===`week`&&t[1])return`/year/${t[1]}`;if(t[0]===`day`&&/^\d{4}-\d{2}-\d{2}$/.test(t[1]||``)){let e=b(n(t[1]));return`/week/${e.year}/${e.week}`}return`/`}function be(e){let t=[e],n=e;for(;(n=ye(n))!==null;)t.unshift(n);return t}function xe(e,t){return e===`/gratitude`?t.startsWith(`/day/`):e===`/`&&(t.startsWith(`/day/`)||t.startsWith(`/week/`)||t.startsWith(`/year/`))}function Se(e,t){if(e&&e.length){let n=e.length-1,r=e.indexOf(t);if(r!==-1&&r<n)return{kind:`back`,steps:n-r};if(ye(t)===e[n]||xe(e[n],t))return{kind:`push`,chain:[...e,t]}}return{kind:`rebuild`,chain:be(t)}}function Ce(e){let t=e.split(`/`).filter(Boolean);return t.length===0?`오늘`:t[0]===`years`?`나의 해`:t[0]===`settings`?`설정`:t[0]===`gratitude`?`감사한 일`:t[0]===`year`?`${t[1]}년`:t[0]===`week`?`${t[2]}번째 주`:`오늘`}var we=`평범한 하루도
다시 오지 않는
하루예요.(오늘 고마웠던 일
하나,
그걸로 충분해요.(하루는 길고,
한 주는 짧아요.(지나온 칸은
내가 채운
시간이에요.(작은 기쁨도
적어 두면
오래 남아요.(잘하지 않아도
괜찮아요.
오늘을 살았으니까요.(오늘의 나에게
수고했다고
말해 주세요.(천천히 가도
괜찮아요.
한 칸씩이면 돼요.(고마운 마음은
쓸수록
커져요.(아무 일 없던 날도
소중한 하루예요.(오늘 웃었던
순간 하나를
떠올려 봐요.(기억은 흐려져도
기록은
남아요.(따뜻한 말 한마디가
하루를 바꿔요.(오늘도 여기까지
잘 왔어요.(바쁜 하루 속에도
쉼표 하나를
남겨 봐요.(당연한 것들이
사실은
선물이에요.(오늘의 작은 일이
내일의
추억이 돼요.(마음이 무거운 날엔
한 줄만
써도 돼요.(지금 이 순간도
나의 한 칸이에요.(좋은 하루는
찾아내는
거예요.(오늘 만난 사람에게
고마웠던 점은요?(햇살 한 줌도
고마운
하루예요.(어제보다
조금 더
나를 아껴 줘요.(오늘을 적는 건
나를 아끼는
일이에요.(쉬어 가는 날도
꼭 필요한
하루예요.(한 주를 돌아보면
고마운 일이
꼭 있어요.(나의 이야기는
오늘도
이어지고 있어요.(소소한 하루가
모여
인생이 돼요.(오늘 하루,
나에게
다정했나요?(내일의 내가
오늘을
고마워할 거예요.`.split(`(`),Te=864e5;function Ee(e){return we[Math.round(e.getTime()/Te)%we.length]}var De=1500,Oe=400;function ke(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Ae({dateText:e,quote:t}){let n=document.createElement(`div`);n.className=`splash`,n.setAttribute(`aria-hidden`,`true`),n.innerHTML=`
    <div class="splash-body">
      <p class="splash-date">${ke(e)}</p>
      <p class="splash-quote">${t.split(`
`).map(ke).join(`<br>`)}</p>
    </div>
    <div class="splash-foot">
      <span class="splash-icon"><i></i><i></i><i></i><i></i><i></i><i class="n"></i><i class="f"></i><i class="f"></i><i class="f"></i></span>
      <span class="splash-name">나의 하루</span>
    </div>`;let r=!1,i=()=>{r||(r=!0,n.classList.add(`out`),setTimeout(()=>n.remove(),Oe))};n.addEventListener(`click`,i),document.body.appendChild(n),setTimeout(i,De)}var F=1080,je=.08,Me=.9,I=(e,t,n)=>Math.min(n,Math.max(t,e));function Ne(e,t,n){return Math.max(n/e,n/t)}function Pe(e,t,n){let r=Ne(e,t,n);return{scale:r,x:(n-e*r)/2,y:(n-t*r)/2}}function Fe(e,t,n,r){let i=Ne(t,n,r),a=I(e.scale,i,i*5);return{scale:a,x:I(e.x,r-t*a,0),y:I(e.y,r-n*a,0)}}function Ie(e,t,n,r,i,a){return Fe({...e,x:e.x+t,y:e.y+n},r,i,a)}function Le(e,t,n,r,i,a,o){let s=Ne(i,a,o),c=I(e.scale*t,s,s*5),l=c/e.scale;return Fe({scale:c,x:n-(n-e.x)*l,y:r-(r-e.y)*l},i,a,o)}function Re(e,t){return{sx:-e.x/e.scale+0,sy:-e.y/e.scale+0,size:t/e.scale}}function ze(e,t,n,r){let i=Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),a=Math.hypot(r.x-n.x,r.y-n.y),o=Math.atan2(t.y-e.y,t.x-e.x),s=Math.atan2(r.y-n.y,r.x-n.x)-o;s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI);let c=(n.x+r.x)/2,l=(n.y+r.y)/2;return{scale:a/i,rotate:s,dx:c-(e.x+t.x)/2,dy:l-(e.y+t.y)/2,cx:c,cy:l}}function Be(e){return{...e,size:I(e.size,je,Me),x:I(e.x,0,1),y:I(e.y,0,1)}}function Ve(e,t,n,r){let i=Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),a=Math.hypot(n.x-e.x,n.y-e.y),o=Math.atan2(t.y-e.y,t.x-e.x),s=Math.atan2(n.y-e.y,n.x-e.x);return{size:I(r.size*(a/i),je,Me),rot:r.rot+(s-o)}}var L=`stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`,R=e=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${e}</svg>`,He={heart:R(`<path ${L} fill="#E8735A" d="M50 86C21 65 9 48 9 32 9 19 19 10 31 10c9 0 15 5 19 12 4-7 10-12 19-12 12 0 22 9 22 22 0 16-12 33-41 54Z"/><path fill="#fff" opacity=".5" d="M27 22c-6 1-10 6-10 12 0 2 3 2 3 0 0-4 3-8 7-9 2 0 2-3 0-3Z"/>`),star:R(`<path ${L} fill="#FAC775" d="M50 8l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3Z"/><path fill="#EF9F27" opacity=".45" d="M50 62l-17 10 4-19 13 9Z"/>`),sun:R(`<g ${L} fill="#FAC775">${[0,45,90,135,180,225,270,315].map(e=>`<rect x="46" y="4" width="8" height="18" rx="4" transform="rotate(${e} 50 50)"/>`).join(``)}</g><circle ${L} cx="50" cy="50" r="24" fill="#EF9F27"/><circle cx="42" cy="47" r="2.6" fill="#412402"/><circle cx="58" cy="47" r="2.6" fill="#412402"/><path d="M43 56q7 6 14 0" stroke="#412402" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),cloud:R(`<path ${L} fill="#F4F8FC" d="M27 74c-11 0-19-8-19-18 0-9 7-17 16-18 2-13 13-22 26-22 12 0 22 8 25 19 9 1 17 9 17 19 0 11-9 20-20 20Z"/><path d="M27 74h45c11 0 20-9 20-20" stroke="#9EC9E8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`),flower:R(`<g ${L} fill="#F4A6B8">${[0,72,144,216,288].map(e=>`<ellipse cx="50" cy="27" rx="15" ry="20" transform="rotate(${e} 50 50)"/>`).join(``)}</g><g fill="#F4A6B8">${[0,72,144,216,288].map(e=>`<ellipse cx="50" cy="27" rx="15" ry="20" transform="rotate(${e} 50 50)"/>`).join(``)}</g><circle cx="50" cy="50" r="12" fill="#FAC775"/>`),sparkle:R(`<path ${L} fill="#FAC775" d="M42 10q4 26 28 32-24 6-28 32-4-26-28-32 24-6 28-32Z"/><path ${L} fill="#F0997B" d="M76 56q2 12 13 15-11 3-13 15-2-12-13-15 11-3 13-15Z"/>`),ribbon:R(`<g ${L} fill="#E8735A"><path d="M50 50L14 28c-6-3-11 1-10 8l3 26c1 6 6 8 11 5Z"/><path d="M50 50l36-22c6-3 11 1 10 8l-3 26c-1 6-6 8-11 5Z"/><path d="M44 54l-12 34 11-4 6 9 5-37Z"/><path d="M56 54l12 34-11-4-6 9-5-37Z"/></g><rect x="40" y="40" width="20" height="20" rx="7" fill="#D85A30" stroke="#fff" stroke-width="3"/>`),coffee:R(`<path ${L} fill="#FDF8F0" d="M18 40h52v26c0 13-10 22-22 22h-8c-12 0-22-9-22-22Z"/><path d="M70 46h6c7 0 12 5 12 11s-5 11-12 11h-7" stroke="#fff" stroke-width="14" fill="none"/><path d="M70 46h6c7 0 12 5 12 11s-5 11-12 11h-7" stroke="#854F0B" stroke-width="6" fill="none"/><path d="M18 40h52v26c0 13-10 22-22 22h-8c-12 0-22-9-22-22Z" fill="none" stroke="#854F0B" stroke-width="5" stroke-linejoin="round"/><path d="M24 46h40" stroke="#B5763A" stroke-width="7" stroke-linecap="round"/><path d="M34 30q-5-6 0-12M48 30q-5-6 0-12" stroke="#BA7517" stroke-width="4" fill="none" stroke-linecap="round"/>`),clover:R(`<g ${L} fill="#8CC084">${[0,90,180,270].map(e=>`<path d="M50 50C38 40 30 26 38 18s16 2 12 12c-4-10 4-20 12-12s0 22-12 32Z" transform="rotate(${e} 50 50)"/>`).join(``)}</g><path d="M50 50q8 22 22 34" stroke="#5E9A57" stroke-width="5" fill="none" stroke-linecap="round"/>`),moon:R(`<path ${L} fill="#FAC775" d="M64 12C46 16 34 32 34 50s12 34 30 38c-4 2-9 2-14 2-22 0-40-18-40-40S28 10 50 10c5 0 10 0 14 2Z"/><circle cx="74" cy="30" r="4" fill="#FAC775" stroke="#fff" stroke-width="3"/><circle cx="82" cy="58" r="3" fill="#FAC775" stroke="#fff" stroke-width="3"/>`)},Ue=[...Object.entries(He).map(([e,t])=>({id:e,kind:`svg`,value:t})),{id:`w-thanks`,kind:`word`,value:`고마워`,bg:`#FFFFFF`,fg:`#D85A30`},{id:`w-best`,kind:`word`,value:`최고의 한 주`,bg:`#D85A30`,fg:`#FFFFFF`},{id:`w-welldone`,kind:`word`,value:`수고했어`,bg:`#FAC775`,fg:`#412402`},{id:`w-happy`,kind:`word`,value:`행복`,bg:`#F4A6B8`,fg:`#FFFFFF`},{id:`w-grateful`,kind:`word`,value:`오늘도 감사`,bg:`#FDF8F0`,fg:`#854F0B`}],We=`😊.🥰.😆.🥹.😎.😴.❤️.🧡.💛.🤍.✨.🎉.🌸.🌷.🌻.🍀.☀️.🌙.⭐.🌈.☕.🍰.🍜.🎂.🎁.📚.✈️.🏖️.🐶.🐱`.split(`.`);function Ge(e){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`}var Ke=1080;function qe(e,t,n){if(e<=n&&t<=n)return{width:e,height:t};let r=n/Math.max(e,t);return{width:Math.max(1,Math.round(e*r)),height:Math.max(1,Math.round(t*r))}}function Je(e,t){let n=Math.min(e,t);return{sx:Math.floor((e-n)/2),sy:Math.floor((t-n)/2),size:n}}var Ye=`my-day-photos`,Xe=`photos`,z;function Ze(){return z||(z=new Promise((e,t)=>{let n=indexedDB.open(Ye,1);n.onupgradeneeded=()=>n.result.createObjectStore(Xe),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),z.catch(()=>{z=null})),z}async function B(e,t){let n=await Ze();return new Promise((r,i)=>{let a=n.transaction(Xe,e),o=a.objectStore(Xe),s,c=t(o);c&&(c.onsuccess=()=>{s=c.result}),a.oncomplete=()=>r(s),a.onerror=()=>i(a.error),a.onabort=()=>i(a.error)})}var Qe=null;function $e(e){return Qe?.(),e}function et(e){return B(`readonly`,t=>t.get(e))}function tt(e,t){return B(`readwrite`,n=>n.put(t,e)).then($e)}function nt(e){return B(`readwrite`,t=>t.delete(e)).then($e)}async function rt(){return B(`readonly`,e=>e.count())}async function it(e){let t={};return await B(`readonly`,n=>{let r=n.openCursor(e);r.onsuccess=()=>{let e=r.result;e&&(t[e.key]=e.value,e.continue())}}),t}function at(e){return it(IDBKeyRange.bound(`${e}-`,`${e}-￿`))}function ot(){return it()}function st(e){return B(`readwrite`,t=>{t.clear();for(let[n,r]of Object.entries(e))t.put(r,n)}).then($e)}async function ct(e){let t=await createImageBitmap(e,{imageOrientation:`from-image`}),n=qe(t.width,t.height,Ke),r;try{r=lt(t,0,0,t.width,t.height,n.width,n.height)}finally{t.close()}let i=Je(n.width,n.height),a=Math.min(320,i.size),o=lt(r,i.sx,i.sy,i.size,i.size,a,a),[s,c]=await Promise.all([ut(r,.8),ut(o,.8)]);return{full:s,thumb:c}}function lt(e,t,n,r,i,a,o){let s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);return c.fillStyle=`#FDF8F0`,c.fillRect(0,0,a,o),c.imageSmoothingQuality=`high`,c.drawImage(e,t,n,r,i,0,0,a,o),s}async function ut(e,t){let n=e.toDataURL(`image/jpeg`,t);if(!n.startsWith(`data:image/jpeg`))throw Error(`사진을 만들지 못했어요`);return ht(n)}var dt=2400;async function ft(e){let t=await createImageBitmap(e,{imageOrientation:`from-image`}),n=qe(t.width,t.height,dt);if(n.width===t.width&&n.height===t.height)return t;let r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`);return i.imageSmoothingQuality=`high`,i.drawImage(t,0,0,n.width,n.height),t.close(),r}async function pt(e){let t=Math.min(320,e.width),n=lt(e,0,0,e.width,e.height,t,t),[r,i]=await Promise.all([ut(e,.85),ut(n,.8)]);return{full:r,thumb:i}}function mt(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=()=>n(r.error),r.readAsDataURL(e)})}async function ht(e){return(await fetch(e)).blob()}var gt=`'Pretendard', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif`,_t=`'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif`,vt=`#FDF8F0`,yt=.82,V={font:.34,height:.56,padX:.2},H=null,bt=!1;function xt(){if(bt)return bt=!1,H||St(),!0;if(!H)return!1;let e=H;return e.hasStickers()&&!confirm(`꾸민 것을 버릴까요?`)?(history.pushState(e.entryState,``,e.hash),!0):(e.close(),e.onCancel(),location.hash===e.hash)}function St(){return history.state?.editor?(bt=!0,history.back(),!0):!1}function Ct(e,{onDone:t,onCancel:n,onError:r}){H&&H.close();let i=location.hash,a={...history.state||{},editor:!0};history.pushState(a,``,i);let o=document.createElement(`div`);o.className=`editor`,o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-label`,`사진 꾸미기`),o.innerHTML=`
    <div class="ed-top">
      <button class="ed-btn" data-ed="left">취소</button>
      <span class="ed-title">자르기</span>
      <button class="ed-btn ed-go" data-ed="right" disabled>다음</button>
    </div>
    <div class="ed-frame">
      <canvas class="ed-canvas"></canvas>
      <div class="ed-layer"></div>
      <div class="ed-ctrl" hidden>
        <button class="ed-del" data-del aria-label="스티커 빼기">×</button>
        <span class="ed-handle" data-handle aria-hidden="true">↻</span>
      </div>
      <p class="ed-loading">사진을 여는 중…</p>
    </div>
    <p class="ed-hint">끌어서 옮기고, 두 손가락으로 키워요</p>
    <div class="ed-tray" hidden>
      <div class="ed-tabs">
        <button class="on" data-tab="app">앱 스티커</button>
        <button data-tab="emoji">이모지</button>
      </div>
      <div class="ed-grid"></div>
    </div>`,document.body.appendChild(o),document.body.classList.add(`editing`);let s=e=>o.querySelector(e),c=s(`.ed-frame`),l=s(`.ed-canvas`),u=s(`.ed-layer`),d=s(`.ed-ctrl`),f=s(`[data-ed="left"]`),p=s(`[data-ed="right"]`),m=Math.floor(Math.min(window.innerWidth-64,480,window.innerHeight*.55)),h=Math.min(window.devicePixelRatio||1,3);c.style.width=`${m}px`,c.style.height=`${m}px`,l.width=Math.round(m*h),l.height=Math.round(m*h);let g=l.getContext(`2d`),_=null,v=0,y=0,b=null,x=`crop`,S=[],C=null,ee=0,w=!1,T=0;function te(){T||=requestAnimationFrame(()=>{T=0,_&&!w&&(g.setTransform(h,0,0,h,0,0),g.fillStyle=vt,g.fillRect(0,0,m,m),g.imageSmoothingQuality=`high`,g.drawImage(_,b.x,b.y,v*b.scale,y*b.scale))})}function E(e){return e.kind===`svg`?`<img src="${Ge(e.value)}" alt="" draggable="false" />`:e.kind===`emoji`?`<span class="ed-emoji">${e.value}</span>`:`<span class="ed-word" style="background:${e.bg};color:${e.fg}">${e.value}</span>`}function ne(e,t){let n=t.size*m;if(e.style.left=`${t.x*m}px`,e.style.top=`${t.y*m}px`,e.style.transform=`translate(-50%, -50%) rotate(${t.rot}rad)`,t.kind===`word`){let t=e.querySelector(`.ed-word`);t.style.fontSize=`${n*V.font}px`,t.style.height=t.style.lineHeight=`${n*V.height}px`,t.style.padding=`0 ${n*V.padX}px`,t.style.borderRadius=`${n*V.height/2}px`}else e.style.width=e.style.height=`${n}px`,t.kind===`emoji`&&(e.querySelector(`.ed-emoji`).style.fontSize=`${n*yt}px`);t.uid===C&&re(e,t)}function re(e,t){d.hidden=!1,d.style.left=`${t.x*m}px`,d.style.top=`${t.y*m}px`,d.style.width=`${e.offsetWidth}px`,d.style.height=`${e.offsetHeight}px`,d.style.transform=`translate(-50%, -50%) rotate(${t.rot}rad)`}function ie(){u.innerHTML=``;for(let e of S){let t=document.createElement(`div`);t.className=`ed-sticker`,t.dataset.uid=e.uid,t.innerHTML=E(e),u.appendChild(t),ne(t,e)}S.some(e=>e.uid===C)||(d.hidden=!0)}function ae(e){let t=u.querySelector(`[data-uid="${e.uid}"]`);t&&ne(t,e)}function oe(e){C=e;let t=S.find(t=>t.uid===e),n=t&&u.querySelector(`[data-uid="${e}"]`);n?re(n,t):d.hidden=!0}function D(e){x=e,o.dataset.step=e;let t=e===`crop`;s(`.ed-title`).textContent=t?`자르기`:`스티커`,f.textContent=t?`취소`:`← 자르기`,p.textContent=t?`다음`:`다 꾸몄어요`,s(`.ed-hint`).textContent=t?`끌어서 옮기고, 두 손가락으로 키워요`:`스티커를 눌러 붙여요. 두 손가락이나 ↻로 크기·기울기를 바꿔요`,s(`.ed-tray`).hidden=t,t&&oe(null)}function se(e){for(let t of o.querySelectorAll(`[data-tab]`))t.classList.toggle(`on`,t.dataset.tab===e);let t=s(`.ed-grid`);t.className=`ed-grid ${e}`,t.innerHTML=e===`app`?Ue.map((e,t)=>`<button class="${e.kind}" data-add="app:${t}" aria-label="${e.kind===`word`?e.value:e.id}">${e.kind===`svg`?`<img src="${Ge(e.value)}" alt="" />`:`<span class="ed-word" style="background:${e.bg};color:${e.fg}">${e.value}</span>`}</button>`).join(``):We.map((e,t)=>`<button data-add="emoji:${t}">${e}</button>`).join(``)}function ce(e){if(S.length>=20){r?.(`too-many`);return}let t=Be({uid:++ee,...e,x:.5+(S.length%5-2)*.04,y:.5+(S.length%5-2)*.04,size:e.kind===`word`?.24:.26,rot:0});S.push(t),C=t.uid,ie()}let O=new Map,k=null,le=e=>{let t=c.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},A=()=>S.find(e=>e.uid===C);c.addEventListener(`pointerdown`,e=>{if(!_)return;e.preventDefault();let t=le(e);O.set(e.pointerId,t);try{c.setPointerCapture(e.pointerId)}catch{}if(x!==`sticker`)return;if(O.size===2&&A()){k={type:`pinch`};return}if(O.size>1)return;let n=e.target.closest(`[data-del]`),r=e.target.closest(`[data-handle]`),i=e.target.closest(`.ed-sticker`);if(n)S=S.filter(e=>e.uid!==C),C=null,ie(),k=null;else if(r){let e=A();e&&(k={type:`handle`,start:t,s0:{...e},center:{x:e.x*m,y:e.y*m}})}else if(i){let e=Number(i.dataset.uid),t=S.find(t=>t.uid===e);S=S.filter(t=>t.uid!==e).concat(t),u.lastElementChild!==i&&u.appendChild(i),oe(e),k={type:`drag`}}else oe(null),k=null}),c.addEventListener(`pointermove`,e=>{if(!O.has(e.pointerId)||!_)return;let t=new Map(O),n=le(e);O.set(e.pointerId,n);let r=[...O.keys()],i=t.get(e.pointerId);if(x===`crop`){if(O.size===1)b=Ie(b,n.x-i.x,n.y-i.y,v,y,m);else if(O.size>=2){let[e,n]=r,i=ze(t.get(e),t.get(n),O.get(e),O.get(n));b=Le(b,i.scale,i.cx,i.cy,v,y,m),b=Ie(b,i.dx,i.dy,v,y,m)}te();return}let a=A();if(!a||!k)return;let o=a;if(k.type===`drag`&&O.size===1)o=Be({...a,x:a.x+(n.x-i.x)/m,y:a.y+(n.y-i.y)/m});else if(k.type===`pinch`&&O.size>=2){let[e,n]=r,i=ze(t.get(e),t.get(n),O.get(e),O.get(n));o=Be({...a,size:a.size*i.scale,rot:a.rot+i.rotate,x:a.x+i.dx/m,y:a.y+i.dy/m})}else k.type===`handle`&&(o=Be({...a,...Ve(k.center,k.start,n,k.s0)}));Object.assign(a,o),ae(a)});let j=e=>{O.delete(e.pointerId),O.size===0?k=null:k?.type===`pinch`&&(k={type:`drag`})};c.addEventListener(`pointerup`,j),c.addEventListener(`pointercancel`,j),c.addEventListener(`wheel`,e=>{if(!_)return;e.preventDefault();let t=le(e),n=Math.exp(-e.deltaY*.0015);if(x===`crop`)b=Le(b,n,t.x,t.y,v,y,m),te();else{let e=A();e&&(Object.assign(e,Be({...e,size:e.size*n})),ae(e))}},{passive:!1}),o.addEventListener(`click`,async e=>{let i=e.target.closest(`[data-tab]`);if(i)return se(i.dataset.tab);let a=e.target.closest(`[data-add]`);if(a){let[e,t]=a.dataset.add.split(`:`);return ce({...e===`app`?Ue[Number(t)]:{id:`emoji-${t}`,kind:`emoji`,value:We[Number(t)]}})}let o=e.target.closest(`[data-ed]`);if(o){if(o.dataset.ed===`left`){if(x===`sticker`)return D(`crop`);if(S.length&&!confirm(`꾸민 것을 버릴까요?`))return;N(),n()}else{if(x===`crop`)return D(`sticker`);p.disabled=!0,f.disabled=!0,p.textContent=`담는 중…`;try{await t(await pt(await de())),N()}catch{p.disabled=!1,f.disabled=!1,p.textContent=`다 꾸몄어요`,r?.(`save`)}}}});let M=new Map;function ue(e){return M.has(e)||M.set(e,new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=Ge(e)})),M.get(e)}async function de(){let e=document.createElement(`canvas`);e.width=F,e.height=F;let t=e.getContext(`2d`);t.fillStyle=vt,t.fillRect(0,0,F,F),t.imageSmoothingQuality=`high`;let{sx:n,sy:r,size:i}=Re(b,m);t.drawImage(_,n,r,i,i,0,0,F,F);for(let e of S){let n=e.size*F;if(t.save(),t.translate(e.x*F,e.y*F),t.rotate(e.rot),e.kind===`svg`)t.drawImage(await ue(e.value),-n/2,-n/2,n,n);else if(e.kind===`emoji`)t.font=`${n*yt}px ${_t}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.value,0,n*.04);else{let r=n*V.font,i=n*V.height;t.font=`700 ${r}px ${gt}`;let a=t.measureText(e.value).width+n*V.padX*2;t.shadowColor=`rgba(0,0,0,0.18)`,t.shadowBlur=n*.06,t.shadowOffsetY=n*.02,t.fillStyle=e.bg,wt(t,-a/2,-i/2,a,i),t.fill(),t.shadowColor=`transparent`,t.fillStyle=e.fg,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.value,0,r*.05)}t.restore()}return e}function fe(){w||(w=!0,H=null,o.remove(),document.body.classList.remove(`editing`),_&&typeof _.close==`function`&&_.close())}function N(){fe(),bt=!0,history.back()}H={hash:i,entryState:a,close:fe,onCancel:n,hasStickers:()=>S.length>0},D(`crop`),se(`app`),ft(e).then(e=>{w?typeof e.close==`function`&&e.close():(_=e,v=e.width,y=e.height,b=Pe(v,y,m),s(`.ed-loading`).remove(),p.disabled=!1,te())}).catch(()=>{w||(N(),r?.(`open`),n())})}function wt(e,t,n,r,i){let a=i/2;e.beginPath(),e.roundRect?e.roundRect(t,n,r,i,a):(e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath())}var Tt=`my-day:theme`,Et=[`light`,`dark`,`system`],Dt={light:`라이트`,dark:`다크`,system:`시스템`},Ot={light:`#FDF8F0`,dark:`#1E1612`};function kt(e){return Et.includes(e)?e:`system`}function At(e,t){let n=kt(e);return n===`system`?t?`dark`:`light`:n}var jt=null;function Mt(){try{return kt(localStorage.getItem(Tt))}catch{return`system`}}function Nt(){return!!jt?.matches}function Pt(){let e=At(Mt(),Nt());document.documentElement.dataset.theme=e,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,Ot[e]),window.dispatchEvent(new CustomEvent(`my-day:theme`,{detail:e}))}function Ft(e){try{localStorage.setItem(Tt,kt(e))}catch{return!1}return Pt(),!0}function It(){jt=window.matchMedia?window.matchMedia(`(prefers-color-scheme: dark)`):null,jt?.addEventListener?.(`change`,()=>{Mt()===`system`&&Pt()}),Pt()}function Lt(e=``,t=0){return/iPhone|iPad|iPod/.test(e)?!0:/Macintosh/.test(e)&&t>1}function Rt({apple:e,canShareFile:t}){return e&&t?`share`:`download`}var zt=[`application/json`,`text/plain`];function Bt({apple:e,standalone:t}){return!(!e||t)}var Vt=`저장하지 못했어요. 휴대폰 저장 공간을 확인해 주세요.`,U=document.getElementById(`app`),Ht=[`일`,`월`,`화`,`수`,`목`,`금`,`토`];function W(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function G(e){return`${e.getUTCMonth()+1}월 ${e.getUTCDate()}일`}function Ut(e){return`${e.getUTCFullYear()}. ${e.getUTCMonth()+1}. ${e.getUTCDate()}.`}function K(e){return Ht[e.getUTCDay()]}function Wt(e){return W(e).replace(/\n/g,`<br>`)}function q(){return n(M())}var Gt;function J(e,t=1800){let n=document.getElementById(`toast`);n.textContent=e,n.hidden=!1,clearTimeout(Gt),Gt=setTimeout(()=>{n.hidden=!0},t)}var Kt=[];function qt(e){let t=URL.createObjectURL(e);return Kt.push(t),t}function Jt(){Kt.forEach(e=>URL.revokeObjectURL(e)),Kt=[]}function Yt(){return{apple:Lt(navigator.userAgent,navigator.maxTouchPoints||0),standalone:navigator.standalone===!0||window.matchMedia&&window.matchMedia(`(display-mode: standalone)`).matches}}function Xt(){return Bt(Yt())?`<div class="install-tip">
    <b>아이폰은 먼저 홈 화면에 추가해 주세요.</b><br>
    아래쪽 공유 버튼 → <b>홈 화면에 추가</b>를 누르고, 생긴 아이콘으로 열어 써요.
    사파리에서 쓴 기록은 설치한 앱으로 옮겨지지 않아요.
  </div>`:``}var Y=()=>{};function Zt(e){Y=e}function X(){return location.hash.replace(/^#/,``)||`/`}function Qt(){let e=history.state,t=e?.chain;return!Array.isArray(t)||t.length===0||t[t.length-1]!==X()||e.depth!==t.length-1?null:t}function $t(){return Qt()?.at(-2)??ye(X())??`/`}function Z(){let e=$t();return`<button class="back" data-go="${W(e)}">← ${W(Ce(e))}</button>`}function Q(e){if(e===X())return Y();if(!M())return history.replaceState({depth:0,chain:[e]},``,`#${e}`),Y();let t=Se(Qt(),e);if(t.kind===`back`)history.go(-t.steps);else{if(t.kind===`push`)return tn(),history.pushState({depth:t.chain.length-1,chain:t.chain},``,`#${e}`),Y();en(t.chain),Y()}}function en(e){history.replaceState({depth:0,base:!0,chain:[e[0]]},``,`#${e[0]}`),e.length>1&&tn(),e.slice(1).forEach((t,n)=>history.pushState({depth:n+1,chain:e.slice(0,n+2)},``,`#${t}`))}function tn(){history.state?.base&&X()===`/`&&history.pushState({depth:0,chain:[`/`]},``,`#/`)}var nn=30;function rn(e){if(!e)return`아직 백업한 적이 없어요`;let t=Math.floor((Date.now()-e.getTime())/864e5);return t<=0?`마지막 백업: 오늘`:`마지막 백업: ${t}일 전`}async function an({small:e=!1}={}){let t={};for(let[n,r]of Object.entries(await ot()))t[n]=e?{full:await mt(r.thumb)}:{full:await mt(r.full),thumb:await mt(r.thumb)};let n=ae(P(),new Date,t);return e&&n.length>2e7?ae(P(),new Date,{}):n}function on(e){let t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=D(),document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4)}function sn(e){if(!navigator.share||!navigator.canShare||typeof File>`u`)return null;for(let t of zt){let n=new File([e],D(),{type:t});try{if(navigator.canShare({files:[n]}))return n}catch{}}return null}function cn(){return sn(`{}`)!==null}async function ln(e){try{return await navigator.share({files:[e],title:`나의 하루 백업`}),`done`}catch(e){if(e&&e.name===`AbortError`)return`cancel`;if(e&&e.name===`NotAllowedError`)return`again`;throw e}}function un(e){let t=U.querySelector(`#file`);U.querySelector(`#import`).addEventListener(`click`,async()=>{e.hidden=!0,t.value=``,t.click()}),t.addEventListener(`change`,async()=>{let n=t.files[0];n&&dn(await n.text(),e)})}async function dn(e,t){let n=oe(e);if(!n.ok){t.textContent=n.error,t.hidden=!1;return}let r=Object.keys(n.data.days).length,i=Object.keys(n.photos).length,a=i?`하루 기록 ${r}개, 사진 ${i}장이`:`하루 기록 ${r}개가`,o=M()||he().days>0?`백업에 ${a} 있어요.\n불러오면 지금 이 휴대폰의 기록과 사진이 백업 내용으로 바뀌어요. 계속할까요?`:`백업에 ${a} 있어요. 불러올까요?`;confirm(o)&&await fn(n)}async function fn(e){try{let t={};for(let[n,r]of Object.entries(e.photos))t[n]={full:await ht(r.full),thumb:await ht(r.thumb)};await st(t)}catch{J(`사진을 되살리지 못했어요. 휴대폰 저장 공간을 확인해 주세요.`);return}ge(e.data)?(j(),J(`기록을 되살렸어요`),Q(`/`)):J(Vt)}function pn(){let{days:e}=he();if(e<7)return``;let t=ve();return t&&Date.now()-t.getTime()<nn*864e5?``:`<button class="reminder" data-go="/settings">
    소중한 기록이 ${e}개 쌓였어요. 지금 백업해 둘까요?
  </button>`}function mn(){let e=M()||``;U.innerHTML=`
    ${e?Z():``}
    <h1 class="title">나의 하루</h1>
    <p class="setup-intro">
      네모 한 칸이 일주일이에요.<br>
      월요일에 시작하는 한 주씩<br>
      한 해를 채워 가요.
    </p>
    ${e?``:Xt()}
    <label class="field-label" for="bday">생일</label>
    <input id="bday" class="date-input" type="date" value="${W(e)}" max="${r(i())}" />
    <p id="err" class="error" hidden></p>
    <button id="start" class="primary">${e?`저장하기`:`시작하기`}</button>
    ${e?``:`
      <p class="restore-hint">예전에 쓰던 기록이 있나요?</p>
      <button id="import" class="secondary">백업 불러오기</button>
      <input id="file" type="file" accept=".json,application/json" hidden />
    `}
  `;let t=U.querySelector(`#bday`),a=U.querySelector(`#err`);e||un(a),t.addEventListener(`input`,()=>{a.hidden=!0}),U.querySelector(`#start`).addEventListener(`click`,()=>{let e=t.value;e?n(e)>i()?(a.textContent=`오늘보다 뒤의 날짜는 고를 수 없어요.`,a.hidden=!1):ue(e)?(j(),Q(`/`)):J(Vt):(a.textContent=`생일을 골라 주세요.`,a.hidden=!1)})}Array.from({length:24},(e,t)=>t);function hn(){let e=Mt();return Et.map(t=>`<button class="seg-btn${t===e?` on`:``}" data-theme="${t}"
    aria-pressed="${t===e}">${Dt[t]}</button>`).join(``)}function gn(){let{days:e,weeks:t}=he();U.innerHTML=`
    ${Z()}
    <h1 class="title">설정</h1>
    <p class="sub">&nbsp;</p>

    <section class="panel">
      <h2 class="panel-title">화면 밝기</h2>
      <div class="seg" id="theme-seg">${hn()}</div>
      <p class="panel-note">시스템: 휴대폰이 어두운 모드면 함께 어두워져요.</p>
    </section>

    <section class="panel">
      <h2 class="panel-title">생일</h2>
      <p class="panel-text">${Ut(q())}</p>
      <button class="secondary" data-go="/setup">생일 바꾸기</button>
    </section>

    <section class="panel">
      <h2 class="panel-title">기록 지키기</h2>
      <p class="panel-text">
        지금까지 하루 기록 ${e}개, 기억할 일 ${t}개<span id="photo-count">를</span> 남겼어요.<br>
        <span id="last-backup">${rn(ve())}</span>
      </p>
      <p class="panel-note">
        기록과 사진은 이 휴대폰 안에만 있어요. 휴대폰을 바꾸거나 잃어버려도 되살릴 수 있도록,
        가끔 백업해서 구글 드라이브나 메일 같은 안전한 곳에 보관해 주세요.
        백업 파일에는 사진도 함께 들어가요.
        ${Yt().apple?`<br>아이폰은 백업하기를 누르면 공유 창이 떠요. <b>파일에 저장</b>이나 메일을 골라 주세요.`:``}
      </p>
      <button id="export" class="secondary">백업하기</button>
      <button id="import" class="secondary">백업 불러오기</button>
      <input id="file" type="file" accept=".json,application/json" hidden />
      <p id="err" class="error" hidden></p>
    </section>
    
    <p class="version">나의 하루 1.0.0</p>
  `,U.querySelector(`#theme-seg`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-theme]`)?.dataset.theme;t&&(Ft(t)?U.querySelector(`#theme-seg`).innerHTML=hn():J(`바꾸지 못했어요`))});let n=U.querySelector(`#err`);rt().then(e=>{let t=U.querySelector(`#photo-count`);t&&e&&(t.textContent=`, 사진 ${e}장을`)}).catch(()=>{});let r=U.querySelector(`#export`),i=()=>{_e(),U.querySelector(`#last-backup`).textContent=rn(ve()),J(`백업했어요`)},a=null;r.addEventListener(`click`,async()=>{r.disabled=!0;try{if(Rt({apple:Yt().apple,canShareFile:cn()})===`download`){on(await an()),i();return}let e=a||sn(await an());if(!e){on(await an()),i();return}let t=await ln(e);if(t===`again`){a=e,r.textContent=`백업 파일 저장하기`,J(`백업 파일이 준비됐어요. 한 번 더 눌러 주세요.`,3e3);return}a=null,r.textContent=`백업하기`,t===`done`?i():J(`백업을 보내지 않았어요`)}catch{J(`백업하지 못했어요. 잠시 뒤에 다시 해 주세요.`)}finally{r.disabled=!1}}),un(n)}function _n(){let e=q(),t=i(),n=e.getUTCFullYear(),r=t.getUTCFullYear(),a=p(e,t),o=``;for(let e=r;e>=n;e--)o+=`<button class="${e===r?`year-card now`:`year-card`}" data-go="/year/${e}">
      <span class="n">${e}년</span>
      <span class="y">${(e===r?`올해`:e===n?`태어난 해`:``)||`&nbsp;`}</span>
    </button>`;U.innerHTML=`
    ${Z()}
    <h1 class="title">나의 해</h1>
    <p class="sub">지금까지 ${a.toLocaleString()}주를 살아왔어요</p>
    <div class="year-grid">${o}</div>
    <p class="quote">${Wt(Ee(t))}</p>
  `}var vn=/^\d{4}-\d{2}-\d{2}$/,yn=/^\d{4}-\d{1,2}$/;function bn(e){let t=new Set;for(let[r,i]of Object.entries(e?.days??{})){if(!vn.test(r)||!i?.happened&&!i?.grateful)continue;let e=b(n(r));t.add(`${e.year}-${e.week}`)}for(let[n,r]of Object.entries(e?.weeks??{}))yn.test(n)&&r&&t.add(n);return t}var xn=[`일`,`월`,`화`,`수`,`목`,`금`,`토`];function Sn(e){return e>=5&&e<=10?`좋은 아침이에요`:e>=11&&e<=16?`오늘 하루는 어땠나요?`:`오늘 하루 수고했어요`}function Cn(e,t,n){let{year:i,week:a}=b(e),o=r(e);return y(i,a).map(i=>{let a=r(i),s=!!n[a],c;return c=i<t?`before`:a===o?s?`today-written`:`today`:i>e?`future`:s?`written`:`empty`,{key:a,label:xn[i.getUTCDay()],state:c}})}function wn(e){for(let t of String(e).split(`
`)){let e=t.trim().replace(/^\d+\.\s*/,``).trim();if(e)return e}return``}function Tn(e,t,n){let{year:r,week:i}=b(e);return Array.from({length:_(r)},(e,a)=>{let o=a+1;return o===i?`now`:o>i?`future`:v(r,o).end<t?`before`:n.has(`${r}-${o}`)?`written`:`empty`})}function En(e){return String(e||``).split(`
`).map(e=>e.replace(/^\d+\.\s?/,``).trim()).filter(Boolean)}function Dn(e){let t=new Set;for(let[n,r]of Object.entries(e))En(r?.grateful).length&&t.add(Number(n.slice(0,4)));return[...t].sort((e,t)=>t-e)}function On(e,t){let n=Object.keys(e).filter(n=>n.startsWith(`${t}-`)&&En(e[n]?.grateful).length).sort().reverse(),r=[],i=0;for(let t of n){let n=En(e[t].grateful);i+=n.length;let a=Number(t.slice(5,7));r.at(-1)?.month!==a&&r.push({month:a,entries:[]}),r.at(-1).entries.push({key:t,lines:n})}return{count:i,months:r}}var $=null;function kn(){$=null}function An(){let e=P().days,t=Dn(e),a=i().getUTCFullYear();if(!t.length){U.innerHTML=`
      ${Z()}
      <h1 class="title">감사한 일</h1>
      <p class="sub">아직 감사한 일이 없어요</p>
      <p class="grat-empty">작은 것이라도 괜찮아요.<br>하나씩 적다 보면 이곳에 차곡차곡 모여요.</p>
      <button class="primary" data-go="/day/${r(i())}">오늘 감사한 일 적기</button>
    `;return}t.includes($)||($=t[0]);let{count:o,months:s}=On(e,$),c=$===a?`올해`:`${$}년에`,l=t.map(e=>`<button class="chip${e===$?` on`:``}" data-year="${e}"
    aria-pressed="${e===$}">${e}</button>`).join(``),u=s.map(e=>`
    <h2 class="grat-month">${e.month}월</h2>
    ${e.entries.map(e=>{let t=n(e.key);return`<button class="grat-day" data-go="/day/${e.key}">
        <span class="grat-date">${t.getUTCMonth()+1}월 ${t.getUTCDate()}일 ${K(t)}</span>
        ${e.lines.map(e=>`<span class="grat-line">${W(e)}</span>`).join(``)}
      </button>`}).join(``)}`).join(``);U.innerHTML=`
    ${Z()}
    <h1 class="title">감사한 일</h1>
    <p class="sub">${c} ${o.toLocaleString()}가지를 간직했어요</p>
    <div class="chips" id="grat-years">${l}</div>
    <div class="grat-list">${u}</div>
  `,U.querySelector(`#grat-years`)?.addEventListener(`click`,e=>{let t=Number(e.target.closest(`[data-year]`)?.dataset.year);t&&t!==$&&($=t,An())})}var jn={written:`written`,empty:`empty`,today:`today`,"today-written":`today written`,future:`future`,before:`future`};function Mn(){kn();let e=i(),t=r(e),{year:n,week:a}=b(e),o=de(t),s=!!(o.happened||o.grateful),c=Cn(e,q(),P().days).map(e=>{let t=e.state===`future`||e.state===`before`;return`<button class="strip-day ${jn[e.state]}" ${t?`disabled`:`data-go="/day/${e.key}"`}>
      <span class="wd">${e.label}</span><span class="box"></span><span class="dot"></span>
    </button>`}).join(``),l=s?`<button class="today-card" data-go="/day/${t}">
        <span class="today-card-text">
          <span class="today-card-label">${o.grateful?`♥ 오늘 감사한 일`:`✎ 오늘 있었던 일`}</span>
          <span class="today-card-line">${W(wn(o.grateful||o.happened))}</span>
        </span>
        <span class="today-card-edit">고치기 ›</span>
      </button>`:`<button class="primary today-write" data-go="/day/${t}">오늘을 간직하기</button>`;U.innerHTML=`
    <div class="top-row">
      <span class="today-date">${G(e)} ${K(e)}요일</span>
      <button class="pill-btn" data-go="/settings">설정</button>
    </div>
    ${Xt()}
    ${pn()}
    <h1 class="today-greet">${s?`오늘도 간직했어요 <span class="check">✓</span>`:W(Sn(new Date().getHours()))}</h1>
    <button id="today-photo" class="today-photo empty" data-go="/week/${n}/${a}">
      <span class="today-photo-add"><b>+</b>이번 주 사진을 남겨 볼까요?</span>
    </button>
    ${l}
    <button class="today-week" data-go="/week/${n}/${a}">이번 주 · ${a}번째 주 ›</button>
    <div class="strip">${c}</div>
    <p id="today-quote" class="quote today-quote">${Wt(Ee(e))}</p>
    <section class="year-peek">
      <div class="year-peek-head">
        <h2 class="year-peek-title">올해의 칸</h2>
        <button class="pill-btn" data-go="/years">나의 해 ›</button>
      </div>
      <button class="year-peek-grid" data-go="/year/${n}" aria-label="${n}년 주 칸 보기">${Tn(e,q(),bn(P())).map(e=>`<i class="${e}"></i>`).join(``)}</button>
    </section>
    <button class="grat-link" data-go="/gratitude">
      <span><span class="heart">♥</span> 감사한 일 모아 보기</span><span class="grat-link-go">›</span>
    </button>
  `;let u=U.querySelector(`#today-photo`);et(`${n}-${a}`).then(e=>{if(!e||!u.isConnected)return;let t=pe(n,a);u.classList.remove(`empty`),u.innerHTML=`<img src="${qt(e.full)}" alt="${a}번째 주 사진" />
      ${t?`<span class="today-photo-cap">★ ${W(t)}</span>`:``}`,U.querySelector(`#today-quote`)?.remove()}).catch(()=>{})}function Nn(e,t,n){return v(e,t).end<n}function Pn(e){let t=q(),n=b(i());if(!(e>=t.getUTCFullYear()&&e<=n.year))return Q(`/`);let r=bn(P()),a=``,o=0,s=_(e);for(let i=1;i<=s;i++){let s=Nn(e,i,t),c=e===n.year&&i===n.week,l=!s&&(e<n.year||i<n.week);(l||c)&&o++;let u=s?`week-cell before`:c?`week-cell now`:l?r.has(`${e}-${i}`)?`week-cell`:`week-cell empty`:`week-cell future`,d=pe(e,i)?`<span class="star">★</span>`:``,f=l||c?`data-go="/week/${e}/${i}"`:`disabled`;a+=`<button class="${u}" data-week="${i}" ${f}><span class="num">${i}</span>${d}</button>`}let c=e===n.year?`올해 ${n.week}번째 주를 살고 있어요`:o===s?`${s}주를 모두 살아냈어요`:`이 해에 태어나 ${o}주를 살았어요`;U.innerHTML=`
    ${Z()}
    <h1 class="title">${e}년</h1>
    <p class="sub">${c}</p>
    <div class="week-grid">${a}</div>
    <div class="legend">
      <span><span class="sw" style="background:var(--lived)"></span>기록한 주</span>
      <span><span class="sw" style="background:var(--lived-empty)"></span>안 쓴 주</span>
      <span><span class="sw" style="background:var(--this-week)"></span>이번 주</span>
      <span>★ 기억할 일</span>
    </div>
    <p class="quote">${Wt(we[e%we.length])}</p>
  `;let l=U.querySelector(`.week-grid`);e===n.year&&l.querySelector(`.week-cell.now`)?.scrollIntoView({block:`center`}),at(e).then(e=>{if(l.isConnected)for(let[t,n]of Object.entries(e)){let e=l.querySelector(`[data-week="${t.split(`-`)[1]}"][data-go]`);e&&(e.classList.add(`photo`),e.style.backgroundImage=`url("${qt(n.thumb)}")`)}}).catch(()=>{})}function Fn(e){return e.split(`
`).map(e=>e.replace(/^\d+\.\s?/,``).trim()).filter(Boolean).join(` · `)}function In(e,t){let n=q(),a=i(),o=b(a);if(!(t>=1&&t<=_(e)&&e>=n.getUTCFullYear()&&(e<o.year||e===o.year&&t<=o.week)&&!Nn(e,t,n)))return Q(`/`);let{start:s,end:c}=v(e,t),l=``;for(let i of y(e,t)){let e=r(i),t=de(e),o=Fn(t.happened||t.grateful),s=i>a,c=i<n,u=e===r(a),d=s||c,f=[`day-row`,u&&`today`,d&&`future`].filter(Boolean).join(` `),p=o?W(o):c?`태어나기 전`:s?`아직 오지 않은 날`:`+ 기록하기`;l+=`<button class="${f}" ${d?`disabled`:`data-go="/day/${e}"`}>
      <span class="wd">${K(i)}</span>
      <span class="date">${i.getUTCMonth()+1}/${i.getUTCDate()}</span>
      <span class="text ${o?``:`empty`}">${p}</span>
      ${t.grateful?`<span class="heart">♥</span>`:``}
    </button>`}U.innerHTML=`
    ${Z()}
    <h1 class="title">${t}번째 주</h1>
    <p class="sub">${G(s)} ~ ${G(c)}</p>
    <div id="photo-area" class="photo-area"></div>
    <input id="photo-file" type="file" accept="image/*" hidden />
    <div class="memory">
      <label for="mem">★ 이번 주 기억할 일</label>
      <input id="mem" maxlength="60" placeholder="이번 주를 한 줄로 남겨 보세요" value="${W(pe(e,t))}" />
    </div>
    <div>${l}</div>
  `;let u=U.querySelector(`#mem`);u.addEventListener(`change`,()=>{J(me(e,t,u.value)?`기억해 둘게요`:Vt)}),Ln(e,t)}function Ln(e,t){let n=`${e}-${t}`,r=U.querySelector(`#photo-area`),i=U.querySelector(`#photo-file`),a=()=>{i.value=``,i.click()},o=null,s=async()=>{let e=null;try{e=await et(n)}catch{}r.isConnected&&(o=e,e?r.innerHTML=`
        <img class="week-photo" src="${qt(e.full)}" alt="${t}번째 주 사진" />
        <div class="photo-tools">
          <button class="secondary" data-photo="decorate">꾸미기</button>
          <button class="secondary" data-photo="change">사진 바꾸기</button>
          <button class="secondary" data-photo="remove">사진 빼기</button>
        </div>`:r.innerHTML=`<button class="photo-add" data-photo="change">+ 이번 주 사진 남기기</button>`)};r.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-photo]`)?.dataset.photo;if(t===`change`&&a(),t===`decorate`&&o&&d(o.full),t===`remove`){if(!confirm(`이번 주 사진을 뺄까요?
빼면 되돌릴 수 없어요.`))return;try{await nt(n),J(`사진을 뺐어요`)}catch{J(`사진을 빼지 못했어요`)}s()}});let c=async e=>{r.innerHTML=`<p class="photo-busy">사진을 담고 있어요…</p>`;let t;try{t=await e()}catch{return J(`이 사진은 열 수 없어요. 다른 사진을 골라 주세요.`),s()}await l(t,`이번 주 사진을 남겼어요`)},l=async(e,t)=>{try{await tt(n,e),j(),J(t)}catch{J(`사진을 저장하지 못했어요. 휴대폰 저장 공간을 확인해 주세요.`)}s()},u=e=>{r.innerHTML=`
      <img class="photo-choice-img" src="${qt(e)}" alt="고른 사진" />
      <div class="photo-tools">
        <button class="secondary" data-choice="asis">그대로 남기기</button>
        <button class="primary-soft" data-choice="decorate">꾸미기</button>
      </div>
      <button class="photo-choice-cancel" data-choice="cancel">고르기 취소</button>`;let t=null,n=()=>(t||=ct(e),t);r.querySelector(`.photo-choice-img`).addEventListener(`load`,()=>setTimeout(n,50),{once:!0}),r.querySelector(`[data-choice="asis"]`).addEventListener(`click`,()=>c(n)),r.querySelector(`[data-choice="cancel"]`).addEventListener(`click`,()=>s()),r.querySelector(`[data-choice="decorate"]`).addEventListener(`click`,()=>d(e))},d=e=>{Ct(e,{onDone:async e=>{await tt(n,e),j(),J(`꾸민 사진을 남겼어요`),r.isConnected&&s()},onCancel:()=>{},onError:e=>{J(e===`too-many`?`스티커는 20개까지 붙일 수 있어요`:e===`open`?`이 사진은 열 수 없어요. 다른 사진을 골라 주세요.`:`사진을 저장하지 못했어요. 휴대폰 저장 공간을 확인해 주세요.`)}})};i.addEventListener(`change`,()=>{let e=i.files[0];e&&u(e)}),s()}var Rn=/^(\d+)\.\s?(.*)$/;function zn(e,t){let n=e.lastIndexOf(`
`,t-1)+1,r=e.indexOf(`
`,t);return{start:n,end:r===-1?e.length:r}}function Bn(e,t){if(t===0)return 0;let n=t-1,r=e.lastIndexOf(`
`,n-1)+1,i=e.slice(r,n).match(Rn);return i?Number(i[1]):0}function Vn(e,t){let{start:n,end:r}=zn(e,t),i=e.slice(n,r),a=e.slice(0,n),o=e.slice(r),s=i.match(Rn);if(s){let i=Number(s[1]);if(s[2].trim()===``&&t===r)return{value:a+o,cursor:n};let c=`\n${i+1}. `;return{value:e.slice(0,t)+c+e.slice(t),cursor:t+c.length}}if(i.trim()===``)return{value:e.slice(0,t)+`
`+e.slice(t),cursor:t+1};let c=Bn(e,n)+1,l=`${c}. `,u=t-n,d=i.slice(0,u),f=i.slice(u),p=`\n${c+1}. `;return{value:a+l+d+p+f+o,cursor:n+l.length+d.length+p.length}}function Hn(e){return e.split(`
`).filter(e=>{let t=e.match(Rn);return!t||t[2].trim()!==``}).join(`
`).trim()}function Un(e){let t=()=>{e.style.height=`auto`,e.style.height=`${e.scrollHeight+2}px`};e.addEventListener(`input`,t),t(),e.addEventListener(`beforeinput`,n=>{if(n.isComposing||n.inputType!==`insertLineBreak`&&n.inputType!==`insertParagraph`||e.selectionStart!==e.selectionEnd)return;n.preventDefault();let r=Vn(e.value,e.selectionStart);e.value=r.value,e.setSelectionRange(r.cursor,r.cursor),t()})}function Wn(e){let t=q(),r=n(e);if(r<t||r>i())return Q(`/`);let a=b(r),o=de(e);U.innerHTML=`
    ${Z()}
    <h1 class="title">${G(r)} ${K(r)}요일</h1>
    <p class="sub">${a.year}년 · ${a.week}번째 주</p>
    <label class="field-label" for="happened">✎ 있었던 일</label>
    <textarea id="happened" class="field" placeholder="오늘은 어떤 하루였나요?">${W(o.happened)}</textarea>
    <label class="field-label" for="grateful">♥ 감사한 일</label>
    <textarea id="grateful" class="field" placeholder="작은 것이라도 괜찮아요">${W(o.grateful)}</textarea>
    <p class="field-hint">줄을 바꾸면 1. 2. 3. 번호가 붙어요</p>
    <button id="keep" class="primary">오늘을 간직하기</button>
  `;let s=U.querySelector(`#happened`),c=U.querySelector(`#grateful`);Un(s),Un(c),U.querySelector(`#keep`).addEventListener(`click`,()=>{fe(e,{happened:Hn(s.value),grateful:Hn(c.value)})?(J(`간직했어요`),Q($t())):J(Vt)})}It();function Gn(){let e=X();if(Jt(),!M()&&e!==`/setup`)return Q(`/setup`);let t=e.split(`/`).filter(Boolean);return window.scrollTo(0,0),t[0]===`setup`?mn():t[0]===`settings`?gn():t[0]===`year`?Pn(Number(t[1])):t[0]===`week`?In(Number(t[1]),Number(t[2])):t[0]===`day`&&/^\d{4}-\d{2}-\d{2}$/.test(t[1]||``)?Wn(t[1]):t[0]===`years`?_n():t[0]===`gratitude`?An():Mn()}Zt(Gn),U.addEventListener(`click`,e=>{let t=e.target.closest(`[data-go]`);t&&Q(t.dataset.go)});for(let e of[`click`,`touchend`,`keydown`])window.addEventListener(e,()=>{M()&&tn()},!0);window.addEventListener(`popstate`,()=>{xt()||(Gn(),history.state?.base&&X()===`/`&&J(`한 번 더 누르면 나의 하루가 닫혀요`,2500))});{let e=`my-day:splash-seen`,t=!1;try{t=sessionStorage.getItem(e)===`1`,sessionStorage.setItem(e,`1`)}catch{}if(!t){let e=i();Ae({dateText:`${G(e)} ${K(e)}요일`,quote:Ee(e)})}}var Kn=X();St()||M()&&!Qt()&&en(be(Kn)),Gn(),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{});
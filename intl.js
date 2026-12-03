const langs=['ko','en','ja','es'];
const requested=new URLSearchParams(location.search).get('lang');
// 기획서 3쪽: 수동 설정 → 지원하는 기기 언어 → 영어
const savedLang=(()=>{try{return localStorage.getItem('vault-lang')}catch{return null}})();
const deviceLang=(navigator.languages||[navigator.language]).map(l=>String(l).slice(0,2).toLowerCase()).find(l=>langs.includes(l));
const lang=[requested,savedLang,deviceLang,'en'].find(l=>langs.includes(l));
const column=langs.indexOf(lang);
const words=new Map(catalog.map(row=>[row[0],row[column]]));
// 새 화면 문구용: 한국어 원문 → 현재 언어. {이름} 자리에 값을 넣습니다
function T(ko,vars){let s=column?(words.get(ko)??ko):ko;if(column&&!words.has(ko)&&window.BV_DEBUG)console.warn('missing translation:',ko);if(vars)s=s.replace(/\{(\w+)\}/g,(m,k)=>k in vars?vars[k]:m);return s}
const demoCountries={'aquarium:1':'JP','interior:1':'ES','property:1':'US'};
// 실제 글(r[12])은 작성자가 고른 게시 국가. 미지정(null)은 '전체 국가'에서만 보입니다
const postCountry=r=>r[12]?r[12].country:(demoCountries[r[0]]||'KR');
const postLang=r=>r[12]?r[12].lang:'ko';
let langFilter='ALL';
const countryNames={ALL:'전체 국가',KR:'대한민국',US:'미국',JP:'일본',ES:'스페인'};
let country=(()=>{try{return localStorage.getItem('vault-country')}catch{return null}})()||'ALL';
if(!(country in countryNames))country='ALL';
const regionMatches=r=>(country==='ALL'||postCountry(r)===country)&&(country!=='ALL'||langFilter==='ALL'||postLang(r)===langFilter);
const hasVersion=r=>words.has(r[2])&&words.has(r[6]);
function localText(raw){
 if(!column)return raw;
 const v=raw.trim();if(!v)return raw;
 const direct=words.get(v);
 if(direct)return raw.replace(v,direct);
 const prefix=v.match(/^(# |＋ |‹ )(.+)$/);
 if(prefix&&words.has(prefix[2]))return raw.replace(v,prefix[1]+words.get(prefix[2]));
 const parts=v.split(' · ');
 if(parts.length>1)return parts.map(localText).join(' · ');
 if(v.startsWith('Flexarium'))return v.replace('플렉스 라운지',words.get('플렉스 라운지'));
 if(v.endsWith(' 플렉스 랭킹'))return localText(v.slice(0,-' 플렉스 랭킹'.length).trim())+' '+words.get('플렉스 랭킹');
 if(v.endsWith(' 배너'))return localText(v.slice(0,-3))+' '+words.get('배너');
 if(v.endsWith(' 광고 예시'))return localText(v.slice(0,-6))+' · '+words.get('광고');
 if(/^댓글 \d+$/.test(v))return words.get('댓글')+' '+v.split(' ')[1];
 if(/^(손실 )?[\d,]+원$/.test(v))return (v.startsWith('손실')?words.get('실현 손실액')+' ':'')+'₩'+v.replace(/[^\d,]/g,'');
 if(/^\d+(건|개)$/.test(v))return v.slice(0,-1);
 if(/^\d+시간 전$/.test(v))return new Intl.RelativeTimeFormat(lang).format(-parseInt(v),'hour');
 return raw;
}
function localize(root){
 if(!column)return;
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;while(n=walk.nextNode()){
  if(n.parentElement.closest('script,style,[data-original],[data-ugc],textarea,.comment'))continue;
  if(n.parentElement.tagName==='OPTION'&&!n.parentElement.hasAttribute('value'))n.parentElement.value=n.nodeValue;
  const translated=localText(n.nodeValue);if(translated!==n.nodeValue)n.nodeValue=translated;
 }
 for(const node of root.querySelectorAll('[aria-label],[placeholder],[alt]')){
  if(node.closest('[data-ugc]'))continue;
  for(const key of ['aria-label','placeholder','alt'])if(node.hasAttribute(key))node.setAttribute(key,localText(node.getAttribute(key)));
 }
}
function initLanguages(){
 document.documentElement.lang=lang;document.title=localText('Flexarium · 플렉스 라운지');
 const choice=document.querySelector('#language');choice.value=lang;
 choice.onchange=async()=>{const url=new URL(location.href);url.searchParams.set('lang',choice.value);try{localStorage.setItem('vault-lang',choice.value)}catch{}
  // 회원은 계정에도 저장 (다른 기기에서도 같은 언어)
  if(window.Vault&&Vault.me())await Vault.setPreferences(choice.value,null);location.assign(url)};
 const select=document.querySelector('#country');select.value=country;
 select.onchange=()=>{country=select.value;try{localStorage.setItem('vault-country',country)}catch{}render()};
 localize(document.body);
 new MutationObserver(changes=>{
  const roots=new Set(changes.map(c=>c.target.nodeType===1?c.target:c.target.parentElement));
  roots.forEach(localize);
 }).observe(document.body,{childList:true,subtree:true});
}

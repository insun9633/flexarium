// Frozen illustrative quotes expressed as KRW per unit. Never used for ordering.
const quote={date:'2026-12-03',krw:{KRW:1,USD:1400,JPY:10,EUR:1500}};
const currencies=Object.keys(quote.krw);
const regionCurrency={KR:'KRW',US:'USD',JP:'JPY',ES:'EUR',DE:'EUR',FR:'EUR',IT:'EUR',PT:'EUR',AT:'EUR',IE:'EUR',BE:'EUR',NL:'EUR',FI:'EUR',GR:'EUR'};
const deviceRegion=new Intl.Locale(navigator.language).region;
const savedCurrency=(()=>{try{return localStorage.getItem('vault-currency')}catch{return null}})();
let displayCurrency=currencies.includes(savedCurrency)?savedCurrency:regionCurrency[deviceRegion]||'KRW';
const fxWords=[
 ['표시 통화','Display currency','表示通貨','Moneda de visualización'],
 ['예시 환율 · 기준일','Demo rate · date','参考レート・基準日','Tipo de cambio de ejemplo · fecha'],
 ['환율 보기','Rate details','レート詳細','Ver tipo de cambio'],
 ['손실','Loss','損失','Pérdida']
];
const fxText=i=>fxWords[i][column];
function currencyPicker(){
 return '<label>'+fxText(0)+' <select class="fxChoice">'+currencies.map(c=>'<option '+(c===displayCurrency?'selected':'')+'>'+c+'</option>').join('')+'</select></label>';
}
// 한국어 원화 표기: 780000000 → '7억 8,000만 원', 5200 → '5,200원'
function koreanWon(n){
 n=Math.round(n);const eok=Math.floor(n/1e8),man=Math.floor(n%1e8/1e4),rest=n%1e4,f=x=>x.toLocaleString('ko-KR');
 const parts=[eok?f(eok)+'억':'',man?f(man)+'만':'',rest?f(rest):''].filter(Boolean);
 return parts.length?parts.join(' ')+(rest?'원':' 원'):'0원';
}
// 금액 원금·통화·손실 여부. 실제 글은 작성자가 입력한 통화 그대로 보존 (기획서 3쪽)
function amountInfo(row){
 const p=row[12];
 if(p){if(p.amount==null||!p.currency)return null;return {value:Number(p.amount),cur:p.currency,loss:Boolean(p.is_loss)}}
 const a=number(row);return a===null?null:{value:a,cur:'KRW',loss:row[4].includes('손실')};
}
function flexAmount(row,expanded=false){
 const a=amountInfo(row);
 if(!a)return localText('비공개');
 const format=(n,c)=>lang==='ko'&&c==='KRW'?koreanWon(n):new Intl.NumberFormat(lang,{style:'currency',currency:c,currencyDisplay:'code',maximumFractionDigits:c==='KRW'||c==='JPY'?0:2}).format(n);
 const original=(a.loss?fxText(3)+' ':'')+format(a.value,a.cur);
 if(displayCurrency===a.cur)return original;   // 같은 통화는 한 번만
 // 반올림은 마지막 표시 단계에서만
 const converted='≈ '+format(a.value*quote.krw[a.cur]/quote.krw[displayCurrency],displayCurrency);
 const rates=[displayCurrency,a.cur].filter(c=>c!=='KRW').filter((c,i,l)=>l.indexOf(c)===i).map(c=>'1 '+c+' = '+format(quote.krw[c],'KRW')).join(' · ');
 const rate=fxText(1)+' '+quote.date+' · '+rates;
 if(expanded)return '<span>'+original+'</span><details class="fxDetails"><summary>'+converted+' · '+fxText(2)+'</summary><small>'+rate+'</small></details>';
 return '<span>'+original+'</span><small class="fxValue">'+converted+'</small>';
}
document.addEventListener('change',event=>{
 if(!event.target.matches('.fxChoice'))return;
 displayCurrency=event.target.value;
 try{localStorage.setItem('vault-currency',displayCurrency)}catch{}
 if(window.Vault&&Vault.me())Vault.setPreferences(null,displayCurrency);  // 회원은 계정에도 저장
 document.querySelectorAll('.fxChoice').forEach(select=>select.value=displayCurrency);
 render();
 if(event.target.closest('#sheet')&&last)detail(last,!!document.querySelector('.sheetname[data-original]'));
});

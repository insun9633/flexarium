const $=s=>document.querySelector(s),icons={home:'M3 10 12 3l9 7v10h-6v-6H9v6H3z',explore:'M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',create:'M12 4v16 M4 12h16',mine:'M4 4h16v16H4z M7 8h10 M7 12h5',notice:'M5 16h14l-2-3V9a5 5 0 0 0-10 0v4z M10 20h4',up:'M3 10h4v11H3z M7 11l5-8q3 0 2 4l-1 3h6q2 0 1.5 3l-1.5 6q-.3 2-2 2H7',down:'M3 3h4v11H3z M7 13l5 8q3 0 2-4l-1-3h6q2 0 1.5-3l-1.5-6q-.3-2-2-2H7',comment:'M3 4h18v13H9l-6 4z',share:'M12 15V3 M7 8l5-5 5 5 M4 12v9h16v-9',arrow:'M6 18 18 6 M7 6h11v11'};
icons.ranking='M3 21v-7h5v7z M10 21V7h5v14z M17 21V11h4v10z M10 3h5';function ico(k){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
const rows=[
['watch','시계','그린 다이얼에 반한 날','워치로그','실구매액','8,900,000','빛이 닿는 각도마다 초록빛이 달라져요. 몇 달을 고민하다 손목에 올렸습니다.',128,3,12],
['dessert','디저트','딸기가 주인공인 케이크','스윗룸','주문 금액','24,000','첫입부터 마지막 한입까지 딸기가 가득했어요.',96,1,8],
['car','자동차','처음 데려온 실버 쿠페','모터노트','구매금액','비공개','오래 기다려 만난 주말 드라이브 파트너입니다.',184,4,17],
['game','게임','리니지M, 6년의 과금 결산','서버지기','게임 누적액','1,000,000,000','패키지와 월간 결제를 한 장으로 모아본 예시 카드입니다.',237,9,24],
['bag','가방','기념일의 톱 핸들 백','르모노','실구매액','2,480,000','차분한 가죽 결이 마음에 들어 골랐어요.',71,1,4],
['meal','식사','둘이서 즐긴 스시 코스','미식일기','2인 식사 총액','320,000','우리 둘 다 꼽은 베스트는 우니 한 점.',85,2,5],
['jewelry','주얼리','함께 고른 골드 링','오브제','한 쌍 구매액','1,680,000','같은 디자인에 서로 다른 마감으로 맞췄습니다.',55,1,3],
['bike','자전거','첫 카본 로드바이크','라이드온','완성차 구매액','4,250,000','이번 주말에는 한강 자전거길을 달려보려고요.',61,0,4],
['moto','오토바이','주말을 위한 클래식 바이크','나이트런','차량 구매액','9,800,000','처음으로 떠날 투어 코스를 고르는 중입니다.',72,1,6],
['accessory','액세서리','여름을 기다리는 선글라스','오후세시','실구매액','315,000','가벼운 프레임이라 매일 손이 갑니다.',44,0,2]];
const base=rows.slice();
const series={"watch": [["크림색 다이얼 드레스 워치", 3150000, "가죽 스트랩을 한 칸 줄이니 셔츠 소매에 딱 들어갑니다."], ["야광 인덱스 다이버 워치", 6400000, "캠핑 갈 때 시간을 보기 편해서 이 모델로 골랐어요."], ["졸업 기념 오토매틱", 890000, "처음 태엽을 감을 때의 감촉이 아직도 기억납니다."], ["문페이즈를 품은 첫 시계", 14500000, "밤하늘 창 하나 때문에 몇 달을 기다렸습니다."], ["손목에 맞춘 36mm", 2750000, "작은 케이스라 출근할 때 매일 손이 가요."], ["골드 케이스 기념 시계", 28700000, "오래 고민하다 생일에 맞춰 데려왔습니다."], ["중고로 찾은 빈티지 워치", 1740000, "케이스의 작은 흠집도 세월의 기록 같아요."], ["여행용 GMT 한 점", 9900000, "두 번째 시간대를 맞춰두니 여행이 더 기다려집니다."], ["다시 고른 블랙 다이얼", 6400000, "여러 색을 돌고 결국 검정으로 돌아왔어요."]], "bag": [["와인빛 퀼팅 숄더백", 4950000, "검은 코트에 포인트를 주고 싶어 버건디를 골랐어요."], ["주말용 캔버스 토트", 320000, "책 두 권과 텀블러가 여유롭게 들어갑니다."], ["여행에서 만난 미니백", 1860000, "기념품 대신 오래 들 수 있는 작은 가방을 데려왔어요."], ["첫 출근 기념 브리프백", 1240000, "노트북을 넣었을 때 형태가 유지되는 점이 좋았어요."], ["큰맘 먹고 고른 새들백", 5500000, "곡선 실루엣이 마음에 들어 매장에서 두 번 들어봤습니다."], ["중고로 구한 빈티지 백", 790000, "안감 수선까지 마치고 오늘 처음 들고 나왔어요."], ["기내용 가죽 보스턴백", 3380000, "1박 짐이 딱 들어가는 크기로 골랐습니다."], ["결혼기념일의 박스백", 8640000, "금장 잠금장치 소리가 유난히 기분 좋네요."], ["매일 들 나일론 백", 440000, "비 오는 날에도 편하게 들 수 있는 가방입니다."]], "jewelry": [["담수 진주 목걸이", 420000, "알 크기가 조금씩 달라 손으로 만든 느낌이 납니다."], ["다이아 한 알 펜던트", 2150000, "빛이 닿는 각도마다 반짝여서 계속 보게 돼요."], ["화이트 골드 이어링 한 쌍", 780000, "작은 링이라 평소에도 자주 착용할 것 같아요."], ["10주년 테니스 팔찌", 7350000, "기념일 날짜를 작은 카드에 함께 적어 뒀습니다."], ["할머니께 드릴 브로치", 560000, "평소 즐겨 입는 남색 재킷에 맞춰 골랐어요."], ["사파이어 반지 한 점", 3290000, "조명 밖에서도 파란색이 선명한 제품을 찾았어요."], ["얇은 레이어드 링 세트", 290000, "가지고 있던 굵은 반지와 겹쳐 끼니 어울립니다."], ["주문 제작 웨딩 밴드", 4180000, "두 사람의 필체로 안쪽 각인을 넣었어요."], ["첫 금 체인 팔찌", 1320000, "착용감 때문에 잠금장치 모양까지 비교했습니다."]], "game": [["명조, 월정액부터 모은 기록", 180000, "결제 내역을 모아보니 작은 금액도 꽤 쌓였네요."], ["원신 복귀 후 1년 결산", 1280000, "복귀한 달부터 이번 달까지 결제한 금액만 더했어요."], ["로스트아크 원정대 기록", 14500000, "여러 캐릭터에 나눠 쓴 금액을 한 장에 모았습니다."], ["발로란트 스킨 보관함", 960000, "자주 드는 무기 위주로 스킨을 골랐습니다."], ["리니지M 서버 이전 전 결산", 78000000, "서버를 옮기기 전에 기존 결제분을 따로 정리했어요."], ["라스트 Z 시즌 결제 노트", 2470000, "시즌 첫날부터 종료일까지 기간을 고정했습니다."], ["젠레스 존 제로 소장 기록", 540000, "복각 때 쓴 패키지까지 넣은 누적 기록입니다."], ["MMORPG 길드장 5년 기록", 126000000, "이벤트 결제와 월간 상품의 중복을 빼고 집계했어요."], ["리듬 게임 DLC 모음", 312000, "즐겨 치는 곡이 있는 팩만 모았습니다."]], "dessert": [["주말 마카롱 선물 상자", 38000, "각자 좋아하는 맛 하나씩 고르니 금방 비었어요."], ["수제 봉봉 초콜릿", 64000, "한 알마다 속 재료가 달라서 천천히 맛봤어요."], ["생일에 주문한 딸기 케이크", 98000, "초를 꽂기 아까울 만큼 딸기가 촘촘했습니다."], ["오후의 말차 파르페", 22000, "맨 아래 팥까지 같이 떠먹는 게 가장 맛있었어요."], ["피스타치오 젤라토 두 컵", 18000, "산책 끝에 나눠 먹은 오늘의 작은 플렉스."], ["호텔 애프터눈티 디저트 박스", 145000, "여럿이 나눠 먹기 좋아 모임 선물로 골랐습니다."], ["밤 크림 몽블랑", 16500, "포크로 가르면 안쪽 머랭이 바삭하게 부서져요."], ["돌잔치 축하 케이크", 265000, "가족 사진 색감에 맞춰 주문한 한 판입니다."], ["동네 빵집 타르트 모둠", 42000, "레몬과 무화과 중 어떤 게 더 좋을지 아직 고민돼요."]], "meal": [["두 사람의 한우 코스", 385000, "기념일이라 마지막 솥밥까지 천천히 즐겼어요."], ["셋이서 간 한식 다이닝", 450000, "계절 나물을 다르게 낸 전채가 기억에 남아요."], ["혼자 즐긴 스시 런치", 85000, "카운터 끝자리에서 차분하게 먹은 점심입니다."], ["가족 네 명의 장어구이", 248000, "부모님 단골집에서 오랜만에 제가 계산했어요."], ["친구와 나눈 트러플 파스타", 118000, "향이 좋았던 파스타 두 접시와 음료까지 포함했어요."], ["한 팀만 받는 셰프 테이블", 920000, "네 사람이 함께 먹은 전체 결제 금액입니다."], ["두 사람의 와인 페어링 디너", 612000, "음식과 잔이 바뀔 때마다 분위기도 달라졌어요."], ["퇴근 후 야키토리 코스", 156000, "동료와 먹은 꼬치 코스에 추가 메뉴 두 가지를 더했어요."], ["가족 모임 중식 코스", 720000, "여섯 명이 원탁에 모인 날의 식사 총액이에요."]], "bike": [["출퇴근용 그래블 바이크", 2180000, "강변 자갈길까지 달리려고 타이어 폭을 넓혔어요."], ["첫 장거리 엔듀런스 로드", 5450000, "등이 편한 지오메트리를 보고 완성차로 골랐습니다."], ["접어서 싣는 미니벨로", 1460000, "현관 한쪽에 보관할 수 있어 부담이 줄었어요."], ["전자 변속 레이스 로드", 11200000, "긴 업힐에서 변속 감각이 기대됩니다."], ["주말 임도용 하드테일", 1860000, "산길 입문을 위한 첫 산악자전거예요."], ["도심용 벨트 드라이브", 2450000, "체인 오일 관리가 편한 모델을 찾았어요."], ["장보기용 전기 자전거", 3390000, "장바구니가 들어가는 짐받이가 결정적이었어요."], ["티타늄 투어링 바이크", 8600000, "오래 보유할 여행용 자전거로 조립 완료품을 구매했습니다."], ["가족과 함께 탈 하이브리드", 690000, "속도보다 편하게 오래 타는 쪽으로 골랐습니다."]], "car": [["가족 여행용 중고 SUV", 37800000, "유모차와 캠핑 짐을 함께 실어보고 계약했어요."], ["첫 전기 세단 인수", 52400000, "충전 동선을 확인하고 출퇴근용으로 골랐습니다."], ["주말용 로드스터", 49500000, "지붕을 열고 첫 드라이브를 다녀왔어요."], ["새 차로 맞이한 왜건", 71800000, "뒷좌석을 접으면 자전거가 들어가는 점이 좋았어요."], ["복원된 클래식 세단", 28600000, "정비 기록이 잘 남아 있는 차량을 찾았습니다."], ["기다리던 스포츠 쿠페", 162000000, "출고일에 맞춰 휴가까지 냈습니다."], ["도심용 중고 경차", 8600000, "좁은 골목 주차가 편해서 자주 타게 돼요."], ["장거리용 하이브리드 SUV", 46900000, "첫 주유 후 실연비를 기록하기 시작했어요."], ["아버지께 물려받던 차에서 독립", 31400000, "제 이름으로 처음 구매한 준중형 세단입니다."]], "moto": [["장거리용 어드벤처 바이크", 21800000, "짐을 실은 상태로 시승한 뒤 결정했어요."], ["서킷 입문 스포츠 바이크", 12900000, "새 시즌에 맞춰 기본 세팅부터 차근차근 배웁니다."], ["도심용 클래식 스쿠터", 5400000, "발판 공간이 넉넉한 모델을 찾았어요."], ["첫 쿼터급 네이키드", 6800000, "가벼운 차체 덕에 골목길에서도 편합니다."], ["박서 엔진 투어러", 28900000, "긴 여행을 위해 안장이 편한 모델을 골랐습니다."], ["중고 카페레이서 인수", 7500000, "전 차주가 남긴 관리 노트까지 함께 받았어요."], ["오프로드 입문용 듀얼퍼포즈", 8900000, "주말 비포장 코스를 달릴 생각에 설렙니다."], ["꿈꾸던 대형 크루저", 36700000, "낮은 시트에 처음 앉던 날을 잊기 어렵습니다."], ["첫 배달 아닌 여행용 스쿠터", 4250000, "근교 바닷길을 천천히 달릴 용도로 마련했어요."]], "accessory": [["가죽 벨트 한 줄", 285000, "오래 쓰던 버클과 어울리는 짙은 갈색입니다."], ["실크 스카프 첫 구매", 410000, "단색 코트에 가볍게 묶어 봤어요."], ["이니셜을 새긴 카드지갑", 368000, "매일 들고 다니는 물건이라 각인을 넣었습니다."], ["여름용 티타늄 안경테", 520000, "오래 써도 콧등이 편한 테를 골랐어요."], ["장인의 가죽 키링", 128000, "자주 잃어버리는 열쇠에 밝은 색을 달았습니다."], ["캐시미어 머플러", 690000, "매장에서 만져 보고 부드러운 촉감에 반했어요."], ["첫 만년필과 펜 파우치", 875000, "세트로 구매한 두 품목의 합계입니다."], ["여행용 가죽 여권 케이스", 245000, "가방 속에서 한눈에 찾을 수 있는 색입니다."], ["커스텀 버클 벨트", 940000, "기념일 날짜를 버클 안쪽에 새겼습니다."]]};
const authors=["소금라떼", "서랍한켠", "한강산책", "취향메모", "민트로그", "오후기록", "달빛수집", "작은사치", "주말일기"];
const kind=r=>r[0].split(':')[0];
const labels={watch:'실구매액',dessert:'주문 금액',car:'차량 구매액',game:'게임 누적액',bag:'실구매액',meal:'식사 총액',jewelry:'구매 건 총액',bike:'완성차 구매액',moto:'차량 구매액',accessory:'실구매액'};
for(let i=0;i<9;i++){
 base.forEach((r,j)=>{
  const [title,amount,story]=series[r[0]][i],id=r[0]+':'+(i+1);
  rows.push([id,r[1],title,authors[(i+j)%9],labels[r[0]],amount.toLocaleString('ko-KR'),story,17+(i*53+j*37)%211,(i+j)%7,2+(i*7+j)%18]);
 });
}

const sampleTags=Object.keys(storySamples);
const tags=["그냥 자랑", "돈지랄한 날", "아 진짜 돈아깝다", "기분값 결제 완료", "드디어 내 거", "풀세트로 질렀다", "한정판 잡았다", "내 돈 주고 첫 ○○", "고민은 결제 후에", "취미는 장비부터", "비싸도 또 산다", "너한테는 안 아깝다", "돈으로 시간 샀다", "이 가격에 구한 내가 승자", "내가 왜 쏜다고 했지", "내가 낸 지각세", "아끼려다 더 썼다", "내 통장에 얹혀사는 중", "확률한테 졌다", "비싼 수업료 냈다"];
const tagFields=['watch','bag','jewelry','game','dessert','meal','bike','car','moto','accessory'];
const legacyTags={
 watch:[5,5,2,5,5,5,5,8,2,5], bag:[5,5,6,5,2,5,8,6,5,6],
 jewelry:[5,5,5,5,5,5,5,5,5,5], game:[9,5,5,2,5,9,5,5,9,8],
 dessert:[5,5,5,5,5,5,6,5,5,5], meal:[5,7,5,5,7,5,5,5,5,7],
 bike:[2,2,2,6,2,2,6,6,2,5], car:[5,6,6,5,6,8,5,6,6,5],
 moto:[5,2,2,6,2,2,8,2,5,5],accessory:[5,5,5,5,6,6,5,2,6,5]};
rows.forEach(r=>r[10]=sampleTags[legacyTags[kind(r)][Number(r[0].split(':')[1]||0)]]);
const additions=[];
for(let i=0;i<10;i++){
 sampleTags.forEach((tag,j)=>{
  const f=(i+j)%10,key=tagFields[f],category=base.find(r=>kind(r)===key)[1];
  const [title,amount,body]=storySamples[tag][f];
  const amountType=j===10&&f===2?'손실액':'사연 속 금액';
  additions.push([key+':story'+(j+1),category,title,authors[(i+2*j)%authors.length],amountType,Number(amount).toLocaleString('ko-KR'),body,12+(i*23+j*17)%135,(i+j)%4,1+(i*2+j)%9,tag,true]);
 });
}
rows.unshift(...additions.filter(r=>sampleTags.indexOf(r[10])>=11),...additions.filter(r=>sampleTags.indexOf(r[10])<11));
const fieldSymbols=new Map(extraFields.map(([key,,symbol])=>[key,symbol]));
const fieldStories=extraFields.flatMap(([key,category,,stories],fieldIndex)=>
 stories.map(([title,basis,amount,body,tag],i)=>[
   key+':'+(i+1),category,title,authors[(fieldIndex+i)%authors.length],basis,
   amount.toLocaleString('ko-KR'),body,12+fieldIndex,0,1,tag,true
 ]));
rows.unshift(...fieldStories);

// =====================================================================
// 여기부터 화면 동작 — 샘플 소스의 동작을 유지하고 글로벌 기획서(2026-12-03) 기능을 더했습니다.
// 새 화면 문구는 T('한국어') 로 쓰고 locales-extra.js 에 4개 언어 번역이 있습니다.
// 사람이 쓴 내용(제목·본문·댓글·닉네임)은 data-ugc 로 표시해 번역기가 건드리지 않게 합니다.
// =====================================================================
icons.user='M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5';
const TAG_IDS=['brag','splurge','waste','mood','finally_mine','full_set','limited','first_buy','buy_first','gear_first','buy_again','worth_for_you','bought_time','deal','my_treat','late_tax','saving_backfired','subscriptions','lost_odds','lesson'];
const tagIdOf=ko=>TAG_IDS[tags.indexOf(ko)],tagNameOf=id=>tags[TAG_IDS.indexOf(id)]||id;
const FIELDS=[...base.map(r=>[kind(r),r[1]]),...extraFields.map(f=>[f[0],f[1]])];
const fieldName=k=>(FIELDS.find(f=>f[0]===k)||[k,k])[1],fieldKeyOf=ko=>(FIELDS.find(f=>f[1]===ko)||[])[0];
const COUNTRY_CODES=['KR','US','JP','ES'],LANG_NAMES={ko:'한국어',en:'English',ja:'日本語',es:'Español'};
const AMOUNT_TYPES=['실구매액','구입액','주문 금액','매수액','공사비','실현 손실액','사연 속 금액'];
const REPORT_REASONS=[['personal_info','연락처·계좌·영수증 개인정보 노출'],['spam','스팸·홍보'],['abuse','욕설·혐오'],['false_info','허위·과장 의심'],['other','기타']];

let selectedTag='',onlyNew=false;
function storyChips(){
 return ['',...tags].map(tag=>'<button type="button" class="tagChip" data-act="tag" data-tag="'+tag+'" aria-pressed="'+(tag===selectedTag)+'">'+(tag?'# '+tag:'모든 태그')+'</button>').join('');
}
function storyChoices(sel){
 return tags.map(tag=>'<label class="writeChip"><input type="radio" name="storyChoice" value="'+tag+'" required '+(tag===(sel||selectedTag||'그냥 자랑')?'checked':'')+'><span># '+tag+'</span></label>').join('');
}
$('#newStories').onchange=e=>{onlyNew=e.target.checked;render()};
function storyBadge(r){return '<span class="storyBadge"># '+r[10]+'</span>'}
function pic(r){let [k,n]=r[0].split(':');if(n&&n.startsWith('u-'))return 'img/'+(k==='game'?'game-1':k)+'.webp';return 'img/'+k+(n?'-'+((Number(n.replace("story",""))-1)%2+1):'')+'.webp'}
function gamerank(v){return v>=1e8?'CENTURION SOVEREIGN':v>=5e7?'BLACK VIP':v>=1e7?'GOLD WHALE':v>=1e6?'SILVER SUPPORTER':'PLAYER'}
// 랭킹 비교액(원화). 실제 글은 게시일 환율로 고정된 amount_krw, 환율 없으면 랭킹 대기(null)
function number(r){if(r[12])return r[12].amount_krw==null?null:Number(r[12].amount_krw);return r[5]==='비공개'?null:Number(r[5].replaceAll(',',''))}
const order=['전체','시계','가방','주얼리','게임','디저트','식사','자전거','자동차','오토바이','액세서리',...extraFields.map(field=>field[1])];
let rankCat='전체',fromRank=false,current='전체',last=null,lastView=null;const votes={},comments={},commentCache={};
function esc(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const isUser=r=>Boolean(r&&r[12]);
const ownImage=r=>r[12]?.images?.[0]||null;   // 첫 장 = 대표 사진
const imagesOf=r=>r[12]?.images||[];
icons.photo='M3 7h4l2-3h6l2 3h4v13H3z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z';
const photoCount=n=>n>1?'<span class="photoCount">'+ico('photo')+n+'</span>':'';
// 여러 장이면 옆으로 넘겨 보는 사진 묶음 (휴대폰은 밀어서, PC는 ‹ › 버튼)
function galleryHTML(urls){
 return '<div class="gallery"><div class="gTrack">'+urls.map((u,i)=>'<img class="photo" alt="" '+(i?'loading="lazy" ':'')+'src="'+esc(u)+'">').join('')+'</div><span class="gCount">1 / '+urls.length+'</span><button type="button" class="gNav gPrev" aria-label="'+esc(T('이전 사진'))+'">‹</button><button type="button" class="gNav gNext" aria-label="'+esc(T('다음 사진'))+'">›</button></div>';
}
function bindGalleries(root=document){
 root.querySelectorAll('.gallery').forEach(g=>{const tr=g.querySelector('.gTrack'),n=tr.children.length,c=g.querySelector('.gCount');
  tr.onscroll=()=>{c.textContent=Math.min(n,Math.round(tr.scrollLeft/tr.clientWidth)+1)+' / '+n};
  g.querySelector('.gPrev').onclick=()=>tr.scrollBy({left:-tr.clientWidth,behavior:'smooth'});
  g.querySelector('.gNext').onclick=()=>tr.scrollBy({left:tr.clientWidth,behavior:'smooth'})});
}
const coverOrGallery=(r)=>{const imgs=imagesOf(r);return imgs.length>1?galleryHTML(imgs.map(Vault.imageUrl)):visual(r)};
function visual(r){
 const img=ownImage(r);
 if(img)return '<img class="photo" alt="" loading="lazy" decoding="async" src="'+esc(Vault.imageUrl(img))+'" onerror="this.remove()">';
 if(fieldSymbols.has(kind(r)))return '<div class="fieldArt"><b aria-hidden="true">'+fieldSymbols.get(kind(r))+'</b><span>'+r[1]+'</span></div>';
 return r[0]==='game'?'<div class="game"><small>GAMING & GACHA</small><b>₩ '+r[5]+'</b><small>CENTURION SOVEREIGN</small></div>':'<img class="photo" alt="'+esc(r[1])+' 예시 사진" loading="lazy" decoding="async" src="'+pic(r)+'">';
}

// ---------- 알림 (열린 시트 위에도 보이도록 popover 사용) ----------
const canPop='showPopover' in HTMLElement.prototype;
function pop(el,show){el.classList.toggle('atTop',sheetIsOpen());if(!canPop)return;try{if(el.matches(':popover-open'))el.hidePopover();if(show)el.showPopover()}catch{}}
function msg(t){const el=$('#toast');el.textContent=t;pop(el,true);clearTimeout(msg.timer);msg.timer=setTimeout(()=>{el.textContent='';pop(el,false)},2600)}
function actionToast(text,label,onClick,ms=5000){
 const el=$('#actionToast');el.innerHTML='<span>'+esc(text)+'</span><button type="button" class="gold small" id="atGo">'+esc(label)+'</button><button type="button" id="atX" aria-label="'+esc(T('닫기'))+'">✕</button>';
 el.hidden=false;pop(el,true);const hide=()=>{el.hidden=true;pop(el,false)};
 $('#atGo').onclick=()=>{hide();onClick()};$('#atX').onclick=hide;clearTimeout(actionToast.timer);actionToast.timer=setTimeout(hide,ms);
}
// =====================================================================
// 화면(시트) 전환: 앱처럼 부드럽게
//  · 열기: 아래에서 위로 / 닫기: 아래로 (손잡이를 끌어내려도 닫힘)
//  · 시트 안에서 다른 화면으로: 앞으로 가면 오른쪽에서, 뒤로(‹·취소·수정하기) 가면 왼쪽에서
//  · 같은 화면을 다시 그릴 때(좋아요, 댓글 등록 등)는 움직이지 않음
//  · 휴대폰 뒤로가기는 열린 화면만 닫음 (시트를 열 때 방문 기록 하나 추가)
// =====================================================================
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let ignorePop=false,closingTimer=null,navHint=null;
const sheetIsOpen=()=>$('#sheet').open&&!closingTimer;
const setNav=dir=>{navHint={dir,at:Date.now()}};
function openSheet(t,html){
 const d=$('#sheet'),body=$('#body'),wasOpen=sheetIsOpen(),wasClosing=Boolean(closingTimer),prevTitle=$('#mt').textContent;
 if(wasClosing){clearTimeout(closingTimer);closingTimer=null;d.classList.remove('closing');d.style.transform='';d.style.transition=''}
 const hint=navHint&&Date.now()-navHint.at<1500?navHint.dir:null;navHint=null;
 const dir=(wasOpen||wasClosing)?(hint||(prevTitle!==t?'fwd':null)):null;
 $('#mt').textContent=t;body.innerHTML=html;
 if(!d.open){d.showModal();if(!history.state?.bvSheet)history.pushState({bvSheet:true},'')}
 if(dir&&!reduceMotion.matches){body.classList.remove('slideFwd','slideBack');void body.offsetWidth;body.classList.add(dir==='back'?'slideBack':'slideFwd')}
 d.scrollTop=0;
}
function finishClose(){const d=$('#sheet');closingTimer=null;d.classList.remove('closing');d.style.transform='';d.style.transition='';if(d.open)d.close()}
function animateClose(fromDrag){
 const d=$('#sheet');if(!d.open||closingTimer)return;
 if(reduceMotion.matches){finishClose();return}
 if(fromDrag){d.style.transition='transform .2s ease-in';d.style.transform='translateY(100%)'}else d.classList.add('closing');
 closingTimer=setTimeout(finishClose,fromDrag?200:230);
}
function closeSheet(){animateClose();fromRank=false}
window.addEventListener('popstate',()=>{if(ignorePop){ignorePop=false;return}if($('#sheet').open)animateClose()});
$('#sheet').addEventListener('close',()=>setTimeout(()=>{if(!$('#sheet').open&&history.state?.bvSheet){ignorePop=true;history.back()}},0));
$('#sheet').addEventListener('cancel',e=>{e.preventDefault();closeSheet()});   // Esc 키도 부드럽게
// 버튼을 누를 때 어느 방향으로 넘어갈지 미리 정해 둠
const NAV_ACTS=new Set(['detail','comments','ranking','rankdetail','editpost','delpost','report','login','mine','right','ads','create','loaddraft','langsheet','explore','share','notice']);
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(b.classList.contains('navback')||a==='backtoform'||/^‹/.test(b.textContent.trim()))setNav('back');else if(NAV_ACTS.has(a))setNav('fwd')},true);
// 휴대폰: 시트 머리를 아래로 끌어내리면 닫힘
(()=>{const d=$('#sheet'),h=$('.sheethead');let y0=null,dy=0;
 h.addEventListener('touchstart',e=>{if(!window.matchMedia('(max-width:720px)').matches)return;y0=e.touches[0].clientY;dy=0;d.style.transition='none'},{passive:true});
 h.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);d.style.transform='translateY('+dy+'px)'},{passive:true});
 h.addEventListener('touchend',()=>{if(y0==null)return;y0=null;if(dy>90){animateClose(true);fromRank=false}else{d.style.transition='transform .2s ease-out';d.style.transform=''}});
})();
const ERR={IMAGE_TOO_MANY:'사진은 최대 10장까지 올릴 수 있습니다.',NO_SESSION:'세션이 없습니다. 다시 시도해 주세요.',TERMS_REQUIRED:'약관 확인이 필요합니다.',INVALID_EMAIL:'이메일 형식을 확인해 주세요.',INVALID_NICKNAME:'닉네임은 글자·숫자 2~10자로, 공백과 기호 없이 입력해 주세요.',BANNED_NICKNAME:'사용할 수 없는 단어가 들어 있습니다.',NICKNAME_TAKEN:'이미 사용 중인 닉네임입니다.',CODE_WRONG:'코드가 맞지 않습니다.',CODE_EXPIRED:'코드가 만료됐습니다. 코드를 다시 받아 주세요.',CODE_REISSUE:'입력 횟수를 넘었습니다. 코드를 다시 받아 주세요.',CODE_TOO_SOON:'잠시 후 다시 요청해 주세요.',INVALID_TITLE:'카드 이름을 1~60자로 입력해 주세요.',INVALID_BODY:'내용을 1~500자로 입력해 주세요.',FORBIDDEN:'권한이 없습니다.',NOT_FOUND:'게시글을 찾을 수 없습니다.',LOGIN_REQUIRED:'계정 연결이 필요합니다.',ALREADY_REPORTED:'이미 신고한 게시글입니다.',IMAGE_MEMBERS_ONLY:'사진은 회원만 올릴 수 있습니다.',IMAGE_INVALID:'사진을 확인해 주세요. (본인 사진, 10장까지)',IMAGE_TYPE:'이미지 파일만 올릴 수 있습니다.',UPLOAD_FAILED:'사진을 올리지 못했습니다.',STORAGE_FULL:'이 기기의 저장 공간이 부족합니다. (체험 모드)',NETWORK:'서버에 연결하지 못했습니다. 작성 내용은 초안으로 보관했습니다.',SERVER_ONLY:'실서비스에서는 광고 서버 확인 후 지급됩니다.'};
const errText=(code,extra={})=>T(ERR[code]||'문제가 생겼습니다. 다시 시도해 주세요.')+(code==='CODE_WRONG'&&extra.remaining!=null?' '+T('(남은 시도 {n}회)',{n:extra.remaining}):'');
const relTime=ms=>{const s=(Date.now()-ms)/1000,f=new Intl.RelativeTimeFormat(lang,{numeric:'auto'});return s<60?f.format(0,'second'):s<3600?f.format(-Math.floor(s/60),'minute'):s<86400?f.format(-Math.floor(s/3600),'hour'):f.format(-Math.floor(s/86400),'day')};
const authorOf=r=>{const p=r[12];if(!p)return r[3];return p.author_is_guest||!p.author_name?T('비회원'):'<span data-ugc>'+esc(p.author_name)+'</span>'};
const timeOf=r=>relTime(r[12]?r[12].created_at:Date.now()-(rows.indexOf(r)-userRows.length+1)*3600e3);

// ---------- 반응: 화면은 바로 바꾸고, 마지막 상태만 저장 (빠르게 두 번 눌러도 한 건) ----------
const initialRecognition=new Map(rows.map((r,i)=>[r[0],(i*37+17)%89]));
const recognized=new Set();
let rankMode='amount';
function reaction(r,k){let idx=k==='up'?7:k==='down'?8:9;return k==='comment'?thread(r).length:r[idx]+Number(votes[r[0]]===k)}
function btn(r,k){let action=k==='comment'?'comments':k;return '<button data-act="'+action+'" data-id="'+r[0]+'" aria-label="'+({up:'좋아요',down:'싫어요',comment:'댓글',share:'공유'}[k])+'" class="'+(votes[r[0]]===k?'on':'')+'">'+ico(k)+(k==='share'?'':reaction(r,k))+'</button>'}
function recognition(r){return (initialRecognition.get(r[0])||0)+Number(recognized.has(r[0]))}
function recognitionButton(r){return '<button type="button" class="recognize" data-act="recognize" data-id="'+r[0]+'" aria-pressed="'+recognized.has(r[0])+'">플렉스 인정! <b>'+recognition(r)+'</b></button>'}
function rankSwitch(){return '<div class="rankSwitch" role="group" aria-label="랭킹 정렬">'+[['amount','금액순'],['recognition','플렉스 인정순']].map(([id,label])=>'<button type="button" data-act="rankmode" data-mode="'+id+'" aria-pressed="'+(rankMode===id)+'">'+label+'</button>').join('')+'</div>'}
const pendingReaction=new Map();
function saveReaction(r){
 clearTimeout(pendingReaction.get(r[0]));
 pendingReaction.set(r[0],setTimeout(async()=>{
  pendingReaction.delete(r[0]);
  const state={respect:recognized.has(r[0]),vote:votes[r[0]]==='up'?1:votes[r[0]]==='down'?-1:0};
  const res=await Vault.setReaction(isUser(r)?r[12].id:r[0],state,!isUser(r));
  if(!res.ok)msg(errText(res.error));
 },400));
}
function applyMyReactions(map){
 for(const r of rows){const s=map[isUser(r)?r[12].id:r[0]];if(!s)continue;
  if(s.respect)recognized.add(r[0]);else recognized.delete(r[0]);votes[r[0]]=s.vote===1?'up':s.vote===-1?'down':null;}
}

// ---------- 광고 지면 (기획서 7쪽). 광고 제거 권리가 있으면 자동 배너·직판 숨김 ----------
function banner(label,position){
 if(Vault.rights().adFree)return '';
 const id=position?' id="feed-ad-'+position+'"':'';
 return '<aside class="sampleBanner"'+id+' aria-label="'+label+' 광고 예시"><small>광고 · SAMPLE</small><strong>'+label+' 배너</strong></aside>';
}

// ---------- 카드·피드 ----------
function card(r){
 const ugc=isUser(r)?' data-ugc':'';
 return '<article class="tile'+(r[12]?.gold?' goldBorder':'')+'"><button class="tilemain" data-act="detail" data-id="'+r[0]+'"><div class="visual">'+visual(r)+photoCount(imagesOf(r).length)+'<span class="catlabel storyLead"># '+r[10]+'</span></div><div class="caption"><span class="domainName">'+r[1]+'</span><span class="by">'+authorOf(r)+' · '+timeOf(r)+'</span><h3'+ugc+'>'+esc(r[2])+'</h3><p class="price">'+(r[4]?r[4]+' · ':'')+flexAmount(r)+'</p></div></button><div class="actions">'+recognitionButton(r)+['up','down','comment','share'].map(k=>btn(r,k)).join('')+'</div></article>';
}
const visibleRows=()=>{const hid=Vault.hiddenSamples();return rows.filter(r=>!hid.includes(r[0]))};
// 피드는 24개씩 나눠 그리고, 끝에 닿으면 다음 묶음을 붙입니다 (광고 순번은 이어서 4·8·12…)
const PAGE=24;let feedLimit=PAGE,feedKey='';
function activeFilterNames(){
 return [country!=='ALL'&&T(countryNames[country]),country==='ALL'&&langFilter!=='ALL'&&LANG_NAMES[langFilter],current!=='전체'&&current,selectedTag&&'# '+selectedTag,onlyNew&&'신규 예시만'].filter(Boolean);
}
function render(){
 $('#spot').hidden=country!=='ALL';showWing();$('#tagFilter').innerHTML=storyChips();
 const lf=$('#langFilterWrap');if(lf)lf.hidden=country!=='ALL';
 const key=[country,langFilter,current,selectedTag,onlyNew,$('#sort').value].join('|');let changed=false;if(key!==feedKey){changed=Boolean(feedKey);feedKey=key;feedLimit=PAGE}
 let out=visibleRows().filter(regionMatches).filter(r=>(current==='전체'||current===r[1])&&(!selectedTag||r[10]===selectedTag)&&(!onlyNew||r[11]));
 if($('#sort').value==='hot')out.sort((a,b)=>b[7]+b[9]-a[7]-a[9]);
 $('#feedCount').textContent=out.length+'개';
 $('#cats').innerHTML=order.map(c=>'<button class="chip '+(c===current?'sel':'')+'" aria-pressed="'+(c===current)+'" data-act="filter" data-cat="'+c+'">'+c+'</button>').join('');
 // 적용 중인 조건을 항상 보여 주고 한 번에 해제 (재방문 때 남아 있는 국가 필터 포함)
 const names=activeFilterNames(),af=$('#activeFilters');
 af.hidden=!names.length;af.innerHTML=names.length?'<span>'+T('필터 적용 중')+'</span><b>'+names.map(esc).join(' · ')+'</b><button class="linkbtn" data-act="resetFilters">'+T('모두 해제')+'</button>':'';
 const sum=$('#settingsSummary');if(sum)sum.textContent=[T(countryNames[country]),LANG_NAMES[lang],displayCurrency].join(' · ');
 const shown=out.slice(0,feedLimit),left=out.length-shown.length;
 $('#cards').classList.remove('feedIn');   // 더 보기·다시 그리기 때는 움직이지 않음
 $('#cards').innerHTML=shown.map((r,i)=>card(r)+((i+1)%4===0?banner('피드',i+1):'')).join('')
  +(left>0?'<button class="row moreBtn" id="feedMore" data-act="more">'+T('더 보기 ({n}개 남음)',{n:left})+'</button>':'')
  ||'<div class="emptyState"><p class="hint">일치하는 게시글이 없습니다.</p><button class="subtle" data-act="resetFilters">'+T('조건 모두 해제')+'</button></div>';
 watchMore();
 if(changed&&!reduceMotion.matches){const c=$('#cards');c.classList.remove('feedIn');void c.offsetWidth;c.classList.add('feedIn')}
}
// 목록 끝 근처에 오면 자동으로 다음 24개
const moreObserver='IntersectionObserver' in window?new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))loadMore()},{rootMargin:'600px'}):null;
function watchMore(){if(!moreObserver)return;moreObserver.disconnect();const m=$('#feedMore');if(m)moreObserver.observe(m)}
function loadMore(){feedLimit+=PAGE;render()}
// ---------- 실제 글(DB) 불러오기 ----------
let userRows=[];
function rowFromPost(p){
 const key=FIELDS.some(f=>f[0]===p.category_key)?p.category_key:'accessory';
 const myR=p._mine||{};
 const row=[key+':u-'+p.id,fieldName(key),p.title,p.author_name||'',p.amount_type||'',p.amount_krw==null?'비공개':Number(p.amount_krw).toLocaleString('ko-KR'),p.body||'',
  (p.up_count||0)-(myR.vote===1?1:0),(p.down_count||0)-(myR.vote===-1?1:0),p.comment_count||0,tagNameOf(p.tag_id),false,p];
 initialRecognition.set(row[0],(p.respect_count||0)-(myR.respect?1:0));
 return row;
}
async function loadPosts(){
 const [res,mine]=await Promise.all([Vault.listPosts(),Vault.myReactions()]);
 if(!res.ok){msg(errText(res.error));return}
 res.posts.forEach(p=>p._mine=mine[p.id]);
 const fresh=res.posts.map(rowFromPost);
 rows.splice(0,userRows.length,...fresh);userRows=fresh;
 applyMyReactions({...Vault.sampleReactions(),...mine});
 render();
}
const myRows=()=>{const u=Vault.me();return u?userRows.filter(r=>r[12].user_id===u.id):[]};

// ---------- 게시글 상세 ----------
function detail(r,original=false){
 if(!r)return;last=r;lastView=()=>detail(r,original);const p=r[12],u=Vault.me(),mine=p&&u&&p.user_id===u.id,ugc=p?' data-ugc':'';
 const langNote=p&&p.lang!==lang?'<span class="origLang">'+T('원문 · {lang}',{lang:LANG_NAMES[p.lang]||p.lang})+'</span>':'';
 const tools=p?'<div class="ownerbar">'+(mine?'<button class="subtle" data-act="editpost" data-id="'+r[0]+'">'+T('수정')+'</button><button class="subtle" data-act="delpost" data-id="'+r[0]+'">'+T('삭제')+'</button>':'')+(mine?'':'<button class="subtle reportbtn" data-act="report" data-id="'+r[0]+'">'+T('신고·차단')+'</button>')+'</div>'
  :'<div class="ownerbar"><button class="subtle reportbtn" data-act="report" data-id="'+r[0]+'">'+T('신고')+'</button></div>';
 const shortPost=(r[6]||'').length<60&&thread(r).length<2;   // 짧은 글이면 최하단 배너 생략
 openSheet(T('플렉스 카드'),(fromRank?'<button class="subtle" data-act="ranking" data-cat="'+rankCat+'">‹ 랭킹 목록</button>':'')
  +'<div class="visual'+(p?.gold?' goldBorder':'')+'">'+coverOrGallery(r)+'</div>'+storyBadge(r)
  +'<span class="tagline">'+r[1]+' · '+(p?T(ownImage(r)?'직접 올린 사진':'분야 대표 이미지·그래픽'):'예시 카드 · 분야 대표 이미지·그래픽')+'</span>'+langNote
  +'<h2 class="sheetname" '+(original?'data-original':'')+ugc+'>'+esc(r[2])+'</h2><p class="hint">'+authorOf(r)+(p?' · '+timeOf(r):'')+'</p>'
  +'<div class="amount">'+flexAmount(r,true)+'</div><div class="localOptions">'+currencyPicker()+'</div><p class="hint">'+r[4]+'</p>'
  +'<p class="story" '+(original?'data-original':'')+ugc+'>'+esc(r[6])+'</p>'
  +(!p&&column&&hasVersion(r)?'<button class="subtle" data-act="'+(original?'translated':'original')+'" data-id="'+r[0]+'">'+(original?'번역 보기':'원문')+'</button>':'')
  +(kind(r)==='game'&&!r[11]&&!p?'<p class="tagline">'+gamerank(number(r))+'</p><p class="hint">게임별 결제 누적액 예시</p>':'')
  +banner('본문 하단')+'<div class="actions">'+recognitionButton(r)+['up','down','comment','share'].map(k=>btn(r,k)).join('')+'</div>'+tools
  +threadView(r)+'<section class="related"><h3>같은 분야 이야기</h3>'+relatedStories(r)+'</section>'+(shortPost?'':banner('게시글 최하단')));
 bindReply(r,detail);bindGalleries($('#body'));
 if(p&&!commentCache[r[0]])loadComments(r).then(()=>{if(last===r&&sheetIsOpen())detail(r,original)});
}
function relatedStories(r){
 const others=visibleRows().filter(regionMatches).filter(item=>item[1]===r[1]&&item[0]!==r[0]).slice(0,2);
 return others.map(item=>'<button class="row" data-act="detail" data-id="'+item[0]+'"'+(isUser(item)?' data-ugc':'')+'>'+esc(item[2])+'</button>').join('');
}

// ---------- 댓글 (샘플은 이 화면에서만, 실제 글은 DB) ----------
const commentSamples={
 watch:['자연광에서 다이얼 색이 정말 예쁘겠어요.','손목에 올렸을 때 무게감은 어떤가요?'],
 dessert:['단면이 너무 예뻐요.','혼자 먹기에는 양이 어느 정도였어요?'],
 game:['이렇게 모아서 보니까 규모가 실감 나네요.','그중 제일 기억에 남는 결제가 궁금해요.'],
 bag:['어떤 옷에 제일 자주 매치하세요?','실제로 써 보니 수납은 어떤가요?'],
 meal:['다시 가면 뭘 먼저 주문하고 싶으세요?','저도 다음 기념일 후보에 넣었어요.'],
 car:['실제로 타 보고 가장 마음에 든 점이 궁금해요.','다음 드라이브 후기도 기다릴게요.'],
 bike:['첫 라이딩은 어디로 가셨나요?','직접 타 본 느낌도 궁금하네요.'],
 moto:['첫 투어 후기도 보고 싶어요.','실물로 보면 분위기가 더 살겠네요.'],
 jewelry:['빛에 따라 색감이 달라 보이겠어요.','고르실 때 가장 고민했던 부분이 궁금해요.'],
 accessory:['평소에도 자주 손이 가나요?','다른 착장에 매치한 모습도 궁금해요.']
};
async function loadComments(r){const res=await Vault.listComments(r[12].id);if(res.ok){commentCache[r[0]]=res.comments;r[9]=res.comments.length}}
function thread(r){
 if(isUser(r)){const u=Vault.me();return (commentCache[r[0]]||[]).map(c=>[c.author_is_guest?T('비회원'):'<span data-ugc>'+esc(c.author_name)+'</span>',c.body,u&&c.user_id===u.id?c.id:null])}
 const initial=(commentSamples[kind(r)]||['기록 잘 봤어요.']).slice(0,r[9]).map((body,i)=>[i?'오후기록':'취향수집가',body]);
 return initial.concat((comments[r[0]]||[]).map(body=>['나 · 샘플',body]));
}
function threadView(r){
 const items=thread(r);
 return '<section aria-label="게시글 댓글"><h3>댓글 '+items.length+'</h3>'+
 (items.map(([author,body,mineId])=>'<div class="comment"><b>'+author+'</b>'+esc(body)+(mineId?' <button class="linkbtn delc" data-act="delcomment" data-id="'+r[0]+'" data-cid="'+mineId+'">'+T('삭제')+'</button>':'')+'</div>').join('')||'<p class="hint">'+T('첫 댓글을 남겨 보세요.')+'</p>')+
 '<form id="reply"><label class="formlabel" for="commentText">댓글 쓰기</label><input class="field" required maxlength="500" id="commentText" placeholder="이 게시글에 댓글 남기기"><p class="formerr" id="replyErr" role="alert"></p><button class="subtle">등록</button></form></section>';
}
function bindReply(r,reopen){
 $('#reply').onsubmit=e=>{
  e.preventDefault();const value=$('#commentText').value.trim();if(!value)return;
  requireTerms(async()=>{
   if(isUser(r)){
    const res=await Vault.addComment(r[12].id,value,Vault.newKey());
    if(!res.ok){reopen(r);$('#replyErr').textContent=errText(res.error);return}
    await loadComments(r);
   }else (comments[r[0]]??=[]).push(value);
   render();reopen(r);$('#reply').scrollIntoView({block:'nearest'});
  });
 };
}
function commentPage(r){
 last=r;lastView=()=>commentPage(r);
 openSheet(T('댓글'),'<button class="subtle" data-act="detail" data-id="'+r[0]+'">‹ 게시글 보기</button><h2'+(isUser(r)?' data-ugc':'')+'>'+esc(r[2])+'</h2>'+threadView(r));
 bindReply(r,commentPage);
 if(isUser(r)&&!commentCache[r[0]])loadComments(r).then(()=>{if(last===r&&sheetIsOpen())commentPage(r)});
}

// ---------- 비회원 약관 확인 (기획서 5쪽: 글·댓글·반응은 약관 확인 후 익명 세션에 귀속) ----------
function requireTerms(next){
 if(Vault.needsProfile()){authSheet({step:'profile',after:next,note:T('가입을 마치려면 닉네임을 정해 주세요.')});return}
 if(!Vault.needsTerms())return next();
 const back=sheetIsOpen()?lastView:null;
 openSheet(T('커뮤니티 이용 약관'),'<h2>'+T('약관 확인')+'</h2><p class="story">'+T('비회원으로 남긴 글·댓글·반응은 이 기기의 익명 세션에 저장됩니다. 계정을 연결하기 전에 기기를 잃어버리거나 앱을 지우면 복구하기 어렵습니다.')+'</p><p class="hint">'+T('약관 버전 {v}',{v:Vault.TERMS})+'</p><label class="checkline"><input type="checkbox" id="termsOk"> '+T('이용약관과 개인정보 처리방침에 동의합니다.')+'</label><p class="formerr" id="termsErr" role="alert"></p><button class="gold wide" id="termsGo">'+T('동의하고 계속')+'</button><button class="row" data-act="login">'+T('이메일로 로그인·가입')+'</button>');
 $('#termsGo').onclick=async()=>{
  if(!$('#termsOk').checked){$('#termsErr').textContent=T('약관에 동의해 주세요.');return}
  const res=await Vault.acceptTermsAsGuest();
  if(!res.ok){$('#termsErr').textContent=errText(res.error);return}
  if(back){setNav('back');back()}else closeSheet();
  next();
 };
}

// ---------- 카드 사진 (회원 전용, 지금은 1장) ----------
async function compressImage(file){
 if(file.type&&!/^image\//.test(file.type))throw new Error('IMAGE_TYPE');
 const url=URL.createObjectURL(file);
 try{
  const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('IMAGE_TYPE'));i.src=url});
  const max=Vault.imageMaxSide,sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*sc);c.height=Math.round(img.naturalHeight*sc);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  const toBlob=(t,q)=>new Promise(res=>c.toBlob(res,t,q));
  let blob=await toBlob('image/webp',.85);if(!blob||blob.type!=='image/webp')blob=await toBlob('image/jpeg',.85);
  if(!blob)throw new Error('IMAGE_TYPE');return blob;
 }finally{URL.revokeObjectURL(url)}
}
const blobToDataURL=b=>new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.readAsDataURL(b)});
const dataURLToBlob=async d=>(await fetch(d)).blob();

// ---------- 사진 여러 장 고르기 (최대 Vault.MAX_IMAGES 장, 첫 장이 대표) ----------
function photoStripHTML(){return '<div class="photoStrip" id="photoStrip"></div><p class="hint">'+T('사진은 최대 {n}장까지, 첫 장이 대표 사진입니다. 사진이 없으면 분야 대표 이미지가 들어갑니다.',{n:Vault.MAX_IMAGES})+'</p><p class="formerr" id="photoErr" role="alert"></p>'}
function bindPhotoStrip(list,onChange){
 const box=$('#photoStrip'),max=Vault.MAX_IMAGES;
 const draw=()=>{
  box.innerHTML=list.map((p,i)=>'<div class="thumb'+(i?'':' cover')+'"><img alt="" src="'+esc(p.url)+'">'+(i?'<button type="button" class="mkCover" data-i="'+i+'">'+T('대표로')+'</button>':'<span class="coverTag">'+T('대표')+'</span>')+'<button type="button" class="rmPhoto" data-i="'+i+'" aria-label="'+esc(T('사진 빼기'))+'">✕</button></div>').join('')
   +(list.length<max?'<label class="thumb addThumb"><input type="file" accept="image/*" multiple id="photoFiles" aria-label="'+esc(T('사진 올리기'))+'"><span>＋</span><small>'+list.length+' / '+max+'</small></label>':'');
  const inp=$('#photoFiles');
  if(inp)inp.onchange=async e=>{
   const files=[...e.target.files];e.target.value='';const room=max-list.length,take=files.slice(0,room);let bad=0;$('#photoErr').textContent=T('사진 준비 중…');
   for(const f of take){try{const blob=await compressImage(f);list.push({blob,url:URL.createObjectURL(blob)})}catch{bad++}}
   const notes=[];if(files.length>room)notes.push(T('최대 {n}장까지 올릴 수 있어요. {k}장만 추가했습니다.',{n:max,k:take.length-bad}));if(bad)notes.push(errText('IMAGE_TYPE'));
   $('#photoErr').textContent=notes.join(' ');draw();onChange();
  };
  box.querySelectorAll('.rmPhoto').forEach(b=>b.onclick=()=>{const [p]=list.splice(+b.dataset.i,1);if(p.blob)URL.revokeObjectURL(p.url);draw();onChange()});
  box.querySelectorAll('.mkCover').forEach(b=>b.onclick=()=>{const [p]=list.splice(+b.dataset.i,1);list.unshift(p);draw();onChange()});
 };
 draw();
}

// ---------- 카드 만들기: 작성 → 미리보기 → 등록. 실패하면 초안(사진 포함) 보존 ----------
const DRAFT_KEY='bv2.draft';
const loadDraft=()=>{try{return JSON.parse(localStorage.getItem(DRAFT_KEY)||'null')}catch{return null}};
const saveDraft=d=>{const {photos,...text}=d;Vault.draftPhotos.save((photos||[]).map(p=>p.blob).filter(Boolean));try{localStorage.setItem(DRAFT_KEY,JSON.stringify(text));return true}catch{return false}};
const clearDraft=()=>{try{localStorage.removeItem(DRAFT_KEY)}catch{}Vault.draftPhotos.clear()};
async function restoreDraft(){const d=loadDraft();if(!d)return null;const blobs=await Vault.draftPhotos.load();
 if(d.photo&&!blobs.length)blobs.push(await dataURLToBlob(d.photo));   // 이전 형식(사진 1장) 초안
 d.photos=blobs.map(b=>({blob:b,url:URL.createObjectURL(b)}));delete d.photo;return d}
function detectLang(text){if(/[가-힣]/.test(text))return 'ko';if(/[぀-ヿ]/.test(text))return 'ja';if(/[ñ¿¡áéíóú]|\b(el|la|los|las|de|que|por|una|mi)\b/i.test(text))return 'es';if(/[a-z]/i.test(text))return 'en';return lang}
let form=null;   // 작성 중인 카드
function create(prefill){
 lastView=()=>create(form);const member=Vault.isMember(),rights=Vault.rights();
 // 분야·태그·금액 유형은 미리 골라 두지 않습니다 (무심코 잘못 등록하지 않도록). 필터로 고른 값이 있으면 그 값을 씁니다
 form=Object.assign({tag:selectedTag||'',category:current!=='전체'?current:'',title:'',body:'',country:country!=='ALL'?country:'KR',lang:lang,langTouched:false,currency:displayCurrency,amount:'',amountType:'',isPublic:true,gold:false,photos:[]},prefill||{});
 const draft=!prefill&&loadDraft();
 openSheet('카드 만들기',(draft?'<div class="draftBar"><span>'+T('작성 중이던 초안이 있습니다.')+'</span><button type="button" class="subtle" data-act="loaddraft">'+T('불러오기')+'</button><button type="button" class="linkbtn" data-act="cleardraft">'+T('삭제')+'</button></div>':'')
 +'<form id="write" novalidate>'
 +'<label class="formlabel" for="title">카드 이름</label><input class="field" id="title" required maxlength="60" placeholder="예: 첫 기계식 시계" value="'+esc(form.title)+'">'
 +'<label class="formlabel" for="storyText">한 줄 사연 (선택)</label><textarea class="field" maxlength="280" id="storyText">'+esc(form.body)+'</textarea>'
 +'<label class="formlabel" for="category">분야</label><select class="field" id="category"><option value="">'+T('분야 선택')+'</option>'+order.slice(1).map(c=>'<option value="'+c+'" '+(c===form.category?'selected':'')+'>'+c+'</option>').join('')+'</select><p class="formerr" id="catErr"></p>'
 +'<div id="sphoto" class="visual"></div>'
 +(member?photoStripHTML():'<p class="hint">'+T('사진 올리기는 회원 전용입니다. 지금은 분야 대표 이미지가 들어갑니다.')+' <button type="button" class="linkbtn" data-act="login">'+T('이메일로 로그인·가입')+'</button></p>')
 +(member?'':'<p class="formerr" id="photoErr" role="alert"></p>')
 +'<fieldset class="writeTags" id="tagSet"><legend>플렉스 태그 (1개 필수)</legend><div class="tagChoices allTags">'+storyChoices(form.tag||'-')+'</div><p class="formerr" id="tagErr"></p></fieldset>'
 +'<div class="formgrid"><label class="formlabel">'+T('게시 국가')+'<select class="field" id="pCountry"><option value="">'+T('미지정')+'</option>'+COUNTRY_CODES.map(c=>'<option value="'+c+'" '+(c===form.country?'selected':'')+'>'+T(countryNames[c])+'</option>').join('')+'</select></label>'
 +'<label class="formlabel">'+T('원문 언어')+'<select class="field" id="pLang">'+langs.map(l=>'<option value="'+l+'" '+(l===form.lang?'selected':'')+'>'+LANG_NAMES[l]+'</option>').join('')+'</select></label></div>'
 +'<p class="hint">'+T('게시 국가는 사연이 일어난 나라입니다. 미지정이면 전체 국가에서만 보입니다.')+'</p>'
 +'<div class="formgrid"><label class="formlabel">'+T('통화')+'<select class="field" id="pCur">'+currencies.map(c=>'<option '+(c===form.currency?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'
 +'<label class="formlabel">'+T('금액 (선택)')+'<input class="field" id="value" type="number" inputmode="decimal" step="any" min="0" max="999999999999" value="'+esc(form.amount)+'"></label></div>'
 +'<label class="formlabel" for="pType">'+T('금액 유형')+'</label><select class="field" id="pType"><option value="">'+T('금액 유형 선택')+'</option>'+AMOUNT_TYPES.map(a=>'<option value="'+a+'" '+(a===form.amountType?'selected':'')+'>'+a+'</option>').join('')+'</select><p class="formerr" id="typeErr"></p>'
 +'<label class="checkline"><input id="show" type="checkbox" '+(form.isPublic?'checked':'')+'> 금액 공개</label>'
 +'<label class="checkline"><input id="pGold" type="checkbox" '+(form.gold?'checked':'')+'> '+(rights.gold?T('금테두리 적용 (구독 중)'):T('광고 영상 보고 이 글에 금테두리 1회 적용'))+'</label>'
 +'<p class="formerr" id="writeErr" role="alert"></p><button class="gold wide">카드 미리보기</button></form>');
 const photoView=()=>{const box=$('#sphoto'),c=$('#category').value,sample=[fieldKeyOf(c)+':u-x',c,'','','','0','',0,0,0,'',false,{images:[]}];
  box.innerHTML=form.photos.length?'<img class="photo" alt="" src="'+esc(form.photos[0].url)+'">'+photoCount(form.photos.length):c?visual(sample):'<div class="fieldArt"><span>'+T('분야를 고르면 대표 이미지가 보입니다.')+'</span></div>'};
 photoView();$('#category').onchange=()=>{$('#catErr').textContent='';photoView()};
 if(member)bindPhotoStrip(form.photos,photoView);
 // 원문 언어는 입력한 글에서 감지하되, 작성자가 바꾼 뒤에는 그대로 둡니다
 const autoLang=()=>{if(!form.langTouched)$('#pLang').value=detectLang($('#title').value+' '+$('#storyText').value)};
 $('#title').oninput=autoLang;$('#storyText').oninput=autoLang;$('#pLang').onchange=()=>form.langTouched=true;
 $('#tagSet').onchange=()=>$('#tagErr').textContent='';$('#pType').onchange=()=>$('#typeErr').textContent='';
 $('#write').onsubmit=e=>{
  e.preventDefault();
  const tag=$('#write').elements.storyChoice.value;
  Object.assign(form,{tag,category:$('#category').value,title:$('#title').value.trim(),body:$('#storyText').value.trim(),
   country:$('#pCountry').value,lang:$('#pLang').value,currency:$('#pCur').value,amount:$('#value').value,amountType:$('#pType').value,isPublic:$('#show').checked,gold:$('#pGold').checked});
  // 빠진 항목은 그 자리에 안내하고 그곳으로 이동
  const miss=[[!form.title,'#title',null,null],[!form.category,'#category','#catErr','분야를 골라 주세요.'],[!form.tag,'#tagSet','#tagErr','태그를 하나 골라 주세요.'],[form.amount!==''&&!form.amountType,'#pType','#typeErr','금액 유형을 골라 주세요.']].filter(m=>m[0]);
  miss.forEach(m=>{if(m[2])$(m[2]).textContent=T(m[3])});
  if(miss.length){const el=$(miss[0][1]);el.scrollIntoView({block:'center'});if(el.focus)el.focus({preventScroll:true});if(!form.title)$('#title').reportValidity?.();return}
  previewDraft();
 };
}
function previewDraft(){
 lastView=previewDraft;
 const meta={amount:form.amount===''?null:Number(form.amount),currency:form.currency,is_loss:(form.amountType||'').includes('손실'),images:[],gold:form.gold&&Vault.rights().gold};
 const fake=[fieldKeyOf(form.category)+':u-preview',form.category,form.title,'',form.amountType,'0',form.body,0,0,0,form.tag,false,meta];
 openSheet('게시 미리보기','<div class="visual'+(form.gold?' goldBorder':'')+'">'+(form.photos.length>1?galleryHTML(form.photos.map(p=>p.url)):form.photos.length?'<img class="photo" alt="" src="'+esc(form.photos[0].url)+'">':visual(fake))+'</div><div class="tagline"># '+form.tag+' · '+form.category+' · '+T(form.country?countryNames[form.country]:'미지정')+' · '+LANG_NAMES[form.lang]+'</div><h2 data-ugc>'+esc(form.title)+'</h2>'+(form.body?'<p data-ugc>'+esc(form.body)+'</p>':'')
 +'<div class="amount">'+(form.isPublic&&meta.amount!=null?flexAmount(fake,false):T('금액 비공개'))+'</div>'+(form.amountType?'<p class="hint">'+form.amountType+'</p>':'')
 +'<p class="formerr" id="postErr" role="alert"></p><button class="gold wide" id="postGo">'+T('등록하기')+'</button><button class="row" data-act="backtoform">'+T('수정하기')+'</button>');
 bindGalleries($('#body'));$('#postGo').onclick=()=>requireTerms(publish);
}
async function publish(){
 const b=$('#postGo');if(b){b.disabled=true;b.textContent=T('등록 중…')}
 saveDraft(form);   // 실패해도 초안이 남도록 먼저 보관
 const input={requestKey:form.requestKey||(form.requestKey=Vault.newKey()),country:form.country,lang:form.lang,category:fieldKeyOf(form.category),tag:tagIdOf(form.tag),
  title:form.title,body:form.body,amount:form.amount===''?null:Number(form.amount),currency:form.currency,amountType:form.amountType||null,isLoss:(form.amountType||'').includes('손실'),amountPublic:form.isPublic};
 if(form.photos.length&&Vault.isMember()){
  for(let i=0;i<form.photos.length;i++){const ph=form.photos[i];if(ph.path)continue;
   if(b)b.textContent=T('사진 올리는 중 ({i}/{n})',{i:i+1,n:form.photos.length});
   const up=await Vault.uploadImage(ph.blob);if(!up.ok)return postFail(up.error);ph.path=up.path}
  if(b)b.textContent=T('등록 중…');
  input.images=form.photos.map(ph=>ph.path);
 }
 const res=await Vault.createPost(input);
 if(!res.ok)return postFail(res.error);
 clearDraft();const wantGold=form.gold&&!Vault.rights().gold,wasGuest=!Vault.isMember();form=null;
 closeSheet();current='전체';selectedTag='';onlyNew=false;$('#newStories').checked=false;$('#sort').value='new';
 await loadPosts();document.querySelector('.feed').scrollIntoView({block:'start'});
 if(wantGold)rewardVideo(res.id);
 else if(wasGuest)actionToast(T('비회원 기록은 이 기기에만 있습니다. 계정을 연결하면 다른 기기에서도 보관함을 복원할 수 있어요.'),T('계정 연결'),()=>authSheet());
 else msg(T('등록했습니다'));
}
function postFail(code){const e=$('#postErr'),b=$('#postGo');if(e)e.textContent=errText(code);if(b){b.disabled=false;b.textContent=T('등록하기')}}

// ---------- 보상형 영상 → 글별 금테두리 (기획서 7쪽: 보상 완료 확인 후 지급, 중도 종료는 일반 게시) ----------
function rewardVideo(postId){
 let left=5,done=false;
 openSheet(T('광고 영상'),'<div class="videoAd"><small>광고 · SAMPLE</small><strong>'+T('보상형 영상 광고')+'</strong><b id="vLeft">5</b></div><p class="hint">'+T('끝까지 보면 이 글에 금테두리가 적용됩니다. 중간에 닫으면 일반 게시 상태로 남습니다.')+'</p><button class="row" id="vClose">'+T('닫기')+'</button>');
 const tick=setInterval(async()=>{left--;const el=$('#vLeft');if(el)el.textContent=left;if(left>0)return;clearInterval(tick);done=true;
  const r=await Vault.grantPostGold(postId);closeSheet();await loadPosts();msg(r.ok?T('금테두리를 적용했습니다'):errText(r.error))},1000);
 $('#vClose').onclick=()=>{clearInterval(tick);if(!done){closeSheet();msg(T('일반 게시 상태로 등록했습니다'))}};
}

// ---------- 내 글 수정·삭제 (비회원은 같은 기기의 익명 세션에서만) ----------
function editPost(r){
 const p=r[12],member=Vault.isMember()&&p.user_id===Vault.me()?.id,list=(p.images||[]).map(path=>({path,url:Vault.imageUrl(path)}));
 lastView=()=>editPost(r);
 openSheet(T('카드 수정'),'<form id="editForm"><div id="ephoto" class="visual"></div>'+(member?photoStripHTML():'')
 +'<label class="formlabel" for="etitle">카드 이름</label><input class="field" id="etitle" required maxlength="60" value="'+esc(p.title)+'"><label class="formlabel" for="ebody">한 줄 사연 (선택)</label><textarea class="field" id="ebody" maxlength="280">'+esc(p.body)+'</textarea><p class="formerr" id="editErr" role="alert"></p><button class="gold">'+T('수정 완료')+'</button> <button type="button" class="subtle navback" data-act="detail" data-id="'+r[0]+'">'+T('취소')+'</button></form>');
 const show=()=>{$('#ephoto').innerHTML=list.length?'<img class="photo" alt="" src="'+esc(list[0].url)+'">'+photoCount(list.length):visual([r[0],r[1],'','','','0','',0,0,0,'',false,{images:[]}])};show();
 if(member)bindPhotoStrip(list,show);
 $('#editForm').onsubmit=async e=>{
  e.preventDefault();const b=e.submitter||$('#editForm button.gold');const patch={title:$('#etitle').value.trim(),body:$('#ebody').value.trim()};const uploaded=[];
  const before=(p.images||[]).join('|');
  if(member){
   b.disabled=true;
   for(let i=0;i<list.length;i++){const ph=list[i];if(ph.path)continue;b.textContent=T('사진 올리는 중 ({i}/{n})',{i:i+1,n:list.length});
    const up=await Vault.uploadImage(ph.blob);if(!up.ok){b.disabled=false;b.textContent=T('수정 완료');Vault.removeImages(uploaded);list.forEach(x=>{if(uploaded.includes(x.path))delete x.path});$('#editErr').textContent=errText(up.error);return}
    ph.path=up.path;uploaded.push(up.path)}
   b.disabled=false;b.textContent=T('수정 완료');
   const after=list.map(x=>x.path);if(after.join('|')!==before)patch.images=after;
  }
  const res=await Vault.updatePost(p.id,patch);
  if(!res.ok){Vault.removeImages(uploaded);$('#editErr').textContent=errText(res.error);return}
  if(patch.images)Vault.removeImages((p.images||[]).filter(x=>!patch.images.includes(x)));   // 뺀 사진 파일 정리
  delete commentCache[r[0]];await loadPosts();msg(T('수정했습니다'));setNav('back');detail(rows.find(x=>x[12]?.id===p.id));
 };
}
function deletePost(r){
 lastView=()=>deletePost(r);
 openSheet(T('카드 삭제'),'<p class="story">'+T('이 카드를 삭제할까요? 되돌릴 수 없습니다.')+'</p><p class="hint" data-ugc>'+esc(r[2])+'</p><p class="formerr" id="delErr"></p><button class="gold danger" id="delGo">'+T('삭제하기')+'</button> <button class="subtle navback" data-act="detail" data-id="'+r[0]+'">'+T('취소')+'</button>');
 $('#delGo').onclick=async()=>{const res=await Vault.deletePost(r[12].id);if(!res.ok){$('#delErr').textContent=errText(res.error);return}Vault.removeImages(r[12].images||[]);closeSheet();await loadPosts();msg(T('삭제했습니다'))};
}

// ---------- 신고·차단 (건수로 자동 삭제하지 않음. 신고한 사람에게는 즉시 숨김) ----------
function reportSheet(r){
 const p=r[12],u=Vault.me(),canBlock=p&&!(u&&p.user_id===u.id);
 lastView=()=>reportSheet(r);
 openSheet(T('신고'),'<form id="repForm"><p class="hint">'+T('신고 사유를 골라 주세요. 운영자가 확인해 처리 결과를 알려 드립니다.')+'</p>'+REPORT_REASONS.map(([k,label],i)=>'<label class="checkline"><input type="radio" name="reason" value="'+k+'" '+(i?'':'checked')+'> '+T(label)+'</label>').join('')
 +(canBlock?'<label class="checkline blockline"><input type="checkbox" id="alsoBlock"> '+T('이 이용자의 글과 댓글도 모두 숨기기 (차단)')+'</label>':'')
 +'<p class="formerr" id="repErr"></p><button class="gold wide">'+T('신고하기')+'</button></form>');
 $('#repForm').onsubmit=async e=>{
  e.preventDefault();const reason=new FormData(e.target).get('reason');
  const res=await Vault.report('post',p?p.id:r[0],reason,!p);
  if(!res.ok&&res.error!=='ALREADY_REPORTED'){$('#repErr').textContent=errText(res.error);return}
  if(canBlock&&$('#alsoBlock').checked)await Vault.block(p.user_id);
  closeSheet();await loadPosts();render();msg(T('신고가 접수됐습니다. 이 글은 이제 보이지 않습니다.'));
 };
}

// ---------- 로그인·가입: 이메일 일회용 코드 (기획서 5쪽) ----------
let auth={step:'email',email:'',after:null};
function authSheet(opts={}){
 auth={step:opts.step||(Vault.needsProfile()?'profile':'email'),email:'',after:opts.after||null,note:opts.note||''};renderAuth();
}
function sponsorSlot(){return Vault.rights().adFree?'':'<aside class="sampleBanner sponsorSlot" aria-label="로그인 하단 직접 판매 광고 예시"><small>파트너 광고 · SAMPLE</small><strong>로그인 하단 스폰서 배너</strong></aside>'}
function renderAuth(){
 lastView=renderAuth;const guestRecords=Vault.me()?.isAnonymous;
 if(auth.step==='email'){
  openSheet(T('로그인'),'<h2>Flexarium 로그인</h2>'+(auth.note?'<p class="authNote">'+esc(auth.note)+'</p>':'')+'<p class="hint">'+T('이메일로 받은 일회용 코드로 로그인하거나 가입합니다. 비밀번호는 없습니다.')+'</p>'
  +(guestRecords?'<p class="authNote">'+T('이 기기에서 비회원으로 남긴 기록은 인증 후 계정으로 옮겨집니다.')+'</p>':'')
  +'<form id="authForm" novalidate><label class="formlabel" for="authEmail">이메일</label><input class="field" id="authEmail" type="email" autocomplete="email" required value="'+esc(auth.email)+'"><p class="formerr" id="authErr" role="alert"></p><button class="gold wide">'+T('코드 받기')+'</button></form>'
  +'<button class="row" data-act="home">가입 없이 둘러보기</button>'+sponsorSlot()+(Vault.mode==='demo'?'<p class="demoNote">'+T('체험 모드 · 계정은 이 브라우저에만 저장됩니다.')+'</p>':''));
  $('#authForm').onsubmit=async e=>{e.preventDefault();const email=$('#authEmail').value.trim(),b=e.submitter||$('#authForm button');b.disabled=true;
   const res=await Vault.requestCode(email);b.disabled=false;if(!res.ok){$('#authErr').textContent=errText(res.error);return}
   Object.assign(auth,{step:'code',email,expiresAt:res.expiresAt,demoCode:res.demoCode,lastTried:''});setNav('fwd');renderAuth()};
 }else if(auth.step==='code'){
  openSheet(T('로그인'),'<h2>'+T('코드 입력')+'</h2><p class="hint">'+T('{email} 로 보낸 6자리 코드를 입력하세요.',{email:'<b data-ugc>'+esc(auth.email)+'</b>'})+'</p>'
  +(auth.demoCode?'<p class="demoCode">'+T('체험 모드: 메일 대신 여기에 코드를 보여 드립니다')+' <b>'+auth.demoCode+'</b></p>':'')
  +'<form id="codeForm"><input class="field codeInput" id="authCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required><p class="hint" id="codeTimer"></p><p class="formerr" id="codeErr" role="alert"></p><button class="gold wide">'+T('확인')+'</button></form>'
  +'<button class="row" id="resend">'+T('코드 다시 받기')+'</button><button class="row" id="changeEmail">'+T('이메일 바꾸기')+'</button>');
  const timer=setInterval(()=>{const el=$('#codeTimer');if(!el){clearInterval(timer);return}const s=Math.max(0,Math.round((auth.expiresAt-Date.now())/1000));el.textContent=T('남은 시간 {t}',{t:Math.floor(s/60)+':'+String(s%60).padStart(2,'0')});if(!s)clearInterval(timer)},500);
  $('#resend').onclick=async()=>{const res=await Vault.requestCode(auth.email);if(!res.ok){$('#codeErr').textContent=errText(res.error);return}Object.assign(auth,{expiresAt:res.expiresAt,demoCode:res.demoCode,lastTried:''});renderAuth();msg(T('새 코드를 보냈습니다. 이전 코드는 더 이상 쓸 수 없습니다.'))};
  $('#changeEmail').onclick=()=>{auth.step='email';setNav('back');renderAuth()};
  const ci=$('#authCode');ci.focus();ci.oninput=()=>{ci.value=ci.value.replace(/\D/g,'').slice(0,6);if(ci.value.length===6&&!$('#codeForm button').disabled)$('#codeForm').requestSubmit()};
  // 자동 확인 + 확인 버튼을 같이 눌러도 같은 코드는 한 번만 확인 (시도 횟수 보호)
  $('#codeForm').onsubmit=async e=>{e.preventDefault();const v=$('#authCode').value.trim();if(!v||v===auth.lastTried)return;auth.lastTried=v;const b=e.submitter||$('#codeForm button');b.disabled=true;
   const res=await Vault.verifyCode(auth.email,$('#authCode').value);b.disabled=false;
   if(!res.ok){$('#codeErr').textContent=errText(res.error,res);return}
   auth.moved=res.moved;if(res.isNew){auth.step='profile';renderAuth()}else authDone();};
 }else{
  openSheet(T('가입'),'<h2>'+T('약관 동의와 닉네임')+'</h2>'+(auth.note?'<p class="authNote">'+esc(auth.note)+'</p>':'')+'<form id="profForm"><label class="checkline"><input type="checkbox" id="pTerms"> '+T('이용약관과 개인정보 처리방침에 동의합니다.')+'</label><p class="hint">'+T('약관 버전 {v}',{v:Vault.TERMS})+'</p>'
  +'<label class="formlabel" for="pNick">'+T('닉네임 (2~10자)')+'</label><div class="inline"><input class="field" id="pNick" maxlength="10" required><button type="button" class="subtle" id="nickCheck">'+T('중복 확인')+'</button></div><p class="formerr" id="nickMsg"></p>'
  +'<p class="hint">'+T('이메일은 공개되지 않고, 닉네임만 다른 이용자에게 보입니다.')+'</p><p class="formerr" id="profErr" role="alert"></p><button class="gold wide">'+T('가입 완료')+'</button></form>');
  const check=async()=>{const n=$('#pNick').value.trim();if(!n)return;const c=await Vault.checkNickname(n);const el=$('#nickMsg');el.textContent=c?errText(c):T('사용할 수 있는 닉네임입니다.');el.classList.toggle('ok',!c);return c};
  $('#nickCheck').onclick=check;$('#pNick').onblur=check;
  $('#profForm').onsubmit=async e=>{e.preventDefault();if(!$('#pTerms').checked){$('#profErr').textContent=T('약관에 동의해 주세요.');return}
   const res=await Vault.completeProfile($('#pNick').value.trim());if(!res.ok){$('#profErr').textContent=errText(res.error);return}authDone()};
 }
}
async function authDone(){
 const u=Vault.me(),after=auth.after;
 // 계정에 저장된 언어·통화가 있으면 적용 (다른 기기에서 바꾼 설정 유지). 없으면 지금 설정을 계정에 저장
 if(u.locale&&u.locale!==lang){const url=new URL(location.href);url.searchParams.set('lang',u.locale);try{localStorage.setItem('vault-lang',u.locale)}catch{}location.assign(url);return}
 if(u.currency&&u.currency!==displayCurrency){displayCurrency=u.currency;try{localStorage.setItem('vault-currency',displayCurrency)}catch{}document.querySelectorAll('.fxChoice').forEach(s=>s.value=displayCurrency)}
 if(!u.locale||!u.currency)Vault.setPreferences(u.locale||lang,u.currency||displayCurrency);
 await loadPosts();updateHeader();
 msg(auth.moved?T('{name}님 환영합니다. 비회원 기록 {n}건을 계정으로 옮겼습니다.',{name:u.nickname,n:auth.moved}):T('{name}님 환영합니다.',{name:u.nickname}));
 if(after)after();else closeSheet();
}

// ---------- 보관함 (내 카드·초안·구독·숨긴 이용자·설정) ----------
async function mine(){
 lastView=mine;const u=Vault.me(),member=Vault.isMember(),list=myRows(),draft=loadDraft(),rights=Vault.rights();
 const head=member?'<div class="profile"><span class="avatar big">'+esc([...u.nickname][0].toUpperCase())+'</span><div><h2 data-ugc>'+esc(u.nickname)+'</h2><p class="hint" data-ugc>'+esc(u.email||'')+'</p></div></div>'
  :'<div class="vaultBanner"><p>'+T('계정을 연결하지 않으면 기기 분실·재설치 때 기록을 복구하기 어렵습니다.')+'</p><button class="gold small" data-act="login">'+T('이메일로 계정 연결')+'</button></div>';
 const blocked=await Vault.blockedUsers();
 openSheet('내 보관함',head+'<h2>나의 카드</h2>'+(list.length?list.map(r=>'<button class="row" data-act="detail" data-id="'+r[0]+'"><span data-ugc>'+esc(r[2])+'</span> <small># '+r[10]+' · '+r[1]+' · '+timeOf(r)+'</small></button>').join(''):'<p class="story">아직 만든 카드가 없습니다.</p>')
  +(draft?'<button class="row" data-act="loaddraft">'+T('초안')+' · <span data-ugc>'+esc(draft.title||'')+'</span></button>':'')
  +'<button class="gold" data-act="create">＋ 카드 만들기</button><hr>'
  +'<h3>'+T('구독')+'</h3><button class="row linkrow" data-act="right" data-kind="ad_free"><span>월간 광고 제거권</span><small>'+(rights.adFree?T('이용 중'):'월 1,900원')+'</small></button>'
  +'<button class="row linkrow" data-act="right" data-kind="gold_border"><span>'+T('금테두리 구독')+'</span><small>'+(rights.gold?T('이용 중'):T('월 2,900원'))+'</small></button>'
  +'<h3>'+T('숨긴 이용자')+'</h3>'+(blocked.length?blocked.map(b=>'<div class="row linkrow"><span'+(b.nickname?' data-ugc>'+esc(b.nickname):'>'+T('비회원'))+'</span><button class="linkbtn" data-act="unblock" data-uid="'+b.user_id+'">'+T('숨김 해제')+'</button></div>').join(''):'<p class="hint">'+T('숨긴 이용자가 없습니다.')+'</p>')
  +'<h3>'+T('설정')+'</h3><div class="localOptions">'+currencyPicker()+'</div><p class="hint">'+T('언어는 피드 위의 언어 메뉴에서 바꿀 수 있습니다.')+'</p>'
  +(member?'<hr><button class="subtle" data-act="logout">'+T('로그아웃')+'</button>':''));
}

// ---------- 유료 권리: 광고 제거 월 1,900원 / 금테두리 월 2,900원 (독립 구매·복원) ----------
function rightSheet(kind){
 lastView=()=>rightSheet(kind);const member=Vault.isMember(),on=kind==='ad_free'?Vault.rights().adFree:Vault.rights().gold;
 const info=kind==='ad_free'?['월간 광고 제거권','광고 없이 라운지 보기','월 1,900원','구독 중 피드·상세·댓글·랭킹 배너를 숨깁니다. 모든 카테고리의 카드 제작과 공유는 무료입니다.']
  :[T('금테두리 구독'),T('내 글을 금테두리로'),T('월 2,900원'),T('구독 중에는 광고 영상 없이 내 모든 글에 금테두리가 적용됩니다. 해지해도 결제 기간이 끝날 때까지 유지되고, 영상으로 받은 글별 금테두리는 계속 남습니다.')];
 openSheet(kind==='ad_free'?info[0]:T(info[0]),'<div class="over">FLEXARIUM</div><h2>'+info[1]+'</h2><p class="amount">'+info[2]+'</p><p class="story">'+info[3]+'</p>'
  +(member?'<button class="gold" data-act="toggleRight" data-kind="'+kind+'">'+(on?T('미리보기 끄기'):T('미리보기 켜기'))+'</button><p class="hint">실제 결제 없이 샘플 화면에만 적용됩니다.</p>'
   :'<p class="authNote">'+T('구매와 복원은 계정 연결 후에 할 수 있습니다.')+'</p><button class="gold" id="rightLogin">'+T('이메일로 계정 연결')+'</button>')
  +'<p class="hint">'+T('가격은 한국 기준 기획가입니다.')+'</p>');
 if(!member)$('#rightLogin').onclick=()=>authSheet({after:()=>rightSheet(kind),note:T('구매와 복원은 계정 연결 후에 할 수 있습니다.')});
}

// ---------- 머리글 ----------
function updateHeader(){
 const u=Vault.me(),member=Vault.isMember(),av=$('.avatar');
 if(member)av.textContent=[...u.nickname][0].toUpperCase();else av.innerHTML=ico('user');av.classList.toggle('guest',!member);av.setAttribute('aria-label',T('내 보관함'));
 $('.loginEntry').hidden=member;
}

// ---------- 클릭 처리 ----------
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(!b)return;let a=b.dataset.act,r=rows.find(r=>r[0]===b.dataset.id);
 if(a==='original'||a==='translated'){detail(r,a==='original')}
 else if(a==='recognize'){
  requireTerms(()=>{
   const id=r[0];if(recognized.has(id))recognized.delete(id);else recognized.add(id);
   for(const button of document.querySelectorAll('.recognize[data-id="'+id+'"]')){button.setAttribute('aria-pressed',String(recognized.has(id)));button.querySelector('b').textContent=recognition(r)}
   showWing();saveReaction(r);
  });
 }else if(a==='rankmode'){
  const inSheet=Boolean(b.closest('#sheet'));rankMode=b.dataset.mode;showWing();if(inSheet)ranking();
  const scope=inSheet?$('#body'):$('#wing');scope.querySelector('[data-mode="'+rankMode+'"]')?.focus({preventScroll:true});
 }else if(a==='tag'){selectedTag=b.dataset.tag;if(sheetIsOpen())closeSheet();render();const next=[...$('#tagFilter').children].find(el=>el.dataset.tag===selectedTag);next?.focus({preventScroll:true})}
 else if(a==='ranking'){rankCat=b.dataset.cat||current;ranking()}
 else if(a==='rankdetail'){rankCat=b.dataset.cat||rankCat;fromRank=true;detail(r)}
 else if(a==='home'){closeSheet();current='전체';selectedTag='';onlyNew=false;$('#newStories').checked=false;render();window.scrollTo({top:0,behavior:reduceMotion.matches?'auto':'smooth'})}
 else if(a==='filter'){current=b.dataset.cat;if(sheetIsOpen())closeSheet();render();document.querySelector('.feed').scrollIntoView({block:'start',behavior:reduceMotion.matches?'auto':'smooth'})}
 else if(a==='more')loadMore();
 else if(a==='resetFilters'){current='전체';selectedTag='';onlyNew=false;$('#newStories').checked=false;country='ALL';langFilter='ALL';$('#country').value='ALL';const l=$('#langFilter');if(l)l.value='ALL';try{localStorage.setItem('vault-country','ALL')}catch{}render()}
 else if(a==='explore'){lastView=null;openSheet('탐색','<h3>플렉스 태그</h3><div class="tagChoices allTags">'+storyChips()+'</div><h3>분야</h3>'+order.map(c=>'<button class="row" data-act="filter" data-cat="'+c+'">'+c+'</button>').join(''))}
 else if(a==='comments')commentPage(r);
 else if(a==='detail')detail(r);
 else if(a==='up'||a==='down'){requireTerms(()=>{votes[r[0]]=votes[r[0]]===a?null:a;render();if(sheetIsOpen()&&last===r)detail(r);saveReaction(r)})}
 else if(a==='share'){lastView=null;openSheet('공유 미리보기','<div class="visual">'+visual(r)+'</div>'+storyBadge(r)+'<h2'+(isUser(r)?' data-ugc':'')+'>'+esc(r[2])+'</h2><p class="price">'+flexAmount(r)+'</p><p class="hint">공유 링크를 열면 이 게시글로 바로 이동합니다.</p><a class="row" href="?lang='+lang+'&amp;post='+encodeURIComponent(r[0])+'">공유 링크 열기 ↗</a>')}
 else if(a==='create'){create()}
 else if(a==='loaddraft'){restoreDraft().then(d=>{if(d)create(d)})}
 else if(a==='cleardraft'){clearDraft();create()}
 else if(a==='backtoform'){create(form)}
 else if(a==='login')authSheet();
 else if(a==='mine')mine();
 else if(a==='ads')rightSheet('ad_free');
 else if(a==='right')rightSheet(b.dataset.kind);
 else if(a==='toggleRight'){const k=b.dataset.kind,on=k==='ad_free'?Vault.rights().adFree:Vault.rights().gold;Vault.previewRight(k,!on).then(res=>{if(!res.ok){msg(errText(res.error));return}render();loadPosts();rightSheet(k);msg(T(on?'미리보기를 껐습니다':'미리보기를 켰습니다'))})}
 else if(a==='editpost'){if(r)editPost(r)}
 else if(a==='delpost'){if(r)deletePost(r)}
 else if(a==='report'){if(r)reportSheet(r)}
 else if(a==='delcomment'){Vault.deleteComment(b.dataset.cid).then(async res=>{if(!res.ok){msg(errText(res.error));return}await loadComments(r);render();detail(r)})}
 else if(a==='unblock'){Vault.unblock(b.dataset.uid).then(async()=>{await loadPosts();mine();msg(T('숨김을 해제했습니다'))})}
 else if(a==='logout'){Vault.signOut().then(async()=>{closeSheet();recognized.clear();for(const k in votes)delete votes[k];await loadPosts();updateHeader();msg(T('로그아웃했습니다'))})}
 else if(a==='notice'){lastView=null;openSheet('알림','<div class="comment"><b>새 댓글 · 예시</b>취향수집가님이 시계 카드에 댓글을 남겼습니다.</div><button class="row" data-id="watch" data-act="detail">댓글 확인하기</button>')}
});
document.addEventListener('change',e=>{if(e.target.id==='langFilter'){langFilter=e.target.value;render()}});

// ---------- 랭킹 (샘플 소스 그대로 + 실제 글 포함, 숨긴 글 제외) ----------
function rankedCards(category){
 const pool=visibleRows().filter(regionMatches).filter(r=>category==='전체'||r[1]===category);
 const score=rankMode==='amount'?number:recognition;
 const listed=pool.filter(r=>score(r)!==null).sort((a,b)=>score(b)-score(a));
 let rank=0,previous=null;
 const entries=listed.map((r,i)=>{const n=score(r);if(n!==previous)rank=i+1;previous=n;return {r,rank}});
 return {pool,entries};
}
function rankRow({r,rank},category){
 return '<button class="rankrow" data-act="rankdetail" data-cat="'+category+'" data-id="'+r[0]+'"><b class="place">'+String(rank).padStart(2,'0')+'</b><span class="rankcopy"><strong'+(isUser(r)?' data-ugc':'')+'>'+esc(r[2])+'</strong><small>'+r[1]+' · '+r[4]+'</small></span><span class="rankamt">'+(rankMode==='amount'?flexAmount(r):'인정 '+recognition(r)+'개')+'</span></button>';
}
function showWing(){
 const wing=$('#wing'),{entries}=rankedCards(current);
 const title=(current==='전체'?'전체 통합':current)+' 플렉스 랭킹';
 const small=window.matchMedia('(max-width:850px)').matches;
 if(small)$('#cards').before(wing);else $('.loungeLayout').append(wing);
 const heading='<span class="wingTitle">'+ico('ranking')+title+'</span>';
 const list=rankSwitch()+'<div class="wingList">'+entries.slice(0,5).map(v=>rankRow(v,current)).join('')+'<button class="rankmore" data-act="ranking" data-cat="'+current+'">전체 순위 보기 · '+entries.length+'건</button>'+banner('랭킹 요약 하단')+'</div>';
 if(small){let expanded=wing.querySelector('details')?.open||false;wing.innerHTML='<details '+(expanded?'open':'')+'><summary>'+heading+'<span class="chev">⌄</span></summary>'+list+'</details>'}
 else wing.innerHTML='<div class="wingHeading">'+heading+'</div>'+list;
}
function ranking(){
 fromRank=false;lastView=ranking;
 const {pool,entries}=rankedCards(rankCat);
 const basis=rankMode==='amount'?'공개 금액':'플렉스 인정 수';
 openSheet('플렉스 랭킹','<div class="rankhead"><span class="over">FLEXARIUM RANKING</span><h2>'+(rankCat==='전체'?'전체 통합':rankCat)+' 플렉스 랭킹</h2><p class="hint">'+basis+' 기준 · 집계 '+entries.length+'건 / 전체 '+pool.length+'건</p></div>'+rankSwitch()+'<label class="formlabel" for="rankselect">랭킹 범위</label><select id="rankselect" class="field">'+order.map(c=>'<option '+(c===rankCat?'selected':'')+'>'+c+'</option>').join('')+'</select>'+entries.map((v,i)=>rankRow(v,rankCat)+(i===4&&entries.length>5?banner('랭킹'):'')).join('')+'<p class="hint">예시 게시물 기준 · '+(rankMode==='amount'?'비공개 금액 제외 · 같은 금액':'같은 인정 수')+' 기준 공동 순위</p>');
 $('#rankselect').onchange=e=>{rankCat=e.target.value;ranking()};
}
window.matchMedia('(max-width:850px)').addEventListener('change',showWing);

// ---------- 시작 ----------
$('#brand').onclick=e=>{e.preventDefault();document.querySelector('.bottom button').click()};
$('#sheet').addEventListener('close',()=>{fromRank=false;lastView=null});$('#x').onclick=closeSheet;$('#sort').onchange=render;$('.bell').innerHTML=ico('notice');
document.querySelectorAll('.bottom button').forEach(b=>{b.innerHTML=ico(b.dataset.act)+({home:'라운지',explore:'탐색',ranking:'랭킹',create:'만들기',mine:'보관함'}[b.dataset.act])});
$('#spot').innerHTML=[base[0],base[1]].map((r,i)=>'<button class="feature" data-act="detail" data-id="'+r[0]+'"><img alt="" src="'+pic(r)+'"><span class="tag">'+(i?'SWEET PICK':'FLEXARIUM PICK')+'</span><div><h2>'+r[2]+'</h2><p>'+r[1]+' · '+r[3]+'</p></div><span class="arrow">'+ico('arrow')+'</span></button>').join('');
// 원문 언어 필터 (전체 국가일 때만)
$('#country').closest('label').insertAdjacentHTML('afterend','<label id="langFilterWrap">원문 언어 <select id="langFilter"><option value="ALL">'+T('모든 언어')+'</option>'+langs.map(l=>'<option value="'+l+'">'+LANG_NAMES[l]+'</option>').join('')+'</select></label>');
applyMyReactions(Vault.sampleReactions());
const wideSettings=window.matchMedia('(min-width:721px)');const syncSettings=()=>{if(wideSettings.matches)$('#feedSettings').open=true};syncSettings();wideSettings.addEventListener('change',syncSettings);
render();

// 공유 링크로 들어온 경우 (샘플 글은 바로, 실제 글은 불러온 뒤). 삭제·숨김 글은 사유와 라운지 이동만
const entry=new URLSearchParams(location.search);
let entryShown=false;
function openEntry(final){
 const linked=rows.find(row=>row[0]===entry.get('post'));
 if(linked){entryShown=true;if(entry.get('view')==='comments')commentPage(linked);else detail(linked);return true}
 if(entry.get('post')&&final)openSheet(T('게시글'),'<h2>'+T('볼 수 없는 게시글입니다')+'</h2><p class="story">'+T('삭제되었거나 신고·차단으로 숨겨진 게시글입니다.')+'</p><button class="gold" data-act="home">'+T('라운지로 이동')+'</button>');
 return false;
}
if(!openEntry(false)){
 if(entry.get('view')==='ranking')ranking();
 else if(entry.get('view')==='login')authSheet();
 else if(entry.get('view')==='wing'){const wing=$('#wing');if(wing.querySelector('details'))wing.querySelector('details').open=true;wing.querySelector('.rankmore')?.scrollIntoView({block:'center'})}
}
document.querySelector('.localOptions').insertAdjacentHTML('beforeend',currencyPicker());
initLanguages();
Vault.onChange(updateHeader);
Vault.init().then(async res=>{
 if(!res.ok)msg(T('서버에 연결하지 못해 예시 카드만 표시합니다'));
 updateHeader();await loadPosts();
 if(entry.get('post')&&!entryShown)openEntry(true);
 if(Vault.needsProfile())actionToast(T('가입을 마치려면 닉네임을 정해 주세요.'),T('계속하기'),()=>authSheet({step:'profile'}),8000);
});

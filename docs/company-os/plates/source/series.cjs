const req=require,R=req('react'),L=req('lucide-react'),i=(n,s=18)=>req('react-dom/server').renderToStaticMarkup(R.createElement(L[n],{size:s,strokeWidth:1.6}))
const font=f=>'data:font/woff2;base64,'+require('fs').readFileSync(f).toString('base64')
const css=`@font-face{font-family:g;src:url(${font(__dirname+'/geist.woff2')})}@font-face{font-family:o;src:url(${font(__dirname+'/orbitron.woff2')})}
*{box-sizing:border-box}body{margin:0;font:15px/1.55 g}section{--bg:#F3EFE7;--fg:#1C1917;--p:#FAF7F1;--q:#5C534B;--l:#E0D8CB;--a:#7B2233;--w:#EAE2D4;color:var(--fg);background:radial-gradient(circle,var(--l) .85px,transparent 1px) 0 0/24px 24px,var(--bg);position:relative;width:1440px;height:900px;break-after:page}
.dark{--bg:#0B0B0B;--fg:#F3EFE7;--p:#161513;--q:#B9B0A5;--l:#2A2724;--a:#E07A3D;--w:#28241F}
div,header,footer,b,nav,aside{display:flex;align-items:center;gap:12px}header,footer{position:absolute;left:30px;right:30px;justify-content:space-between}header{top:24px}footer{bottom:24px}strong{font:22px o;letter-spacing:.14em;margin-right:16px}
u,small,footer{color:var(--q);font-size:13px;text-decoration:none}b,h2{font-weight:530}h2{font-size:20px;margin:0}article,nav,.box{background:var(--p);border-radius:18px;box-shadow:0 4px 20px #23160908,0 0 0 1px var(--l)}
.box{padding:11px 16px;border-radius:14px;font-size:13px}nav{position:absolute;left:30px;top:260px;padding:7px;flex-direction:column;gap:4px}aside{width:44px;height:44px;justify-content:center;border-radius:12px}.on{background:var(--w)}.accent{color:var(--a)}article{position:absolute;padding:28px;width:510px;left:210px;top:175px}main{position:absolute;left:822px;top:211px;width:432px}main article{position:relative;inset:auto;width:100%}
.row{justify-content:space-between}.bubble{background:var(--w);border-radius:18px 18px 4px 18px;margin:32px 0 30px 70px;padding:15px 19px}p{margin:12px 0 22px}.composer{margin-top:32px;border:1px solid var(--l);border-radius:16px;padding:15px;display:block;color:var(--q)}.composer div{margin-top:22px}em{font-style:normal;background:var(--a);color:var(--p);padding:9px;border-radius:50%;display:flex}.dark em{color:black}hr{border:none;border-top:1px solid var(--l);margin:22px 0}h3{font-size:15px;font-weight:560;margin:20px 0 5px}.wire{position:absolute;left:720px;top:470px;width:102px;height:1px;background:var(--a);justify-content:center}.wire span{background:var(--bg);padding:5px;color:var(--a);font-size:12px}.mark{width:32px;height:32px;border-radius:50%;background:repeating-radial-gradient(ellipse at 35% 75%,var(--a) 0 1px,transparent 1.6px 3px)}.file{font-size:14px;color:var(--q)}.file p{margin:4px 0 18px}.file h3{color:var(--fg)}.dot{background:var(--a);height:7px;width:7px;border-radius:100%}a{color:inherit} `
const extra=`
article{padding:23px;position:absolute;font-size:14px;border-radius:17px;box-shadow:0 8px 26px #24140008,0 0 0 1px var(--l)}
article.focus{outline:1.5px solid var(--fg);outline-offset:4px}
article div{gap:9px}small{font-size:13px}article p{margin:10px 0 16px;color:var(--q)}h2{margin:15px 0 6px;letter-spacing:-.4px}hr{margin:16px 0}
button{font:500 13px g;color:var(--bg);background:var(--fg);border:0;border-radius:10px;padding:11px 16px} .tag{font-size:13px;color:var(--a);font-weight:500} .tile{display:block;background:var(--bg);border-radius:12px;padding:16px;margin-top:15px}
.line{margin-top:15px}.line svg{color:var(--q)}.label{font-size:13px;color:var(--q)}
.wave{height:55px;gap:3px;justify-content:center}.wave span{background:var(--a);width:2px;border-radius:4px}
.mark{flex:none}.tray{position:absolute;bottom:30px;left:492px;width:456px;justify-content:space-between;padding:12px 14px 12px 20px;font-size:14px;color:var(--q)}
.sheet{display:grid;grid-template-columns:1.1fr 1fr auto;gap:12px 8px;font-size:13px;margin-top:16px}.sheet span:nth-child(3n){text-align:right}
.dark{--w:#28241f} .room article{box-shadow:0 20px 40px #0002,0 0 0 1px var(--l)}.room{perspective:1100px}
.room article:nth-of-type(1){transform:rotateY(30deg)}.room article:nth-of-type(3){transform:rotateY(-30deg)}
`
const mark='<div class="mark"></div>',row=(a,b='')=>'<div class="row">'+a+b+'</div>',label=s=>'<small>'+s+'</small>',tag=s=>'<span class="tag">'+s+'</span>',head=(n,t,r=i('Ellipsis',16))=>row('<b>'+i(n,17)+t+'</b>',r),h=t=>'<h2>'+t+'</h2>',p=t=>'<p>'+t+'</p>',tile=t=>'<div class="tile">'+t+'</div>',line=(n,t,r='')=>'<div class="line row"><div>'+i(n,16)+t+'</div>'+label(r)+'</div>',agent=(n,r)=>row('<b>'+mark+n+'</b>',label(r)),wave='<div class="wave">'+Array.from({length:74},(_,j)=>'<span style="height:'+(3+Math.abs(Math.sin(j*.44)*Math.sin(j*.117)*Math.cos(j*1.8))*45)+'px"></span>').join('')+'</div>'
const table='<div class="sheet">'+['Operator','Signal','Sites','Northbank','Expansion','3','Polar Wharf','New hire','2','East Quay','Unverified','1'].map((v,j)=>j<3?label(v):'<span>'+v+'</span>').join('')+'</div>'
const site=`<svg viewBox="0 0 300 94" style="width:100%;margin-top:16px;background:var(--w);border-radius:9px;color:var(--q)"><g stroke="currentColor" stroke-width=".8" fill="var(--p)"><path d="M0 81H300M24 81V40L119 14L274 39V81Z"/><path d="M24 40L174 54L274 39M174 54V81"/>${Array.from({length:17},(_,j)=>'<path d="M'+(29+j*8)+' '+(41+j*.75)+'V80"/>').join('')}<path d="M181 81V60L198 58V81M209 81V56L226 53V81M238 81V52L258 49V81" fill="var(--a)"/></g></svg>`
const source=head('Globe','Northbank Cold Stores',i('ArrowUpRight',16))+site+h('Third depot opens in May')+label('Company newsroom　·　12 April')
const brief=head('FileText','Discovery brief',label('v3'))+h('Who pays for downtime?')+p('Ask operations about the last outage. Trace the invoice back to whoever approved it.')+line('History','Updated yesterday')
const research=agent('Scout','Researcher')+h('Verify depot openings')+p('Check company announcements against local planning records.')+tag('2 of 3 operators checked')
function plate(k,d){
let body='',links=''
function card(x,y,w,t,f=false){body+='<article class="'+(f?'focus':'')+'" style="left:'+x+'px;top:'+y+'px;width:'+w+'px">'+t+'</article>'}
function wire(x,y,a,b,active=false){const c=(x+a)/2;links+='<path d="M'+x+' '+y+' C'+c+' '+y+' '+c+' '+b+' '+a+' '+b+'" stroke="var(--'+(active?'a':'q')+')" opacity="'+(active?1:.48)+'" stroke-width="1.25" fill="none"/><circle cx="'+a+'" cy="'+b+'" r="4" fill="var(--'+(active?'a':'q')+')"/>'}
if(k===5){
card(145,137,317,source)
card(178,500,284,research)
card(560,262,355,agent('Travis','Ogent')+h('Commercial origination')+p('Find independent cold stores where a new depot could change who approves repairs.')+tile(tag('Investigating Northbank')+p('A third depot opens in May. I’m checking who runs it.'))+line('Network','Scout is checking sources', 'Open ↗'),true)
card(1010,156,327,head('Table2','Shortlist',label('3 operators'))+table)
card(1010,476,327,brief)
wire(462,290,560,367,true);wire(462,598,560,522);wire(915,355,1010,262,true);wire(915,490,1010,565)
}
if(k===6){
card(153,313,274,agent('Travis','Ogent')+h('Cold storage shortlist')+p('Verify the expansion signal before I draft a note.')+line('CornerDownRight','Assigned to Scout','16:48'))
card(526,245,358,research+'<hr>'+line('Check','Northbank', 'Confirmed')+line('Check','Polar Wharf','No expansion')+line('Search','East Quay','Checking')+tile(head('LockKeyhole','Public records only','')+label('No contact with operators.')),true)
card(1009,120,312,source)
card(1009,428,312,head('Landmark','Planning register')+h('Dock Road, Unit 3')+p('Refrigerated warehouse approved for Northbank Cold Stores.')+label('Application 0417　·　8 March'))
card(1009,668,312,head('FileText','Evidence log',tag('2 entries')))
wire(427,411,526,411,true);wire(884,424,1009,259,true);wire(884,424,1009,522,true);wire(884,536,1009,702)
}
if(k===7){
card(236,167,466,agent('Travis','Ogent')+'<div class="bubble">Why Northbank first? Show me what changed.</div>'+head('AudioLines','Travis',tag('Speaking'))+wave+p('Northbank is opening a third depot in May. That gives us a reason to ask whether repair approvals are moving to a central team.')+p('Scout confirmed the site. We still need to find out who controls the budget.')+line('Link2','Two sources in view','Hide')+'<hr>'+row(i('Mic'),label('Voice conversation　·　02:14'),)+line('Pause','Pause','End call'),true)
card(861,178,356,source)
card(861,524,356,head('Landmark','Planning register',i('ArrowUpRight',16))+h('The addresses match')+p('Unit 3 on Dock Road appears in both the permit and the announcement.')+tag('Verified by Scout'))
wire(702,454,861,325,true);wire(702,454,861,607,true)
}
if(k===8){
card(211,210,375,agent('Travis','Ogent')+h('While you were away')+p('Northbank was the only expansion Scout could confirm. I drafted one introduction for your review.')+'<hr>'+line('Check','Scout finished the shortlist','17:06')+line('FileText','Updated discovery brief','17:12')+line('Mail','Drafted introduction','17:18')+tile(tag('Waiting for you')+p('No messages sent.')))
card(740,160,490,head('Mail','Review introduction',label('1 of 1'))+'<hr>'+row(label('To'),'operations@northbank.example')+'<br>'+row(label('From'),'Wale · Omcoda')+'<hr>'+h('Repairs at the new Dock Road depot')+p('Hello Northbank team,')+p('I saw that your third depot opens in May. Will the Dock Road team approve urgent repairs locally, or will one team handle all three sites?')+p('I’m speaking with operators about how they manage downtime. Could you point me to the person who handles those decisions?')+p('Thanks,<br>Wale')+'<hr>'+row('Discard', '<b>Edit draft　<button>Approve and send</button></b>'),true)
wire(586,504,740,504,true)
}
if(k===9){
card(150,328,236,head('Layers','Omcoda','')+h('Company workspace')+label('3 agents　·　1 decision'))
card(505,110,340,agent('Travis','Ogent')+h('Commercial origination')+line('Network','Scout','Research complete')+line('Mail','Northbank','Review draft ↗'),true)
card(505,363,340,agent('Ada','Engineer')+h('Product development')+line('CodeXml','Incident import','Testing'))
card(505,594,340,agent('Ellis','Analyst')+h('Market intelligence')+line('ChartNoAxesCombined','Cost of downtime','Updating'))
card(982,120,305,head('Mail','Northbank introduction')+p('Repairs at the new Dock Road depot')+tag('Awaiting your approval'))
card(982,358,305,head('Files','Incident records')+line('FileSpreadsheet','Sample incidents.csv','42 rows')+line('FileCode','Import rules','v2'))
card(982,555,305,head('ChartLine','Repair costs')+p('Median invoice by outage length')+'<div style="align-items:end;height:62px">'+[16,21,24,37,43,58].map(n=>'<span style="background:var(--q);flex:1;height:'+n+'px;border-radius:3px"></span>').join('')+'</div>'+row(label('1 hr'),label('6 hrs')))
;[195,436,668].forEach(y=>wire(386,400,505,y,y===195));wire(845,219,982,198,true);wire(845,444,982,431);wire(845,673,982,653);wire(845,673,982,470)
}
if(k===10){
links=`<g stroke="var(--q)" stroke-width="1" opacity=".46" fill="var(--bg)"><path d="M0 0H1440V900H0Z"/><path d="M0 0L375 157H1065L1440 0M375 157V650L0 900M1065 157V650L1440 900M375 650H1065"/>${Array.from({length:13},(_,j)=>'<path d="M'+(375+j*57.5)+' 650L'+(-80+j*133)+' 900"/>').join('')}<path d="M335 677H1105M278 715H1162M195 770H1245M92 839H1348"/><path d="M20 60L338 181V608L20 783Z" fill="var(--w)"/><path d="M110 94V734M230 140V668M20 270L338 305M20 510L338 464"/><path d="M1100 601L1410 744V160L1100 221Z" fill="var(--w)"/>${Array.from({length:18},(_,j)=>'<path d="M'+(1105+j*17)+' '+(220-j*3.3)+'v'+(382+j*11)+'"/>').join('')}<path d="M333 769L455 653H985L1107 769V785H333Z" fill="var(--w)"/><path d="M333 769H1107M362 785V900H380V785M1060 785V900H1078V785M598 743L617 701H823L842 743Z"/><ellipse cx="901" cy="724" rx="19" ry="25"/><path d="M441 712L438 666H485L482 712Q462 722 441 712M485 674Q516 672 484 699"/><ellipse cx="461" cy="666" rx="24" ry="6"/><path d="M915 667L960 620L932 551L900 572L885 539L924 532L932 551M893 667H943" fill="none" stroke-width="4"/></g>`
card(68,280,309,head('Pin','Left wall',label('Research'))+'<hr>'+agent('Scout','Researcher')+h('Northbank verified')+line('Globe','Company newsroom')+line('Landmark','Planning register'))
card(499,218,442,head('Pin','Desk',label('Omcoda　/　Travis'))+'<hr>'+agent('Travis','Ogent')+h('One introduction to review')+p('I’ve brought the Northbank draft to your right. The two sources are on your left.')+wave+row(i('Mic'),tag('Listening'),),true)
card(1063,265,309,head('Pin','Right wall',label('Drafts'))+'<hr>'+head('Mail','Northbank')+h('Repairs at the new Dock Road depot')+p('Will the Dock Road team approve urgent repairs locally?')+tag('Review draft ↗'))
wire(345,411,499,411);wire(941,411,1095,411,true)
}
const room=k===10
return `<section class="${d?'dark':''} ${room?'room':''}"><svg width="1440" height="900" style="position:absolute">${links}</svg>
<header><div><strong>TRAVIS</strong>${i(room?'Box':'Layers')} ${room?'Office':'Omcoda'} ${i('ChevronRight',14)} <b>${['Travis','Travis　 /　 Scout','Travis','Travis','All agents','Omcoda'][k-5]} ${i('ChevronDown',15)}</b></div><div class="box">${i('Plus')} ${room?'Anchor canvas':'New agent'}　 ${i(d?'Moon':'Sun')}　${i('Settings2')}</div></header>
${room?'':'<nav>'+['MessagesSquare','FolderClosed','Globe','Brain','Cable','Network'].map((n,j)=>'<aside class="'+(j===[2,5,0,0,5][k-5]?'on':'')+'">'+i(n,21)+'</aside>').join('')+'</nav>'}
${body}
<footer><div class="box">${room?i('Scan')+' Recenter':i('Minus',15)+'　'+[80,90,110,100,45][k-5]+'%　'+i('Plus',15)+'　'+i('Scan',16)}</div><div><span class="dot"></span> ${room?'3 canvases anchored':'All changes saved'}　 ${i('CircleHelp')}</div></footer>
${k===7||room?'':'<div class="box tray">'+i('Plus')+' Ask '+(k===9?'Omcoda':k===6?'Scout':'Travis')+'…<div style="margin-left:auto">'+i('Mic')+'<em>'+i('AudioLines')+'</em></div></div>'}</section>`}
;(async()=>{let browser=await req('playwright').chromium.launch({executablePath:process.env.CHROMIUM_PATH}),pg=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1.5});let pages=[]
for(let k=5;k<=10;k++)for(let d of [0,1])pages.push(plate(k,d))
await pg.setContent('<style>'+css+extra+'</style>'+pages.join(''));await pg.evaluate(()=>document.fonts.ready)
for(let j=0;j<12;j++)await pg.locator('section').nth(j).screenshot({path:String(5+Math.floor(j/2)).padStart(2,'0')+'-'+(j%2?'Carbon':'Mission')+'.png'})
await pg.pdf({path:'Travis-05-10.pdf',width:'1440px',height:'900px',printBackground:true});await browser.close()})()

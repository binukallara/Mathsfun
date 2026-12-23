const $=s=>document.querySelector(s),LS='ganitha-mithra';
const today=()=>new Date().toISOString().slice(0,10);
const load=()=>{try{return JSON.parse(localStorage[LS])}catch(e){return{streak:0,best:0,last:''}}};
const save=d=>{try{localStorage[LS]=JSON.stringify(d)}catch(e){}};
function showStats(){const d=load();$('#streak').textContent=d.streak;$('#best').textContent=d.best}

/* ---- വിരൽ കൈകൾ ---- */
function hand(v,l){const f=v%5;let h=`<i class="th ${v>=5?'on':''}"></i>`;
for(let i=1;i<=4;i++)h+=`<i class="${i<=f?'on':''}"></i>`;
return `<figure><div class="fing">${h}</div><figcaption>${l}: ${v}</figcaption></figure>`}
const hands=n=>`<div class="hands">${hand(Math.floor(n/10),'പത്തുകൾ')}${hand(n%10,'ഒറ്റകൾ')}</div>`;
$('#go').onclick=()=>{
 const a=Math.max(0,Math.min(99,+$('#a').value||0)),b=Math.max(0,Math.min(99,+$('#b').value||0)),s=a+b;
 const [ta,ua,tb,ub]=[a/10|0,a%10,b/10|0,b%10];
 let h=`<div class="step">1) ആദ്യ സംഖ്യ ${a}</div>${hands(a)}<div class="step">2) രണ്ടാം സംഖ്യ ${b}</div>${hands(b)}`;
 h+=`<div class="step">3) കൂട്ടുക</div><p>പത്തുകൾ: ${ta} + ${tb} = ${ta+tb} &nbsp;|&nbsp; ഒറ്റകൾ: ${ua} + ${ub} = ${ua+ub}</p>`;
 h+= s<=99? `<p class="big ok">${a} + ${b} = ${s}</p>${hands(s)}` : `<p class="big ok">${a} + ${b} = ${s}</p><p>ഉത്തരം 99 കടന്നു — നൂറുകൾ ഓർമ്മയിൽ വയ്ക്കുക: ${s} = 100 + ${s-100}.</p>`;
 if(ua+ub>9&&s<=99)h+=`<p>ഒറ്റയിൽ 10 കടന്നാൽ 10 പത്തിലേക്ക് മാറ്റണം (carry).</p>`;
 $('#out').innerHTML=h};$('#go').click();

/* ---- 9 ന്റെ പട്ടിക ---- */
const nb=$('#nbtn');
for(let n=1;n<=10;n++){const b=document.createElement('button');b.className='btn opt';b.textContent=n;b.onclick=()=>nine(n);nb.append(b)}
function nine(n){[...nb.children].forEach((c,i)=>c.classList.toggle('sel',i==n-1));
 let h='';for(let i=1;i<=10;i++)h+=`<i class="${i==n?'':'on'}" style="height:${i==n?'26px':'90px'}"></i>`;
 $('#nout').innerHTML=`<div class="fing" style="height:100px">${h}</div>
 <p>${n}-ാമത്തെ വിരൽ മടക്കി. ഇടത്: <b>${n-1}</b> വിരൽ (പത്തുകൾ), വലത്: <b>${10-n}</b> വിരൽ (ഒറ്റകൾ)</p>
 <p class="big ok">9 × ${n} = ${9*n}</p>`}nine(4);

/* ---- ട്രിക്കുകൾ ---- */
const T=[
['15 × 6 (വിരൽ രീതി)',['15 നെ 10 + 5 ആയി പിളർക്കുക','10 × 6 = 60','5 × 6 = 30','60 + 30 = <em>90</em>']],
['×11 ട്രിക്ക്',['34 × 11 ന്: ഇരു അക്കങ്ങൾ വേർതിരിക്കുക','നടുവിൽ 3 + 4 = 7','<em>374</em>','നടുവിലെ തുക 10 ലധികമായാൽ ഇടത്തേ അക്കത്തിലേക്ക് 1 കൊണ്ടുപോകുക']],
['5 ൽ അവസാനിക്കുന്ന സംഖ്യയുടെ വർഗം',['35² ന്: 3 നെ അടുത്ത സംഖ്യ 4 കൊണ്ട് ഗുണിക്കുക = 12','പിന്നിൽ 25 ചേർക്കുക','<em>1225</em>']],
['×5 എളുപ്പത്തിൽ',['48 × 5 ന്: 48 നെ 2 കൊണ്ട് ഹരിക്കുക = 24','പിന്നിൽ 0 ചേർക്കുക','<em>240</em>']],
['9 കൂട്ടൽ',['47 + 9 ന്: 10 കൂട്ടുക = 57','1 കുറയ്ക്കുക','<em>56</em>']],
['9 കൊണ്ട് ഗുണിക്കൽ',['9 × 7 ന്: 10 × 7 = 70','70 − 7','<em>63</em>']]];
$('#tgrid').innerHTML=T.map(([t,s])=>`<div class="t"><h3>${t}</h3><ol>${s.map(x=>`<li>${x}</li>`).join('')}</ol></div>`).join('');

/* ---- ദിവസേനയുള്ള ചലഞ്ച് ---- */
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function makeSet(seed){const r=rng(seed),R=(a,b)=>a+Math.floor(r()*(b-a+1)),q=[];
 for(let i=0;i<5;i++){const k=i%4;
  if(k==0){const a=R(10,60),b=R(10,39);q.push([`${a} + ${b}`,a+b])}
  else if(k==1){const a=R(40,99),b=R(10,39);q.push([`${a} − ${b}`,a-b])}
  else if(k==2){const a=R(2,10),b=R(2,10);q.push([`${a} × ${b}`,a*b])}
  else{const a=R(11,19),b=R(2,9);q.push([`${a} × ${b}`,a*b])}}return q}
let Q,qi,sc;
function start(seed,daily){Q=makeSet(seed);qi=0;sc=0;ask(daily)}
function ask(daily){
 if(qi>=Q.length)return done(daily);
 $('#quiz').innerHTML=`<p>ചോദ്യം ${qi+1} / ${Q.length}</p><p class="big">${Q[qi][0]} = ?</p>
 <div class="row"><input id="ans" type="number" autofocus><button class="btn" id="ok">ഉത്തരം</button></div><p id="fb"></p>`;
 const ok=()=>{const v=+$('#ans').value;if($('#ans').value==='')return;const c=v===Q[qi][1];sc+=c;
  $('#fb').innerHTML=c?'<span class="ok">ശരി! 🎉</span>':`<span class="bad">ഉത്തരം ${Q[qi][1]} ആണ്</span>`;
  $('#ok').disabled=true;setTimeout(()=>{qi++;ask(daily)},900)};
 $('#ok').onclick=ok;$('#ans').onkeydown=e=>e.key=='Enter'&&ok();$('#ans').focus()}
function done(daily){const d=load();
 if(daily&&d.last!==today()){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
  d.streak=d.last===y?d.streak+1:1;d.best=Math.max(d.best,d.streak);d.last=today();save(d);showStats()}
 $('#quiz').innerHTML=`<p class="big ok">${sc} / ${Q.length} ശരി!</p><p>${sc==5?'തകർപ്പൻ! 🏆':sc>=3?'നന്നായി! നാളെ വീണ്ടും വരൂ.':'സാരമില്ല, പരിശീലിച്ചാൽ ശരിയാകും 💪'}</p>
 <button class="btn" id="more">ഒന്നുകൂടി പരിശീലിക്കാം</button>`;
 $('#more').onclick=()=>start(Math.random()*1e9,false)}
function home(){const d=load();$('#quiz').innerHTML=d.last===today()?
 `<p class="ok">✅ ഇന്നത്തെ ചലഞ്ച് പൂർത്തിയായി! നാളെ വീണ്ടും വരൂ.</p><button class="btn" id="more">അധിക പരിശീലനം</button>`:
 `<p>5 ചോദ്യങ്ങൾ. എല്ലാ ദിവസവും ചെയ്ത് തുടർച്ച നിലനിർത്തൂ!</p><button class="btn" id="st">തുടങ്ങാം</button>`;
 const m=$('#more'),s=$('#st');
 if(m)m.onclick=()=>start(Math.random()*1e9,false);
 if(s)s.onclick=()=>start(+today().replace(/-/g,''),true)}
home();showStats();

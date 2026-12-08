/* ---------- Icons (inline SVG, no emojis) ---------- */
const ICONS={
 grid:'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
 settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z',
 plus:'M12 5v14M5 12h14',
 download:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
 trash:'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6',
 spark:'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9ZM19 3v4M21 5h-4',
 sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
 moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z',
 utensils:'M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3Zm0 0v7',
 bus:'M8 6v6M16 6v6M2 12h20M7 18h10M5 6h14a2 2 0 0 1 2 2v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2ZM6 18v2M18 18v2',
 bag:'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0',
 file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M16 13H8M16 17H8M10 9H8',
 heart:'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z',
 play:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM10 8l6 4-6 4Z',
 box:'M21 8 12 3 3 8v8l9 5 9-5ZM3 8l9 5 9-5M12 13v8'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
document.querySelectorAll('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',ic(e.dataset.ic)));

/* ---------- Config & state ---------- */
const CATS={Food:['utensils','#e8743b'],Travel:['bus','#1fa8bd'],Shopping:['bag','#9a5cf5'],Bills:['file','#3b5bff'],Health:['heart','#0f9d6b'],Entertainment:['play','#e5497f'],Other:['box','#7f8aa6']};
const KEY='spendwise-v2',$=id=>document.getElementById(id);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let st={budget:20000,items:[],theme:'',seeded:false,ai:{key:'',model:'claude-sonnet-5-5',url:'https://api.anthropic.com/v1/messages'},lastAI:null};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)st={...st,...s,ai:{...st.ai,...(s.ai||{})}}}catch(e){}
if(!st.seeded){const t=new Date(),d=n=>iso(new Date(t.getFullYear(),t.getMonth(),t.getDate()-n));
 st.items=[['Breakfast',120,'Food',0,'UPI'],['Auto fare',80,'Travel',1,'Cash'],['Broadband bill',700,'Bills',2,'Net Banking'],['T-shirt',899,'Shopping',3,'Card'],['Movie night',350,'Entertainment',5,'UPI'],['Groceries',260,'Food',5,'Cash']].map((a,i)=>({id:i+1,title:a[0],amt:a[1],cat:a[2],date:d(a[3]),pm:a[4],note:''}));st.seeded=true}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};

/* ---------- Theme & routing ---------- */
function theme(){if(st.theme)document.documentElement.dataset.theme=st.theme;$('theme').innerHTML=ic(st.theme==='dark'?'sun':'moon')}
$('theme').onclick=()=>{st.theme=st.theme==='dark'?'light':'dark';theme();save();render()};
function route(){const v=location.hash==='#transactions'?'transactions':'dashboard';
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
 document.querySelectorAll('.nav[data-v]').forEach(e=>e.classList.toggle('on',e.dataset.v===v));
 $('title').textContent=v==='dashboard'?'Dashboard':'Transactions';render()}
addEventListener('hashchange',route);

/* ---------- Add Expense modal ---------- */
let pick='Food';
$('cats').innerHTML=Object.keys(CATS).map(c=>`<button type="button" data-c="${c}">${ic(CATS[c][0])}${c}</button>`).join('');
$('fc').innerHTML='<option value="">All categories</option>'+Object.keys(CATS).map(c=>`<option>${c}</option>`).join('');
function setCat(c){pick=c;document.querySelectorAll('#cats button').forEach(b=>b.classList.toggle('on',b.dataset.c===c))}
document.querySelectorAll('#cats button').forEach(b=>b.onclick=()=>setCat(b.dataset.c));
function openM(){$('amt').value='';$('desc').value='';$('note').value='';$('date').value=iso(new Date());$('date').max=iso(new Date());$('pm').selectedIndex=0;$('err').textContent='';setCat('Food');$('modal').classList.add('on');setTimeout(()=>$('amt').focus(),50)}
const closeAll=()=>document.querySelectorAll('.modal').forEach(m=>m.classList.remove('on'));
$('open').onclick=openM;$('cancel').onclick=closeAll;
document.querySelectorAll('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)closeAll()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();if(e.key==='Enter'&&$('modal').classList.contains('on')&&e.target.tagName!=='TEXTAREA')$('save').click()});
$('save').onclick=()=>{const amt=+$('amt').value,desc=$('desc').value.trim(),date=$('date').value;
 if(!(amt>0))return $('err').textContent='Please enter a valid amount.';
 if(!desc)return $('err').textContent='Please add a short description.';
 if(!date)return $('err').textContent='Please choose a date.';
 st.items.unshift({id:Date.now(),title:desc,amt,cat:pick,date,pm:$('pm').value,note:$('note').value.trim()});
 st.items.sort((a,b)=>b.date.localeCompare(a.date));save();closeAll();render()};

/* ---------- AI settings ---------- */
$('openSet').onclick=()=>{$('apiKey').value=st.ai.key;$('apiModel').value=st.ai.model;$('apiUrl').value=st.ai.url;$('setModal').classList.add('on')};
$('saveSet').onclick=()=>{st.ai={key:$('apiKey').value.trim(),model:$('apiModel').value.trim()||'claude-sonnet-5-5',url:$('apiUrl').value.trim()||'https://api.anthropic.com/v1/messages'};save();closeAll();render()};
$('clearKey').onclick=()=>{st.ai.key='';$('apiKey').value='';save();render()};

/* ---------- Misc controls ---------- */
$('budget').onchange=e=>{st.budget=Math.max(1,+e.target.value||1);save();render()};
$('q').oninput=render;$('fc').onchange=render;
$('csv').onclick=()=>{const rows=[['Date','Description','Category','Method','Amount','Note'],...st.items.map(i=>[i.date,i.title,i.cat,i.pm,i.amt,i.note||''])];
 const b=new Blob([rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n')],{type:'text/csv'});
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='expenses.csv';a.click()};

/* ---------- Analytics ---------- */
function analyse(){
 const now=new Date(),ym=iso(now).slice(0,7),mi=st.items.filter(i=>i.date.startsWith(ym));
 const spent=mi.reduce((a,i)=>a+i.amt,0),left=st.budget-spent;
 const today=st.items.filter(i=>i.date===iso(now)).reduce((a,i)=>a+i.amt,0);
 const dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),dl=dim-now.getDate()+1;
 const daily=Math.max(0,(left+today)/dl),safe=Math.max(0,daily-today);
 let streak=0;const days=new Set(st.items.map(i=>i.date));
 for(let k=0;k<365;k++){if(days.has(iso(new Date(now.getFullYear(),now.getMonth(),now.getDate()-k))))break;streak++}
 const byCat={};mi.forEach(i=>byCat[i.cat]=(byCat[i.cat]||0)+i.amt);
 const last7=[];for(let k=6;k>=0;k--){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-k);last7.push({date:iso(d),spent:st.items.filter(i=>i.date===iso(d)).reduce((a,i)=>a+i.amt,0)})}
 return{now,mi,spent,left,today,daysLeft:dl,dim,daily,safe,streak,byCat,last7,pct:spent/st.budget*100};
}
function localInsights(a){
 const out=[],top=Object.entries(a.byCat).sort((x,y)=>y[1]-x[1])[0];
 const elapsed=a.dim-a.daysLeft+1,projected=a.spent/Math.max(1,elapsed)*a.dim;
 if(a.pct>=100)out.push({type:'warning',title:'Budget exceeded',detail:`You are ${rs(-a.left)} over your monthly budget. Pause non-essential spending.`});
 else if(projected>st.budget)out.push({type:'warning',title:'Projected overspend',detail:`At this pace you will spend about ${rs(projected)} this month, above your ${rs(st.budget)} budget.`});
 else out.push({type:'positive',title:'On track this month',detail:`Projected spend is about ${rs(projected)}, within your ${rs(st.budget)} budget.`});
 if(top)out.push({type:'tip',title:`${top[0]} is your top category`,detail:`${rs(top[1])} so far, ${Math.round(top[1]/Math.max(1,a.spent)*100)}% of this month's spending.`});
 out.push({type:'tip',title:'Daily spending target',detail:`Keeping to ${rs(a.daily)} per day for the remaining ${a.daysLeft} days keeps you within budget.`});
 return out;
}
async function aiInsights(a){
 const payload={currency:'INR',monthly_budget:st.budget,spent_this_month:a.spent,percent_used:Math.round(a.pct),days_left:a.daysLeft,safe_to_spend_today:Math.round(a.safe),no_spend_streak_days:a.streak,by_category:a.byCat,last_7_days:a.last7,recent:st.items.slice(0,10).map(i=>({title:i.title,amount:i.amt,category:i.cat,date:i.date}))};
 const system='You are a concise personal finance analyst inside an expense tracker. Reply ONLY with a JSON array of exactly 4 objects: {"title":string (max 6 words),"detail":string (max 28 words, specific, use INR amounts),"type":"positive"|"warning"|"tip"}. No markdown, no emojis.';
 const r=await fetch(st.ai.url,{method:'POST',headers:{'content-type':'application/json','x-api-key':st.ai.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:st.ai.model,max_tokens:700,system,messages:[{role:'user',content:'Analyse my spending data and give insights:\n'+JSON.stringify(payload)}]})});
 if(!r.ok){let m='';try{m=(await r.json()).error?.message||''}catch(e){}throw new Error(m||('Request failed ('+r.status+')'))}
 const data=await r.json(),txt=(data.content||[]).map(b=>b.text||'').join('');
 const arr=JSON.parse(txt.slice(txt.indexOf('['),txt.lastIndexOf(']')+1));
 return arr.filter(x=>x.title&&x.detail).slice(0,5);
}
function showInsights(items,src){
 $('ai').innerHTML=items.map(i=>`<div class="ins ${['positive','warning','tip'].includes(i.type)?i.type:'tip'}"><div><b>${esc(i.title)}</b><span>${esc(i.detail)}</span></div></div>`).join('');
 $('aiSrc').textContent=src;
}
$('gen').onclick=async()=>{
 const a=analyse(),m=$('aiMsg');m.className='aimsg';
 if(!st.ai.key){m.textContent='Add your API key in AI Settings to enable AI insights. Showing basic analysis instead.';return}
 $('gen').disabled=true;m.textContent='Analysing your spending...';$('ai').innerHTML='<div class="skel"></div><div class="skel"></div><div class="skel"></div>';
 try{const items=await aiInsights(a);st.lastAI={at:Date.now(),items};save();showInsights(items,'Generated by AI');m.textContent=''}
 catch(e){m.className='aimsg err';m.textContent='AI request failed: '+e.message;showInsights(localInsights(a),'Basic analysis')}
 $('gen').disabled=false;
};

/* ---------- Render ---------- */
const rowHTML=i=>{const c=CATS[i.cat]||CATS.Other;
 return `<tr><td><b>${esc(i.title)}</b>${i.note?`<div class="sub">${esc(i.note)}</div>`:''}</td><td><span class="pill" style="background:${c[1]}1f;color:${c[1]}">${ic(c[0])}${esc(i.cat)}</span></td><td>${i.date}</td><td>${esc(i.pm||'-')}</td><td class="amt">${rs(i.amt)}</td><td class="r"><button class="x" data-id="${i.id}" aria-label="Delete">${ic('trash')}</button></td></tr>`};
let pie,bar;
function render(){
 const a=analyse(),raw=a.pct,pct=Math.min(100,raw);
 $('month').textContent=a.now.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 $('k1').textContent=rs(a.spent);$('k2').textContent=rs(Math.max(0,a.left));$('k2s').textContent=a.left<0?'Over budget by '+rs(-a.left):'of '+rs(st.budget);$('k3').textContent=rs(a.today);$('k4').textContent=a.mi.length;
 $('budget').value=st.budget;
 const lvl=raw<60?'ok':raw<85?'warn':'bad';
 $('arc').setAttribute('stroke-dasharray',pct+' 100');$('arc').style.stroke=`var(--${lvl})`;
 $('needle').style.transform=`rotate(${pct*1.8-90}deg)`;
 $('pct').textContent=Math.round(raw)+'% used';
 $('badge').className='badge '+lvl;$('badge').textContent=raw<60?'On track':raw<85?'Watch spending':raw<100?'Near limit':'Over budget';
 $('t1').textContent=rs(a.safe);$('t2').textContent=a.streak+(a.streak===1?' day':' days');$('t3').textContent=Math.round(a.spent/15).toLocaleString('en-IN')+' cups';
 if(st.lastAI&&st.ai.key)showInsights(st.lastAI.items,'Generated by AI on '+new Date(st.lastAI.at).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}));
 else{showInsights(localInsights(a),st.ai.key?'Basic analysis. Click Generate for AI insights.':'Basic analysis. Add an API key for AI insights.')}
 const empty='<tr><td colspan="6" class="empty">No transactions found. Use Add Expense to get started.</td></tr>';
 $('recent').innerHTML=st.items.length?st.items.slice(0,6).map(rowHTML).join(''):empty;
 const q=$('q').value.toLowerCase(),fc=$('fc').value;
 const list=st.items.filter(i=>(!fc||i.cat===fc)&&(!q||(i.title+' '+(i.note||'')).toLowerCase().includes(q)));
 $('all').innerHTML=list.length?list.map(rowHTML).join(''):empty;
 document.querySelectorAll('.x').forEach(b=>b.onclick=()=>{st.items=st.items.filter(i=>i.id!=b.dataset.id);save();render()});
 charts(a);
}
function charts(a){
 if(typeof Chart==='undefined'||!$('v-dashboard').classList.contains('on'))return;
 const cs=getComputedStyle(document.documentElement);Chart.defaults.color=cs.getPropertyValue('--mute').trim();Chart.defaults.font.family='Inter,system-ui,sans-serif';
 const keys=Object.keys(CATS);
 pie&&pie.destroy();
 pie=new Chart($('pie'),{type:'doughnut',data:{labels:keys,datasets:[{data:keys.map(c=>a.byCat[c]||0),backgroundColor:keys.map(c=>CATS[c][1]),borderWidth:0}]},options:{maintainAspectRatio:false,cutout:'68%',plugins:{legend:{position:'right',labels:{boxWidth:9,usePointStyle:true}}}}});
 bar&&bar.destroy();
 bar=new Chart($('bar'),{type:'bar',data:{labels:a.last7.map(d=>new Date(d.date+'T00:00').toLocaleDateString('en-IN',{weekday:'short'})),datasets:[{data:a.last7.map(d=>d.spent),backgroundColor:cs.getPropertyValue('--brand').trim(),borderRadius:6,maxBarThickness:36}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,grid:{color:cs.getPropertyValue('--line').trim()}},x:{grid:{display:false}}}}});
}
theme();route();

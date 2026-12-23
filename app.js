const cases=[
{id:'FI-001-C',name:'Black Sea Meridian Group',status:'ACTIVE',tone:'amber',summary:'Assessment of Northern European investment strategy, Northbridge Strategic Holdings, financial relationships and potential political direction.',question:'Is this ordinary commercial expansion, politically connected business activity, or a politically directed project?',hypotheses:['Ordinary commercial expansion','Politically connected commercial activity','Politically directed strategic project']},
{id:'FI-002',name:'Preliminary Counterintelligence Lead',status:'PRELIMINARY',tone:'red',summary:'Undeclared relationship between a Finnish government contractor employee and a Russian business contact. No espionage has been established.',question:'What is the nature of the relationship, and was protected information disclosed?',hypotheses:['Personal or commercial relationship','Undeclared conflict of interest','Possible foreign intelligence involvement']},
{id:'FI-003',name:'Northern Network',status:'ACTIVE',tone:'red',summary:'Fictional domestic-security lead concerning possible extremist mobilisation. The reporting is incomplete; no attack or operational capability is established.',question:'Do the available indicators establish a credible threat requiring coordinated preventive attention?',hypotheses:['Non-credible rhetoric or posturing','Concerning mobilisation requiring assessment','Credible threat indicators requiring referral']},
{id:'FI-004',name:'Silent Winter',status:'ACTIVE',tone:'amber',summary:'A series of fictional anomalies affecting transport and energy infrastructure has prompted a national resilience review. Coordination between incidents is unproven.',question:'Are the incidents unrelated, criminal, accidental or potentially coordinated interference?',hypotheses:['Unrelated operational incidents','Criminal activity or negligence','Potentially coordinated hostile interference']},
{id:'FI-005',name:'The Eastern Corridor',status:'DEVELOPING',tone:'blue',summary:'Fictional organized-crime lead involving cross-border commercial and logistics networks with possible national-security implications.',question:'Does the network present a broader security concern beyond ordinary criminal activity?',hypotheses:['Ordinary criminal enterprise','Financial and logistics network with wider reach','Possible convergence with foreign influence']},
{id:'FI-006',name:'The Civic Platform',status:'DEVELOPING',tone:'blue',summary:'Fictional foreign-influence lead concerning a civic initiative and opaque relationships with overseas commercial interests. No direction or unlawful conduct is established.',question:'Are the relationships transparent civil activity, commercial networking or directed influence?',hypotheses:['Legitimate civic activity','Opaque but non-directed relationships','Evidence of coordinated foreign influence']},
{id:'FI-007',name:'Municipal Breach',status:'MONITORING',tone:'blue',summary:'Fictional cyber incident affecting a municipal service provider. Attribution is unknown and criminal extortion remains one of several possibilities.',question:'What is the nature and impact of the incident, and is there evidence of state involvement?',hypotheses:['Criminal intrusion','Accidental or third-party compromise','Foreign-state involvement']},
{id:'FI-008',name:'Northern Ledger',status:'DEVELOPING',tone:'blue',summary:'Fictional economic-security lead involving complex procurement and investment relationships in a strategic supply chain.',question:'Do the transactions reflect ordinary business, financial crime or a national-security vulnerability?',hypotheses:['Ordinary commercial activity','Financial misconduct or laundering concern','Strategic dependency or foreign leverage']} 
];
const people=[['AK','Aino Korhonen','Regional Director','Joensuu'],['DY','Doyle Young','Strategic Intelligence Officer / CI Lead','Joensuu'],['ML','Mikael Laine','Senior Analyst — Russia','Joensuu'],['SB','Sofia Berg','HUMINT & Foreign Liaison','Joensuu'],['AN','Antti Nieminen','Security & Counterintelligence','Joensuu'],['LK','Leena Kallio','Senior Field Officer','Joensuu'],['JM','Jari Mäkinen','Field Officer','Joensuu'],['ER','Emilia Rantanen','Junior Field Officer','Kuopio']];
const sources=[['FI-09','Cross-border commercial networks','Established','Access established'],['FI-17','Logistics and industrial property','Established','Access established'],['FI-22','Academic and civil society','Developing','Reliability under assessment'],['FI-31','Transportation sector','Unassessed','Access and reliability unknown']];
const reports=[
{id:'RPT-261223-01',title:'Overnight regional security summary',origin:'Regional monitoring desk',time:'07:40 EET',type:'SITUATION REPORT',summary:'Routine overnight summary. No independently confirmed development requiring immediate escalation.',reviewed:false},
{id:'RPT-261223-02',title:'FI-17 — Commercial property reporting',origin:'HUMINT reporting channel',time:'07:52 EET',type:'SOURCE REPORT',summary:'A source update concerning regional commercial property activity has been logged. Details require source evaluation and corroboration.',reviewed:false},
{id:'RPT-261223-03',title:'Ukraine and wider European security',origin:'Mikael Laine · Strategic Analysis',time:'08:05 EET',type:'ANALYTIC NOTE',summary:'A short assessment has been circulated for the morning meeting. Confirmed developments and analytical implications are separated in the full note.',reviewed:false}
];
const reportDetails={
'RPT-261223-01':{
classification:'REGIONAL SITUATION · ROUTINE',
body:'The regional monitoring desk completed its overnight review of publicly available reporting and authorized national summaries. No independently confirmed incident affecting eastern Finland has been identified. Routine cross-border commercial activity continues, but the desk has not identified a development that meets the threshold for escalation.',
facts:['No verified security incident requiring immediate regional response.','No corroborated indication of disruption to transport infrastructure.','The review is limited to the information available to the regional desk.'],
source:'Regional monitoring desk; compiled from authorized summaries and routine monitoring.',
confidence:'Moderate confidence in the limited conclusion that no reportable incident has been identified. This is not proof that no incident exists.',
assessment:'Maintain routine monitoring. Avoid treating an absence of reporting as evidence of absence.',
choices:[
{label:'Accept routine posture',desc:'Close this report with no change to office priorities.',effect:'Routine posture retained. The desk will include the matter in its next daily summary.',kind:'posture'},
{label:'Request a focused regional reassessment',desc:'Ask Mikael and Antti for a short joint review of transport and regional security indicators.',effect:'A joint reassessment is added to the office task list. It will compete with existing analytical work.',kind:'task'}
]},
'RPT-261223-02':{
classification:'HUMINT · SOURCE REPORT · FI-17',
body:'FI-17 reports that a commercial property intermediary has recently discussed renewed interest in several logistics-adjacent properties in eastern Finland. The source does not claim to know the ultimate purchaser or the purpose of the interest. The reporting may relate to ordinary market activity. No evidence of foreign-state direction is included in the report.',
facts:['The source describes conversations about logistics-adjacent commercial property.','The ultimate purchaser and financing arrangements are unknown.','The source has not provided documentary corroboration.'],
source:'FI-17 · established access in logistics and industrial property. The source is independent of the office.',
confidence:'Source reliability: established history, but this specific information remains uncorroborated. Information credibility: presently undetermined.',
assessment:'Potentially relevant to FI-001-C, but the report does not establish a connection to Black Sea Meridian Group or Northbridge Strategic Holdings.',
choices:[
{label:'Request corroboration and preserve uncertainty',desc:'Ask for independent confirmation through authorized analytical channels; do not widen the case yet.',effect:'FI-001-C receives a corroboration requirement. The working assessment remains unchanged pending evidence.',kind:'corroborate'},
{label:'Refer to Mikael for corporate-context assessment',desc:'Have the Russia and strategic analysis desk compare the report with existing corporate research.',effect:'Mikael is assigned a limited context review. FI-001-C gains an analytical task, not a new finding.',kind:'analysis'},
{label:'Record but take no further action',desc:'Retain the report in the file without allocating additional resources.',effect:'The report is archived as an uncorroborated lead. No case status changes.',kind:'archive'}
]},
'RPT-261223-03':{
classification:'STRATEGIC ANALYSIS · UKRAINE / EUROPE',
body:'Mikael Laine’s morning note reviews the broader European security environment and the implications for Finland. The note identifies continued uncertainty in the regional security outlook but does not report a discrete new event requiring an immediate operational response. The principal value is contextual: developments affecting European defence planning may influence national preparedness priorities over time.',
facts:['No specific new threat to Joensuu is identified in this note.','The assessment concerns strategic context rather than a confirmed local incident.','Longer-term implications for preparedness remain subject to national-level assessment.'],
source:'Mikael Laine · Senior Analyst, Russia and Strategic Analysis.',
confidence:'Moderate confidence in the broad contextual assessment; low confidence in any specific near-term forecast.',
assessment:'Keep the issue in the strategic watch programme. Do not translate general geopolitical uncertainty into a local threat claim.',
choices:[
{label:'Include in weekly strategic review',desc:'Keep this as a standing agenda item for the office’s weekly assessment.',effect:'Ukraine and European security is added to the weekly review agenda.',kind:'agenda'},
{label:'Request a concise Finland implications paper',desc:'Ask Mikael to separate national-level implications from regional relevance.',effect:'Mikael receives a short analytical task. No operational posture changes.',kind:'analysis'},
{label:'Acknowledge and close',desc:'Accept the note as context without further tasking.',effect:'The note is acknowledged and retained in the strategic record.',kind:'archive'}
]}
};
const $=s=>document.querySelector(s);let active='overview';
function saved(){try{return JSON.parse(localStorage.getItem('sisuReviewedV2')||'[]')}catch{return []}}
function render(){const done=saved();reports.forEach(r=>r.reviewed=done.includes(r.id));$('#open-count').textContent=String(reports.filter(r=>!r.reviewed).length).padStart(2,'0');$('#nav-reports').textContent=String(reports.filter(r=>!r.reviewed).length).padStart(2,'0');$('#inboxcount').textContent=`${reports.filter(r=>!r.reviewed).length} UNREVIEWED`;
$('#activity').innerHTML=reports.map(r=>`<div class="activity-row"><div class="activity-icon">▤</div><div><b>${r.title}</b><p>${r.origin}</p><time>${r.time} · ${r.type}</time></div></div>`).join('');
$('#reportlist').innerHTML=reports.map(r=>`<article class="reportcard ${r.reviewed?'reviewed':''}"><div><div class="meta">${r.type} · ${r.id} · ${r.time}</div><h3>${r.title}</h3><p>${r.summary}</p><p>Origin: ${r.origin}</p></div><button class="review" data-review="${r.id}">${r.reviewed?'Reviewed ✓':'Mark reviewed →'}</button></article>`).join('');
$('#caselist').innerHTML=cases.map(c=>`<article class="casecard"><span class="pill ${c.tone==='red'?'amber':'blue'}">${c.status}</span><div class="meta">${c.id}</div><h3>${c.name}</h3><p>${c.summary}</p><div class="question"><div class="meta">CENTRAL QUESTION</div><p>${c.question}</p></div><button class="link" data-case="${c.id}">Open case record →</button></article>`).join('');
$('#peoplelist').innerHTML=people.map(p=>`<article class="person"><div class="initial">${p[0]}</div><div><b>${p[1]}</b><small>${p[2]}<br>${p[3]}</small></div></article>`).join('');
$('#sourcerows').innerHTML=sources.map(s=>`<tr><td><b>${s[0]}</b></td><td>${s[1]}</td><td><span class="tag ${s[2]==='Established'?'green':s[2]==='Developing'?'amber':'blue'}">${s[2].toUpperCase()}</span></td><td>${s[3]}</td></tr>`).join('')}
function view(v){active=v;document.querySelectorAll('.view').forEach(x=>x.classList.add('hidden'));$('#'+v).classList.remove('hidden');document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x.dataset.view===v));$('#viewtitle').textContent=({overview:'National situation room',world:'World watch',briefing:'Daily briefing',divisions:'Directorates',reports:'Reporting inbox',cases:'Investigations',people:'Personnel',sources:'Source register',situations:'Live situations',teamchat:'Team chat',inbox:'Direct messages',command:"Director's desk"})[v]}
function caseModal(id){const c=cases.find(x=>x.id===id);$('#modalbody').innerHTML=`<div class="eyebrow">FICTIONAL CASE RECORD · ${c.id}</div><h2>${c.name}</h2><p>${c.summary}</p><h3>Central question</h3><p>${c.question}</p><h3>Competing hypotheses</h3><ol>${c.hypotheses.map(x=>`<li>${x}</li>`).join('')}</ol><p>These are working hypotheses, not findings. No conclusion should be reached without corroborated reporting and appropriate authorization.</p>`;$('#modal').classList.remove('hidden')}
document.addEventListener('click',e=>{const n=e.target.closest('[data-view]');if(n)view(n.dataset.view);const c=e.target.closest('[data-case]');if(c)caseModal(c.dataset.case);const r=e.target.closest('[data-review]');if(r){const d=saved();if(!d.includes(r.dataset.review))d.push(r.dataset.review);localStorage.setItem('sisuReviewedV2',JSON.stringify(d));render()}});
$('#close').onclick=()=>$('#modal').classList.add('hidden');$('#modal').onclick=e=>{if(e.target.id==='modal')$('#modal').classList.add('hidden')};
function clock(){const d=new Date();$('#localclock').textContent=d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+' LOCAL'}clock();setInterval(clock,30000);render();


// SISU 0.3 — persistent local simulation clock.
// A real-day interval advances the campaign by one simulated day. Catch-up occurs on return.
const ENGINE_KEY='sisuEngineV3';
const DAY_MS=24*60*60*1000;
const eventTemplates=[
 {title:'Regional monitoring desk — daily summary',origin:'Regional monitoring desk',type:'SITUATION REPORT',summary:'Routine regional review completed. No independently confirmed development currently warrants immediate escalation.'},
 {title:'Mikael Laine — analytical update',origin:'Mikael Laine · Strategic Analysis',type:'ANALYTIC NOTE',summary:'Mikael has updated the regional assessment. The note distinguishes confirmed public developments from analytical implications and outstanding uncertainty.'},
 {title:'Sofia Berg — source management update',origin:'Sofia Berg · HUMINT & Foreign Liaison',type:'OFFICE UPDATE',summary:'A source-management review has been logged. Access, motivation and reliability remain separate assessment questions; no new claim is treated as confirmed.'},
 {title:'Antti Nieminen — security review',origin:'Antti Nieminen · Security & Counterintelligence',type:'SECURITY NOTE',summary:'Routine internal security review completed. No finding of compromise is recorded. Existing precautions and unresolved questions remain under review.'},
 {title:'Leena Kallio — field office note',origin:'Leena Kallio · Senior Field Officer',type:'FIELD REPORT',summary:'A routine field-office update has been received. It contains no immediate request for a strategic decision.'},
 {title:'Ukraine and European security — watch note',origin:'Mikael Laine · Strategic Analysis',type:'WATCH NOTE',summary:'The office has refreshed its watch list for Ukraine and wider European security. This is a monitoring update, not a claim of a new event.'}
];
function loadEngine(){
 try{
  const x=JSON.parse(localStorage.getItem(ENGINE_KEY)||'null');
  if(x&&Number.isFinite(x.startedAt)&&Number.isFinite(x.day))return x;
 }catch(e){}
 const x={startedAt:Date.now(),day:1,lastCycleAt:Date.now(),lastEventIndex:0,events:[]};
 localStorage.setItem(ENGINE_KEY,JSON.stringify(x));return x;
}
let engine=loadEngine();
function saveEngine(){localStorage.setItem(ENGINE_KEY,JSON.stringify(engine))}
function campaignDate(day){
 const d=new Date(Date.UTC(2026,11,23)+(day-1)*DAY_MS);
 return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).toUpperCase();
}
function makeCycle(day){
 const template=eventTemplates[(day-2+eventTemplates.length)%eventTemplates.length];
 const id='AUTO-'+String(day).padStart(3,'0');
 if(engine.events.some(x=>x.id===id))return;
 const item={id,title:template.title,origin:template.origin,type:template.type,time:'DAILY CYCLE',summary:template.summary,reviewed:false,day,automatic:true};
 engine.events.unshift(item);engine.events=engine.events.slice(0,30);
 engine.lastEventIndex++;
}
function catchUp(){
 const elapsed=Math.max(0,Math.floor((Date.now()-engine.startedAt)/DAY_MS)+1);
 if(elapsed>engine.day){
  const old=engine.day;
  for(let d=old+1;d<=elapsed;d++)makeCycle(d);
  engine.day=elapsed;engine.lastCycleAt=Date.now();saveEngine();
  if('Notification'in window&&Notification.permission==='granted'&&document.visibilityState==='visible'){
   new Notification('SISU · Daily office cycle',{body:`Simulated day ${String(engine.day).padStart(3,'0')} · ${campaignDate(engine.day)}. New office reporting is available.`});
  }
 }
}
function updateEngineUI(){
 const next=DAY_MS-((Date.now()-engine.startedAt)%DAY_MS);
 const hh=Math.floor(next/3600000),mm=Math.floor((next%3600000)/60000);
 const dayEl=document.getElementById('sim-day'),dateEl=document.getElementById('sim-date'),nextEl=document.getElementById('next-cycle');
 if(dayEl)dayEl.textContent=String(engine.day).padStart(3,'0');
 if(dateEl)dateEl.textContent=campaignDate(engine.day);
 if(nextEl)nextEl.textContent=`${hh}h ${String(mm).padStart(2,'0')}m`;
}
function allReports(){return [...engine.events,...reports]}
const originalRender=render;
render=function(){
 originalRender();
 const done=saved();
 const auto=engine.events.map(r=>({...r,reviewed:done.includes(r.id)}));
 const combined=[...auto,...reports];
 const open=combined.filter(r=>!done.includes(r.id)).length;
 const count=document.getElementById('open-count'),nav=document.getElementById('nav-reports'),inbox=document.getElementById('inboxcount');
 if(count)count.textContent=String(open).padStart(2,'0');
 if(nav)nav.textContent=String(open).padStart(2,'0');
 if(inbox)inbox.textContent=`${open} UNREVIEWED`;
 const list=document.getElementById('reportlist');
 if(list)list.innerHTML=combined.map(r=>`<article class="reportcard ${done.includes(r.id)?'reviewed':''} ${r.automatic?'auto':''}"><div><div class="meta">${r.type} · ${r.id} · ${r.time}${r.automatic?' · SIMULATED DAY '+String(r.day).padStart(3,'0'):''}</div><h3>${r.title}</h3><p>${r.summary}</p><p>Origin: ${r.origin}</p></div><button class="review" data-review="${r.id}">${done.includes(r.id)?'Reviewed ✓':'Mark reviewed →'}</button></article>`).join('');
 const activity=document.getElementById('activity');
 if(activity&&engine.events.length){
  const recent=engine.events.slice(0,3);
  activity.innerHTML=recent.map(r=>`<div class="activity-row"><div class="activity-icon">◷</div><div><b>${r.title}</b><p>${r.origin}</p><time>SIMULATED DAY ${String(r.day).padStart(3,'0')} · ${r.type}</time></div></div>`).join('')+activity.innerHTML;
 }
 updateEngineUI();
};
const priorClick=document.onclick;
document.addEventListener('click',e=>{
 const r=e.target.closest('[data-review]');
 if(r&&r.dataset.review.startsWith('AUTO-')){
  const done=saved();if(!done.includes(r.dataset.review)){done.push(r.dataset.review);localStorage.setItem('sisuReviewedV2',JSON.stringify(done));render()}
 }
});
const notifyButton=document.getElementById('notify-btn');
if(notifyButton){
 notifyButton.addEventListener('click',async()=>{
  const status=document.getElementById('notify-status');
  if(!('Notification'in window)){status.textContent='This browser does not support notifications.';return}
  const p=await Notification.requestPermission();
  status.textContent=p==='granted'?'Browser alerts enabled while SISU is open. Background push requires server integration.':`Notification permission: ${p}.`;
 });
}
catchUp();render();updateEngineUI();
setInterval(()=>{const old=engine.day;catchUp();if(engine.day!==old)render();updateEngineUI();},60000);

// SISU 0.4 — read the scheduled server-side campaign state published by GitHub Actions.
async function refreshCampaignState(){
 const status=document.getElementById('state-status');
 const dayNode=document.getElementById('sim-day');
 const dateNode=document.getElementById('sim-date');
 const nextNode=document.getElementById('next-cycle');
 try{
  const response=await fetch('data/campaign-state.json?ts='+Date.now(),{cache:'no-store'});
  if(!response.ok)throw new Error('Campaign state not published yet');
  const state=await response.json();
  if(Number.isFinite(state.day)){
   engine.day=Math.max(engine.day,state.day);
   if(dayNode)dayNode.textContent=String(engine.day).padStart(3,'0');
   if(dateNode&&state.date)dateNode.textContent=state.date;
   if(nextNode)nextNode.textContent='Next scheduled daily run';
   saveEngine();
  }
  if(status)status.textContent=`Server state loaded · day ${String(state.day).padStart(3,'0')} · updated ${state.updated_utc||'recently'}`;
  if(state.events&&Array.isArray(state.events)){
   engine.events=state.events.map(e=>({...e,automatic:true}));
   saveEngine();render();
  }
 }catch(err){if(status)status.textContent='Server state not available yet. Complete the GitHub Actions setup in README.'}
}
const refreshStateButton=document.getElementById('refresh-state');
if(refreshStateButton)refreshStateButton.addEventListener('click',refreshCampaignState);
refreshCampaignState();
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}))}


// SISU 0.6 — full report reader, explicit decisions, and persistent campaign effects.
const DECISION_KEY='sisuDecisionLogV6';
function readDecisions(){try{return JSON.parse(localStorage.getItem(DECISION_KEY)||'[]')}catch(e){return []}}
function writeDecision(x){const a=readDecisions();a.unshift(x);localStorage.setItem(DECISION_KEY,JSON.stringify(a.slice(0,50)))}
function reportById(id){
 const r=[...reports,...engine.events].find(x=>x.id===id);
 if(!r)return null;
 if(reportDetails[id])return {...r,...reportDetails[id]};
 if(r.detail)return {...r,...r.detail};
 return {...r,classification:r.type||'OFFICE REPORT',body:r.summary||'No further narrative supplied.',facts:['This is a scheduled fictional office update.','No independent real-world event is asserted.'],source:r.origin||'Office reporting',confidence:'Routine internal update; not an independently verified intelligence finding.',assessment:'Retain as routine context unless further reporting changes its significance.',choices:[
 {label:'Acknowledge and retain',desc:'Record that the report has been read.',effect:'The report is acknowledged and retained in the office record.',kind:'archive'},
 {label:'Request an analytical follow-up',desc:'Ask the relevant desk to provide a short assessment.',effect:'An analytical follow-up is added to the office task list.',kind:'analysis'}
 ]};
}
function openReport(id){
 const r=reportById(id);if(!r)return;
 const decisions=readDecisions().filter(x=>x.reportId===id);
 $('#modalbody').innerHTML=`<div class="report-detail">
 <div class="eyebrow">${r.classification||r.type} · ${r.id}</div>
 <h2>${r.title}</h2>
 <div class="meta">ORIGIN: ${r.origin} · ${r.time||'OFFICE REPORT'}${r.day?' · SIMULATED DAY '+String(r.day).padStart(3,'0'):''}</div>
 <div class="detail-block"><h3>Report</h3><p>${r.body||r.summary}</p></div>
 <div class="detail-block"><h3>Reported information</h3><ul>${(r.facts||[]).map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="detail-block source-warning"><h3>Source and confidence</h3><p>${r.source||r.origin}</p><p style="margin-top:8px">${r.confidence||'Assessment pending.'}</p></div>
 <div class="detail-block"><h3>Analytical assessment</h3><p>${r.assessment||r.summary}</p></div>
 <div><h3>Doyle's response</h3><p>Select how the office should handle this report. Each choice is recorded and changes the local campaign task/decision log. These are simulation consequences, not real-world actions.</p>
 <div class="choice-list">${(r.choices||[]).map((c,i)=>`<button class="choice" data-report-choice="${r.id}" data-choice-index="${i}"><b>${c.label}</b><small>${c.desc}</small></button>`).join('')}</div></div>
 ${decisions.length?`<div class="decision-result"><b>Previous response recorded</b>${decisions.map(d=>`<p>${d.choice} — ${d.result}</p>`).join('')}</div>`:''}
 </div>`;
 $('#modal').classList.remove('hidden');
}
const renderV6=render;
render=function(){
 renderV6();
 const done=saved();
 const combined=[...engine.events,...reports];
 const open=combined.filter(r=>!done.includes(r.id)).length;
 const count=$('#open-count'),nav=$('#nav-reports'),inbox=$('#inboxcount');
 if(count)count.textContent=String(open).padStart(2,'0');
 if(nav)nav.textContent=String(open).padStart(2,'0');
 if(inbox)inbox.textContent=`${open} UNREVIEWED`;
 const list=$('#reportlist');
 if(list)list.innerHTML=combined.map(r=>`<article class="reportcard ${done.includes(r.id)?'reviewed':''} ${r.automatic?'auto':''}">
 <div class="report-top"><div><div class="meta">${r.type} · ${r.id} · ${r.time||'DAILY CYCLE'}${r.automatic?' · SIMULATED DAY '+String(r.day).padStart(3,'0'):''}</div><h3>${r.title}</h3></div><span class="pill ${done.includes(r.id)?'green':'amber'}">${done.includes(r.id)?'REVIEWED':'AWAITING REVIEW'}</span></div>
 <p class="report-summary">${r.summary}</p><div class="report-actions"><button class="report-open" data-open-report="${r.id}">Read full report & decide →</button><button class="review" data-review="${r.id}">${done.includes(r.id)?'Reviewed ✓':'Mark reviewed'}</button></div>
 </article>`).join('');
};
document.addEventListener('click',e=>{
 const open=e.target.closest('[data-open-report]');
 if(open){openReport(open.dataset.openReport);return}
 const pick=e.target.closest('[data-report-choice]');
 if(pick){
  const r=reportById(pick.dataset.reportChoice);const choice=r.choices[Number(pick.dataset.choiceIndex)];
  if(!r||!choice)return;
  const entry={reportId:r.id,reportTitle:r.title,choice:choice.label,result:choice.effect,kind:choice.kind,at:new Date().toISOString()};
  writeDecision(entry);
  const done=saved();if(!done.includes(r.id)){done.push(r.id);localStorage.setItem('sisuReviewedV2',JSON.stringify(done))}
  const taskKey='sisuOfficeTasksV6';let tasks=[];try{tasks=JSON.parse(localStorage.getItem(taskKey)||'[]')}catch(e){}
  if(choice.kind!=='archive'){tasks.unshift({title:choice.label,detail:choice.effect,reportId:r.id,status:'PENDING',at:entry.at});localStorage.setItem(taskKey,JSON.stringify(tasks.slice(0,30)))}
  $('#modalbody').innerHTML=`<div class="report-detail"><div class="eyebrow">DECISION RECORDED · ${r.id}</div><h2>${choice.label}</h2><div class="decision-result"><b>Office consequence</b><p>${choice.effect}</p></div><p>Your response has been recorded in this browser's SISU decision log. Any resulting work is a simulated office task; no real-world action has been taken.</p><button class="report-open" id="return-inbox">Return to reporting →</button></div>`;
  render();
  return;
 }
 if(e.target.closest('#return-inbox')){$('#modal').classList.add('hidden');view('reports')}
});


// SISU 0.7 — interactive geographic intelligence picture.
let sisuMap=null, cityLayer=null, caseLayer=null, regionalLayer=null, mapTiles=null;
const mapTileSets={
 dark:{url:'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',attr:'&copy; OpenStreetMap contributors',dark:true},
 light:{url:'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',attr:'&copy; OpenStreetMap contributors',dark:false}
};
function initSisuMap(){
 const el=document.getElementById('sisu-map');
 if(!el||!window.L||sisuMap)return;
 sisuMap=L.map(el,{scrollWheelZoom:false,zoomControl:true}).setView([62.65,29.45],7);
 setMapTiles('dark');
 cityLayer=L.layerGroup().addTo(sisuMap);
 caseLayer=L.layerGroup().addTo(sisuMap);
 regionalLayer=L.layerGroup().addTo(sisuMap);
 const cities=[
  {name:'Joensuu',coords:[62.6010,29.7636],note:'Regional office · North Karelia'},
  {name:'Kuopio',coords:[62.8924,27.6770],note:'Field office · Emilia Rantanen'},
  {name:'Lappeenranta',coords:[61.0587,28.1887],note:'South Karelia regional centre'},
  {name:'Mikkeli',coords:[61.6886,27.2723],note:'South Savo regional centre'},
  {name:'Kitee',coords:[62.1000,30.1500],note:'North Karelia'},
  {name:'Lieksa',coords:[63.3167,30.0167],note:'North Karelia'}
 ];
 cities.forEach(c=>L.circleMarker(c.coords,{radius:6,color:'#e8f4fa',weight:2,fillColor:'#267ba0',fillOpacity:1}).bindPopup(`<div class="sisu-popup"><b>${c.name}</b><small>${c.note}</small></div>`).addTo(cityLayer));
 L.circleMarker([62.6010,29.7636],{radius:10,color:'#d8b866',weight:2,fillColor:'#d8b866',fillOpacity:.18}).bindPopup('<div class="sisu-popup"><b>Joensuu Regional Intelligence Office</b><small>Fictional campaign headquarters</small></div>').addTo(regionalLayer);
 L.circleMarker([62.8924,27.6770],{radius:9,color:'#d8b866',weight:2,fillColor:'#d8b866',fillOpacity:.16}).bindPopup('<div class="sisu-popup"><b>Kuopio field office</b><small>Fictional campaign location</small></div>').addTo(regionalLayer);
 L.marker([62.48,30.0],{icon:L.divIcon({className:'sisu-map-pin',html:'<span style="display:block;width:13px;height:13px;background:#c79e4b;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 5px #333"></span>',iconSize:[13,13]})}).bindPopup('<div class="sisu-popup"><b>FI-002 · Regional context</b><small>Fictional case marker. Approximate regional placement only; not an actual subject or site location.</small></div>').addTo(caseLayer);
 L.marker([61.75,29.0],{icon:L.divIcon({className:'sisu-map-pin',html:'<span style="display:block;width:13px;height:13px;background:#c79e4b;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 5px #333"></span>',iconSize:[13,13]})}).bindPopup('<div class="sisu-popup"><b>FI-001-C · Regional context</b><small>Fictional case marker. Approximate regional placement only; no real company location is implied.</small></div>').addTo(caseLayer);
 bindMapLayers();
 document.querySelectorAll('[data-map-style]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-map-style]').forEach(x=>x.classList.toggle('active',x===b));setMapTiles(b.dataset.mapStyle)}));
}
function setMapTiles(style){
 if(!sisuMap||!window.L)return;
 if(mapTiles)sisuMap.removeLayer(mapTiles);
 const t=mapTileSets[style]||mapTileSets.dark;
 mapTiles=L.tileLayer(t.url,{maxZoom:19,attribution:t.attr}).addTo(sisuMap);
 const pane=mapTiles.getPane();
 if(pane)pane.style.filter=t.dark?'invert(1) hue-rotate(180deg) saturate(.72) brightness(.82)':'none';
}
function bindMapLayers(){
 [['layer-cities',cityLayer],['layer-cases',caseLayer],['layer-regional',regionalLayer]].forEach(([id,layer])=>{
  const el=document.getElementById(id);if(!el)return;
  el.addEventListener('change',()=>{if(el.checked){if(!sisuMap.hasLayer(layer))sisuMap.addLayer(layer)}else if(sisuMap.hasLayer(layer))sisuMap.removeLayer(layer)});
 });
}
document.querySelectorAll('[data-view="overview"]').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{if(sisuMap)sisuMap.invalidateSize();else initSisuMap()},120)));
window.addEventListener('load',()=>setTimeout(initSisuMap,250));

// Optional shared persistence adapter. Local mode remains fully functional until configured.
const SISU_BACKEND=window.SISU_BACKEND_CONFIG||{};
async function initSharedPersistence(){
 const status=document.getElementById('backend-status');
 if(!SISU_BACKEND.url||!SISU_BACKEND.anonKey||!window.supabase){if(status)status.textContent='LOCAL + GITHUB STATE';return}
 try{
  const client=window.supabase.createClient(SISU_BACKEND.url,SISU_BACKEND.anonKey);
  window.sisuSharedClient=client;
  if(status)status.textContent='DATABASE CONNECTED';
  const state=await client.from('campaign_state').select('*').eq('campaign_id','FIN-JOENSUU').maybeSingle();
  if(state.error)throw state.error;
  const s=state.data;
  const statusText=document.getElementById('state-status');
  if(s&&statusText)statusText.textContent='Shared campaign database connected · last updated '+(s.updated_at||'');
 }catch(e){if(status)status.textContent='DATABASE CONNECTION ISSUE'}
}
initSharedPersistence();


// SISU 0.8 — player-driven situations. Progress and decisions persist in this browser.
const PLAY_KEY='sisuPlayableCampaignV1';
const situations=[
{id:'SIT-001',tag:'COUNTERINTELLIGENCE · FI-002',title:'The contractor relationship',urgency:'PRELIMINARY · NO ESPIONAGE ESTABLISHED',brief:'A routine compliance review has produced a new question about the government contractor employee already associated with FI-002. The employee has voluntarily disclosed that the Russian business contact introduced them to a potential supplier. The employee says the contact was social and commercial, not intelligence-related. The disclosure is incomplete, and no protected information disclosure has been established.',facts:['The employee has made a partial voluntary disclosure.','The contact’s business role is not yet independently verified.','The contractor’s security office requests proportionate guidance.'],stages:[
{prompt:'Aino wants your initial direction. What should the office prioritize?',choices:[
{label:'Clarify the relationship first',desc:'Request a documented, proportionate account of the relationship and its commercial context.',result:'Aino supports a narrow fact-finding phase. The employee is not treated as an established security threat.',next:'The contractor’s security officer provides a short written chronology. It contains two gaps around the timing of the supplier introduction. The officer asks whether the office wants to examine those gaps or keep the review at its current scope.',choices:[
{label:'Resolve the chronology gaps',desc:'Ask for the missing dates and business context before drawing conclusions.',result:'The assessment remains open. A limited chronology review is tasked; no adverse finding is made.'},
{label:'Keep the review narrow for now',desc:'Record the gaps and avoid expanding the inquiry without additional grounds.',result:'The review remains preliminary. Aino notes the unresolved gaps in the case record.'}]}
,{label:'Refer the commercial aspect to analysis',desc:'Ask Mikael to assess whether the supplier introduction has a plausible public commercial context.',result:'Mikael is assigned a limited context review. He cautions that commercial plausibility would not resolve the counterintelligence question.'},
{label:'Recommend no further regional action',desc:'Record the disclosure and leave the matter with the contractor’s existing compliance process.',result:'The regional office does not expand its work. FI-002 remains a preliminary lead and is not closed.'}
]}]},
{id:'SIT-002',tag:'STRATEGIC INTELLIGENCE · FI-001-C',title:'A corporate connection emerges',urgency:'ANALYTIC LEAD · UNCORROBORATED',brief:'Mikael has found a publicly available corporate filing that appears to connect an intermediary associated in earlier reporting with a company in the Northbridge Strategic Holdings network. The filing is genuine, but the identity match is not conclusive. It could be a similarly named entity. Mikael recommends treating this as a lead, not a finding.',facts:['The filing is publicly available and authentic.','The identity match is uncertain.','No evidence of state direction is established.'],stages:[
{prompt:'How should the office handle the possible connection?',choices:[
{label:'Verify the entity match',desc:'Ask Mikael to compare identifiers and corporate history before updating the assessment.',result:'A verification task is opened. The corporate link remains unconfirmed and the working hypotheses are unchanged.',next:'Mikael reports that two identifiers match, but the ownership chain remains incomplete. Sofia asks whether to seek independent context or wait for documentary confirmation.',choices:[
{label:'Seek independent context',desc:'Ask for a separate analytical review using lawful, available records.',result:'A second-source validation task is created. Confidence remains low until it returns.'},
{label:'Wait for stronger documentation',desc:'Avoid expanding the work until the ownership chain can be established.',result:'The lead is retained with a clear caveat. No change is made to the assessment.'}]}
,{label:'Update the case as a confirmed link',desc:'Treat the match as established and elevate the concern.',result:'Mikael objects: the evidence does not support confirmation. The director records disagreement and requires the assessment to remain qualified.'},
{label:'Archive as likely coincidence',desc:'Do not allocate more resources to an uncertain name match.',result:'The lead is archived as unverified. It can be reopened if stronger information emerges.'}
]}]},
{id:'SIT-003',tag:'REGIONAL SECURITY · TRANSPORT',title:'A rail-service disruption',urgency:'PUBLIC REPORTING · DEVELOPING',brief:'A regional rail operator has publicly reported an interruption affecting services in eastern Finland. Initial public information describes a technical fault and delays. There is no verified indication of sabotage or hostile activity. Antti asks whether the office should monitor the public updates or prepare a broader regional assessment.',facts:['A service interruption is publicly reported.','The operator currently describes a technical fault.','No hostile cause has been established.'],stages:[
{prompt:'What is the appropriate initial posture?',choices:[
{label:'Monitor verified public updates',desc:'Ask Antti to track official operator and authority updates without implying a security cause.',result:'The office maintains a proportionate watch. The incident remains a transport disruption, not a counterintelligence event.'},
{label:'Prepare a regional impact note',desc:'Ask Antti and Mikael to assess possible knock-on effects for regional transport.',result:'A short impact note is commissioned. The task is explicitly separated from any attribution assessment.'},
{label:'Escalate as possible hostile activity',desc:'Request an immediate security escalation despite the absence of evidence.',result:'Aino challenges the proposed escalation. She asks for an evidentiary basis before the office labels a routine technical disruption as hostile.'}
]}]}
];
let playState=loadPlayState(), pace='brief', currentSituation=null;
function loadPlayState(){try{return JSON.parse(localStorage.getItem(PLAY_KEY))||{progress:{},log:[]}}catch{return {progress:{},log:[]}}}
function savePlayState(){localStorage.setItem(PLAY_KEY,JSON.stringify(playState))}
function renderSituations(){
 const host=$('#situation-list');if(!host)return;
 host.innerHTML=situations.map(s=>{const pr=playState.progress[s.id];const done=pr?.done;return `<article class="situation-card"><div class="meta">${s.tag}</div><h3>${s.title}</h3><p>${s.brief.slice(0,190)}…</p><div class="meta">${done?'COMPLETED':pr?'IN PROGRESS':s.urgency}</div><button class="review" data-play="${s.id}">${done?'Review outcome':pr?'Resume situation':'Enter situation →'}</button></article>`}).join('');
 $('#nav-situations').textContent=String(situations.filter(s=>!playState.progress[s.id]?.done).length).padStart(2,'0');
 $('#decision-log').innerHTML=playState.log.length?playState.log.slice(-8).reverse().map(x=>`<div class="log-row"><b>${x.title}</b> · ${x.choice}<br><span>${x.outcome}</span></div>`).join(''):'<div class="log-row">No player decisions recorded yet. Your choices will appear here.</div>';
}
function openSituation(id){
 currentSituation=situations.find(s=>s.id===id);if(!currentSituation)return;
 if(!playState.progress[id])playState.progress[id]={stage:0,done:false,history:[]};
 renderSituationStage();$('#situation-work').classList.remove('hidden');
}
function renderSituationStage(){
 const s=currentSituation,pr=playState.progress[s.id],stage=s.stages[pr.stage]||s.stages[s.stages.length-1];
 const host=$('#situation-work');
 const prior=pr.history.length?`<div class="outcome"><b>Previous decision:</b> ${pr.history[pr.history.length-1].choice}<br>${pr.history[pr.history.length-1].result}</div>`:'';
 if(pr.done){host.innerHTML=`<div class="eyebrow">${s.tag} · CLOSED SESSION</div><h2>${s.title}</h2><p class="brief">You have completed this situation. Your decisions remain in the campaign record.</p>${pr.history.map(h=>`<div class="outcome"><b>${h.choice}</b><br>${h.result}</div>`).join('')}<button class="review" id="close-situation">Return to situation list</button>`;$('#close-situation').onclick=()=>{$('#situation-work').classList.add('hidden');renderSituations()};return}
 const choices=stage.choices.map((c,i)=>`<button class="choice-btn" data-choice="${i}"><b>${c.label}</b><span>${pace==='brief'?c.desc.split('.')[0]+'.':c.desc}</span></button>`).join('');
 host.innerHTML=`<div class="eyebrow">${s.tag} · DECISION ${pr.stage+1}</div><h2>${s.title}</h2><p class="brief">${s.brief}</p><div class="situation-facts">${s.facts.map(f=>`<div>${f}</div>`).join('')}</div><h3>${stage.prompt}</h3><div class="choice-list">${choices}</div>${prior}<div class="engine-actions"><button class="review" id="pause-situation">Pause and return later</button><span>Decision ${pr.stage+1} of ${s.stages.length}${pace==='deep'?' · Full briefing mode':''}</span></div>`;
 host.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>chooseSituation(Number(b.dataset.choice)));
 $('#pause-situation').onclick=()=>{$('#situation-work').classList.add('hidden');renderSituations()};
}
function chooseSituation(i){
 const s=currentSituation,pr=playState.progress[s.id],stage=s.stages[pr.stage],c=stage.choices[i];if(!c)return;
 const record={title:s.title,choice:c.label,outcome:c.result,time:new Date().toISOString()};
 pr.history.push({choice:c.label,result:c.result});playState.log.push(record);
 if(c.next&&c.choices){pr.customStages=pr.customStages||[];pr.customStages.push({prompt:c.next,choices:c.choices});}
 const totalStages=s.stages.length+(pr.customStages||[]).length;
 if(pr.stage>=totalStages-1)pr.done=true;else pr.stage++;
 savePlayState();renderSituations();renderSituationStage();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-play]');if(b)openSituation(b.dataset.play)});
document.querySelectorAll('[data-pace]').forEach(b=>b.addEventListener('click',()=>{pace=b.dataset.pace;document.querySelectorAll('[data-pace]').forEach(x=>x.classList.toggle('active',x===b));$('#pace-description').textContent=pace==='brief'?'A concise briefing, one or two decisions, and an immediate office update.':'Expanded context, fuller choice descriptions, and a longer decision sequence. You can still pause at any time.';if(currentSituation&&!$('#situation-work').classList.contains('hidden'))renderSituationStage()}));
const oldView=view;
view=function(v){oldView(v);if(v==='situations')renderSituations();if(v==='overview'&&sisuMap)setTimeout(()=>sisuMap.invalidateSize(),150)};
renderSituations();


// SISU 0.9 — character-based office communications.
const CHAT_ENDPOINT=(window.SISU_CHAT_CONFIG&&window.SISU_CHAT_CONFIG.endpoint)||'';
const chatPeople=[
{id:'AK',name:'Aino Korhonen',role:'Regional Director',style:'Direct, politically astute, measured. Focuses on priorities, institutional authority, proportionality and consequences.',intro:'Doyle. What do you need from me? I have the regional picture in front of me.'},
{id:'ML',name:'Mikael Laine',role:'Senior Analyst · Russia & Strategic Analysis',style:'Analytical, precise, skeptical of weak evidence. Separates fact, source reporting, judgment and speculation.',intro:'Hello, Doyle. I can walk through the evidence, confidence levels or competing hypotheses.'},
{id:'SB',name:'Sofia Berg',role:'HUMINT & Foreign Liaison',style:'Thoughtful, perceptive and careful about source motivations, access, reliability and reporting history.',intro:'Hi Doyle. Are we discussing a source report, liaison issue or something else?'},
{id:'AN',name:'Antti Nieminen',role:'Security & Counterintelligence Specialist',style:'Practical, security-minded, proportionate. Distinguishes anomalies from evidence and emphasizes authorized processes.',intro:'I’m here. Tell me what you want assessed and I’ll separate what we know from what we suspect.'},
{id:'LK',name:'Leena Kallio',role:'Senior Field Officer · Joensuu',style:'Experienced, observant, grounded. Reports field impressions with clear caveats and avoids overstating what she has personally observed.',intro:'Doyle. I’m available. What would you like my assessment on?'},
{id:'JM',name:'Jari Mäkinen',role:'Field Officer · Joensuu',style:'Practical, candid, sometimes impatient with abstract analysis. Knows local context but admits knowledge limits.',intro:'Hi. What’s the question? I’ll tell you what I can and what I can’t confirm.'},
{id:'ER',name:'Emilia Rantanen',role:'Junior Field Officer · Kuopio',style:'Conscientious, curious, careful to distinguish direct observation from interpretation. Sometimes asks for clarification.',intro:'Hello Doyle. I’m following the regional picture from Kuopio. What do you need?'}
];
let chatCurrent='AK',chatHistory=loadChat();
function loadChat(){try{return JSON.parse(localStorage.getItem('sisuTeamChat09'))||{}}catch{return {}}}
function saveChat(){localStorage.setItem('sisuTeamChat09',JSON.stringify(chatHistory))}
function messagesFor(id){if(!chatHistory[id])chatHistory[id]=[{who:'team',text:chatPeople.find(p=>p.id===id).intro,time:new Date().toISOString()}];return chatHistory[id]}
function drawRoster(){
 const host=$('#chat-roster');if(!host)return;
 host.innerHTML=chatPeople.map(p=>`<button class="chat-person ${p.id===chatCurrent?'active':''}" data-chat-person="${p.id}"><span class="chat-avatar">${p.id}</span><span><b>${p.name}</b><small>${p.role}</small></span></button>`).join('');
 host.querySelectorAll('[data-chat-person]').forEach(b=>b.onclick=()=>{chatCurrent=b.dataset.chatPerson;drawRoster();drawChat()});
}
function drawChat(){
 const p=chatPeople.find(x=>x.id===chatCurrent);$('#chat-person-head').innerHTML=`<div class="chat-avatar">${p.id}</div><div><b>${p.name}</b><small>${p.role}</small></div><span class="pill green">AVAILABLE</span>`;
 const host=$('#chat-messages');host.innerHTML=messagesFor(p.id).map(m=>`<div class="chat-message ${m.who==='user'?'user':m.who==='system'?'system':''}"><span class="msg-meta">${m.who==='user'?'Doyle':m.who==='system'?'SISU':' '+p.name} · ${new Date(m.time).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</span>${escapeChat(m.text)}</div>`).join('');
 host.scrollTop=host.scrollHeight;
}
function escapeChat(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function localCharacterReply(p,msg){
 const q=msg.toLowerCase(), case1=cases[0],case2=cases[1];
 let answer='';
 if(/northbridge|black sea|meridian|fi-001|corporate|investment/.test(q)){
  if(p.id==='ML')answer='On FI-001-C, I would keep three hypotheses open: ordinary commercial expansion, politically connected commercial activity, and a politically directed project. The corporate filing is authentic, but the identity match is not conclusive. We should not convert a lead into a finding. My current judgment is that the available material supports further verification, not attribution.';
  else if(p.id==='AK')answer='I want a clear evidentiary threshold before we widen the work. The central question remains whether this is ordinary commercial activity, politically connected business, or a directed project. Do not let an interesting corporate link become the conclusion.';
  else answer='I would treat the Northbridge connection as an analytical lead. We need to distinguish what the records establish from what reporting suggests. I would be cautious about assigning political direction without corroboration.';
 }else if(/fi-002|contractor|employee|russian business|contact|relationship/.test(q)){
  if(p.id==='AN')answer='FI-002 remains a preliminary counterintelligence lead. An undeclared relationship can create a security concern, but it does not establish espionage or disclosure. I would keep the assessment proportionate and document what is actually known before recommending any wider step.';
  else if(p.id==='AK')answer='I am not prepared to treat the employee as an agent on the facts we have. We have an undeclared relationship and unanswered questions. We need a defensible assessment, not a conclusion driven by background or association.';
  else answer='The key distinction is between the existence of a relationship, its commercial or personal nature, and any evidence of protected information being disclosed. Those are separate questions. I would not collapse them into one.';
 }else if(/source|fi-17|fi-09|fi-22|fi-31|reliab|asset/.test(q)){
  answer=p.id==='SB'?'I would assess access, motivation, reliability and reporting history separately. A source can have genuine access and still be mistaken or self-interested. FI-17 is established, but that does not make every individual report accurate. What exactly are we evaluating?':'I would avoid treating source status as a blanket reliability rating. We need to look at the specific report, the source’s access to the information, corroboration and any reason they might misinterpret or shape what they report.';
 }else if(/ukraine|russia|military|moscow|front/.test(q)){
  answer=p.id==='ML'?'I would separate confirmed developments on the ground, official statements, independent reporting and our analytical judgment. A single report rarely changes the strategic picture by itself. Tell me whether you want the military, political or European security implications.':'We should distinguish the wider strategic picture from what it means for Finland and eastern Finland. I would not infer a direct regional threat from a development in Ukraine without a credible link.';
 }else if(/what do we know|status|update|situation|brief/.test(q)){
  answer='The office is carrying two active investigations: FI-001-C, the Black Sea Meridian Group assessment, and FI-002, the preliminary contractor counterintelligence lead. We also have regional security monitoring and four human sources at different stages of assessment. I would keep confirmed facts, reporting and judgments separate. Which file should we examine?';
 }else if(/recommend|what should|next step|advice|think we/.test(q)){
  answer=p.id==='AK'?'My recommendation is to define the question first, then identify what evidence would answer it. I do not want activity for its own sake. Keep the scope proportionate and tell me what decision you need to make.':p.id==='ML'?'I would identify the strongest and weakest parts of the current assessment, then test the main alternative explanation. The next step should reduce a specific uncertainty, not simply produce more reporting.':p.id==='SB'?'I would first ask what this information actually gives us: access, context, or merely another version of something already known. The source’s motivation and track record matter.':'I would keep the next step narrow, documented and within the office’s authority. We should be able to explain why it is necessary and what result would change our assessment.';
 }else{
  answer=p.id==='AK'?'I understand the question. My initial view is that we should be precise about what is established, what remains uncertain and what decision is actually required. Can you narrow the issue slightly?':p.id==='ML'?'I can give you an assessment, but I need to know which part you want tested. Are you asking about the evidence, the competing explanations or the implications?':p.id==='SB'?'There may be a source or context dimension here. I would want to understand where the information came from and what the person could realistically know before drawing a conclusion.':'I can help think it through. At this stage, I would avoid treating an assumption as a fact. What specific issue should I focus on?';
 }
 const campaignState=(()=>{try{return JSON.parse(localStorage.getItem('sisuPlayableCampaignV1'))||{}}catch{return {}}})();
 const recent=(campaignState.log||[]).slice(-2);
 if(recent.length && /decision|decided|earlier|last time|what have we done|our approach/.test(q)){
  answer+=' Looking at the campaign decision log, the most recent recorded choice was: “'+recent[recent.length-1].choice+'” in '+recent[recent.length-1].title+'. Outcome recorded: '+recent[recent.length-1].outcome;
 }
 return answer;
}
async function sendTeamMessage(text){
 const p=chatPeople.find(x=>x.id===chatCurrent),history=messagesFor(p.id);
 history.push({who:'user',text,time:new Date().toISOString()});saveChat();drawChat();
 const host=$('#chat-messages'),typing=document.createElement('div');typing.className='chat-typing';typing.textContent=p.name+' is responding…';host.appendChild(typing);host.scrollTop=host.scrollHeight;
 let reply;
 if(CHAT_ENDPOINT){
  try{
   const situationMemory=(()=>{try{return JSON.parse(localStorage.getItem('sisuPlayableCampaignV1'))||{}}catch{return {}}})();
   const campaignMemory={
    currentCases:cases.map(c=>({id:c.id,name:c.name,status:c.status,summary:c.summary,centralQuestion:c.question})),
    sourceRegister:sources.map(s=>({id:s[0],access:s[1],status:s[2],reliabilityNote:s[3]})),
    incomingReports:reports.map(r=>({id:r.id,title:r.title,origin:r.origin,summary:r.summary,reviewed:r.reviewed})),
    playerDecisions:(situationMemory.log||[]).slice(-25),
    situationProgress:Object.entries(situationMemory.progress||{}).map(([id,x])=>({id,stage:x.stage,completed:!!x.done,decisions:x.history||[]})),
    officePersonnel:chatPeople.map(x=>({name:x.name,role:x.role})),
    campaignDate:'23 December 2026 · simulation baseline'
   };
   const context={campaign:'SISU Finland · Fictional National Intelligence Service · Helsinki Headquarters',campaignMemory,
    directorGuidance:JSON.parse(localStorage.getItem('sisuDirectorRegisterV11')||'[]').slice(-30),
    officeTasks:JSON.parse(localStorage.getItem('sisuOfficeTasksV11')||'[]').slice(-40),
    persona:{name:p.name,role:p.role,style:p.style},conversation:history.slice(-16)};
   const response=await fetch(CHAT_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({character:p.id,message:text,context})});
   if(!response.ok)throw Error('Chat service returned '+response.status);
   const data=await response.json();reply=data.reply||data.message||'I do not have a response yet.';
  }catch(err){reply='I cannot reach the team AI service right now. The conversation is saved locally. Please try again later.';}
 }else{
  await new Promise(r=>setTimeout(r,450));
  reply=localCharacterReply(p,text);
  history.push({who:'system',text:'Local simulation reply · Connect a secure AI endpoint for fully generative, context-aware conversations.',time:new Date().toISOString()});
 }
 history.push({who:'team',text:reply,time:new Date().toISOString()});saveChat();drawChat();
}
function initTeamChat(){
 drawRoster();drawChat();
 const exportButton=$('#export-chat');
 if(exportButton)exportButton.onclick=()=>{
  const p=chatPeople.find(x=>x.id===chatCurrent),lines=messagesFor(p.id).map(m=>`${m.who==='user'?'Doyle':p.name} [${new Date(m.time).toLocaleString()}]: ${m.text}`);
  const blob=new Blob([`${p.name} — SISU Team Chat\\n\\n`+lines.join('\\n\\n')],{type:'text/plain'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`SISU-chat-${p.id}.txt`;a.click();URL.revokeObjectURL(url);
 };
 $('#team-chat-form').onsubmit=e=>{e.preventDefault();const input=$('#chat-input'),value=input.value.trim();if(!value)return;input.value='';sendTeamMessage(value)};
}
const originalView09=view;
view=function(v){originalView09(v);if(v==='teamchat')initTeamChat()};


// SISU 1.1 — Director's Desk, authority levels and persistent local task register.
(()=>{
 const $1=s=>document.querySelector(s);
 const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}};
 const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
 const entriesKey='sisuDirectorRegisterV11',tasksKey='sisuOfficeTasksV11';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const stamp=()=>new Date().toISOString();
 function renderDesk(){
  const entries=read(entriesKey),tasks=read(tasksKey),open=tasks.filter(t=>t.status!=='Completed');
  const nav=$1('#nav-tasks');if(nav)nav.textContent=String(open.length).padStart(2,'0');
  const count=$1('#task-count');if(count)count.textContent=String(open.length).padStart(2,'0')+' OPEN';
  const list=$1('#task-list');
  if(list)list.innerHTML=open.length?open.slice().reverse().map(t=>`<div class="task-item"><div class="task-top"><span class="authority ${t.level}">${esc(t.level.toUpperCase())}</span><span class="task-status">${esc(t.status)}</span></div><b>${esc(t.subject)}</b><p>${esc(t.text)}</p><small>Owner: ${esc(t.owner)} · ${esc(t.priority)} · Due: ${esc(t.due||'Not specified')}</small><div class="task-actions"><button data-task-done="${esc(t.id)}">Mark completed</button><button data-task-note="${esc(t.id)}">Add response</button></div></div>`).join(''):'<p class="empty-state">No outstanding office tasks.</p>';
  const history=$1('#command-history');
  if(history)history.innerHTML=entries.length?entries.slice().reverse().map(e=>`<div class="history-item"><div><span class="authority ${e.level}">${esc(e.level.toUpperCase())}</span> <b>${esc(e.subject)}</b><time>${new Date(e.created).toLocaleString()}</time></div><p>${esc(e.text)}</p><small>${esc(e.owner)} · ${esc(e.caseRef)}${e.response?' · Response: '+esc(e.response):''}</small></div>`).join(''):'<p class="empty-state">No director entries recorded yet.</p>';
 }
 const form=$1('#command-form');
 if(form)form.addEventListener('submit',e=>{
  e.preventDefault();
  const level=$1('#command-level').value,subject=$1('#command-subject').value.trim(),text=$1('#command-text').value.trim();
  if(!subject||!text)return;
  const entry={id:'DIR-'+Date.now(),level,subject,text,owner:$1('#command-owner').value,priority:$1('#command-priority').value,due:$1('#command-due').value.trim(),caseRef:$1('#command-case').value,created:stamp(),response:''};
  const entries=read(entriesKey);entries.push(entry);write(entriesKey,entries);
  if(level!=='comment'){
   const tasks=read(tasksKey);tasks.push({...entry,status:'Open'});write(tasksKey,tasks);
  }
  form.reset();renderDesk();
 });
 document.addEventListener('click',e=>{
  const done=e.target.closest('[data-task-done]');
  if(done){const tasks=read(tasksKey),t=tasks.find(x=>x.id===done.dataset.taskDone);if(t){t.status='Completed';t.completed=stamp();write(tasksKey,tasks);renderDesk();}}
  const note=e.target.closest('[data-task-note]');
  if(note){const tasks=read(tasksKey),t=tasks.find(x=>x.id===note.dataset.taskNote);if(t){const answer=prompt('Record staff response / follow-up note:');if(answer&&answer.trim()){t.response=(t.response? t.response+'\n':'')+answer.trim();t.status='Response received';write(tasksKey,tasks);const es=read(entriesKey);es.push({...t,id:'RESP-'+Date.now(),level:'response',text:'Staff response: '+answer.trim(),created:stamp()});write(entriesKey,es);renderDesk();}}}
  const review=e.target.closest('[data-report-response]');
  if(review){const id=review.dataset.reportResponse;const r=reports.find(x=>x.id===id);if(r){view('command');$1('#command-level').value='request';$1('#command-subject').value=r.id+' · '+r.title;$1('#command-text').value='Respond to report: '+r.summary+'\n\nMy assessment / questions:\n\nFurther reporting requested:';$1('#command-case').value=id.includes('02')?'FI-001-C':'General / regional';$1('#command-owner').value=r.origin.includes('Mikael')?'Mikael Laine':r.origin.includes('HUMINT')?'Sofia Berg':'Office';}}
  const exp=e.target.closest('#export-command');if(exp){const payload={entries:read(entriesKey),tasks:read(tasksKey)};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='SISU-director-register.json';a.click();URL.revokeObjectURL(url);}
 });
 // Add a response/tasking action to each incoming report card.
 const oldRender=render;
 render=function(){oldRender();document.querySelectorAll('#reportlist .reportcard').forEach(card=>{const id=card.querySelector('[data-review]')?.dataset.review;if(id&&!card.querySelector('[data-report-response]')){const b=document.createElement('button');b.className='review';b.dataset.reportResponse=id;b.textContent='Respond / request follow-up →';card.appendChild(b);}});renderDesk();};
 renderDesk();
 const oldView=view;
 view=function(v){oldView(v);if(v==='command')renderDesk();};
})();


// SISU 1.1 addendum — daily direct messages from the office.
(()=>{
 const key='sisuDirectMessagesV11',cycleKey='sisuDirectMessageCycleV11';
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}};
 const save=x=>localStorage.setItem(key,JSON.stringify(x));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const unread=()=>read().filter(m=>!m.read).length;
 function draw(){
  const msgs=read().slice().reverse(),host=document.querySelector('#dm-list'),badge=document.querySelector('#nav-dm');
  if(badge)badge.textContent=String(unread()).padStart(2,'0');
  if(!host)return;
  host.innerHTML=msgs.length?msgs.map(m=>`<article class="dm-card ${m.read?'read':''}"><div class="dm-card-top"><div><b>${esc(m.from)}</b><small>${esc(m.role)} · ${new Date(m.time).toLocaleString()}</small></div><span class="pill ${m.priority==='Urgent'?'red':m.priority==='Priority'?'amber':'blue'}">${esc(m.priority||'Routine')}</span></div><h3>${esc(m.subject)}</h3><p>${esc(m.text)}</p><div class="dm-actions"><button class="review" data-dm-read="${esc(m.id)}">${m.read?'Mark unread':'Mark read'}</button><button class="link" data-dm-reply="${esc(m.staffId)}">Reply in team chat →</button></div></article>`).join(''):'<p class="empty-state">No direct messages yet. The daily office cycle will populate this inbox.</p>';
 }
 function contextFor(p){
  const state=(()=>{try{return JSON.parse(localStorage.getItem('sisuPlayableCampaignV1'))||{}}catch{return {}}})();
  return {campaign:'SISU Finland · Fictional National Intelligence Service · Helsinki Headquarters',campaignMemory:{organization:'Fictional comprehensive national intelligence service; divisions include Strategic Intelligence, Counterintelligence, Domestic Security, Foreign Intelligence, Economic Security, Cyber Intelligence, Regional Intelligence, and Analysis & Assessments.',currentCases:cases.map(c=>({id:c.id,name:c.name,status:c.status,summary:c.summary,centralQuestion:c.question})),sourceRegister:sources.map(s=>({id:s[0],access:s[1],status:s[2],reliabilityNote:s[3]})),incomingReports:reports.map(r=>({id:r.id,title:r.title,origin:r.origin,summary:r.summary,reviewed:r.reviewed})),playerDecisions:(state.log||[]).slice(-15),officePersonnel:chatPeople.map(x=>({name:x.name,role:x.role})),campaignDate:'23 December 2026 · simulation baseline'},directorGuidance:(()=>{try{return JSON.parse(localStorage.getItem('sisuDirectorRegisterV11')||'[]').slice(-20)}catch{return []}})(),officeTasks:(()=>{try{return JSON.parse(localStorage.getItem('sisuOfficeTasksV11')||'[]').slice(-20)}catch{return []}})(),persona:{name:p.name,role:p.role,style:p.style}};
 }
 async function ask(p){
  const prompt=`You are ${p.name}, sending Doyle Young a direct internal office message as part of today's routine office cycle. Decide independently whether you have something genuinely worth bringing to his attention based only on the supplied campaign record. You may raise a concern, offer an observation, disagree with an assessment, report a modest development, or request a decision. Do not invent facts, sources, reports, events, authorizations, meetings or case developments. Do not repeat generic summaries. If there is nothing useful to say today, reply with exactly NO_MESSAGE. Otherwise return a concise message in this exact format: SUBJECT: [short subject]\nPRIORITY: [Routine, Priority, or Urgent]\nMESSAGE: [natural direct message to Doyle, 60-130 words]. Do not speak or decide on Doyle's behalf.`;
  const response=await fetch(CHAT_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({character:p.id,message:prompt,context:contextFor(p)})});
  if(!response.ok)throw Error('Office cycle request failed');
  const data=await response.json(),reply=String(data.reply||data.message||'').trim();
  if(!reply||reply==='NO_MESSAGE'||reply.includes('NO_MESSAGE'))return null;
  const subject=(reply.match(/SUBJECT:\s*([^\n]+)/i)||[])[1]||'Office message';
  const priority=(reply.match(/PRIORITY:\s*(Routine|Priority|Urgent)/i)||[])[1]||'Routine';
  const body=(reply.match(/MESSAGE:\s*([\s\S]+)/i)||[])[1]||reply;
  return {id:'DM-'+Date.now()+'-'+p.id,staffId:p.id,from:p.name,role:p.role,subject:subject.trim(),priority,text:body.trim(),time:new Date().toISOString(),read:false};
 }
 async function runCycle(force=false){
  if(!CHAT_ENDPOINT){const n=document.querySelector('#dm-cycle-note');if(n)n.textContent='Connect the team AI endpoint to enable automatic staff messages.';return;}
  const today=new Date().toISOString().slice(0,10),last=localStorage.getItem(cycleKey);
  if(!force&&last===today)return;
  const status=document.querySelector('#dm-cycle-status'),note=document.querySelector('#dm-cycle-note');
  if(status)status.textContent='OFFICE CHECK-IN RUNNING';if(note)note.textContent='Staff are reviewing the current office picture…';
  // Three staff rotate each day; across the week every member has an opportunity to contact Doyle.
  const start=Math.floor(Date.now()/86400000)%chatPeople.length;
  const roster=Array.from({length:3},(_,i)=>chatPeople[(start+i)%chatPeople.length]);
  try{
   const fresh=[];for(const person of roster){const m=await ask(person);if(m)fresh.push(m);}
   if(fresh.length)save([...read(),...fresh].slice(-150));
   localStorage.setItem(cycleKey,today);draw();
   if(status)status.textContent='DAILY CYCLE COMPLETE';if(note)note.textContent=fresh.length?`${fresh.length} new direct message${fresh.length===1?'':'s'} from today's office check-in.`:'No staff member had a new matter requiring your attention today.';
   if(fresh.length&&'Notification'in window&&Notification.permission==='granted')new Notification('SISU · New office messages',{body:`${fresh.length} new direct message${fresh.length===1?'':'s'} from your team.`});
  }catch(err){if(status)status.textContent='CYCLE NOT COMPLETED';if(note)note.textContent='The AI service could not complete the office check-in. It will retry when SISU is opened again.';}
 }
 document.addEventListener('click',e=>{
  const r=e.target.closest('[data-dm-read]');if(r){const a=read(),m=a.find(x=>x.id===r.dataset.dmRead);if(m)m.read=!m.read;save(a);draw();}
  const reply=e.target.closest('[data-dm-reply]');if(reply){chatCurrent=reply.dataset.dmReply;view('teamchat');initTeamChat();}
  if(e.target.closest('#dm-refresh'))runCycle(true);
 });
 const originalViewInbox=view;view=function(v){originalViewInbox(v);if(v==='inbox')draw();};
 draw();
 // Run once per day on the first dashboard visit. No background service or phone push is implied.
 setTimeout(()=>runCycle(false),1800);
})();

// SISU 2.0.1 — public world-news aggregation (RSS headline reader).
(()=>{
 const cacheKey='sisuWorldNewsCache201';
 const feeds=[
  {name:'Yle News',region:'Finland',url:'https://yle.fi/rss/news'},
  {name:'BBC World',region:'World',url:'https://feeds.bbci.co.uk/news/world/rss.xml'},
  {name:'BBC Europe',region:'Europe',url:'https://feeds.bbci.co.uk/news/world/europe/rss.xml'},
  {name:'Reuters',region:'World',url:'https://news.google.com/rss/search?q=when:24h+site:reuters.com/world&ceid=US:en&hl=en-US&gl=US'},
  {name:'Associated Press',region:'World',url:'https://news.google.com/rss/search?q=when:24h+site:apnews.com&ceid=US:en&hl=en-US&gl=US'}
 ];
 let items=[];let activeFilter='All';let loaded=false;
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function clean(html){const d=new DOMParser().parseFromString(String(html||''),'text/html');return (d.body.textContent||'').replace(/\s+/g,' ').trim().slice(0,330)}
 function category(item){const t=(item.title+' '+item.description+' '+item.source).toLowerCase();if(/finland|helsinki|finnish|suomi|yle/.test(t))return 'Finland';if(/russia|ukraine|moscow|kyiv|kremlin|belarus/.test(t))return 'Russia & Ukraine';if(/europe|eu |european|nato|brussels| baltic|nordic/.test(t))return 'Europe';return item.region==='Finland'?'Finland':item.region==='Europe'?'Europe':'World'}
 function render(){const host=$('#news-items');if(!host)return;const shown=items.filter(x=>activeFilter==='All'||x.category===activeFilter).slice(0,60);host.innerHTML=shown.length?shown.map(x=>`<article class="news-card"><div class="news-card-top"><span class="news-source">${esc(x.source)}</span><time class="news-date">${x.date?new Date(x.date).toLocaleString():'Date unavailable'}</time></div><h4><a href="${esc(x.link)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a></h4><p>${esc(x.description||'Open the publisher link for the report.')}</p><span class="news-tag">${esc(x.category)}</span></article>`).join(''):'<div class="news-empty">No stories in this filter. Refresh or select another region.</div>'}
 function setStatus(s){const el=$('#news-status');if(el)el.textContent=s}
 async function getFeed(feed){const endpoint='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(feed.url);const response=await fetch(endpoint,{headers:{'Accept':'application/json'}});if(!response.ok)throw Error(feed.name+' feed returned '+response.status);const data=await response.json();if(data.status!=='ok')throw Error(feed.name+': '+(data.message||'feed unavailable'));return (data.items||[]).map(x=>({source:feed.name,region:feed.region,title:clean(x.title),description:clean(x.description||x.content),link:x.link,date:x.pubDate||'',category:''})).filter(x=>x.title&&x.link).map(x=>({...x,category:category(x)}))}
 async function refresh(){const btn=$('#news-refresh');if(btn){btn.disabled=true;btn.textContent='Collecting…'}setStatus('Fetching public RSS feeds…');const results=await Promise.allSettled(feeds.map(getFeed));const fresh=results.filter(x=>x.status==='fulfilled').flatMap(x=>x.value);const failed=results.filter(x=>x.status==='rejected').map(x=>x.reason.message);const seen=new Set();items=fresh.filter(x=>{const k=x.title.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));
  if(items.length){localStorage.setItem(cacheKey,JSON.stringify({fetched:new Date().toISOString(),items}));loaded=true;render();setStatus(`${items.length} headlines · Updated ${new Date().toLocaleTimeString()} · ${results.length-failed.length}/${feeds.length} feeds available${failed.length?' · '+failed.length+' feed(s) unavailable':''}`);if(failed.length)console.warn('SISU news feed errors:',failed)}else{setStatus('No feeds responded. Check connection and try again.');$('#news-items').innerHTML='<div class="news-error">The RSS aggregation service or publishers did not return headlines. You can still open the external news desks above. Try again later. No headlines have been fabricated.</div>';if(failed.length)console.warn('SISU news feed errors:',failed)}
  if(btn){btn.disabled=false;btn.textContent='↻ Refresh headlines'} }
 try{const c=JSON.parse(localStorage.getItem(cacheKey)||'null');if(c&&Array.isArray(c.items)){items=c.items;loaded=true;render();setStatus(`Cached headlines · Last fetched ${new Date(c.fetched).toLocaleString()}`)}}catch{}
 document.addEventListener('click',e=>{if(e.target.closest('#news-refresh'))refresh();const f=e.target.closest('[data-news-filter]');if(f){activeFilter=f.dataset.newsFilter;document.querySelectorAll('.news-filter').forEach(b=>b.classList.toggle('active',b===f));render()}const n=e.target.closest('[data-view="world"]');if(n&&!loaded)refresh()});
})();

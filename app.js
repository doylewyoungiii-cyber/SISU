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
const people=[['AK','Aino Korhonen','Director-General · National Leadership','Helsinki'],['VP','Veera Peltonen','Deputy Director-General · Operations & Governance','Helsinki'],['DY','Doyle Young','Director · Counterintelligence','Helsinki'],['ML','Mikael Laine','Director · Strategic Intelligence','Helsinki'],['SB','Sofia Berg','Director · Foreign Intelligence & Liaison','Helsinki'],['AN','Antti Nieminen','Deputy Director · Counterintelligence / Security','Helsinki'],['HK','Helmi Kivinen','Director · Domestic Security','Helsinki'],['OT','Oskari Tuominen','Director · Economic Security','Helsinki'],['RN','Riikka Nyman','Director · Cyber Intelligence','Helsinki'],['JL','Juhani Lehto','Director · Analysis & Assessments','Helsinki'],['LK','Leena Kallio','Director · Regional Intelligence (Eastern Finland)','Joensuu'],['JM','Jari Mäkinen','Senior Field Officer · Eastern Finland','Joensuu'],['ER','Emilia Rantanen','Field Officer · Savo / Kuopio','Kuopio'],['MK','Matti Koskinen','Chief of Staff · Director-General’s Office','Helsinki'],['AS','Anu Salmi','Legal Counsel · Intelligence Oversight','Helsinki'],['PK','Petri Kallio','Duty Officer · National Operations Centre','Helsinki']];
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
const CASE_WORK_KEY='sisuCaseWorkV1';
let activeCaseId=null;
function loadCaseWork(){try{return JSON.parse(localStorage.getItem(CASE_WORK_KEY)||'{}')}catch(e){return {}}}
function saveCaseWork(x){localStorage.setItem(CASE_WORK_KEY,JSON.stringify(x))}
function caseModal(id){
 const c=cases.find(x=>x.id===id);if(!c)return;activeCaseId=id;
 const all=loadCaseWork(),w=all[id]||{log:[],assessment:null,tasks:[]};
 const timeline=(w.log||[]).slice().reverse().map(x=>`<article class="case-entry"><div><b>${x.kind}</b><time>${x.when}</time></div><p>${x.text}</p>${x.owner?`<small>Assigned to: ${x.owner}</small>`:''}</article>`).join('')||'<p class="case-empty">No director-entered activity yet. Add your first case note, task or assessment below.</p>';
 const tasks=(w.tasks||[]).map((x,i)=>`<article class="case-task"><div><b>${x.title}</b><span class="tag ${x.status==='Complete'?'green':'amber'}">${x.status}</span></div><p>${x.detail}</p><small>Assigned: ${x.owner} · Priority: ${x.priority}</small>${x.status!=='Complete'?`<button class="review" data-case-action="complete-task" data-index="${i}">Mark complete</button>`:''}</article>`).join('')||'<p class="case-empty">No tasks issued from this case.</p>';
 const selected=w.assessment?.hypothesis||'';
 $('#modalbody').innerHTML=`<div class="eyebrow">FICTIONAL CASE WORKSPACE · ${c.id}</div><h2>${c.name}</h2><p>${c.summary}</p><div class="case-work-grid"><section class="case-work-panel"><div class="meta">CASE QUESTION</div><h3>${c.question}</h3><div class="meta">COMPETING HYPOTHESES · NOT FINDINGS</div><ol>${c.hypotheses.map(x=>`<li>${x}</li>`).join('')}</ol><div class="case-assessment-current"><b>Current director assessment</b><p>${w.assessment?`Working hypothesis: ${w.assessment.hypothesis}. Confidence: ${w.assessment.confidence}. ${w.assessment.rationale}`:'No director assessment recorded yet.'}</p></div></section><section class="case-work-panel"><div class="meta">CASE TASK REGISTER</div>${tasks}</section></div>
 <div class="case-work-grid case-work-actions"><section class="case-work-panel"><div class="meta">RECORD A CASE NOTE / NEW INFORMATION</div><label for="case-note-kind">Entry type</label><select id="case-note-kind"><option>Director's note</option><option>Evidence review</option><option>Source reporting</option><option>Analytical judgment</option><option>Decision record</option></select><label for="case-note-text">Record details</label><textarea id="case-note-text" rows="4" placeholder="Record what is known, source, reliability, corroboration, alternative explanations or your direction..."></textarea><button class="review" data-case-action="add-note">Add to case history</button></section>
 <section class="case-work-panel"><div class="meta">ISSUE AN INVESTIGATIVE TASK</div><label for="case-task-title">Task / question</label><input id="case-task-title" placeholder="e.g. Assess ownership and financing links"><label for="case-task-owner">Assign to</label><select id="case-task-owner">${people.map(p=>`<option>${p[1]} — ${p[2]}</option>`).join('')}</select><label for="case-task-priority">Priority</label><select id="case-task-priority"><option>Routine</option><option>Priority</option><option>Urgent</option></select><label for="case-task-detail">Expected response</label><textarea id="case-task-detail" rows="3" placeholder="What should the officer establish or deliver? Include boundaries and uncertainties."></textarea><button class="review" data-case-action="issue-task">Issue tasking</button></section></div>
 <section class="case-work-panel case-assessment-panel"><div class="meta">DIRECTOR'S WORKING ASSESSMENT</div><p>Select the current leading explanation. This is a revisable judgment, not a factual finding.</p><label for="case-hypothesis">Leading hypothesis</label><select id="case-hypothesis"><option value="">Select a working hypothesis</option>${c.hypotheses.map(x=>`<option ${selected===x?'selected':''}>${x}</option>`).join('')}</select><label for="case-confidence">Confidence</label><select id="case-confidence"><option>Low</option><option ${w.assessment?.confidence==='Moderate'?'selected':''}>Moderate</option><option ${w.assessment?.confidence==='High'?'selected':''}>High</option></select><label for="case-rationale">Reasoning and evidence</label><textarea id="case-rationale" rows="3" placeholder="What supports this hypothesis? What contradicts it? What evidence would change your mind?">${w.assessment?.rationale||''}</textarea><button class="review" data-case-action="save-assessment">Save working assessment</button></section>
 <section class="case-work-panel"><div class="meta">CASE HISTORY · DIRECTOR-ENTERED RECORD</div><div class="case-timeline">${timeline}</div></section>
 <p class="case-caveat">All entries are stored in this browser only. Tasking records do not send messages to staff or generate authenticated reports. They provide an interactive decision and case-history workflow.</p>`;
 $('#modal').classList.remove('hidden');
}
function caseAction(action,button){
 const id=activeCaseId,c=cases.find(x=>x.id===id);if(!c)return;const all=loadCaseWork(),w=all[id]||{log:[],tasks:[],assessment:null};
 const val=s=>document.querySelector(s)?.value?.trim()||'';
 const now=new Date().toLocaleString();
 if(action==='add-note'){
  const body=val('#case-note-text');if(!body){alert('Enter the note before adding it to the case.');return;}
  w.log.push({kind:val('#case-note-kind'),text:body,when:now});
 }else if(action==='issue-task'){
  const title=val('#case-task-title'),detail=val('#case-task-detail');if(!title||!detail){alert('Enter both the task and the expected response.');return;}
  const owner=val('#case-task-owner');w.tasks.push({title,detail,owner,priority:val('#case-task-priority'),status:'Open',created:now});w.log.push({kind:'Director tasking issued',text:`${title}. ${detail}`,owner,when:now});
 }else if(action==='complete-task'){
  const i=Number(button.dataset.index);if(!w.tasks[i])return;w.tasks[i].status='Complete';w.log.push({kind:'Task status updated',text:`Completed: ${w.tasks[i].title}`,owner:w.tasks[i].owner,when:now});
 }else if(action==='save-assessment'){
  const hypothesis=val('#case-hypothesis'),rationale=val('#case-rationale');if(!hypothesis||!rationale){alert('Select a hypothesis and explain your reasoning.');return;}
  w.assessment={hypothesis,confidence:val('#case-confidence'),rationale,updated:now};w.log.push({kind:'Director working assessment',text:`${hypothesis} · ${w.assessment.confidence} confidence. ${rationale}`,when:now});
 }
 all[id]=w;saveCaseWork(all);caseModal(id);
}
document.addEventListener('click',e=>{const ca=e.target.closest('[data-case-action]');if(ca){caseAction(ca.dataset.caseAction,ca);return;}const n=e.target.closest('[data-view]');if(n)view(n.dataset.view);const c=e.target.closest('[data-case]');if(c)caseModal(c.dataset.case);const r=e.target.closest('[data-review]');if(r){const d=saved();if(!d.includes(r.dataset.review))d.push(r.dataset.review);localStorage.setItem('sisuReviewedV2',JSON.stringify(d));render()}});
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
const sisuRenderBeforeV23=render;
render=function(){
 sisuRenderBeforeV23();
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
{id:'SIT-101',tag:'BALTIC SEA · CRITICAL INFRASTRUCTURE',title:'The Baltic resilience picture',urgency:'REGIONAL WATCH · DEVELOPING',brief:'A cluster of public reports across the Baltic region has renewed attention on the resilience of undersea energy and communications infrastructure. No single incident has been attributed to hostile action. Finnish agencies are comparing public reporting, operator statements and allied assessments. The national office must decide what analytical product Finland needs, without treating coincidence as coordination.',facts:['Several Baltic states are reviewing infrastructure resilience.','Public reporting does not establish a common cause.','Finland has an interest in continuity, attribution standards and allied information-sharing.'],stages:[{prompt:'What should the national office produce first?',choices:[{label:'A Baltic infrastructure baseline',desc:'Compile confirmed incidents, operator statements and known resilience measures, separating facts from speculation.',result:'Analysis & Assessments produces a baseline. The office avoids premature attribution and identifies information gaps.',next:'A partner assessment describes a separate disruption but withholds attribution. The Foreign Intelligence Directorate asks whether to compare the incidents or keep the national assessment strictly Finland-focused.',choices:[{label:'Compare regional patterns cautiously',desc:'Request a structured comparison with explicit confidence limits.',result:'A comparative assessment is commissioned. Similarities are treated as indicators for review, not proof of coordination.'},{label:'Keep the first product Finland-focused',desc:'Prioritize domestic exposure and continuity planning.',result:'The office delivers a Finland-focused note and records the wider regional question for follow-up.'}]},{label:'Request an immediate threat judgment',desc:'Ask for a concise assessment of whether hostile activity is indicated.',result:'The analysts report that available public information is insufficient for attribution. Aino asks that the uncertainty be made prominent.'},{label:'Defer until attribution is clearer',desc:'Avoid spending national resources on a broad regional question yet.',result:'The office maintains a watch. Aino notes that resilience planning can be relevant even without attribution.'}]}]},
{id:'SIT-102',tag:'RUSSIA · NATO · STRATEGIC WARNING',title:'Northern military posture',urgency:'STRATEGIC MONITORING · UNCONFIRMED INDICATORS',brief:'Public reporting and routine military announcements have prompted renewed discussion of Russia’s military posture in the High North and around the wider Nordic region. The information available to the office is incomplete and does not establish an imminent threat to Finland. Strategic Intelligence is asked to prepare a measured assessment for national leadership.',facts:['Public statements and open reporting are not a complete operational picture.','No imminent threat is established in this scenario.','Finland’s NATO commitments and regional security environment are relevant context.'],stages:[{prompt:'What should the directorate prioritize?',choices:[{label:'Prepare a baseline and indicators',desc:'Set out what is known, what is changing and what developments would materially alter the assessment.',result:'Mikael produces a baseline with explicit indicators and confidence levels. The assessment is useful without overstating warning.'},{label:'Seek allied context',desc:'Request an appropriate high-level comparison with publicly shareable allied assessments.',result:'Foreign Intelligence coordinates a request for shareable context. The office records what it can and cannot independently verify.'},{label:'Issue a warning to leadership now',desc:'Send a precautionary note despite limited evidence.',result:'Aino permits a short watch note but rejects language implying an imminent threat. The warning is framed as monitoring, not alarm.'}]}]},
{id:'SIT-103',tag:'UKRAINE · EUROPEAN SECURITY',title:'The next phase of European support',urgency:'POLICY DEVELOPMENT · WATCH',brief:'A changing diplomatic and military environment around Ukraine is creating new questions for European security planning. Finnish leadership wants to understand possible implications for regional stability, sanctions policy, defence cooperation and long-term support commitments. The office is not being asked to predict the outcome of the war.',facts:['Developments in Ukraine affect Finland’s wider security environment.','Public policy announcements may differ from implemented commitments.','The office must distinguish confirmed decisions from political proposals.'],stages:[{prompt:'Which assessment should be delivered to leadership?',choices:[{label:'European policy and cohesion assessment',desc:'Compare announced positions, formal commitments and areas of disagreement.',result:'The office produces a policy map that separates public statements from implemented measures.'},{label:'Finnish national-interest assessment',desc:'Focus on implications for Finland’s security, preparedness and diplomacy.',result:'A concise Finnish implications paper is commissioned, with assumptions clearly stated.'},{label:'Longer-term strategic scenarios',desc:'Develop several plausible paths without assigning unsupported probabilities.',result:'Analysis prepares alternative scenarios and identifies signposts that would distinguish them.'}]}]},
{id:'SIT-104',tag:'DOMESTIC SECURITY · TERRORISM',title:'An online extremist ecosystem',urgency:'PREVENTION REVIEW · NO SPECIFIC ATTACK THREAT ESTABLISHED',brief:'A public multi-agency review has highlighted online extremist rhetoric and a small number of concerning communications. The material is fragmented, and no specific attack plan or credible imminent threat has been established. Domestic Security must assess whether the information indicates mobilisation, isolated expression or an emerging safeguarding concern. Identity, religion or lawful political belief alone are not threat indicators.',facts:['The material is incomplete and requires context.','No specific imminent threat is established.','Assessment must focus on conduct, credible indicators and proportionality.'],stages:[{prompt:'What should the directorate recommend?',choices:[{label:'A structured threat-assessment review',desc:'Evaluate credibility, corroboration, context and protective factors through appropriate channels.',result:'Domestic Security recommends a proportionate review and documents the evidentiary gaps. No unsupported threat label is applied.'},{label:'Request a multi-agency coordination note',desc:'Clarify which institution holds relevant responsibilities and what information can lawfully be shared.',result:'A coordination note is prepared. The office avoids duplicating police or other competent authorities.'},{label:'Keep the matter at monitoring level',desc:'Record the public information and avoid escalation absent stronger indicators.',result:'The matter remains a monitoring lead with clear criteria for reassessment.'}]}]},
{id:'SIT-105',tag:'ECONOMIC SECURITY · SANCTIONS',title:'A sanctions-evasion question',urgency:'FINANCIAL INTELLIGENCE LEAD · UNVERIFIED',brief:'An analyst reviewing public trade and corporate reporting has identified a pattern that may warrant closer examination in relation to sanctions compliance. The available information does not establish a violation. Economic Security must decide whether to request additional lawful commercial context or keep the issue as an analytical watch item.',facts:['The initial pattern is derived from public information.','No sanctions breach has been established.','Corporate similarity and trade anomalies require corroboration.'],stages:[{prompt:'How should the office proceed?',choices:[{label:'Commission a documented preliminary assessment',desc:'Test alternative commercial explanations and identify what evidence is missing.',result:'The lead is retained as unverified. The analyst documents benign explanations alongside risk indicators.'},{label:'Refer the compliance question to the competent authority',desc:'Avoid treating an intelligence lead as a regulatory finding.',result:'A referral recommendation is prepared through appropriate institutional channels.'},{label:'Close the lead for now',desc:'Do not allocate further resources without corroboration.',result:'The lead is archived as unsubstantiated, with a record of what could justify reopening.'}]}]},
{id:'SIT-106',tag:'CYBER · NATIONAL RESILIENCE',title:'A wave of public-sector cyber incidents',urgency:'CYBER WATCH · ATTRIBUTION UNKNOWN',brief:'Several public institutions in Northern Europe have reported cyber disruptions. Public descriptions vary, and no reliable common attribution has emerged. Cyber Intelligence is asked to determine whether Finland needs a consolidated situational note or whether the incidents should remain separate pending technical and official reporting.',facts:['Disruptions are publicly reported in multiple countries.','Common attribution is not established.','Operational details and unverified claims should not be treated as facts.'],stages:[{prompt:'What is the right first product?',choices:[{label:'A national exposure and resilience note',desc:'Summarize public impacts, service continuity and official advice without speculating on perpetrators.',result:'Cyber Intelligence prepares a practical resilience note and separates confirmed effects from attribution claims.'},{label:'A cross-border trend assessment',desc:'Compare public reporting for similarities while avoiding unsupported linkage.',result:'A cautious trend review is commissioned. It identifies what cannot yet be compared.'},{label:'Wait for official technical reporting',desc:'Avoid drawing conclusions from incomplete public descriptions.',result:'The office maintains a watch and records the sources needed for a later assessment.'}]}]},
{id:'SIT-107',tag:'ARCTIC · FOREIGN INTELLIGENCE',title:'Competition in the High North',urgency:'STRATEGIC WATCH · LONG-TERM',brief:'Increased diplomatic, commercial and security attention to the Arctic is raising questions about the balance between legitimate economic activity, environmental cooperation and strategic competition. Finland needs a coherent picture of how regional developments could affect northern security and international partnerships.',facts:['Arctic activity spans commercial, environmental and security interests.','Not every foreign investment or research project has a security dimension.','The office needs a long-term picture rather than a single-incident narrative.'],stages:[{prompt:'What should Foreign Intelligence prioritize?',choices:[{label:'Build a regional actor and interest map',desc:'Summarize public strategies, declared projects and institutional relationships.',result:'A baseline map is commissioned with clear source citations and no unsupported motive attribution.'},{label:'Assess implications for Finland',desc:'Focus on northern infrastructure, partnerships and national resilience.',result:'A Finnish implications paper is tasked to Strategic and Regional Intelligence.'},{label:'Maintain a low-intensity watch',desc:'Avoid creating a major project before a concrete Finnish interest emerges.',result:'The issue remains on the strategic watchlist with a scheduled reassessment.'}]}]},
{id:'SIT-108',tag:'BALTIC REGION · FOREIGN INTERFERENCE',title:'Influence claims and public trust',urgency:'INFORMATION ENVIRONMENT · DEVELOPING',brief:'A series of public claims about Finnish and Nordic policy decisions is circulating across several media environments. Some claims are inaccurate, but the origin and coordination of the activity are not established. The office must help leadership understand the information environment without treating criticism, dissent or ordinary political debate as hostile influence.',facts:['Some circulating claims are demonstrably inaccurate.','Coordination and foreign direction are not established.','Assessment must distinguish influence activity from legitimate public debate.'],stages:[{prompt:'What should Analysis & Assessments recommend?',choices:[{label:'A claim-by-claim evidence review',desc:'Document verifiable inaccuracies and trace only what can be responsibly sourced.',result:'The office produces a factual review and avoids attributing the claims without evidence.'},{label:'Assess the broader information environment',desc:'Look at reach, recurring narratives and public-source indicators with careful caveats.',result:'A broader assessment is commissioned, with no assumption that repetition proves coordination.'},{label:'Make no attribution assessment',desc:'Provide leadership with verified facts and leave attribution unresolved.',result:'The office issues a factual note and explicitly records that the origin remains unknown.'}]}]}
];

// SISU 2.1 — Situation briefing dossiers: public-source links and required national products.
const situationDossiers={
'SIT-101':{owner:'Regional Intelligence / Analysis & Assessments',priority:'Strategic watch',questions:['What infrastructure and services are relevant to Finland?','What is confirmed by operators and public authorities?','Which resilience gaps require national attention?'],deliverables:['Baltic infrastructure baseline','Finland exposure and dependency map','Director-General decision note'],news:[['Yle — Baltic Sea infrastructure','https://yle.fi/news'],['Reuters — Baltic Sea infrastructure coverage','https://www.reuters.com/world/europe/'],['European Commission — Critical infrastructure','https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/civil-protection/critical-infrastructure-resilience_en'],['NATO — Resilience','https://www.nato.int/cps/en/natohq/topics_132722.htm']]},
'SIT-102':{owner:'Strategic Intelligence',priority:'Strategic warning',questions:['What has materially changed in Russia’s posture?','Which indicators are independently corroborated?','What are the implications for Finland and NATO’s northern region?'],deliverables:['Northern military posture baseline','Indicator and warning matrix','National leadership assessment'],news:[['Yle — Russia and security','https://yle.fi/news'],['Reuters — Russia and Europe','https://www.reuters.com/world/europe/'],['NATO — Deterrence and defence','https://www.nato.int/cps/en/natohq/topics_133127.htm'],['Finnish Defence Forces — News','https://puolustusvoimat.fi/en/news']]},
'SIT-103':{owner:'Strategic Intelligence / Foreign Intelligence',priority:'Policy watch',questions:['Which announcements are formal commitments versus proposals?','What are the implications for Finland’s security and diplomacy?','Where do European positions converge or diverge?'],deliverables:['European support policy tracker','Finnish national-interest assessment','Strategic scenarios and signposts'],news:[['Yle — Ukraine','https://yle.fi/news'],['Reuters — Ukraine and Europe','https://www.reuters.com/world/'],['European Council — Ukraine','https://www.consilium.europa.eu/en/policies/ukraine/'],['NATO — Relations with Ukraine','https://www.nato.int/cps/en/natohq/topics_192648.htm']]},
'SIT-104':{owner:'Domestic Security',priority:'Prevention review',questions:['Is there credible evidence of mobilisation or preparation?','What context, corroboration and protective factors are known?','Which competent authority has the relevant responsibility?'],deliverables:['Structured threat-assessment summary','Evidence and uncertainty register','Proportionate coordination recommendation'],news:[['Yle — Finland domestic news','https://yle.fi/news'],['Europol — Terrorism situation and trend reports','https://www.europol.europa.eu/publications-events/main-reports'],['Finnish Security and Intelligence Service — Public reports','https://supo.fi/en/publications'],['European Commission — Preventing radicalisation','https://home-affairs.ec.europa.eu/policies/internal-security/counter-terrorism-and-radicalisation/preventing-radicalisation_en']]},
'SIT-105':{owner:'Economic Security',priority:'Unverified financial intelligence lead',questions:['What benign commercial explanations fit the observed pattern?','What reliable records corroborate ownership, trade or control?','Which regulator or competent authority should assess compliance?'],deliverables:['Preliminary corporate and trade assessment','Alternative-explanations matrix','Referral or closure recommendation'],news:[['European Commission — Sanctions','https://finance.ec.europa.eu/eu-and-world/sanctions-restrictive-measures_en'],['EU Sanctions Map','https://www.sanctionsmap.eu/'],['Reuters — Sanctions and trade','https://www.reuters.com/world/'],['Finnish Customs — Sanctions guidance','https://tulli.fi/en/restrictions/sanctions']]},
'SIT-106':{owner:'Cyber Intelligence',priority:'Cyber watch',questions:['What impact is verified by affected institutions?','Are there credible links between incidents or only superficial similarities?','What practical resilience advice applies to Finland?'],deliverables:['Public-sector cyber incident comparison','Finnish exposure and resilience note','Attribution confidence and information-gap statement'],news:[['Yle — Cybersecurity','https://yle.fi/news'],['Reuters — Cybersecurity','https://www.reuters.com/technology/'],['ENISA — Threat landscape','https://www.enisa.europa.eu/topics/cyber-threats/threats-and-trends'],['Traficom — National Cyber Security Centre','https://www.kyberturvallisuuskeskus.fi/en']]},
'SIT-107':{owner:'Foreign Intelligence / Strategic Intelligence',priority:'Long-term strategic watch',questions:['Which Arctic developments have direct relevance to Finland?','What is commercial, diplomatic, scientific or security activity?','What dependencies and partnerships merit sustained attention?'],deliverables:['High North actor and interest map','Finnish northern exposure assessment','Long-term strategic watchlist'],news:[['Yle — Arctic and northern Finland','https://yle.fi/news'],['Reuters — Arctic','https://www.reuters.com/world/'],['Arctic Council — News','https://arctic-council.org/news/'],['European Commission — Arctic policy','https://www.eeas.europa.eu/eeas/arctic_en']]},
'SIT-108':{owner:'Analysis & Assessments / Foreign Intelligence',priority:'Information environment watch',questions:['Which claims are demonstrably false and why?','What evidence exists about origin, reach or coordination?','How can leadership understand the issue without conflating dissent with interference?'],deliverables:['Claim verification table','Information environment assessment','Attribution limitations and public-trust implications note'],news:[['Yle — Finland and Nordic public debate','https://yle.fi/news'],['Reuters — Europe','https://www.reuters.com/world/europe/'],['EUvsDisinfo — Analysis','https://euvsdisinfo.eu/'],['European External Action Service — FIMI','https://www.eeas.europa.eu/eeas/foreign-information-manipulation-and-interference-fimi_en']]}
};

// SISU 2.4 — substantive baseline assessments. All scenario-specific facts below are fictional simulation material.
const situationAssessments={
'SIT-101':{judgment:'The immediate national concern is service continuity and dependency, not attribution. A disruption affecting one cable or interconnector could create rerouting pressure, repair delays and commercial consequences even if the cause were accidental. The current scenario provides no verified basis for treating the reported events as a coordinated campaign.',confidence:'Moderate on the resilience rationale; low on any common cause.',known:['Regional authorities and operators have publicly discussed undersea infrastructure resilience.','Finland depends on cross-border energy, data and communications links.','The scenario contains no confirmed attribution or verified common technical signature.'],indicators:['Operator-confirmed service interruption or capacity reduction','Repair access, vessel activity or maintenance constraints confirmed by competent authorities','Independent technical or government reporting that links separate incidents'],gaps:['Current asset-by-asset dependency and redundancy picture','Verified incident chronology and operator impact statements','Shareable allied assessment and attribution caveats']},
'SIT-102':{judgment:'The material supports continued strategic monitoring, not an imminent-threat warning. Public announcements, exercises and force-posture statements need to be assessed against baseline activity, readiness, logistics and corroborated changes. A single announcement or exercise should not be treated as evidence of intent to threaten Finland.',confidence:'Moderate on the need for monitoring; low on near-term intent or capability change.',known:['Russia retains military interests in the High North and the wider Nordic-Baltic region.','Finland is a NATO member and its security planning is tied to allied defence and deterrence.','The scenario does not provide independently corroborated evidence of an imminent threat.'],indicators:['Sustained changes from established force and readiness baselines','Corroborated logistics or command-posture changes across independent sources','Official Finnish or allied assessments identifying a material change'],gaps:['Comparable historical baseline for the activity being discussed','Independent confirmation of reported changes','Clear separation of routine exercise activity from unusual readiness indicators']},
'SIT-103':{judgment:'The main analytical risk is confusing political announcements with funded, implemented or deliverable commitments. Finland needs a policy tracker that distinguishes declarations, legal decisions, appropriations, deliveries and implementation. The scenario does not support a forecast of the war’s outcome.',confidence:'Moderate on the policy-tracking requirement; low on future political cohesion.',known:['European governments may announce support at different levels of formality.','Implementation can lag behind political declarations because of budgets, production and logistics.','The scenario asks for Finnish implications rather than a prediction of battlefield outcomes.'],indicators:['Formal decisions and appropriations replacing political statements','Delivery schedules and production commitments becoming operational','Material changes in European coordination or public policy positions'],gaps:['A dated inventory of formal commitments and implementation status','Finnish exposure across defence, sanctions, energy and diplomacy','Evidence distinguishing temporary political disagreement from sustained policy divergence']},
'SIT-104':{judgment:'The available scenario material is insufficient to establish a credible imminent attack threat. Online rhetoric must be assessed in context and cannot, by itself, establish preparation or capability. The appropriate product is a structured evidence review that records corroboration, protective factors and the boundaries of each agency’s remit.',confidence:'Moderate that the current record is insufficient; low on the underlying level of risk.',known:['The material is fragmented and context is incomplete.','No specific attack plan or credible imminent threat is established in the scenario.','Lawful expression, identity and political or religious belief are not threat indicators by themselves.'],indicators:['Independently corroborated evidence of concrete preparation or mobilisation','Credible, specific and contextually validated threat communications','Protective factors, disengagement signals or evidence undermining the initial concern'],gaps:['Original context and provenance of the communications','Independent corroboration and assessment of credibility','Clear responsibility and lawful information-sharing boundaries']},
'SIT-105':{judgment:'The reported pattern is an unverified compliance lead, not a finding of sanctions evasion. Corporate resemblance, unusual trade routes or counterparties can have legitimate explanations. The first product should test ownership, control, goods classification, end use and transaction chronology against reliable records before any referral is characterized as substantiated.',confidence:'Low on whether a breach occurred; moderate that a documented preliminary review is justified.',known:['The lead originates in public corporate and trade reporting.','No sanctions violation has been established.','A competent regulator or enforcement authority, not an intelligence analyst, determines compliance findings.'],indicators:['Verified ownership or control links to a designated party','Trade documentation inconsistent with declared goods, end use or destination','Independent records corroborating deliberate concealment or circumvention'],gaps:['Beneficial ownership and control records','Product classification, end-user and shipment documentation','Alternative commercial explanations and source reliability']},
'SIT-106':{judgment:'The public incidents should remain separate until reliable technical or official reporting supports comparison. Similar timing, generic service disruption or claims circulating online are not sufficient to establish a common actor. The immediate national value is an impact-focused picture: affected services, duration, recovery and dependencies.',confidence:'Moderate that attribution is currently unknown; low on whether incidents are connected.',known:['Public institutions in several Northern European countries have reported cyber disruptions.','Descriptions differ and no reliable common attribution is established.','The scenario provides no verified technical indicators linking the incidents.'],indicators:['Consistent technical findings published by competent responders','Verified overlap in infrastructure or campaign characteristics','Official attribution supported by disclosed evidence and confidence limits'],gaps:['Affected-service scope, duration and operational impact','Validated technical reporting from competent national authorities','Comparable incident data and recovery timelines']},
'SIT-107':{judgment:'Arctic developments matter to Finland through transport, energy, communications, research, environmental governance and the security posture of the wider High North. The assessment should separate routine commercial and scientific activity from state policy and military developments. The scenario does not establish a new hostile activity.',confidence:'Moderate on Finland’s enduring exposure; low on any specific emerging threat.',known:['Finland has direct geographic, economic and security interests in the Arctic and High North.','Arctic governance includes scientific, environmental, commercial and diplomatic dimensions.','No specific hostile development is established in this scenario.'],indicators:['Material changes in regional access, infrastructure or transport dependencies','New formal policy, investment or military posture decisions by relevant states','Changes in cooperation, governance or operational constraints affecting Finland'],gaps:['Actor-by-actor inventory distinguishing commercial, scientific and state activity','Finnish northern infrastructure and dependency baseline','Current status of relevant agreements, projects and policy decisions']},
'SIT-108':{judgment:'The office must distinguish demonstrably false claims from contested opinion and ordinary political disagreement. Evidence of origin, reach or coordination is a separate question from whether a claim is inaccurate. The assessment should document specific claims, evidence and attribution limits without treating dissent or criticism of government as hostile influence.',confidence:'Moderate on the analytical method; low on attribution absent corroborating evidence.',known:['The scenario concerns public claims and possible foreign influence.','No coordinated foreign operation is established by the scenario baseline.','Falsehood, reach, origin and coordination are distinct analytical questions.'],indicators:['Documented provenance linking activity to a foreign state or its intermediaries','Independent evidence of coordinated amplification or concealed sponsorship','Repeated, measurable patterns that cannot be explained by organic debate alone'],gaps:['Specific claims and primary-source evidence for verification','Reliable provenance and reach data','Independent corroboration of coordination or sponsorship']}
};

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
 const s=currentSituation,pr=playState.progress[s.id],stage=s.stages[pr.stage]||s.stages[s.stages.length-1],d=situationDossiers[s.id]||{};
 const host=$('#situation-work');
 const prior=pr.history.length?`<div class="outcome"><b>Previous decision:</b> ${pr.history[pr.history.length-1].choice}<br>${pr.history[pr.history.length-1].result}</div>`:'';
 const list=(items)=>`<ul>${(items||[]).map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const links=(d.news||[]).map(([label,url])=>`<a class="dossier-link" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('');
 if(pr.done){host.innerHTML=`<div class="eyebrow">${s.tag} · CLOSED SESSION</div><h2>${s.title}</h2><p class="brief">This situation is complete. The decision record remains in campaign memory.</p>${pr.history.map(h=>`<div class="outcome"><b>${h.choice}</b><br>${h.result}</div>`).join('')}<button class="review" id="close-situation">Return to situation list</button>`;$('#close-situation').onclick=()=>{$('#situation-work').classList.add('hidden');renderSituations()};return}
 host.innerHTML=`<div class="eyebrow">${s.tag} · NATIONAL SITUATION DOSSIER</div><h2>${s.title}</h2><p class="brief">${s.brief}</p>
 <div class="dossier-grid">
  <section class="dossier-panel"><div class="meta">LEAD DIRECTORATE</div><h3>${d.owner||'National Headquarters'}</h3><div class="meta">PRIORITY · ${d.priority||s.urgency}</div></section>
  <section class="dossier-panel"><div class="meta">SCENARIO BASELINE · ESTABLISHED IN THIS FILE</div>${list(s.facts)}</section>
  <section class="dossier-panel assessment-panel"><div class="meta">CURRENT ANALYTICAL JUDGMENT</div><p>${(situationAssessments[s.id]||{}).judgment||'Assessment pending.'}</p><div class="assessment-confidence"><b>Confidence:</b> ${(situationAssessments[s.id]||{}).confidence||'Not yet assessed.'}</div></section>
  <section class="dossier-panel"><div class="meta">INFORMATION AVAILABLE</div>${list((situationAssessments[s.id]||{}).known)}</section>
  <section class="dossier-panel"><div class="meta">INDICATORS THAT WOULD CHANGE THE ASSESSMENT</div>${list((situationAssessments[s.id]||{}).indicators)}</section>
  <section class="dossier-panel"><div class="meta">OUTSTANDING INFORMATION GAPS</div>${list((situationAssessments[s.id]||{}).gaps)}</section>
  <section class="dossier-panel"><div class="meta">QUESTIONS FOR THE DIRECTORATE</div>${list(d.questions)}</section>
  <section class="dossier-panel"><div class="meta">REQUIRED DELIVERABLES</div>${list(d.deliverables)}</section>
  <section class="dossier-panel dossier-sources"><div class="meta">PUBLIC-SOURCE READING ROOM</div><p>Open reporting for context. These are source portals, not evidence that any specific claim in this fictional situation is true.</p>${links}</section>
 </div>
 <div class="dossier-note"><b>Analytical discipline:</b> Separate verified facts, attributed reporting, assessment and speculation. Record source dates and confidence. Public links do not substitute for classified or official reporting.</div>
 <h3>Director's decision · ${stage.prompt}</h3><div class="choice-list">${stage.choices.map((c,i)=>`<button class="choice-btn" data-choice="${i}"><b>${c.label}</b><span>${pace==='brief'?c.desc.split('.')[0]+'.':c.desc}</span></button>`).join('')}</div>${prior}
 <div class="engine-actions"><button class="review" id="pause-situation">Pause and return later</button><span>Decision ${pr.stage+1} of ${s.stages.length}${pace==='deep'?' · Full briefing mode':''}</span></div>`;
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
 savePlayState();renderSituations();renderPerformance();renderSituationStage();
}

const PERFORMANCE_KEY='sisu-performance-v1';
let performanceState=(()=>{try{return JSON.parse(localStorage.getItem(PERFORMANCE_KEY))||{requests:[],reviews:[]}}catch{return {requests:[],reviews:[]}}})();
function savePerformance(){localStorage.setItem(PERFORMANCE_KEY,JSON.stringify(performanceState))}
const performanceIndicators=[
 {id:'strategy',name:'Strategic judgment',desc:'Prioritisation, anticipation and decision quality.',detail:'Assessment considers whether leadership identified the right questions, weighed competing explanations and adjusted priorities when evidence changed.'},
 {id:'intelligence',name:'Intelligence quality',desc:'Corroboration, uncertainty and warning performance.',detail:'Assessment considers source reliability, analytic tradecraft, confidence calibration, warning gaps and whether dissenting views were preserved.'},
 {id:'outcomes',name:'National security posture',desc:'Threat exposure and practical outcomes.',detail:'Assessment considers whether decisions reduced exposure, improved preparedness or created avoidable risk. Outcomes may take time to become visible.'},
 {id:'leadership',name:'Leadership and readiness',desc:'Personnel capacity, morale and coordination.',detail:'Assessment considers workload, directorate coordination, retention, initiative and whether leadership listens to professional disagreement.'},
 {id:'oversight',name:'Oversight and legality',desc:'Authority, proportionality and accountability.',detail:'Assessment considers whether actions had an appropriate basis, were proportionate, documented and subject to proper review.'},
 {id:'crisis',name:'Crisis management',desc:'Response under pressure and competing demands.',detail:'Assessment considers response speed, prioritisation, communication and the ability to avoid unnecessary escalation.'}
];
function performanceStatus(p){
 const open=Object.values(playState.progress).filter(x=>!x.done).length, decisions=playState.log.length;
 if(decisions<2)return ['NOT YET ASSESSED','The record is too limited for a meaningful judgment.'];
 if(p.id==='leadership')return [open>5?'CAPACITY UNDER PRESSURE':'MONITORING','Open situations and workload are visible, but personnel feedback and directorate reporting are still needed.'];
 if(p.id==='crisis')return [open>6?'INCREASED DEMAND':'NO FORMAL ASSESSMENT', 'The number of open situations indicates workload, not crisis-management success or failure.'];
 if(p.id==='oversight')return ['REQUIRES REVIEW','No independent oversight assessment has been entered. Absence of a recorded concern is not evidence of compliance.'];
 if(p.id==='intelligence')return ['EVIDENCE INCOMPLETE','Decision records exist, but source validation and assessment quality require directorate review.'];
 if(p.id==='strategy')return ['UNDER OBSERVATION','The decision record is developing. Long-term consequences and missed warnings have not yet been assessed.'];
 return ['OUTCOME NOT ESTABLISHED','Operational and strategic consequences have not yet matured enough for a reliable assessment.'];
}
function renderPerformance(){
 const grid=$('#performance-grid');if(!grid)return;
 grid.innerHTML=performanceIndicators.map(p=>{const st=performanceStatus(p);return `<button class="performance-indicator" data-performance="${p.id}"><b>${p.name}</b><span>${st[0]}</span></button>`}).join('');
 grid.querySelectorAll('[data-performance]').forEach(b=>b.onclick=()=>{const p=performanceIndicators.find(x=>x.id===b.dataset.performance),st=performanceStatus(p);$('#performance-detail').innerHTML=`<b>${p.name} · ${st[0]}</b><p>${p.detail}</p><p><b>Current observation:</b> ${st[1]}</p><p>Underlying assessment remains restricted. A status is not a score or final judgment.</p>`;grid.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b))});
 $('#performance-history').innerHTML=performanceState.requests.length?'<b>Assessment requests</b>'+performanceState.requests.slice(-5).reverse().map(x=>`<article><b>${x.directorate}</b> · ${x.status}<br>${x.date}</article>`).join(''):'<span>No formal directorate assessments requested yet.</span>';
}
$('#request-assessment')?.addEventListener('click',()=>{const d=$('#review-directorate').value;performanceState.requests.push({directorate:d,status:'REQUESTED — AWAITING RESPONSE',date:new Date().toLocaleString()});savePerformance();renderPerformance();$('#performance-detail').innerHTML=`<b>Assessment requested: ${d}</b><p>The request has been recorded in this browser's campaign record. This interface does not yet automatically task the directorate or generate an authenticated response; that requires the connected campaign backend.</p>`});
renderPerformance();

document.addEventListener('click',e=>{const b=e.target.closest('[data-play]');if(b)openSituation(b.dataset.play)});
document.querySelectorAll('[data-pace]').forEach(b=>b.addEventListener('click',()=>{pace=b.dataset.pace;document.querySelectorAll('[data-pace]').forEach(x=>x.classList.toggle('active',x===b));$('#pace-description').textContent=pace==='brief'?'A concise briefing, one or two decisions, and an immediate office update.':'Expanded context, fuller choice descriptions, and a longer decision sequence. You can still pause at any time.';if(currentSituation&&!$('#situation-work').classList.contains('hidden'))renderSituationStage()}));
const oldView=view;
view=function(v){oldView(v);if(v==='situations')renderSituations();if(v==='overview'&&sisuMap)setTimeout(()=>sisuMap.invalidateSize(),150)};
renderSituations();


// SISU 0.9 — character-based office communications.
const CHAT_ENDPOINT=(window.SISU_CHAT_CONFIG&&window.SISU_CHAT_CONFIG.endpoint)||'';
const chatPeople=[
{id:'AK',name:'Aino Korhonen',role:'Director-General · National Leadership',style:'Direct, politically astute, measured. Focuses on priorities, institutional authority, proportionality and consequences.',intro:'Doyle. What do you need from me? I have the regional picture in front of me.'},
{id:'ML',name:'Mikael Laine',role:'Director · Strategic Intelligence',style:'Analytical, precise, skeptical of weak evidence. Separates fact, source reporting, judgment and speculation.',intro:'Hello, Doyle. I can walk through the evidence, confidence levels or competing hypotheses.'},
{id:'SB',name:'Sofia Berg',role:'Director · Foreign Intelligence & Liaison',style:'Thoughtful, perceptive and careful about source motivations, access, reliability and reporting history.',intro:'Hi Doyle. Are we discussing a source report, liaison issue or something else?'},
{id:'AN',name:'Antti Nieminen',role:'Deputy Director · Counterintelligence / Security',style:'Practical, security-minded, proportionate. Distinguishes anomalies from evidence and emphasizes authorized processes.',intro:'I’m here. Tell me what you want assessed and I’ll separate what we know from what we suspect.'},
{id:'LK',name:'Leena Kallio',role:'Director · Regional Intelligence (Eastern Finland)',style:'Experienced, observant, grounded. Reports field impressions with clear caveats and avoids overstating what she has personally observed.',intro:'Doyle. I’m available. What would you like my assessment on?'},
{id:'JM',name:'Jari Mäkinen',role:'Field Officer · Joensuu',style:'Practical, candid, sometimes impatient with abstract analysis. Knows local context but admits knowledge limits.',intro:'Hi. What’s the question? I’ll tell you what I can and what I can’t confirm.'},
{id:'ER',name:'Emilia Rantanen',role:'Junior Field Officer · Kuopio',style:'Conscientious, curious, careful to distinguish direct observation from interpretation. Sometimes asks for clarification.',intro:'Hello Doyle. I’m following the regional picture from Kuopio. What do you need?'},
{id:'VP',name:'Veera Peltonen',role:'Deputy Director-General · Operations & Governance',style:'Disciplined, politically aware and focused on institutional capacity, priorities and accountability.',intro:'Doyle. I am reviewing national workload and directorate coordination. What requires my attention?'},
{id:'HK',name:'Helmi Kivinen',role:'Director · Domestic Security',style:'Measured and prevention-focused. Distinguishes credible conduct-based indicators from lawful expression and weak signals.',intro:'I can brief you on domestic security priorities, threat assessments or coordination gaps.'},
{id:'OT',name:'Oskari Tuominen',role:'Director · Economic Security',style:'Commercially literate, skeptical of simplistic ownership narratives, attentive to strategic dependencies and alternative explanations.',intro:'I have the economic-security picture. What question are we trying to answer?'},
{id:'RN',name:'Riikka Nyman',role:'Director · Cyber Intelligence',style:'Technically informed but careful about attribution. Focuses on impact, confidence and resilience.',intro:'I can give you the cyber picture, but I will separate incident facts from attribution.'},
{id:'JL',name:'Juhani Lehto',role:'Director · Analysis & Assessments',style:'Methodical, independent and willing to challenge assumptions. Protects analytic standards and dissent.',intro:'I am available to review an assessment, warning judgment or analytic gap.'},
{id:'AS',name:'Anu Salmi',role:'Legal Counsel · Intelligence Oversight',style:'Exacting, calm and independent. Focuses on authority, necessity, proportionality and documentation.',intro:'Before we proceed, let us be clear about the legal basis and the decision being considered.'}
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

// SISU 2.0.2 — directorate drill-down: current fictional work picture.
const directorateBriefs={
strategic:{name:'Strategic Intelligence',lead:'Senior Analyst: Mikael Laine',mission:'Assess developments that could alter Finland’s strategic environment and provide early warning without overstating uncertain indicators.',priorities:['Russia’s political and military posture','NATO and Nordic-Baltic security developments','Ukraine war and European strategic cohesion','China and wider geopolitical competition'],questions:['Which developments materially change Finland’s security assumptions?','What is confirmed, what is reported, and what remains analytical judgment?'],products:['Weekly strategic situation assessment','Early-warning indicators and watchlist','Director-level briefings on major geopolitical developments'],cases:['SIT-102 · Northern military posture','SIT-103 · The next phase of European support','SIT-107 · Competition in the High North']},
counter:{name:'Counterintelligence',lead:'Security specialist: Antti Nieminen',mission:'Identify and assess foreign intelligence activity, espionage risks and vulnerabilities while maintaining strict evidentiary standards.',priorities:['Foreign intelligence activity affecting Finnish institutions','Undeclared relationships and potential conflicts of interest','Protection of sensitive government and commercial information','Institutional security and counterintelligence awareness'],questions:['Is there evidence of foreign intelligence involvement?','Has protected information been accessed or disclosed?','Are alternative explanations being fairly tested?'],products:['Counterintelligence lead assessments','Institutional risk reviews','Case referrals and senior security advice'],cases:['FI-002 · Preliminary Counterintelligence Lead']},
domestic:{name:'Domestic Security',lead:'National threat assessment desk',mission:'Assess terrorism, violent extremism and other domestic threats using conduct-based evidence, proportionality and appropriate institutional coordination.',priorities:['Terrorism and credible mobilisation indicators','Violent extremist ecosystems and threat pathways','Threats to public institutions and national events','Prevention, safeguarding and inter-agency coordination'],questions:['Is there credible evidence of capability, intent or preparation?','What is the quality and context of the reporting?','Which competent authority should lead any response?'],products:['National domestic threat picture','Thematic prevention assessments','Coordination notes and escalation recommendations'],cases:['SIT-104 · An online extremist ecosystem']},
foreign:{name:'Foreign Intelligence',lead:'Foreign liaison and regional analysis desk',mission:'Develop an external picture of foreign political, military, diplomatic and security developments relevant to Finland.',priorities:['Foreign government intentions and policy shifts','Nordic, Baltic and Arctic regional developments','Diplomatic relationships and international institutions','Foreign security developments with implications for Finland'],questions:['What are foreign actors publicly stating and demonstrably doing?','Where do Finnish interests or vulnerabilities intersect?','What requires liaison or additional reporting?'],products:['Country and regional assessments','Foreign policy and security briefs','Partner information requests and liaison summaries'],cases:['SIT-103 · The next phase of European support','SIT-107 · Competition in the High North']},
economic:{name:'Economic Security',lead:'Strategic economic analysis desk',mission:'Assess risks to Finland’s economic resilience, strategic industries and national interests while distinguishing legitimate commerce from demonstrable security concerns.',priorities:['Strategic investment and ownership transparency','Sanctions implementation and evasion risks','Critical supply chains and industrial dependencies','Financial networks relevant to national security'],questions:['Who ultimately controls or benefits from a transaction?','Are there corroborated indicators of sanctions circumvention?','What are the economic and security consequences for Finland?'],products:['Strategic investment assessments','Sanctions-risk notes','Economic security and supply-chain reviews'],cases:['FI-001-C · Black Sea Meridian Group','SIT-105 · A sanctions-evasion question']},
cyber:{name:'Cyber Intelligence',lead:'National cyber assessment desk',mission:'Assess foreign cyber activity and threats to Finland’s digital resilience using public reporting and appropriately shared technical assessments.',priorities:['Foreign cyber campaigns and public attribution statements','Government and critical-service resilience','Cyber incidents affecting Nordic and European partners','Emerging technology and digital dependencies'],questions:['What impact is verified?','Is attribution supported by authoritative evidence?','What should Finnish institutions monitor or prepare for?'],products:['Cyber situation summaries','National exposure assessments','Technical and policy watch items'],cases:['SIT-106 · A wave of public-sector cyber incidents']},
regional:{name:'Regional Intelligence',lead:'Regional coordination desk',mission:'Connect national intelligence priorities to developments in Finland’s border regions, transport networks and critical infrastructure.',priorities:['Eastern Finland and border-region developments','Transport, energy and communications resilience','Regional economic and infrastructure dependencies','Local context for national investigations'],questions:['What is the verified local impact?','Are there credible cross-regional connections?','Which local authority or operator has the lead?'],products:['Regional situation summaries','Infrastructure impact assessments','Local context notes for national cases'],cases:['SIT-101 · The Baltic resilience picture','SIT-106 · A wave of public-sector cyber incidents']},
analysis:{name:'Analysis & Assessments',lead:'National assessment coordination',mission:'Integrate reporting from across the service, challenge assumptions and produce clear, decision-focused national intelligence assessments.',priorities:['Source evaluation and confidence language','Competing hypotheses and alternative explanations','Cross-directorate synthesis and warning','Quality control and institutional memory'],questions:['What do we know, and how do we know it?','What evidence would change the assessment?','Where are the key gaps and disagreements?'],products:['National Intelligence Estimates','Daily and weekly intelligence briefings','Warning notes and red-team reviews'],cases:['SIT-101 · The Baltic resilience picture','SIT-108 · Influence claims and public trust']}
};
function openDirectorate(id){const d=directorateBriefs[id],host=document.getElementById('directorate-detail');if(!d||!host)return;host.innerHTML=`<div class="directorate-detail-head"><div><div class="eyebrow">NATIONAL HEADQUARTERS · DIRECTORATE PROFILE</div><h2>${d.name}</h2><p>${d.mission}</p></div><button class="review" id="close-directorate">Close profile</button></div><div class="directorate-meta"><b>Current coordination</b><span>${d.lead}</span></div><div class="directorate-columns"><section><h3>Current priorities</h3><ul>${d.priorities.map(x=>`<li>${x}</li>`).join('')}</ul></section><section><h3>Key intelligence questions</h3><ul>${d.questions.map(x=>`<li>${x}</li>`).join('')}</ul></section><section><h3>Expected products</h3><ul>${d.products.map(x=>`<li>${x}</li>`).join('')}</ul></section><section><h3>Related live situations</h3><ul>${d.cases.map(x=>`<li>${x}</li>`).join('')}</ul></section></div><p class="directorate-caveat">This is the current fictional campaign work picture. Priorities and case links change as the simulation develops; they are not claims about actual Finnish intelligence activity.</p>`;host.classList.remove('hidden');host.scrollIntoView({behavior:'smooth',block:'start'});document.getElementById('close-directorate').onclick=()=>host.classList.add('hidden')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-directorate]');if(b)openDirectorate(b.dataset.directorate)});


// SISU 2.3 — national personnel, expanded playable portfolio and reliable situation entry.
// Additional scenarios are fictional. Public links remain contextual reading only.
situations.push(
{id:'SIT-109',tag:'NORDIC-BALTIC · DIPLOMACY',title:'A difficult allied consultation',urgency:'PRIORITY · DIPLOMATIC COORDINATION',brief:'A fictional allied consultation has exposed different national interpretations of a regional security development. Finland is not being asked to choose sides, but leadership needs a clear account of what is agreed, what is disputed and what information can be shared.',facts:['The consultation is fictional and does not describe a real diplomatic dispute.','Partner positions are not fully aligned.','No immediate operational threat to Finland is established.'],stages:[{prompt:'What should SISU provide before the next consultation?',choices:[{label:'A common-ground briefing',desc:'Identify shared facts, agreed language and unresolved questions.',result:'Analysis prepares a concise common-ground briefing. The service avoids presenting political disagreement as a security rupture.',next:'The Deputy Director-General asks whether to recommend a national position or leave policy choices to ministers.',choices:[{label:'Provide options without choosing policy',desc:'Set out consequences and uncertainty for elected leadership.',result:'SISU delivers options and preserves the boundary between intelligence assessment and political decision.'},{label:'Recommend a preferred position',desc:'Offer a clearly caveated intelligence-based recommendation.',result:'A recommendation is submitted with explicit assumptions and a note that policy authority remains with government.'}]},{label:'Seek bilateral clarification',desc:'Ask Foreign Intelligence to clarify partner positions through appropriate liaison channels.',result:'Foreign Intelligence is tasked to clarify what can be shared and records any limitations.'},{label:'Defer until partners align',desc:'Avoid a premature national product.',result:'The matter remains open. The Director-General asks for a review date so the issue does not disappear.'}]}]},
{id:'SIT-110',tag:'NATIONAL RESILIENCE · ENERGY',title:'Winter energy continuity',urgency:'NATIONAL PREPAREDNESS · DEVELOPING',brief:'A fictional planning review identifies several stress points in winter energy continuity, including maintenance dependencies, market volatility and cross-border supply assumptions. No sabotage or hostile action is established. The question is whether national leadership has a sufficiently realistic picture of resilience.',facts:['The scenario concerns planning vulnerabilities, not a confirmed disruption.','Commercial, technical and policy factors may explain the identified stress points.','Responsibility is shared with competent civilian authorities and operators.'],stages:[{prompt:'Which product should be prioritized?',choices:[{label:'A dependency and resilience map',desc:'Identify critical dependencies, responsible actors and known mitigations.',result:'Economic Security and Regional Intelligence produce a dependency map and identify gaps in the public picture.',next:'The map shows that several dependencies are poorly understood. How should leadership respond?',choices:[{label:'Request a cross-government review',desc:'Recommend a coordinated review with relevant authorities and operators.',result:'A cross-government review is recommended. SISU remains within its intelligence and assessment role.'},{label:'Commission a focused intelligence estimate',desc:'Clarify the national-security implications before wider coordination.',result:'Analysis prepares a focused estimate with explicit limits and a list of unanswered questions.'}]},{label:'Focus on market and supply indicators',desc:'Track the economic drivers before making a resilience judgment.',result:'Economic Security prepares a market and supply note. Physical resilience questions remain open.'},{label:'Raise a preparedness concern now',desc:'Send leadership a short note describing the planning gaps.',result:'A precautionary note is sent, clearly distinguishing planning gaps from evidence of hostile interference.'}]}]},
{id:'SIT-111',tag:'FOREIGN INTELLIGENCE · CHINA',title:'Strategic technology partnership',urgency:'ECONOMIC SECURITY · ASSESSMENT REQUIRED',brief:'A fictional Finnish research consortium is considering a partnership involving overseas technology firms. The proposal appears commercially attractive, but questions remain about ownership transparency, research access, data governance and long-term dependency. No unlawful conduct is established.',facts:['The consortium and proposal are fictional.','Commercial benefit and strategic exposure may coexist.','Nationality or origin alone is not evidence of hostile intent.'],stages:[{prompt:'What should the national service assess first?',choices:[{label:'A balanced ownership and dependency review',desc:'Assess beneficial ownership, governance, data access and alternative suppliers.',result:'Economic Security produces a balanced review and avoids reducing the issue to the identity of the foreign partner.',next:'The consortium says delay could cost Finland a valuable research opportunity. What is the next step?',choices:[{label:'Present risk controls and conditions',desc:'Identify mitigations that could preserve legitimate cooperation.',result:'SISU outlines governance and resilience conditions for competent authorities to consider.'},{label:'Recommend postponement pending clarity',desc:'Explain which unresolved questions materially affect the risk judgment.',result:'A postponement is recommended until key ownership and data-governance questions are answered.'}]},{label:'Ask Foreign Intelligence for country context',desc:'Assess relevant state policy and technology priorities without presuming direction.',result:'Foreign Intelligence provides contextual analysis and flags what cannot be inferred from state policy alone.'},{label:'Take no action absent evidence of wrongdoing',desc:'Avoid expanding the service role into routine commercial review.',result:'The service records a limited watch judgment and leaves ordinary investment review to competent authorities.'}]}]},
{id:'SIT-112',tag:'INTERNAL SECURITY · GOVERNANCE',title:'A sensitive access concern',urgency:'COUNTERINTELLIGENCE · PRELIMINARY',brief:'A fictional internal audit identifies inconsistent access-record documentation across a government contractor environment. The discrepancy may reflect ordinary administration, technical logging limitations or a control weakness. No malicious access or disclosure is established.',facts:['The audit finding is fictional and preliminary.','A documentation gap is not proof of unauthorized access.','The matter requires proportionate handling and clear institutional ownership.'],stages:[{prompt:'What should Counterintelligence recommend?',choices:[{label:'Clarify the technical and administrative facts',desc:'Ask the responsible security function to establish what the records do and do not show.',result:'Counterintelligence requests a bounded factual review. No individual is treated as suspect based solely on a record gap.',next:'The first review finds a genuine control weakness but cannot determine whether information was accessed. What now?',choices:[{label:'Recommend remediation and independent review',desc:'Address the control weakness while preserving an independent assessment of any possible exposure.',result:'A remediation plan and independent review are recommended. The two questions remain analytically separate.'},{label:'Escalate as a possible security incident',desc:'Refer the unresolved exposure question to the competent authority with caveats.',result:'A cautious referral is made, explicitly stating that unauthorized access has not been established.'}]},{label:'Treat as an administrative issue',desc:'Refer the matter to the contractor’s security governance function.',result:'The issue is referred for administrative correction, with a request for confirmation that the gap is closed.'},{label:'Request a national-level control assessment',desc:'Ask Analysis and Counterintelligence to assess whether the issue is systemic.',result:'A limited national control assessment is commissioned. It will not assume that one discrepancy indicates a wider problem.'}]}]}
);

// The original situation renderer did not include dynamically appended follow-up stages in its stage lookup.
// This replacement makes every situation enterable and resumes custom stages correctly.
renderSituations=function(){
 const host=$('#situation-list'); if(!host)return;
 host.innerHTML=situations.map(s=>{const pr=playState.progress[s.id],done=pr?.done;return `<article class="situation-card"><div class="meta">${s.tag}</div><h3>${s.title}</h3><p>${s.brief.slice(0,205)}…</p><div class="meta">${done?'COMPLETED':pr?'IN PROGRESS':s.urgency}</div><button class="review" data-play="${s.id}">${done?'Review outcome':pr?'Resume situation':'ENTER SITUATION →'}</button></article>`}).join('');
 $('#nav-situations').textContent=String(situations.filter(s=>!playState.progress[s.id]?.done).length).padStart(2,'0');
 $('#decision-log').innerHTML=playState.log.length?playState.log.slice(-10).reverse().map(x=>`<div class="log-row"><b>${x.title}</b> · ${x.choice}<br><span>${x.outcome}</span></div>`).join(''):'<div class="log-row">No player decisions recorded yet. Your choices will appear here.</div>';
};
openSituation=function(id){currentSituation=situations.find(x=>x.id===id);if(!currentSituation)return;if(!playState.progress[id])playState.progress[id]={stage:0,done:false,history:[],customStages:[]};renderSituationStage();$('#situation-work').classList.remove('hidden');$('#situation-work').scrollIntoView({behavior:'smooth',block:'start'});};
renderSituationStage=function(){
 const s=currentSituation,pr=playState.progress[s.id],stages=[...s.stages,...(pr.customStages||[])],stage=stages[pr.stage],d=situationDossiers[s.id]||{},host=$('#situation-work');
 if(!stage){pr.done=true;savePlayState();renderSituations();host.innerHTML=`<div class="eyebrow">${s.tag} · DECISION RECORD CLOSED</div><h2>${s.title}</h2><p class="brief">The current decision sequence is complete. The record remains available for review.</p>${(pr.history||[]).map(h=>`<div class="outcome"><b>${h.choice}</b><br>${h.result}</div>`).join('')}<button class="review" id="close-situation">Return to situation portfolio</button>`;$('#close-situation').onclick=()=>{host.classList.add('hidden');renderSituations()};return;}
 const list=items=>`<ul>${(items||[]).map(x=>`<li>${x}</li>`).join('')}</ul>`,links=(d.news||[]).map(([label,url])=>`<a class="dossier-link" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('');
 const prior=(pr.history||[]).length?`<div class="outcome"><b>Previous decision:</b> ${pr.history.at(-1).choice}<br>${pr.history.at(-1).result}</div>`:'';
 host.innerHTML=`<div class="eyebrow">${s.tag} · FICTIONAL NATIONAL SITUATION DOSSIER</div><h2>${s.title}</h2><p class="brief">${s.brief}</p><div class="dossier-grid"><section class="dossier-panel"><div class="meta">LEAD DIRECTORATE</div><h3>${d.owner||'National Headquarters'}</h3><div class="meta">PRIORITY · ${d.priority||s.urgency}</div></section><section class="dossier-panel"><div class="meta">SCENARIO BASELINE</div>${list(s.facts)}</section><section class="dossier-panel"><div class="meta">KEY INTELLIGENCE QUESTIONS</div>${list(d.questions||['What is confirmed?','What remains uncertain?','What would change the assessment?'])}</section><section class="dossier-panel"><div class="meta">REQUIRED DELIVERABLES</div>${list(d.deliverables||['Initial assessment','Evidence and uncertainty register','Director-level recommendation'])}</section><section class="dossier-panel dossier-sources"><div class="meta">PUBLIC-SOURCE READING ROOM</div><p>Public links provide real-world context only. They do not substantiate this fictional scenario.</p>${links||'<a class="dossier-link" href="https://yle.fi/news" target="_blank" rel="noopener">Yle News ↗</a>'}</section></div><div class="dossier-note"><b>Director's workbench:</b> You may direct a staff member through the Director's Desk after making this decision. Consider resource implications, legal authority, alternative explanations and what would change your mind.</div><h3>Director's decision · ${stage.prompt}</h3><div class="choice-list">${stage.choices.map((c,i)=>`<button class="choice-btn" data-choice="${i}"><b>${c.label}</b><span>${pace==='brief'?c.desc.split('.')[0]+'.':c.desc}</span></button>`).join('')}</div>${prior}<div class="engine-actions"><button class="review" id="pause-situation">Pause and return later</button><span>Decision ${pr.stage+1} of ${stages.length}${pace==='deep'?' · Full briefing mode':''}</span></div>`;
 host.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>chooseSituation(Number(b.dataset.choice)));$('#pause-situation').onclick=()=>{host.classList.add('hidden');renderSituations()};
};
chooseSituation=function(i){const s=currentSituation,pr=playState.progress[s.id],stages=[...s.stages,...(pr.customStages||[])],stage=stages[pr.stage],c=stage?.choices[i];if(!c)return;pr.history=pr.history||[];pr.customStages=pr.customStages||[];pr.history.push({choice:c.label,result:c.result});playState.log.push({title:s.title,choice:c.label,outcome:c.result,time:new Date().toISOString()});if(c.next&&c.choices)pr.customStages.push({prompt:c.next,choices:c.choices});pr.stage++;if(pr.stage>=s.stages.length+pr.customStages.length)pr.done=true;savePlayState();renderSituations();renderPerformance();renderSituationStage();};
// Re-render national personnel with clear directorate/leadership hierarchy.
const sisuPersonnelBaseRender=render;
render=function(){sisuPersonnelBaseRender();const el=$('#peoplelist');if(el)el.innerHTML=people.map(p=>`<article class="person"><div class="initial">${p[0]}</div><div><b>${p[1]}</b><small>${p[2]}<br>${p[3]}</small></div></article>`).join('');};
render();renderSituations();

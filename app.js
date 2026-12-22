const cases = [
 {id:"FI-001-C",name:"Black Sea Meridian Group",status:"ACTIVE",tag:"tag-amber",summary:"Assessment of Northern European investment strategy, Northbridge Strategic Holdings, financial relationships and potential political direction.",question:"Is this ordinary commercial expansion, politically connected business activity, or a politically directed project?",hypotheses:["Ordinary commercial expansion","Politically connected commercial activity","Politically directed strategic project"]},
 {id:"FI-002",name:"Preliminary Counterintelligence Lead",status:"PRELIMINARY",tag:"tag-red",summary:"Undeclared relationship between a government contractor employee and a Russian business contact. No espionage has been established.",question:"What is the nature of the relationship, and was protected information disclosed?",hypotheses:["Personal or commercial relationship","Undeclared conflict of interest","Possible foreign intelligence involvement"]}
];
const people = [
 ["AK","Aino Korhonen","Regional Director","Joensuu"],["DY","Doyle Young","Strategic Intelligence Officer / CI Lead","Joensuu"],["ML","Mikael Laine","Senior Analyst — Russia","Joensuu"],["SB","Sofia Berg","HUMINT & Foreign Liaison","Joensuu"],["AN","Antti Nieminen","Security & Counterintelligence","Joensuu"],["LK","Leena Kallio","Senior Field Officer","Joensuu"],["JM","Jari Mäkinen","Field Officer","Joensuu"],["ER","Emilia Rantanen","Junior Field Officer","Kuopio"]
];
const sources = [
 ["FI-09","Cross-border commercial networks","Established","Access established"],
 ["FI-17","Logistics and industrial property","Established","Access established"],
 ["FI-22","Academic and civil society","Developing","Reliability under assessment"],
 ["FI-31","Transportation sector","Unassessed","Access and reliability unknown"]
];
const reports = [
 {id:"RPT-261223-01",title:"Overnight regional security summary",origin:"Regional monitoring desk",time:"07:40 EET",type:"SITUATION REPORT",summary:"Routine overnight summary. No independently confirmed development requiring immediate escalation.",reviewed:false},
 {id:"RPT-261223-02",title:"FI-17 — Commercial property reporting",origin:"HUMINT reporting channel",time:"07:52 EET",type:"SOURCE REPORT",summary:"A source update concerning regional commercial property activity has been logged. Details require source evaluation and corroboration.",reviewed:false},
 {id:"RPT-261223-03",title:"Ukraine and wider European security",origin:"Strategic analysis desk",time:"08:05 EET",type:"ANALYTIC NOTE",summary:"Mikael Laine has circulated a short assessment for the morning meeting. Distinguish confirmed developments from analytical implications.",reviewed:false}
];
const $=s=>document.querySelector(s);
let activeView="overview";
function showView(view){
 activeView=view;
 document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));
 $("#view-"+view).classList.remove("hidden");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const titles={overview:["Regional overview","Joensuu Regional Intelligence Office · Wednesday, 23 December 2026"],cases:["Investigations","Case register and analytical questions"],personnel:["Personnel","Office directory and assignments"],sources:["Source register","Human intelligence source records"],reports:["Reporting inbox","Incoming intelligence and office correspondence"]};
 $("#page-title").textContent=titles[view][0];$("#page-subtitle").textContent=titles[view][1];
}
function renderCases(){
 $("#case-preview").innerHTML=cases.map(c=>`<div class="case-row"><div><b>${c.id} · ${c.name}</b><p>${c.summary}</p></div><span class="tag ${c.tag}">${c.status}</span></div>`).join("");
 $("#case-full").innerHTML=cases.map(c=>`<article class="case-card"><span class="case-id">${c.id}</span><span class="tag ${c.tag}" style="float:right">${c.status}</span><h3>${c.name}</h3><p>${c.summary}</p><div class="eyebrow">CENTRAL QUESTION</div><p>${c.question}</p><button class="text-button" data-case="${c.id}">Open case record →</button></article>`).join("");
}
function renderReports(){
 const saved=JSON.parse(localStorage.getItem("sisuReviewed")||"[]");
 reports.forEach(r=>r.reviewed=saved.includes(r.id));
 $("#report-count").textContent=reports.filter(r=>!r.reviewed).length.toString().padStart(2,"0");
 $("#inbox-tag").textContent=`${reports.filter(r=>!r.reviewed).length} UNREVIEWED`;
 $("#report-preview").innerHTML=reports.slice(0,3).map(r=>`<div class="activity-item"><div class="activity-mark">▧</div><div><b>${r.title}</b><p>${r.origin}</p><time>${r.time}</time></div></div>`).join("");
 $("#report-full").innerHTML=reports.map(r=>`<article class="report-card ${r.reviewed?"reviewed":""}"><div><div class="meta">${r.type} · ${r.id} · ${r.time}</div><h3>${r.title}</h3><p>${r.summary}</p><p>Origin: ${r.origin}</p></div><button class="text-button" data-review="${r.id}">${r.reviewed?"Reviewed ✓":"Mark reviewed →"}</button></article>`).join("");
}
function renderPeople(){$("#people-grid").innerHTML=people.map(p=>`<article class="person-card"><div class="person-initial">${p[0]}</div><div><b>${p[1]}</b><small>${p[2]}<br>${p[3]}</small></div></article>`).join("")}
function renderSources(){$("#source-table").innerHTML=sources.map(s=>`<tr><td><b>${s[0]}</b></td><td>${s[1]}</td><td><span class="tag ${s[2]==="Established"?"tag-green":s[2]==="Developing"?"tag-amber":"tag-blue"}">${s[2].toUpperCase()}</span></td><td>${s[3]}</td></tr>`).join("")}
function openCase(id){const c=cases.find(x=>x.id===id);$("#modal-content").innerHTML=`<div class="eyebrow">FICTIONAL CASE RECORD · ${c.id}</div><h2>${c.name}</h2><span class="tag ${c.tag}">${c.status}</span><p>${c.summary}</p><h3>Central question</h3><p>${c.question}</p><h3>Competing hypotheses</h3><ol>${c.hypotheses.map(h=>`<li>${h}</li>`).join("")}</ol><p class="footnote">No hypothesis is presumed correct. Update the campaign record as new reporting is assessed.</p>`;$("#modal").classList.remove("hidden")}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav)showView(nav.dataset.view);
 const go=e.target.closest("[data-go]");if(go)showView(go.dataset.go);
 const c=e.target.closest("[data-case]");if(c)openCase(c.dataset.case);
 const rev=e.target.closest("[data-review]");if(rev){const saved=JSON.parse(localStorage.getItem("sisuReviewed")||"[]");if(!saved.includes(rev.dataset.review))saved.push(rev.dataset.review);localStorage.setItem("sisuReviewed",JSON.stringify(saved));renderReports()}
});
$("#modal-close").addEventListener("click",()=>$("#modal").classList.add("hidden"));
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.add("hidden")});
renderCases();renderPeople();renderSources();renderReports();
function tick(){const d=new Date();$("#clock").textContent=d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})+" LOCAL"}tick();setInterval(tick,30000);

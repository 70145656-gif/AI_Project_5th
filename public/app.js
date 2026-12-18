const universities = [
  {name:"National University of Sciences & Technology",short:"NUST",city:"Islamabad",sector:"Public",fields:["Engineering","Computer Science","Business"],description:"A leading public-sector university known for science, technology and multidisciplinary education.",site:"https://nust.edu.pk"},
  {name:"Quaid-i-Azam University",short:"QAU",city:"Islamabad",sector:"Public",fields:["Social Sciences","Computer Science","Natural Sciences"],description:"Public research university offering a broad range of undergraduate and graduate disciplines.",site:"https://qau.edu.pk"},
  {name:"COMSATS University Islamabad",short:"CUI",city:"Islamabad",sector:"Public",fields:["Computer Science","Engineering","Business"],description:"Multi-campus public university with programs in computing, engineering and sciences.",site:"https://www.comsats.edu.pk"},
  {name:"University of the Punjab",short:"PU",city:"Lahore",sector:"Public",fields:["Business","Social Sciences","Computer Science"],description:"A major public university with a wide range of academic departments and programs.",site:"https://pu.edu.pk"},
  {name:"Lahore University of Management Sciences",short:"LUMS",city:"Lahore",sector:"Private",fields:["Business","Computer Science","Social Sciences"],description:"Private university known for business, humanities, law and science education.",site:"https://lums.edu.pk"},
  {name:"University of Engineering and Technology",short:"UET",city:"Lahore",sector:"Public",fields:["Engineering","Computer Science"],description:"Public engineering-focused university with multiple engineering disciplines.",site:"https://uet.edu.pk"},
  {name:"Aga Khan University",short:"AKU",city:"Karachi",sector:"Private",fields:["Medicine","Social Sciences"],description:"Private not-for-profit university with a strong focus on health sciences and education.",site:"https://www.aku.edu"},
  {name:"Institute of Business Administration",short:"IBA",city:"Karachi",sector:"Public",fields:["Business","Computer Science"],description:"Higher education institution offering business, economics and computing programs.",site:"https://www.iba.edu.pk"},
  {name:"University of Karachi",short:"UOK",city:"Karachi",sector:"Public",fields:["Social Sciences","Computer Science","Natural Sciences"],description:"Large public university offering programs across sciences, arts and professional fields.",site:"https://uok.edu.pk"},
  {name:"Ghulam Ishaq Khan Institute",short:"GIKI",city:"Topi",sector:"Private",fields:["Engineering","Computer Science"],description:"Private institute focused on engineering, computing and applied sciences.",site:"https://giki.edu.pk"},
  {name:"University of Peshawar",short:"UOP",city:"Peshawar",sector:"Public",fields:["Social Sciences","Natural Sciences","Computer Science"],description:"Public university with a broad range of academic and research disciplines.",site:"https://uop.edu.pk"},
  {name:"Institute of Space Technology",short:"IST",city:"Islamabad",sector:"Public",fields:["Engineering","Computer Science"],description:"Public-sector institute focused on space science, aerospace and engineering.",site:"https://ist.edu.pk"},
  {name:"Bahria University",short:"BU",city:"Islamabad",sector:"Public",fields:["Business","Computer Science","Engineering"],description:"Multi-campus university with programs in management, computing and engineering.",site:"https://bahria.edu.pk"},
  {name:"University of Central Punjab",short:"UCP",city:"Lahore",sector:"Private",fields:["Business","Computer Science","Engineering"],description:"Private university offering a range of undergraduate and postgraduate programs.",site:"https://ucp.edu.pk"},
  {name:"FAST National University",short:"FAST",city:"Islamabad",sector:"Private",fields:["Computer Science","Engineering","Business"],description:"Private university widely associated with computing and technology education.",site:"https://nu.edu.pk"},
  {name:"Mehran University of Engineering & Technology",short:"MUET",city:"Jamshoro",sector:"Public",fields:["Engineering","Computer Science"],description:"Public engineering university serving students in Sindh and beyond.",site:"https://muet.edu.pk"}
];
const scholarships = [
  {name:"HEC Need-Based Scholarship",type:"Need-based",provider:"Higher Education Commission",description:"Financial assistance pathway for eligible students at participating public-sector universities. Check the HEC and university financial aid office for current cycles.",icon:"✧",url:"https://www.hec.gov.pk"},
  {name:"Ehsaas Undergraduate Scholarship",type:"Government",provider:"Government of Pakistan / HEC",description:"Historically supported undergraduate students from low-income backgrounds. Check current government announcements to confirm whether applications are open.",icon:"◈",url:"https://www.hec.gov.pk"},
  {name:"University Merit Scholarships",type:"Merit",provider:"Individual universities",description:"Many universities offer merit awards based on academic performance, entry-test scores or semester GPA. Criteria differ by institution.",icon:"✦",url:"https://www.hec.gov.pk"},
  {name:"LUMS Financial Aid",type:"University",provider:"Lahore University of Management Sciences",description:"Financial aid and scholarship options may be available to admitted students, subject to the university's current policy and assessment.",icon:"◇",url:"https://financial-aid.lums.edu.pk"},
  {name:"Aga Khan University Financial Assistance",type:"University",provider:"Aga Khan University",description:"Financial assistance options are published by AKU for eligible programs and students. Review program-specific details and deadlines.",icon:"✧",url:"https://www.aku.edu"},
  {name:"Provincial Education Endowment Funds",type:"Government",provider:"Provincial governments",description:"Provincial scholarship and endowment programs may support eligible students based on domicile, income and academic criteria.",icon:"◉",url:"https://www.hec.gov.pk"}
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];


function go(view) {
  $$(".view").forEach(v => v.classList.toggle("active", v.id === `view-${view}`));
  $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === view));
  const label = ({overview:"Overview",universities:"Universities",finder:"Marks & Eligibility",scholarships:"Scholarships",assistant:"AI Assistant",profile:"My Profile"})[view] || "Overview";
  $("#crumb").textContent = label;
  $("#sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-view]").forEach(b => b.addEventListener("click", () => go(b.dataset.view)));
$$("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
$("#menuToggle").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

function renderUniversities() {
  const q = ($("#uniSearch").value || "").toLowerCase();
  const type = $("#uniType").value;
  const city = $("#uniCity").value;
  const province = $("#uniProvince").value;
  const rows = universities.filter(u => (type === "all" || u.sector === type) && (city === "all" || u.city === city) && (province === "all" || u.province === province) && [u.name,u.city,u.short,...u.fields].join(" ").toLowerCase().includes(q));
  $("#uniCount").textContent = `Showing ${rows.length} of ${universities.length} universities`;
  $("#universityGrid").innerHTML = rows.map(u => `<article class="uni-card"><div class="uni-banner" style="background-image:linear-gradient(0deg,#101a2bd9,#101a2b22),url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80');background-size:cover;background-position:center"><div class="uni-monogram">${u.short}</div></div><div class="uni-card-body"><div class="uni-meta"><span class="tag ${u.sector==="Private"?"private":""}">${u.sector} sector</span><span class="muted">${u.city}, ${u.province}</span></div><h3>${u.name}</h3><div class="uni-city">${u.fields.join(" · ")}</div><p class="uni-desc">${u.description}</p><div class="uni-bottom"><small>Official details & admissions</small><button data-site="${u.site}">Official website ↗</button></div></div></article>`).join("") || `<div class="panel">No universities match your search.</div>`;
  $$("[data-site]").forEach(b => b.addEventListener("click", () => window.open(b.dataset.site,"_blank","noopener")));
}
const provinceByCity={Islamabad:"Islamabad Capital Territory",Lahore:"Punjab",Karachi:"Sindh",Topi:"Khyber Pakhtunkhwa",Peshawar:"Khyber Pakhtunkhwa",Jamshoro:"Sindh"};
universities.forEach(u=>u.province=provinceByCity[u.city]||"Punjab");
const cities = [...new Set(universities.map(u=>u.city))].sort();
cities.forEach(city => { $("#uniCity").insertAdjacentHTML("beforeend",`<option>${city}</option>`); $("#preferredCity").insertAdjacentHTML("beforeend",`<option>${city}</option>`); });

$("#uniSearch").addEventListener("input",renderUniversities);
$("#uniType").addEventListener("change",renderUniversities);
$("#uniCity").addEventListener("change",renderUniversities);
$("#uniProvince").addEventListener("change",()=>{const province=$("#uniProvince").value;$("#uniCity").value="all";renderUniversities();});
renderUniversities();

function renderScholarships() {
  const q = ($("#scholarSearch").value||"").toLowerCase(), type=$("#scholarType").value;
  const rows=scholarships.filter(s=>(type==="all"||s.type===type)&&[s.name,s.provider,s.description].join(" ").toLowerCase().includes(q));
  $("#scholarshipList").innerHTML=rows.map(s=>`<article class="scholar-card"><div class="scholar-icon">${s.icon}</div><div><h3>${s.name}</h3><p>${s.description}</p><div class="scholar-foot"><span class="tag">${s.type}</span><small>${s.provider}</small><a href="${s.url}" target="_blank" rel="noopener" class="text-btn">Check source ↗</a></div></div></article>`).join("")||`<div class="panel">No scholarships match your search.</div>`;
}
$("#scholarSearch").addEventListener("input",renderScholarships);
$("#scholarType").addEventListener("change",renderScholarships);
renderScholarships();

$("#eligibilityForm").addEventListener("submit",e=>{
  e.preventDefault();
  const obtained=Number($("#obtained").value), total=Number($("#total").value);
  if(total<=0||obtained<0||obtained>total){alert("Please enter valid marks.");return;}
  const pct=obtained/total*100, field=$("#studyField").value, city=$("#preferredCity").value, province=$("#preferredProvince").value;
  const matches=universities.filter(u=>(city==="all"||u.city===city)&&(province==="all"||u.province===province)&&(field==="any"||u.fields.includes(field))).map(u=>({...u,indicative:pct>=80?"Strong academic percentage":pct>=60?"Explore program criteria":"Check minimum eligibility carefully"}));
  $("#finderEmpty").hidden=true;$("#finderResults").hidden=false;
  $("#finderResults").innerHTML=`<div class="match-summary"><div><div class="eyebrow">YOUR INDICATIVE PROFILE</div><h3>${pct.toFixed(1)}% marks</h3></div><span class="match-percent">${matches.length} options found</span></div><p class="muted" style="line-height:1.6;margin-bottom:14px">These are discovery matches, not confirmed eligibility. Program criteria and entry tests vary.</p><div class="match-list">${matches.map(u=>`<div class="match-item"><div><b>${u.name}</b><small>${u.city} · ${u.sector} · ${u.fields.join(", ")}</small></div><span class="tag">${pct.toFixed(0)}% profile</span></div>`).join("")||"No matching demo entries. Try Any city or Any field."}</div>`;
});


// Theme preference
const savedTheme=localStorage.getItem("scholarai-theme")||"dark";
if(savedTheme==="light")document.body.classList.add("light-theme");
function syncThemeButton(){const b=$("#themeToggle");if(b)b.textContent=document.body.classList.contains("light-theme")?"☾ Dark mode":"☀ Light mode";}
syncThemeButton();
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light-theme");localStorage.setItem("scholarai-theme",document.body.classList.contains("light-theme")?"light":"dark");syncThemeButton();});

// Browser-local student profile
const profileFields=["profileName","profileEducation","profileCity","profileMarks","profileField","profileSector","profileProvince","profileLocation"];
function loadProfile(){try{const p=JSON.parse(localStorage.getItem("scholarai-profile")||"{}");profileFields.forEach(id=>{if($("#"+id)&&p[id]!==undefined)$("#"+id).value=p[id];});}catch(e){} updateProfileDisplay();}
function updateProfileDisplay(){const name=$("#profileName").value.trim(),initial=(name||"S").charAt(0).toUpperCase();$("#profileInitial").textContent=initial;$("#profileHeading").textContent=name||"Your profile";$("#topAvatar").textContent=initial;$(".avatar").textContent=initial;$("#dashboardStudentName").textContent=name||"Complete your profile";const bits=[$("#profileEducation").value,$("#profileCity").value,$("#profileMarks").value?$("#profileMarks").value+"% marks":"",$("#profileField").value].filter(Boolean);$("#dashboardStudentInfo").textContent=bits.length?bits.join(" · "):"Save your academic details to see them here.";$(".profile b").textContent=name||"Student Workspace";$(".profile small").textContent=$("#profileEducation").value||"Free account";}
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const p={};profileFields.forEach(id=>p[id]=$("#"+id).value);localStorage.setItem("scholarai-profile",JSON.stringify(p));updateProfileDisplay();alert("Your profile has been saved on this browser.");go("overview");});
$("#clearProfile").addEventListener("click",()=>{if(!confirm("Clear your saved profile details?"))return;localStorage.removeItem("scholarai-profile");$("#profileForm").reset();updateProfileDisplay();});
loadProfile();

function addMessage(text,who){
  const el=document.createElement("div");el.className=`message ${who}`;
  const av=document.createElement("div");av.className="message-avatar";av.textContent=who==="bot"?"✳":"S";
  const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;
  el.append(av,bubble);$("#chatMessages").append(el);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
}
async function sendChat(message){
  if(!message.trim())return;
  addMessage(message,"user");
  const wait=document.createElement("div");wait.className="message bot";wait.id="chatWait";wait.innerHTML='<div class="message-avatar">✳</div><div class="bubble">ScholarAI is thinking...</div>';$("#chatMessages").append(wait);
  $("#chatInput").value="";
  try{
    const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});
    const data=await res.json();$("#chatWait")?.remove();addMessage(data.reply||data.error||"Please try again.","bot");
  }catch(err){$("#chatWait")?.remove();addMessage("Server se connection nahi ho saka. Check karein ke ScholarAI server running hai.","bot")}
}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();sendChat($("#chatInput").value)});
$$(".suggestions button").forEach(b=>b.addEventListener("click",()=>sendChat(b.textContent)));
$$("[data-city]").forEach(b=>b.addEventListener("click",()=>{$("#uniCity").value=cities.includes(b.dataset.city)?b.dataset.city:"all";renderUniversities();go("universities")}));

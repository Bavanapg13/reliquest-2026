"use strict";
const app=document.getElementById("app"), homeBtn=document.getElementById("homeBtn");
const state={quest:null,name:"",index:0,score:0,chosen:null,answers:[],date:""};
const logo=new Image();logo.src="logo.png";
const labels=["The Discovery","The Detective","The Decision","The Innovator","The Future"];
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));}
function display(html,home=false){app.innerHTML=html;homeBtn.hidden=home;window.scrollTo({top:0,behavior:"instant"});app.focus({preventScroll:true})}
function shuffle(a){let r=a.slice();for(let i=r.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
function home(){
 display('<section class="hero"><div><div class="eyebrow">IEEE Reliability Society presents</div><h1>RELIQUEST <span>2026</span></h1><p>Choose your passion, solve real-world challenges and unlock the power of reliability. Earn a digital badge that celebrates your learning.</p><div class="stats"><span><b>6</b> Quests</span><span><b>5</b> Challenges</span><span><b>1</b> Personalized badge</span></div></div><div class="hero-orb" aria-hidden="true"><div class="orbit o3"></div><div class="orbit"></div><div class="orbit o2"></div><span class="dot"></span><span class="dot two"></span><div class="hex"><div class="hexinner"><div>RQ<small>RELIQUEST</small></div></div></div></div></section><h2 class="section-heading">Choose your quest</h2><section class="quests">'+QUESTS.map((q,i)=>'<button class="quest" style="--accent:'+q.color+'" data-quest="'+i+'"><span class="qicon" aria-hidden="true">'+q.icon+'</span><strong>'+q.name+'</strong><p>'+q.desc+'</p><span class="play">Play quest</span></button>').join("")+'</section>',true);
 app.querySelectorAll("[data-quest]").forEach(b=>b.onclick=()=>choose(+b.dataset.quest))
}
function choose(i){
 state.quest=QUESTS[i];state.index=0;state.score=0;state.chosen=null;state.answers=[];
 const q=state.quest;
 display('<section class="center panel form"><div class="qicon" style="--accent:'+q.color+'">'+q.icon+'</div><div class="eyebrow">Your selected quest</div><h1>'+q.name+'</h1><p>Five challenges await. Enter the name you would like printed on your completion badge. A nickname is fine.</p><form id="nameForm"><label for="name">Display name</label><input id="name" name="name" maxlength="60" autocomplete="nickname" placeholder="Your name" required><p class="note">Your name stays on your device. No account or registration required.</p><div class="buttons"><button class="ghost" type="button" id="back">Change quest</button><button class="primary" type="submit">Start quest</button></div><div id="nameError" class="toast" role="status"></div></form></section>');
 document.getElementById("name").value=state.name;
 document.getElementById("back").onclick=home;
 document.getElementById("nameForm").onsubmit=e=>{e.preventDefault();let name=document.getElementById("name").value.trim();if(!name){document.getElementById("nameError").textContent="Please enter a display name.";return}state.name=name;question()}
}
function question(){
 const q=state.quest, item=q.questions[state.index];
 state.chosen=null;
 state.answers=shuffle(item.slice(1,5).map((t,i)=>({text:t,correct:i===0})));
 display('<section class="center panel"><div class="progress-header"><span>'+q.icon+' '+q.name+'</span><span class="xp" id="xp">'+state.score+' / 500 XP</span></div><div class="progress" aria-label="Challenge '+(state.index+1)+' of 5">'+Array.from({length:5},(_,i)=>'<span class="'+(i<state.index?'done':i===state.index?'current':'')+'"></span>').join("")+'</div><div class="eyebrow">Challenge '+(state.index+1)+' of 5 · '+labels[state.index]+'</div><h1 class="question-title">'+safe(item[0])+'</h1><div class="options">'+state.answers.map((a,i)=>'<button class="option" data-answer="'+i+'"><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+safe(a.text)+'</span></button>').join("")+'</div><div id="feedback" aria-live="polite"></div><button class="primary wide" id="next" hidden>'+ (state.index===4?'Complete quest':'Next challenge')+'</button></section>');
 app.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>answer(+b.dataset.answer));
 document.getElementById("next").onclick=()=>{if(state.chosen===null)return;state.index++;if(state.index===5){state.date=new Intl.DateTimeFormat("en-IN",{dateStyle:"long",timeZone:"Asia/Kolkata"}).format(new Date());results()}else question()}
}
function answer(i){
 if(state.chosen!==null)return;
 state.chosen=i;
 const ok=state.answers[i].correct;
 if(ok)state.score+=100;
 document.getElementById("xp").textContent=state.score+" / 500 XP";
 app.querySelectorAll(".option").forEach((b,j)=>{b.disabled=true;if(state.answers[j].correct)b.classList.add("correct");else if(i===j)b.classList.add("wrong")});
 document.getElementById("feedback").innerHTML='<div class="feedback"><strong>'+(ok?'Correct! +100 XP':'Good attempt! Here is what you unlocked.')+'</strong><p>'+safe(state.quest.questions[state.index][5])+'</p></div>';
 const next=document.getElementById("next");next.hidden=false;next.focus({preventScroll:true});next.scrollIntoView({block:"nearest",behavior:"smooth"});
}
const teams=[
["2026 Office Bearers",[["Chairperson","Ramani S"],["Vice Chairperson","Sahithya S"],["Treasurer","Mithun V"],["Secretary","Bavana P G"],["Secretary","Akshaya L"],["Webmaster","Naresh I"]]],
["SCOPE Faculty Team",[["S — Strategist","Dr. D Roopa"],["C — Captain","Dr. A Naresh Kumar"],["O — Organizer","Dr. K Suresh"],["P — Propagator","Dr. K Latha"],["E — Executor","Mrs. C Valarmathi"]]],
["2026 MAGIC Members",[["M — Mastermind","Kaushik S · Madhesh R"],["A — Advocate","Akshitha Jyothi D · Rais Ahamed R"],["G — Guide","Rakshana Devi M · Saranya P P"],["I — Influencer","Padma M · Tharshana S"],["C — Communicator","Kishore S · Krithikaa B"]]]
];
const awards=[
["💰","$500 • IEEE Student Activities Grant","The chapter received funding from IEEE Reliability Society. Grant team: Dr. A. Naresh Kumar, Ramani S, Mithun V, Naresh I and Senthil S."],
["🏆","IEEE Excellence (Best Society) – Runner","Awarded on 5 September 2026 during Teachers’ Day celebrations."],
["🌐","IEEE ICECIE 2023","Project Lead Kalaivani U V and her team were selected to attend the international conference in Kuala Lumpur, Malaysia."],
["🤝","$150 • IEEE SPAX Sponsorship","Jointly received with IEEE TEMS SBC for FIKRA’23, an Innovation & Entrepreneurship Summit."],
["⌨️","IEEE Keyboard Typing Marathon 2026","Recognized as a Community Partner for IEEE KTM 2026."]
];
const years=[
["2023","Inauguration, Know Your IEEE, Cyntax, FestX and FIKRA’23."],
["2024","Data Science, IoT Bootcamp, Cyntax, GCP, Prognostics and Beyond Horizon."],
["2025","Lab to Impact, EPICS, Flutter, IEEE awareness, SkillRack, World Students’ Day, AI/ML and Decode C."],
["2026","SustainTech, Cyntax, Reliable Minds, Intellect Hack, IEEE Day celebrations and Aptitude Mastery."]
];
function caption(){return "Excited to have completed RELIQUEST 2026, organized by the SEC IEEE Reliability Society Student Branch Chapter, Sri Sairam Engineering College!\n\nThrough the "+state.quest.name+" quest, I explored the importance of reliability, innovation and dependable engineering while discovering the chapter’s initiatives and opportunities.\n\nProud to have earned my "+state.quest.badge+" chapter completion badge!\n\n#ReliQuest2026 #IEEE #IEEEReliabilitySociety #SairamEngineeringCollege #ReliabilityEngineering #Innovation"}
function results(){
 let q=state.quest;
 display('<section class="result-head"><span class="pill">✓ All 5 challenges completed</span><h1>Quest accomplished!</h1><p>'+safe(state.name)+', you earned the <strong style="color:'+q.color+'">'+q.badge+'</strong> badge.</p><div class="scorebar"><div><b>'+state.score+' / 500</b>XP earned</div><div><b>5 / 5</b>Completed</div></div></section><section class="result-grid"><article class="panel badge-wrap"><div><div class="eyebrow">Your reward</div><h2>Personalized digital badge</h2><p>Download your badge and share it on LinkedIn.</p></div><canvas id="badge" width="1080" height="1080" aria-label="Personalized RELIQUEST completion badge"></canvas><div class="badge-actions"><button class="primary" id="download">Download PNG</button><button class="ghost" id="copy">Copy LinkedIn caption</button></div><button class="ghost wide" id="linkedin">Open LinkedIn to share</button><div class="toast" role="status" id="shareStatus"></div><div class="note">Chapter-level completion badge; not an official IEEE professional certification or independent verification of attendance.</div></article><article class="panel"><div class="eyebrow">Society unlocked</div><h2>Discover our chapter</h2><p>IEEE is a global technical professional organization dedicated to advancing technology for humanity.</p><p><strong style="color:var(--white)">IEEE Reliability Society</strong> focuses on ensuring, assessing and maintaining dependable engineering systems throughout their lifecycles.</p><h2>Our beginning</h2><p>Our student branch chapter at Sri Sairam Engineering College started its journey in <strong style="color:var(--gold)">May 2023</strong>.</p><h2>Our vision</h2><p>To lead the field of reliability and set high standards of excellence across reliability engineering.</p><h2>Our mission</h2><p>Elevate the reliability profession, advance and share best practices, and encourage collaboration and knowledge exchange among professionals.</p><a href="https://edu.ieee.org/in-sairam-rs/about/" target="_blank" rel="noopener">Explore our official About page</a></article><article class="panel full"><div class="eyebrow">Milestones</div><h2>Our achievements & collaborations</h2>'+awards.map(a=>'<div class="achievement"><span class="medal">'+a[0]+'</span><div><b>'+a[1]+'</b><p>'+a[2]+'</p></div></div>').join("")+'</article><article class="panel full"><div class="eyebrow">2023–2026</div><h2>Our journey</h2><div class="timeline">'+years.map(y=>'<div class="year"><b>'+y[0]+'</b><p>'+y[1]+'</p></div>').join("")+'</div></article><article class="panel full"><div class="eyebrow">The people behind our chapter</div><h2>Meet our 2026 team</h2><p>Dr. Sai Prakash LeoMuthu — Chairman & CEO, Sairam Institutions<br>Dr. J Raja — Principal<br>Dr. A Naresh Kumar — Chapter Advisor, HOD/CSBS</p><div class="team-sections">'+teams.map(t=>'<section class="team-list"><h3>'+t[0]+'</h3>'+t[1].map(m=>'<dl class="member"><dt>'+m[0]+'</dt><dd>'+m[1]+'</dd></dl>').join("")+'</section>').join("")+'</div></article><article class="panel full"><div class="eyebrow">Your next step</div><h2>Why join IEEE Reliability Society?</h2><p>Based on your interest in '+q.name+', here are opportunities to explore:</p><ul class="benefits">'+q.benefits.concat(["Develop technical skills through hands-on workshops.","Explore hackathons, competitions and research projects.","Grow through leadership, events, professional networking and eligible IEEE opportunities."]).map(x=>'<li>✓ '+safe(x)+'</li>').join("")+'</ul><p class="note">Membership activities and funding opportunities are subject to eligibility and chapter arrangements. No placement, grant or GPA credit is guaranteed.</p><a href="https://edu.ieee.org/in-sairam-rs/about/" target="_blank" rel="noopener">Visit the chapter website</a></article></section><div class="final-buttons"><button class="primary" id="again">Explore another quest</button><button class="ghost" id="shareGame">Copy game link</button></div>');
 drawBadge();
 if(!logo.complete)logo.addEventListener("load",drawBadge,{once:true});
 document.getElementById("download").onclick=downloadBadge;
 document.getElementById("copy").onclick=()=>copy(caption(),"Caption copied! Attach your downloaded badge on LinkedIn.");
 document.getElementById("linkedin").onclick=()=>window.open("https://www.linkedin.com/feed/","_blank","noopener,noreferrer");
 document.getElementById("again").onclick=home;
 document.getElementById("shareGame").onclick=()=>copy(location.href,"Game link copied!");
}
async function copy(value,msg){let el=document.getElementById("shareStatus");try{await navigator.clipboard.writeText(value);if(el)el.textContent=msg;if(msg.startsWith("Game"))alert(msg)}catch(e){let t=document.createElement("textarea");t.value=value;t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();let ok=document.execCommand("copy");t.remove();if(el)el.textContent=ok?msg:"Could not copy automatically.";if(msg.startsWith("Game"))prompt("Copy the game link:",value)}}
function polygon(ctx,points,fill,stroke,width){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
function rounded(ctx,x,y,w,h,r,fill){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill()}
function drawBadge(){
 const canvas=document.getElementById("badge");if(!canvas||!state.quest)return;
 const ctx=canvas.getContext("2d"), q=state.quest, accent=q.color, gold="#f4d592";
 let g=ctx.createLinearGradient(0,0,1080,1080);g.addColorStop(0,"#07182d");g.addColorStop(.5,"#123553");g.addColorStop(1,"#07182d");ctx.fillStyle=g;ctx.fillRect(0,0,1080,1080);
 ctx.strokeStyle="#ffffff10";ctx.lineWidth=2;for(let p=-1080;p<1080;p+=86){ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p+1080,1080);ctx.stroke()}
 ctx.strokeStyle=gold;ctx.lineWidth=4;ctx.strokeRect(28,28,1024,1024);ctx.strokeStyle="#67d8ff66";ctx.lineWidth=1;ctx.strokeRect(42,42,996,996);
 for(const [x,y,dx,dy] of [[28,28,1,1],[1052,28,-1,1],[28,1052,1,-1],[1052,1052,-1,-1]]){ctx.beginPath();ctx.moveTo(x,y+dy*90);ctx.lineTo(x,y);ctx.lineTo(x+dx*90,y);ctx.strokeStyle=accent;ctx.lineWidth=10;ctx.stroke()}
 rounded(ctx,332,65,416,150,15,"#fff");if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,350,76,380,128);
 ctx.textAlign="center";ctx.textBaseline="middle";
 const txt=(s,y,size,col,weight="600",max=950)=>{ctx.fillStyle=col;ctx.font=weight+" "+size+"px Arial, sans-serif";while(ctx.measureText(s).width>max&&size>20){size--;ctx.font=weight+" "+size+"px Arial, sans-serif"}ctx.fillText(s,540,y)};
 txt("RELIQUEST 2026",262,56,"#eaf8ff","900");
 txt("CHAPTER CHALLENGE COMPLETION BADGE",306,24,gold,"700");
 const pts=[[540,330],[674,390],[674,525],[540,597],[406,525],[406,390]];
 polygon(ctx,pts,"#0a2037",gold,6);polygon(ctx,[[540,346],[660,400],[660,517],[540,579],[420,517],[420,400]],null,accent,2);
 ctx.strokeStyle=accent;ctx.lineWidth=8;ctx.beginPath();ctx.arc(540,457,62,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(510,457);ctx.lineTo(533,481);ctx.lineTo(573,434);ctx.strokeStyle=gold;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke();
 txt(q.badge,630,44,accent,"800",940);
 txt(state.name,708,66,"#ffffff","800",920);
 txt("5/5 Challenges Completed  •  "+state.score+"/500 XP",774,31,gold,"700");
 txt(state.date,825,27,"#c1d6e9","500");
 ctx.strokeStyle="#567693";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(140,870);ctx.lineTo(940,870);ctx.stroke();
 txt("SEC IEEE Reliability Society Student Branch Chapter",922,29,"#eef6ff","700");
 txt("Sri Sairam Engineering College",965,29,"#d0e3f4","600");
}
function downloadBadge(){const canvas=document.getElementById("badge");if(!canvas)return;drawBadge();canvas.toBlob(blob=>{if(!blob){document.getElementById("shareStatus").textContent="Could not generate your badge. Please try again.";return}const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="RELIQUEST-2026-"+state.name.replace(/[^\p{L}\p{N}-]+/gu,"-").slice(0,60)+".png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);document.getElementById("shareStatus").textContent="Badge ready! Save the PNG and attach it to your LinkedIn post."},"image/png")}
homeBtn.onclick=()=>{if(state.index<5&&state.quest&&state.chosen!==null&&!confirm("Leave the current quest? Your progress will be lost."))return;home()};
home();

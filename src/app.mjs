import {exampleSlots,emptyState,transition,emitPreview} from "./booking-model.mjs";
import {journey} from "./content.mjs";
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const safe=(s)=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const viewer=$("#viewer");
let opener;
function closeViewer(){viewer.close();opener?.focus({preventScroll:true});}
if(viewer){
  $(".dialog-close").onclick=closeViewer;
  viewer.addEventListener("close",()=>opener?.focus({preventScroll:true}));
  viewer.addEventListener("click",e=>{if(e.target===viewer && !viewer.matches(":hover")) closeViewer()});
}
for(const gallery of $$(".gallery")){
  const rail=$(".rail",gallery), cards=$$(".tile",rail);
  const prev=$(".prev",gallery), next=$(".next",gallery), counter=$(".counter",gallery);
  let active=0;
  function go(index){active=Math.max(0,Math.min(index,cards.length-1));rail.scrollTo({left:cards[active].offsetLeft-rail.offsetLeft,behavior:"instant"});update();}
  function update(){
    cards.forEach((c,i)=>c.classList.toggle("active",i===active));
    counter.textContent=(active+1)+" / "+cards.length;prev.disabled=active===0;next.disabled=active===cards.length-1;
  }
  prev.onclick=()=>go(active-1); next.onclick=()=>go(active+1);
  rail.addEventListener("scroll",()=>{const start=rail.getBoundingClientRect().left;
    if(rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2 && active>=cards.length-3){update();return}
    active=cards.reduce((best,c,i)=>Math.abs(c.getBoundingClientRect().left-start)<Math.abs(cards[best].getBoundingClientRect().left-start)?i:best,0);update();
  },{passive:true});
  cards.forEach((card,i)=>{
    card.onkeydown=e=>{if(["ArrowRight","ArrowLeft"].includes(e.key)){e.preventDefault();go(i+(e.key==="ArrowRight"?1:-1));cards[active].focus({preventScroll:true});}};
    card.onclick=()=>{opener=card;active=i;update();$("#viewer-content").innerHTML='<div class="sub-label">Proof gallery preview</div><h2 id="viewer-title">'+safe(card.dataset.title)+'</h2><div class="tile-art"><i></i><i></i></div><p>'+safe(gallery.dataset.context)+'</p><small>Placeholder · No customer record or outcome is displayed.</small>';viewer.showModal();emitPreview("partner_proof_opened",card.dataset.id);};
  }); update();
}
const burger=$(".burger"),sticky=$(".sticky");
let heroVisible=true, bookingVisible=false;
function stickyUpdate(){if(sticky)sticky.hidden=heroVisible||bookingVisible||viewer?.open||$("#menu")?.classList.contains("open")||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);}
if(burger){burger.onclick=()=>{const open=$("#menu").classList.toggle("open");burger.setAttribute("aria-expanded",String(open));burger.setAttribute("aria-label",open?"Close navigation":"Open navigation");stickyUpdate();};
  $$("#menu a").forEach(a=>a.onclick=()=>{if($("#menu").classList.contains("open"))burger.click()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#menu").classList.contains("open")){burger.click();burger.focus()}});
  for(const [id,set] of [["#hero-actions",v=>heroVisible=v],["#book",v=>bookingVisible=v]])new IntersectionObserver(([entry])=>{set(entry.isIntersecting || (id==="#hero-actions" && entry.boundingClientRect.top>0));stickyUpdate()}).observe($(id));
  new MutationObserver(stickyUpdate).observe(viewer,{attributes:true,attributeFilter:["open"]});
  document.addEventListener("focusin",stickyUpdate);document.addEventListener("focusout",()=>setTimeout(stickyUpdate));
  $$('a[href="#book"]').forEach(a=>a.addEventListener("click",()=>{emitPreview("partner_cta_clicked",a.closest("section")?.id||"navigation");setTimeout(()=>$(".booking")?.focus({preventScroll:true}),30)}));
}
if($("#playDemo")){
  let step=0,timer;
  const play=$("#playDemo"),next=$("#nextDemo");
  function stop(){clearInterval(timer);timer=null}
  function paint(){const [title,stage,detail]=journey[step];$(".step-count").textContent="Step "+(step+1)+" of "+journey.length+" · "+stage;$("#step-title").textContent=title;$("#step-body").textContent=detail;$(".steps").innerHTML=journey.map((_,i)=>'<span class="'+(i===step?"current":"")+'"></span>').join("");next.disabled=step===journey.length-1;play.textContent=timer?"Pause":next.disabled?"Replay":"Play walkthrough";}
  function advance(){step=Math.min(step+1,journey.length-1);if(step===journey.length-1)stop();paint()}
  play.onclick=()=>{if(timer)stop();else {if(step===journey.length-1)step=0;timer=setInterval(advance,4800)}paint()};next.onclick=()=>{stop();advance()};document.addEventListener("visibilitychange",()=>{if(document.hidden){stop();paint()}});paint();
}
const root=$(".booking");
if(root){
  const storageKey="evolve-partner-preview-v1";
  let state=emptyState();try{state=JSON.parse(sessionStorage.getItem(storageKey))||state}catch{}
  let slots=exampleSlots(), selected, operation="book", key, zone=state.record?.zone||Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";
  const fields={name:"",email:"",phone:"",permission:false};
  const status=()=>$(".status",root);
  function event(name){emitPreview(name,root.dataset.entry)}
  function focusTitle(){const el=$("h3",root);el.tabIndex=-1;el.focus({preventScroll:true})}
  function layout(title,body){root.innerHTML='<span class="badge">Booking preview · Simulation</span><h3>'+title+'</h3>'+body+'<p class="status error" role="status"></p>';}
  function time(slot){return new Intl.DateTimeFormat(undefined,{timeZone:zone,weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}).format(new Date(slot))}
  function persist(action){state=transition(state,action,slots);try{sessionStorage.setItem(storageKey,JSON.stringify(state))}catch{}}
  function choose(){selected=null;key=crypto.randomUUID();event("partner_calendar_viewed");
    const zones=[...new Set([zone,"UTC",...(Intl.supportedValuesOf?.("timeZone")||["America/New_York","America/Los_Angeles","Europe/London","Asia/Kolkata"])])];
    layout(operation==="reschedule"?"Choose a new example time":"Choose an example time",'<p>'+root.dataset.duration+' minutes with '+safe(root.dataset.consultant)+'. Try the flow with sample details. No appointment or message will be created.</p><label>Time zone<select id="zone">'+zones.map(z=>'<option '+(z===zone?"selected":"")+'>'+safe(z)+'</option>').join("")+'</select></label><div class="slots"></div><button class="link" id="callback">'+(operation==="reschedule"?"Keep current time":"Try the callback option")+'</button>');
    function times(){const list=$(".slots",root);list.innerHTML="";slots.filter(s=>s!==state.record?.slot && Date.parse(s)>Date.now()).forEach(slot=>{const b=document.createElement("button");b.textContent=time(slot);b.onclick=()=>{selected=slot;event("partner_slot_selected");if(operation==="reschedule")reviewChange();else contact();focusTitle()};list.append(b);});}
    $("#zone").onchange=e=>{zone=e.target.value;times()}; $("#callback").onclick=()=>{if(operation==="reschedule")receipt();else{operation="callback";contact()}focusTitle()};times();
  }
  function contact(){
    layout(operation==="callback"?"Try a callback request":"Add sample contact details",'<p>'+(selected?safe(time(selected))+" · ":"")+'Use fictional details. They stay in this page.</p><form><label>Full name<input name="name" required maxlength="100" autocomplete="off"></label><label>Email<input name="email" type="email" required maxlength="254" autocomplete="off"></label><label>Callback number with country code<input name="phone" type="tel" required maxlength="30" autocomplete="off" placeholder="+1 202 555 0148"></label><label class="consent"><input name="permission" type="checkbox" required>Simulate permission to contact me about this request.</label><div class="actions"><button class="button" type="submit">'+(operation==="callback"?"Preview callback request":"Preview confirmation")+'</button><button class="link" type="button" id="back">Back</button></div></form>');
    const form=$("form",root);
    for(const n of ["name","email","phone"])form.elements[n].value=fields[n];
    form.elements.permission.checked=fields.permission;
    function remember(){for(const n of ["name","email","phone"])fields[n]=form.elements[n].value;fields.permission=form.elements.permission.checked;}
    $("#back").onclick=()=>{remember();operation="book";choose();focusTitle()};
    form.onsubmit=e=>{e.preventDefault();remember();if(!fields.name.trim()||!/^\+[1-9]\d{6,14}$/.test(fields.phone.replace(/[\s().-]/g,""))){status().textContent="Enter a name and an international callback number starting with + and its country code.";return}
      commit();};
  }
  function commit(){try{if(operation==="book")event("partner_booking_submitted");persist({type:operation,key:key||crypto.randomUUID(),slot:selected,zone});receipt();focusTitle()}catch(e){status().textContent=e.message;event("partner_booking_failed")}}
  function reviewChange(){layout("Review your new example time",'<p>'+safe(time(selected))+'</p><div class="actions"><button id="save" class="button">Save example time</button><button class="link" id="back">Back</button></div>');$("#save").onclick=commit;$("#back").onclick=choose}
  function receipt(){const r=state.record;
    if(!r){layout("No sample request yet",'<button class="button" id="restart">View example times</button>');$("#restart").onclick=choose;return;}
    const booked=r.status==="booked",callback=r.status==="callback";
    layout(booked?"Sample appointment confirmed":callback?"Sample callback recorded":"Sample appointment canceled",'<p>'+(booked?safe(time(r.slot))+' · '+safe(r.zone)+'<br>Example phone consultation with '+safe(root.dataset.consultant)+'.':callback?'In the live flow, this would be a callback request. No time has been reserved.':'The example time has been released.')+'</p><p>No real appointment, email, text, or call was created.</p><div class="actions"><button id="restart" class="secondary">'+(booked?"Change time":"View example times")+'</button>'+(booked?'<button id="cancel" class="link">Cancel example appointment</button>':'')+'</div>'+(booked?'<details><summary>Optional goals for the call</summary><label>Service interest<select><option>Help me decide</option><option>Credit repair</option><option>Personal funding</option><option>Business funding</option><option>A combination</option></select></label><label>A question for Alec<textarea maxlength="500"></textarea></label><small>Practice notes stay on this screen.</small></details>':''));
    $("#restart").onclick=()=>{operation=booked?"reschedule":"book";choose();focusTitle()};
    if(booked)$("#cancel").onclick=()=>{operation="cancel";key=crypto.randomUUID();commit()};
  }
  if(root.dataset.entry==="apply" && state.record?.status!=="booked"){operation="callback";key=crypto.randomUUID();contact()}
  else if(state.record||root.dataset.entry==="confirmation")receipt();else choose();
}
import {exampleSlots,emptyState,transition,emitPreview} from "./booking-model.mjs";
import {journey} from "./content.mjs";
import {animateGlass} from "./hero-motion.mjs";
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const safe=(s)=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const viewer=$("#viewer");
animateGlass($$(".sculpture"), "picture", $(".sculpture-toggle"), "sculpture motion");
animateGlass($$(".kit-piece"), ".kit-art", $(".kit-motion-toggle"), "What You Get graphics");
let opener;
function closeViewer(){viewer.close();opener?.focus({preventScroll:true});}
if(viewer){
  $(".dialog-close").onclick=closeViewer;
  viewer.addEventListener("close",()=>opener?.focus({preventScroll:true}));
  viewer.addEventListener("click",e=>{if(e.target===viewer && !viewer.matches(":hover")) closeViewer()});
}
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const dwellMs = 5000;

function enableCarousel(gallery) {
  const rail = $(".rail", gallery);
  const cards = $$(".tile", rail);
  const count = cards.length;
  if (count < 2) return;
  const counter = $(".counter", gallery);
  const rotation = $(".rotation", gallery);
  const title = $("h3", gallery).textContent;
  // Copies fill the viewport through the wrap. Originals remain the keyboard sequence.
  const copies = cards.slice(0, 3).map(card => {
    const copy = card.cloneNode(true);
    copy.tabIndex = -1;
    copy.setAttribute("aria-hidden", "true");
    rail.append(copy);
    return copy;
  });
  const slides = [...cards, ...copies];
  let index = 0;
  let paused = reducedMotion.matches;
  let visible = false;
  let hovered = false;
  let focused = false;
  let touching = false;
  let timer, settleTimer;

  function schedule() {
    clearTimeout(timer);
    if (visible && !paused && !hovered && !focused && !touching && !document.hidden && !viewer.open) {
      timer = setTimeout(() => move(index + 1), dwellMs);
    }
  }
  function showIndex(next) {
    index = (next + count) % count;
    counter.textContent = (index + 1) + " / " + count;
    slides.forEach((slide, position) => slide.classList.toggle("active", position % count === index));
  }
  function offset(position) {
    return slides[position].offsetLeft - slides[0].offsetLeft;
  }
  function scrollToSlide(position, animated) {
    rail.scrollTo({ left: offset(position), behavior: animated && !reducedMotion.matches ? "smooth" : "instant" });
  }
  function move(target) {
    // Start the backwards wrap at the visually identical copy, one card beyond the last.
    if (target < 0) scrollToSlide(count, false);
    const position = target < 0 ? count - 1 : target;
    showIndex(position);
    scrollToSlide(position, true);
    schedule();
  }
  function settle() {
    const step = offset(1);
    if (!step) return;
    const nearest = Math.min(slides.length - 1, Math.max(0, Math.round(rail.scrollLeft / step)));
    showIndex(nearest);
    if (nearest >= count) scrollToSlide(index, false);
    schedule();
  }
  rail.addEventListener("scroll", () => {
    clearTimeout(timer);
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 130);
  }, { passive: true });
  function paintRotation() {
    const action = paused ? "Play" : "Pause";
    rotation.setAttribute("aria-label", action + " " + title + " autoplay");
    rotation.title = action + " autoplay";
    rotation.classList.toggle("is-paused", paused);
    schedule();
  }
  rotation.onclick = () => {
    paused = !paused;
    // An explicit Play should work even while the pointer or focus is on the button.
    if (!paused) { hovered = false; focused = false; }
    paintRotation();
  };
  $(".prev", gallery).onclick = () => move(index - 1);
  $(".next", gallery).onclick = () => move(index + 1);

  gallery.addEventListener("pointerenter", event => { hovered = event.pointerType === "mouse"; schedule(); });
  gallery.addEventListener("pointerleave", () => { hovered = false; schedule(); });
  gallery.addEventListener("focusin", () => { focused = true; schedule(); });
  gallery.addEventListener("focusout", event => { focused = gallery.contains(event.relatedTarget); schedule(); });
  rail.addEventListener("touchstart", () => { touching = true; schedule(); }, { passive: true });
  for (const type of ["touchend", "touchcancel"]) {
    rail.addEventListener(type, () => { touching = false; schedule(); }, { passive: true });
  }
  reducedMotion.addEventListener("change", event => {
    if (event.matches) paused = true;
    paintRotation();
  });
  document.addEventListener("visibilitychange", schedule);
  new MutationObserver(schedule).observe(viewer, { attributes: true, attributeFilter: ["open"] });
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.45;
    schedule();
  }, { threshold: 0.45 }).observe(rail);

  slides.forEach((slide, position) => {
    const original = cards[position % count];
    slide.onclick = () => {
      // Align copied tiles with their original before opening so focus returns to a visible card.
      if (position >= count) scrollToSlide(position % count, false);
      opener = original;
      $("#viewer-content").innerHTML = '<div class="sub-label">Proof gallery preview</div><h2 id="viewer-title">' + safe(original.dataset.title) + '</h2><div class="tile-art"><i></i><i></i></div><p>' + safe(gallery.dataset.context) + '</p><small>Placeholder · No customer record or outcome is displayed.</small>';
      viewer.showModal();
      emitPreview("partner_proof_opened", original.dataset.id);
    };
  });
  rail.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const position = cards.indexOf(event.target.closest(".tile"));
    if (position < 0) return;
    event.preventDefault();
    move(position + (event.key === "ArrowRight" ? 1 : -1));
    cards[index].focus({ preventScroll: true });
  });
  showIndex(0);
  paintRotation();
}
$$(".gallery").forEach(enableCarousel);
const burger=$(".burger"),sticky=$(".sticky");
let heroVisible=true, bookingVisible=false;
const visibleActions = new Set();
function stickyUpdate(){if(sticky)sticky.hidden=heroVisible||bookingVisible||visibleActions.size>0||viewer?.open||$("#menu")?.classList.contains("open")||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);}
if(burger){burger.onclick=()=>{const open=$("#menu").classList.toggle("open");burger.setAttribute("aria-expanded",String(open));burger.setAttribute("aria-label",open?"Close navigation":"Open navigation");stickyUpdate();};
  $$("#menu a").forEach(a=>a.onclick=()=>{if($("#menu").classList.contains("open"))burger.click()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#menu").classList.contains("open")){burger.click();burger.focus()}});
  for(const [id,set] of [["#hero-actions",v=>heroVisible=v],["#book",v=>bookingVisible=v]])new IntersectionObserver(([entry])=>{set(entry.isIntersecting || (id==="#hero-actions" && entry.boundingClientRect.top>0));stickyUpdate()}).observe($(id));
  const inlineActions = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleActions.add(entry.target);
      else visibleActions.delete(entry.target);
    }
    stickyUpdate();
  });
  $$('main .button[href="#book"], #how, #workflow').forEach(element => inlineActions.observe(element));
  new MutationObserver(stickyUpdate).observe(viewer,{attributes:true,attributeFilter:["open"]});
  document.addEventListener("focusin",stickyUpdate);document.addEventListener("focusout",()=>setTimeout(stickyUpdate));
  $$('a[href="#book"]').forEach(a=>a.addEventListener("click",()=>{emitPreview("partner_cta_clicked",a.closest("section")?.id||"navigation");setTimeout(()=>$(".booking")?.focus({preventScroll:true}),30)}));
}
const workflow = $("#workflow");
if (workflow) {
  const next = $("#nextDemo", workflow);
  const alternate = $("#alternateDemo", workflow);
  const previous = $("#previousDemo", workflow);
  const play = $("#playDemo", workflow);
  let step = 0;
  let timer;
  let issue, time, declined;

  function stopWalkthrough() {
    clearTimeout(timer);
    timer = undefined;
    play.textContent = "Play walkthrough";
  }
  function personalize(text) {
    return text.replaceAll("{issue}", issue).replaceAll("{time}", time);
  }
  function showScene() {
    const record = journey[step];
    const scene = step === journey.length - 1 && declined ? record.declined : record;
    $("#story-stage", workflow).textContent = (step + 1) + " of " + journey.length + " · " + record.stage;
    $("#step-title", workflow).textContent = scene.title;
    $("#step-body", workflow).textContent = personalize(scene.story);
    $("#system-action", workflow).textContent = personalize(scene.system);
    $("#owner-action", workflow).textContent = personalize(scene.owner);
    $("#story-progress", workflow).innerHTML = journey.map((_, i) => i <= step ? '<i class="complete"></i>' : '<i></i>').join("");
    $("#story-example", workflow).hidden = step !== 2;
    next.textContent = record.choices[0];
    alternate.hidden = record.choices.length === 1;
    alternate.textContent = record.choices[1] || "";
    previous.disabled = step === 0;
    play.hidden = step === journey.length - 2 || step === journey.length - 1;
  }
  function choose(index) {
    if (step === journey.length - 1) {
      step = 0;
      issue = time = declined = undefined;
    } else {
      if (step === 1) issue = index === 0 ? "an unfamiliar account" : "an unexpected balance";
      if (step === 2) time = journey[step].choices[index];
      if (step === 4) declined = index === 1;
      step++;
    }
    showScene();
  }
  function autoplay() {
    play.textContent = "Pause walkthrough";
    timer = setTimeout(() => {
      const playHadFocus = document.activeElement === play;
      choose(0);
      // Stop at the permission question so the visitor makes this decision.
      if (step < journey.length - 2) autoplay();
      else {
        stopWalkthrough();
        if (playHadFocus) next.focus({preventScroll:true});
      }
    }, 6500);
  }
  function answer(index) {
    stopWalkthrough();
    choose(index);
    // The secondary choice is absent in some scenes. Keep focus in the scenario.
    if (index === 1 && alternate.hidden) next.focus({preventScroll:true});
  }
  next.onclick = () => answer(0);
  alternate.onclick = () => answer(1);
  previous.onclick = () => { stopWalkthrough(); step--; showScene(); if (previous.disabled) next.focus({preventScroll:true}); };
  play.onclick = () => timer ? stopWalkthrough() : autoplay();
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopWalkthrough(); });
  showScene();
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

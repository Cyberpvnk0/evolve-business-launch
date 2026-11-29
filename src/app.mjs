import {exampleSlots,emptyState,transition,emitPreview} from "./booking-model.mjs";
import {animateGlass} from "./hero-motion.mjs";
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const safe=(s)=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const viewer=$("#viewer");
animateGlass($$(".sculpture"), "picture");
animateGlass($$(".kit-piece"), ".kit-art");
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
if (workflow?.querySelector(".funnel-scene")) {
  const scenes = ["landing", "calendar", "sale", "fulfillment"].map(name =>
    workflow.querySelector('[data-demo-scene="' + name + '"]')
  );
  const steps = $$("#demo-progress li", workflow);
  const next = $("#nextDemo", workflow);
  const previous = $("#previousDemo", workflow);
  const dates = $("#demo-dates", workflow);
  const times = $("#demo-times", workflow);
  const summary = $("#demo-calendar-label", workflow);
  const booking = $("#demo-booking", workflow);
  const status = $("#demo-status", workflow);
  const lead = $("#demo-lead", workflow);
  const nextLabels = [next.textContent.trim(), "Confirm sample appointment", "Close sample sale", "Start next lead"];
  const stageNames = ["Landing page", "Pick an appointment", "Sales call", "Evolve fulfillment"];

  // Fixed example dates are independent of live calendar inventory and visitor timezone.
  const days = [
    { short: "Mon", date: "Dec 7", full: "Monday, December 7", times: ["10:00 AM", "1:00 PM", "3:30 PM"] },
    { short: "Tue", date: "Dec 8", full: "Tuesday, December 8", times: ["9:30 AM", "12:30 PM", "4:00 PM"] },
    { short: "Wed", date: "Dec 9", full: "Wednesday, December 9", times: ["11:00 AM", "2:00 PM", "4:30 PM"] }
  ];
  let step = 0;
  let leadNumber = 1;
  let selectedDay = null;
  let selectedTime = null;
  let bookedSlot = "";

  function markSelected(button, selected) {
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("selected", selected);
  }
  function slotDescription() {
    return days[selectedDay].full + " at " + selectedTime + " Eastern";
  }
  function refreshSelection() {
    [...dates.children].forEach((button, i) => markSelected(button, i === selectedDay));
    [...times.children].forEach(button => markSelected(button, button.textContent === selectedTime));
    if (selectedDay === null) summary.textContent = "Choose a sample date to see times.";
    else if (selectedTime === null) summary.textContent = "Pick a time for " + days[selectedDay].full + ". All times Eastern.";
    else summary.textContent = slotDescription();
    next.disabled = step === 1 && selectedTime === null;
  }
  function drawTimes() {
    times.replaceChildren();
    if (selectedDay === null) return;
    for (const time of days[selectedDay].times) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "demo-time";
      button.textContent = time;
      button.onclick = () => {
        selectedTime = time;
        refreshSelection();
      };
      times.append(button);
    }
  }
  days.forEach((day, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "demo-date";
    button.setAttribute("aria-label", day.full);
    const weekday = document.createElement("span");
    weekday.className = "demo-day";
    weekday.textContent = day.short;
    const date = document.createElement("span");
    date.className = "demo-date-label";
    date.textContent = day.date;
    button.append(weekday, date);
    button.onclick = () => {
      if (selectedDay !== index) {
        selectedDay = index;
        selectedTime = null;
        drawTimes();
      }
      refreshSelection();
    };
    dates.append(button);
  });

  function showScene(moveFocus) {
    scenes.forEach((scene, index) => { scene.hidden = index !== step; });
    steps.forEach((item, index) => {
      item.classList.toggle("active", index === step);
      item.classList.toggle("complete", index < step);
      if (index === step) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
    lead.textContent = "Sample lead " + String(leadNumber).padStart(2, "0");
    booking.textContent = bookedSlot;
    next.textContent = nextLabels[step];
    previous.disabled = step === 0 || step === scenes.length - 1;
    previous.hidden = previous.disabled;
    refreshSelection();
    status.textContent = lead.textContent + ". Step " + (step + 1) + " of " + scenes.length + ". " + stageNames[step] + ".";
    if (moveFocus) {
      const heading = scenes[step].querySelector("h2, h3, h4") || scenes[step];
      heading.tabIndex = -1;
      heading.focus();
    }
  }

  previous.onclick = () => {
    if (step !== 1 && step !== 2) return;
    step--;
    bookedSlot = "";
    showScene(true);
  };
  next.onclick = () => {
    if (step === 1) {
      if (selectedDay === null || selectedTime === null) return;
      bookedSlot = slotDescription();
    }
    if (step === scenes.length - 1) {
      leadNumber++;
      selectedDay = null;
      selectedTime = null;
      bookedSlot = "";
      drawTimes();
      step = 0;
    } else step++;
    showScene(true);
  };
  showScene(false);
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
    layout(operation==="reschedule"?"Choose a new example time":"Choose an example time",'<p>'+root.dataset.duration+' minutes with '+safe(root.dataset.consultant)+' to discuss starting your own credit repair and funding business. Try the flow with sample details. No appointment or message will be created.</p><label>Time zone<select id="zone">'+zones.map(z=>'<option '+(z===zone?"selected":"")+'>'+safe(z)+'</option>').join("")+'</select></label><div class="slots"></div><button class="link" id="callback">'+(operation==="reschedule"?"Keep current time":"Try the callback option")+'</button>');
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

// Preview records contain no names, contact details, answers, or messaging credentials.
export function exampleSlots(now = Date.now()) {
  const base = new Date(now);
  base.setUTCDate(base.getUTCDate()+1);
  base.setUTCHours(15,0,0,0);
  return [0,3,24,27,48,51].map(hours => new Date(+base + hours*3600000).toISOString());
}
export const emptyState = () => ({ record:null, requests:{} });
export function transition(state, action, available, now = Date.now()) {
  const previous = state.requests[action.key];
  if (previous) return state;
  if (action.failure === "provider") throw Error("The example calendar is unavailable. Try again.");
  const booking = ["book","reschedule"].includes(action.type);
  if (booking && (!available.includes(action.slot) || Date.parse(action.slot) <= now))
    throw Error("That time is no longer available. Choose another example time.");
  if (action.type === "book" && state.record?.status === "booked")
    throw Error("Use Change time to update the current sample appointment.");
  if (["reschedule","cancel"].includes(action.type) && state.record?.status !== "booked")
    throw Error("There is no active sample appointment to change.");
  if (!["book","reschedule","cancel","callback"].includes(action.type)) throw Error("Unknown action.");
  const status = booking ? "booked" : action.type === "cancel" ? "canceled" : "callback";
  const record = {status,slot:booking?action.slot:null,zone:action.zone,ref:action.type==="reschedule" || action.type==="cancel"?state.record.ref:action.key};
  return {record,requests:{...state.requests,[action.key]:true}};
}
export function emitPreview(event,placement) {
  // Local event boundary only. Confirmation analytics must be owned by a verified provider event.
  document.dispatchEvent(new CustomEvent("partner:preview",{detail:{event,placement,mode:"mock"}}));
}
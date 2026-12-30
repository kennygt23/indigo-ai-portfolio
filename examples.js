'use strict';
// Independent teaching examples. All state is in memory and local to a scenario.
function lead(events) {
  const seen = new Set(), pending = new Set();
  let replies = 0, saved = 0;
  for (const {id, online = true, retry = false} of events) {
    if (retry) {
      if (online && pending.delete(id)) saved++;
    } else if (!seen.has(id)) {
      seen.add(id);
      replies++;
      if (online) saved++;
      else pending.add(id);
    }
  }
  return {replies, saved, pending: pending.size};
}
function calls(reports) {
  const notes = new Set(), alerts = new Set(), review = new Set();
  for (const report of reports) {
    if (notes.has(report.id)) continue;
    if (!report.matched) { review.add(report.id); continue; }
    review.delete(report.id);
    notes.add(report.id);
    if (report.requestsVisit) alerts.add(report.id);
  }
  return {notes: notes.size, alerts: alerts.size, review: review.size};
}
function columns(headers) {
  const names = new Map([['cell','Phone'], ['mobile','Phone'], ['email address','Email'], ['email','Email']]);
  const fields = headers.map(h => names.get(h.trim().toLowerCase()));
  // Two input columns claiming one destination both need review.
  return fields.map(f => f && fields.filter(x => x === f).length === 1 ? f : 'Review');
}
function assignment(actions) {
  let owner = '', state = 'Open', denied = 0;
  for (const [who, action] of actions) {
    if (!owner && action === 'claim' && who) { owner = who; state = 'Active'; }
    else if (owner && owner === who && state === 'Active' && action === 'finish') state = 'Done';
    else if (owner && owner === who && state === 'Active' && action === 'timeout') state = 'Escalate';
    else denied++;
  }
  return {owner, state, denied};
}
function report(rows) {
  const latest = new Map(rows.map(r => [r.post,r]));
  const result = {complete:0, reactions:0, comments:0, missing:0};
  for (const {reactions,comments} of latest.values()) {
    if (![reactions,comments].every(v => Number.isSafeInteger(v) && v>=0)) {
      result.missing++;
      continue;
    }
    result.complete++;
    result.reactions+=reactions;
    result.comments+=comments;
  }
  return result;
}
function plan(shots, fps = 24) {
  if (!Number.isInteger(fps) || fps <= 0) throw new RangeError('Invalid frame rate');
  let frames=0, review=0;
  for (const {seconds,reference} of shots) {
    if (!Number.isFinite(seconds) || seconds <= 0) throw new RangeError('Invalid duration');
    frames += Math.round(seconds*fps);
    if (!reference?.trim()) review++;
  }
  return {frames, review};
}
if (typeof module !== 'undefined') module.exports = {lead,calls,columns,assignment,report,plan};

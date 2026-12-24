// One moving thing at a time. Stories and rotating reviews register here;
// only the one nearest the middle of the screen gets the turn, and only while
// it is well in view and wants to move. A member the visitor starts by hand
// (`prefer`) keeps the turn until it is done or scrolled away.
const members = new Set();
let holder = null;
let preferred = null;
let frame = 0;

function inView(member) {
  const box = member.element.getBoundingClientRect();
  const seen = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
  return seen >= Math.min(box.height, innerHeight) * 0.5;
}
function distance(member) {
  const box = member.element.getBoundingClientRect();
  return Math.abs((box.top + box.bottom) / 2 - innerHeight / 2);
}
export function settle() {
  frame = 0;
  const ready = document.hidden
    ? []
    : [...members].filter((member) => inView(member) && member.wants());
  if (!ready.includes(preferred)) preferred = null;
  const next =
    preferred || ready.sort((a, b) => distance(a) - distance(b))[0] || null;
  if (next === holder) return;
  const previous = holder;
  holder = next;
  previous?.onTurn(false);
  next?.onTurn(true);
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(settle);
}
export function prefer(member) {
  preferred = member;
  settle();
}
// member: { element, wants(): boolean, onTurn(hasTurn) }
export function register(member) {
  if (!members.size) {
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", settle);
  }
  members.add(member);
  schedule();
  return () => {
    members.delete(member);
    if (holder === member) holder = null;
    if (preferred === member) preferred = null;
    if (!members.size) {
      cancelAnimationFrame(frame);
      frame = 0;
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", settle);
    }
  };
}

// Long work is cut into short pieces, so scrolling and tapping never have to wait for it.
const ch = new MessageChannel(), q = []; ch.port1.onmessage = () => q.shift()?.();
export const breathe = () => (globalThis.scheduler?.yield ? scheduler.yield() : new Promise((r) => { q.push(r); ch.port2.postMessage(0); }));
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export function pacer(ms = 6) { let t = performance.now(); return async () => { if (performance.now() - t > ms) { await breathe(); t = performance.now(); } }; }

// Unpacks the 3D model away from the page's own thread.
import { unpack } from './unpack.js';
onmessage = async ({ data }) => { try { await unpack(data, (m, own) => postMessage(m, own || [])); } catch (e) { postMessage({ err: String(e?.message || e) }); } };

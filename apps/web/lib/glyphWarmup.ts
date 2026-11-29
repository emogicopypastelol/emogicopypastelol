/**
 * Off-main-thread warm-up for native color-emoji glyphs.
 *
 * Why: the first time Chrome lays out a color-emoji glyph it computes the glyph's metrics, which
 * for COLR fonts (Windows' Segoe UI Emoji above all) costs 1.5–5 ms per distinct glyph. The
 * homepage's first category alone is 168 distinct glyphs, so the first layout was one 350 ms+
 * main-thread task (several seconds of Total Blocking Time on slower Windows machines).
 *
 * That glyph cache is shared by the whole renderer process, and `OffscreenCanvas.measureText` in a
 * Worker fills it. So a Worker measures each glyph first, and the page only lays out a glyph once
 * it's warm (~0.1 ms instead of ~2 ms):
 *
 * - Server-rendered tiles: GLYPH_WARMUP_SCRIPT runs in <head> and hides native glyphs in every
 *   `[data-emoji-grid]` with a constructable stylesheet (no DOM node for React to hydrate). Once
 *   the HTML is parsed it warms them row by row and reveals each batch as it's ready. Tiles keep
 *   their size while empty, so nothing shifts.
 * - Client-rendered tiles: callers `await warmGlyphs(chars)` before rendering them.
 *
 * Browsers without Worker/OffscreenCanvas/adoptedStyleSheets skip all of this and render as before.
 */

/** Must match the font-family of `.emoji-char` in globals.css. */
const EMOJI_FONT = `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Segoe UI Symbol", sans-serif`;

/** Server-rendered glyphs hidden until warm; matches the `<span>` that EmojiGlyph renders. */
const GATED_GLYPH = "[data-emoji-grid]>.character-cell";

/**
 * Tile positions per gate step / glyphs per Worker message. Small batches keep the Worker from
 * holding the (shared) font cache for long and make each reveal a tiny layout; measured on the
 * homepage, 8 gave ~7 ms of blocking time vs ~67 ms at 24.
 */
const BATCH = 8;

/** Never keep glyphs hidden longer than this, even if the Worker is slow or stalls. */
const GATE_TIMEOUT_MS = 3000;

// Runs inside the Worker. The canvas only needs to exist; measuring fills the glyph cache.
const WORKER_SOURCE = `var c=null;try{c=new OffscreenCanvas(1,1).getContext("2d")}catch(e){}onmessage=function(e){var d=e.data;if(c){c.font=d.font;for(var i=0;i<d.chars.length;i++)c.measureText(d.chars[i])}postMessage(d.id)}`;

/** Inline <head> script (plain ES5: it runs before any bundle). */
export const GLYPH_WARMUP_SCRIPT = `(function(){
var d=document,w=window,worker,sheet;
try{
if(!w.Worker||!w.OffscreenCanvas||!("adoptedStyleSheets" in d))return;
worker=new Worker(URL.createObjectURL(new Blob([${JSON.stringify(WORKER_SOURCE)}],{type:"text/javascript"})));
sheet=new CSSStyleSheet();
}catch(e){return}
var font=${JSON.stringify(`32px ${EMOJI_FONT}`)},pending={},seq=0,dead=false;
function release(){dead=true;for(var k in pending)pending[k]();pending={}}
worker.onmessage=function(e){var cb=pending[e.data];delete pending[e.data];if(cb)cb()};
worker.onerror=release;
w.__warmGlyphs=function(chars){return new Promise(function(res){if(dead||!chars.length)return res();var id=++seq;pending[id]=res;worker.postMessage({id:id,font:font,chars:chars})})};
var open=false;
function gate(n){sheet.replaceSync(${JSON.stringify(GATED_GLYPH)}+":nth-child(n+"+(n+1)+")>span{display:none}")}
function reveal(){if(open)return;open=true;d.adoptedStyleSheets=d.adoptedStyleSheets.filter(function(s){return s!==sheet})}
gate(0);
d.adoptedStyleSheets=d.adoptedStyleSheets.concat(sheet);
setTimeout(reveal,${GATE_TIMEOUT_MS});
function start(){
var grids=d.querySelectorAll("[data-emoji-grid]"),lists=[],max=0,n=0;
for(var i=0;i<grids.length;i++){var t=grids[i].querySelectorAll(":scope>.character-cell");lists.push(t);if(t.length>max)max=t.length}
(function next(){
if(open)return;
if(n>=max)return reveal();
var end=Math.min(n+${BATCH},max),chars=[];
for(var j=n;j<end;j++)for(var g=0;g<lists.length;g++){var tile=lists[g][j],glyph=tile&&tile.firstElementChild;if(glyph&&glyph.tagName==="SPAN")chars.push(glyph.textContent)}
w.__warmGlyphs(chars).then(function(){n=end;if(!open){gate(n);next()}});
})();
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
})();`;

declare global {
  interface Window {
    __warmGlyphs?: (chars: string[]) => Promise<void>;
  }
}

/**
 * Resolves once `chars` are in the glyph cache, so laying them out is cheap. Resolves immediately
 * where the warm-up isn't supported. Sent in small batches, one at a time, so the Worker never
 * holds the font cache for long and other queued work can interleave.
 */
export async function warmGlyphs(chars: string[]): Promise<void> {
  const warm = typeof window === "undefined" ? undefined : window.__warmGlyphs;
  if (!warm) return;
  const unique = [...new Set(chars)];
  for (let i = 0; i < unique.length; i += BATCH) {
    await warm(unique.slice(i, i + BATCH));
  }
}

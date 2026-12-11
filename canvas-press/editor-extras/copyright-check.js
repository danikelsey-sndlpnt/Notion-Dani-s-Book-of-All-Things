/* ---- Copyright check: flags problems before printing a customer's chart ---- */
let crCtl = null, crLast = null;
const CR_SRC = { own: "They charted it themselves", etsy: "They bought it on Etsy (receipt and listing allows printing)", bought: "They bought it somewhere else (receipt and designer's OK)", unsure: "Not sure / didn't say" };
const CR_KIND = { logo: "Logo or mark", character: "Character", brand: "Brand", person: "Real person", text: "Words", designer: "Looks like a designer's canvas", other: "Other" };
function crPrompt() {
  const d = S.design;
  const colors = d.pal.map(c => { const dm = nearestDmc(c); return `DMC ${dm[0]} ${dm[1]}`; }).join(", ");
  const who = $("crWho").value.trim().replace(/"/g, "'");
  return `You help a needlepoint shop decide whether it may print a customer's chart on canvas. The shop will NOT print: copies or close imitations of another designer's canvas or chart; logos, team, college, school, sorority or fraternity marks; cartoon, film, TV, book or game characters; brand names, logos or products; celebrities or public figures; song lyrics or long quotes. Original designs, the customer's own photos (pets, houses), monograms and simple motifs are fine. Charts bought on Etsy or from a designer are fine only if the seller allows printing.
The attached image is the chart: ${d.w} x ${d.h} stitches, one square per stitch, light gray = bare canvas. Colors: ${colors}.
The customer says it came from: ${CR_SRC[$("crSrc").value]}.${who ? ` They named: "${who}".` : ""}
You cannot search the web. Judge only what you can see and what you know well. Name a specific designer only if you are confident; otherwise describe the style (for example "looks like a commercial hand-painted canvas design"). Common motifs (a strawberry, a monogram, a bow, a plain stripe) are not a problem by themselves.
Reply with ONLY a JSON object:
{"verdict": "clear" | "questions" | "stop",
 "summary": one or two plain sentences for the shop owner,
 "flags": [{"kind": "logo"|"character"|"brand"|"person"|"text"|"designer"|"other", "what": short description, "why": short reason}],
 "ask_customer": [short questions the shop should ask the customer, if any]}
"stop" = clearly a logo, character, brand or known copyrighted design. "questions" = something needs checking. "clear" = nothing stands out.`;
}
async function crRun() {
  if (!S.design || !aiSample) return;
  const out = $("crOut"), fl = $("crFlags");
  out.hidden = false; out.className = "status"; out.textContent = "Claude is looking at the design…"; fl.hidden = true; fl.textContent = "";
  let lim = null; try { lim = await aiSample.limits(); } catch (e) {}
  if (!lim || !lim.images) { out.className = "status err"; out.textContent = "Claude can't see pictures in this view, so it can't check the design. Open the app on claude.ai and try again."; return; }
  $("crGo").disabled = true; $("crStop").hidden = false; crCtl = new AbortController();
  try {
    const res = await aiSample.json(crPrompt(), { signal: crCtl.signal, cache: false, images: [await aiDesignImage()] });
    const v = res && ["clear", "questions", "stop"].includes(res.verdict) ? res.verdict : "questions";
    const flags = Array.isArray(res && res.flags) ? res.flags.filter(f => f && typeof f === "object").slice(0, 12) : [];
    const asks = Array.isArray(res && res.ask_customer) ? res.ask_customer.map(String).slice(0, 8) : [];
    crLast = { v, summary: String((res && res.summary) || ""), flags, asks };
    out.className = v === "clear" ? "status ok" : "status err";
    out.textContent = (v === "clear" ? "Nothing stands out. " : v === "stop" ? "Don't print this as it is. " : "Check before printing. ") + crLast.summary;
    const items = flags.map(f => { const li = document.createElement("li"); li.textContent = `${CR_KIND[f.kind] || "Other"}: ${String(f.what || "")}${f.why ? ` (${String(f.why)})` : ""}`; return li; });
    asks.forEach(q => { const li = document.createElement("li"); li.textContent = "Ask the customer: " + q; items.push(li); });
    if (items.length) { fl.append(...items); fl.hidden = false; }
  } catch (e) {
    const code = e && e.code;
    out.className = "status err";
    out.textContent = code === "cancelled" ? "Stopped." : code === "not_granted" ? "Claude wasn't allowed for this app. You can allow it from the app's Permissions menu." : code === "rate_limited" ? "Claude is busy or your usage limit was reached. Try again in a little while." : code === "prompt_too_large" ? "This design is too big to send. Crop it or select a smaller part first." : "Claude couldn't check it right now. Try again.";
  } finally { $("crGo").disabled = !aiSample; $("crStop").hidden = true; crCtl = null; }
}
async function crCopy() {
  if (!S.design) { toast("Open the customer's chart first."); return; }
  try {
    const b = await aiDesignImage();
    await navigator.clipboard.write([new ClipboardItem({ "image/png": b })]);
    toast("Picture copied. In Google Lens, paste it (Ctrl+V or ⌘V).", 5000);
  } catch (e) { toast("Copying a picture isn't allowed here. Use Save design picture, then upload it.", 6000); }
}
async function crSave() {
  if (!S.design) { toast("Open the customer's chart first."); return; }
  saveFile("copyright-check.png", await aiDesignImage());
}
async function crDecide(dec) {
  const d = S.design, lines = [];
  lines.push(`Copyright check, ${new Date().toLocaleString()}`);
  if (d) lines.push(`Design: ${d.w} x ${d.h} stitches on ${S.mesh} mesh`);
  lines.push(`Source (customer): ${CR_SRC[$("crSrc").value]}${$("crWho").value.trim() ? ` (${$("crWho").value.trim()})` : ""}`);
  if (crLast) {
    lines.push(`Claude: ${crLast.v === "clear" ? "nothing stands out" : crLast.v === "stop" ? "don't print as is" : "check first"}. ${crLast.summary}`);
    crLast.flags.forEach(f => lines.push(`  - ${CR_KIND[f.kind] || "Other"}: ${String(f.what || "")}${f.why ? ` (${String(f.why)})` : ""}`));
    crLast.asks.forEach(q => lines.push(`  - Ask: ${q}`));
  } else lines.push("Claude: not run");
  document.querySelectorAll(".crChk").forEach(c => lines.push(`[${c.checked ? "x" : " "}] ${c.dataset.t}`));
  if ($("crNotes").value.trim()) lines.push("Notes: " + $("crNotes").value.trim());
  lines.push("Decision: " + dec);
  const text = lines.join("\n");
  try { await navigator.clipboard.writeText(text); toast(`"${dec}" recorded and copied. Paste it into the order.`, 4000); }
  catch (e) { toast("Couldn't copy here. The record is shown below the buttons.", 5000); }
  $("crDecNote").textContent = text;
  $("crDecNote").style.whiteSpace = "pre-wrap";
}
$("crGo").onclick = crRun; $("crStop").onclick = () => crCtl && crCtl.abort();
$("crCopy").onclick = crCopy; $("crSave").onclick = crSave;
document.querySelectorAll("[data-crdec]").forEach(b => b.onclick = () => crDecide(b.dataset.crdec));
(window.claude && window.claude.use ? window.claude.use("sample") : Promise.resolve(null)).then(f => { $("crGo").disabled = !f; }).catch(() => { $("crGo").disabled = true; });


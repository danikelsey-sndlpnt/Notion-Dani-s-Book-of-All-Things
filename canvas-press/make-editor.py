# Builds editor/index.html: the same app with only the Design step, for making and editing stitch designs and
# saving them as .oxs or .stitchly (for StitchAlign and other stitch apps). Run after any change to index.html:
#   python3 make-editor.py
import pathlib

here = pathlib.Path(__file__).parent
s = (here / "index.html").read_text()


def rep(a, b):
    global s
    assert s.count(a) == 1, a
    s = s.replace(a, b)


rep("<title>Sookie's Canvas Press</title>", "<title>Sookie's Stitch Editor</title>")
rep("""<h1>Sookie's <span>Canvas Press</span>""", """<h1>Sookie's <span>Stitch Editor</span>""")
rep(
    """<p class="sub">Turn artwork into a stitch grid, scan your canvas once, and print straight onto its real threads. Everything stays in your browser.</p>""",
    """<p class="sub">Turn artwork or charts into stitch designs, edit them, and save them for StitchAlign as an OXS or Stitchly file. Everything stays in your browser.</p>""",
)
# Only the Design step: hide the step tabs and the scan-only views.
rep(
    """      <div class="sec" id="pane1">""",
    """      <style>.tabs, #pane2, #pane3, #vSnap, #vMap, #vPic { display: none !important; }</style>
      <div class="sec" id="pane1">
        <div class="group" style="border:2px solid var(--accent, #c2185b);border-radius:12px;padding:12px">
          <h3>Save for StitchAlign</h3>
          <p class="hint" style="margin:0 0 8px">Saves the design below, stitch for stitch with its DMC colors and mesh, ready to upload to StitchAlign. Bare canvas stays empty. <b>It downloads as a .zip</b> (claude.ai only lets pages save certain file types): double-click the zip in your Downloads folder and the .stitchly or .oxs file appears next to it.</p>
          <div class="row">
            <button class="btn primary" id="saStitchly">Save Stitchly file (.stitchly)</button>
            <button class="btn" id="saOxs">Save OXS file (.oxs)</button>
          </div>
          <div class="status" id="saInfo"></div>
        </div>""",
)
rep(
    """$("saveStitchly").onclick = saveStitchly; $("saveOxs").onclick = saveOxs;""",
    """$("saveStitchly").onclick = saveStitchly; $("saveOxs").onclick = saveOxs;
$("saStitchly").onclick = saveStitchly; $("saOxs").onclick = saveOxs;
setInterval(() => { const el = $("saInfo"), d = S.design; if (!el) return; el.textContent = d ? `Design: ${d.w} × ${d.h} stitches, ${new Set(Array.from(d.px).filter(v => v >= 0)).size} colors, ${(d.w / (S.mesh || 13)).toFixed(2)} × ${(d.h / (S.mesh || 13)).toFixed(2)} in on ${S.mesh || 13} mesh.` : "Make or open a design first."; }, 1000);""",
)
# Editor-only extras (added to the live Editor by another session): the copyright check panel and search summary.
ex = here / "editor-extras"
rep('<meta name="claude:viewport-fit-sides"', (ex / "search-meta.html").read_text().strip() + '\n<meta name="claude:viewport-fit-sides"')
rep('        <div class="group">\n          <h3>Edit stitches</h3>', (ex / "copyright-check-panel.html").read_text() + '        <div class="group">\n          <h3>Edit stitches</h3>')
rep("/* ---- Select, copy, cut, paste ---- */", (ex / "copyright-check.js").read_text() + "/* ---- Select, copy, cut, paste ---- */")
out = here / "editor" / "index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(s)
print("wrote", out, len(s))

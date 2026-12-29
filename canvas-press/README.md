# Sookie's Canvas Press

Published version: https://claude.ai/artifact/4SmmxXf5kBFZEC8BpBSXF1

A browser tool for printing needlepoint designs straight onto blank canvas. It replaces the CanvasTrue workflow with one where every scan stands on its own and everything can be edited.

## How it works

1. **Design**: add artwork (PNG, JPG, PSD or PDF). Each file becomes a layer, and you can set each layer's opacity, size and position before the layers are flattened into one picture. Pick the mesh (10, 12, 13, 14 or 18) and the size in stitches or inches (or a common size like 5 × 7 in), choose how many colors, and convert. Then edit stitch by stitch: paint, fill, pick color, erase, change any color, merge colors, undo and redo. **Read a painted canvas** takes a photo, scan or shop picture of a canvas that's already painted. It measures the mesh, finds every intersection, takes the painted color at each one, and turns bare canvas into unprinted stitches. It also cleans up the blurred in-between colors a photo leaves where two colors meet. That gives you an editable design you can print on a new canvas. The **Original** view shows the picture you read, with the stitch frame on it. The **Original picture on top** slider fades it over your stitches so you can compare. Designs show as **Canvas mesh** (threads and holes, like a real canvas) or **Squares**. **Move stitches** shifts the whole design, and the original moves with it. **Open stitch file** loads a Stitchly file (.stitchly) with its exact DMC colors and traced picture, a stitch image (one pixel per stitch, or an app export where each stitch is a block, with or without grid lines, PNG or JPG), a chart PDF, or an image with one pixel per stitch, or an OXS chart, with no color changes. You can save a stitch image (PNG) or a printable chart (PNG).
2. **Scan**: print the Carrier sheet once. By default it has only four corner dots and thin corner marks, so it uses almost no ink. For the scan, put black paper behind the canvas or scan with the lid open so the holes look dark. A solid black window is optional. Tape the canvas inside the corner marks and scan the whole page at 300 or 600 dpi. The app finds the four dots and then every thread intersection, all from that one scan. There is no calibration sheet and no earlier scan it depends on. If the scan is upside down, it gets turned around. Teal points were found clearly, amber points were faint, and red points were guessed from their neighbors. Drag any point to fix it, or use arrow keys. **Next to check** steps through the doubtful points inside the design area. **Snapshot** shows the scan exactly as it came in, and you can save it.
3. **Print**: move the design on the canvas, boost the colors for canvas (richness, deepen, contrast, ink reach), and save a letter-size PDF at 300 or 600 dpi. Print it at 100% / Actual Size on the Carrier. **Preview** shows the design ink over your real threads. The printer nudge (in 1/200 inch steps) and a plain-paper test page are there if a printer lands off.

Everything runs in your browser. Nothing is uploaded, and there are no credits.

## How the alignment works

The four Carrier dots are printed by your own printer, so their spots in the scan link scan pixels to the printer's page. Each intersection the app finds is mapped through those dots onto the page. Each stitch is then drawn as a filled patch that runs out to the centers of the four holes around its intersection. Because the dots come from the same scan as the canvas, nothing carries over from an earlier scan.

## Opening it

Open `index.html` in Chrome, Edge or Safari, or use the published version.

Reading a PDF uses pdf.js from cdnjs. If that can't load, the app pulls the scanned image out of the PDF itself. That works for most scanner PDFs.

## More tools

- **My designs**: save designs by name (with their original picture and initials) and open them later to keep editing. Save changes updates the open design; Save as new keeps both. Designs are stored on the device and, on claude.ai, also in your own private storage in your Claude account, so they survive the browser clearing its storage and appear on your other devices. The design you are working on is kept there too. Back up all downloads every design as one file and Open a backup loads them anywhere.
- **Design file**: Download design file (or "Design file (opens to edit)" under Save the design) saves one design as a `.sookie.json` file with its stitches, colors, mesh, initials and original picture. Open a design file, or Open stitch file, puts you straight back in the stitch screen.
- **Big Move button** on the picture switches to moving the view and back.

- **DMC colors**: every color shows its closest DMC floss number. **Pick DMC** chooses an exact DMC color, **Add a DMC color** adds one, and **Change all colors to their closest DMC** converts the whole design. **Replace all with** shows color swatches with their DMC numbers.
- **Color key (PDF)**: a printable sheet with the design picture, each design color beside its closest DMC swatch, DMC number and name, and stitch counts. It's on the Design step (Save the design) and the Print step.
- **Initials**: on the Print step, **Add initials** opens a pop-up for the letters, font, height, color (design colors or any DMC) and position. By default they go bottom right, 2 inches below the design. They print with the design and appear in Preview and the color key.
- **Text**: a tool on the Design step. Pick the words, font, height and color in the pop-up, click on the design to place it, then rotate (15° or 90°), make it smaller or bigger, or drag it before clicking Done to stitch it in. Text past the edge grows the design frame.
- **Convert after reopening**: if the artwork list is empty (after a reload or opening a saved design or design file), Convert to stitches rebuilds it from the design's saved original picture.
- **Conversion style: Art or Photo**: Art (the default) reads the picture at full detail, picks the art's own flat colors rather than blends, gives each stitch the color covering most of it, keeps thin dark outlines and tidies lone stray stitches, so plaids, stripes and outlined drawings stay crisp. Photo blends each stitch's pixels for smooth shading.
- **Side by side**: a view button that shows the original picture on the left and the stitches on the right at the same zoom, moving together. Tap the picture to pick its color: it selects the matching palette color, or adds the new color, ready to paint on the right.
- **Circle guide**: on the Design step, a round outline drawn over the design on screen only (never printed) to check an ornament is round. Sizes 3-5 in or any diameter; 4 in on 13 mesh reproduces the 13-4 Circle Stitchly chart stitch for stitch (52 across, 144 around). Stitches poking outside the circle are marked with a pink ×; the guide can be moved a stitch at a time, centered, or stitched in with the selected color.
- **Shapes**: a library of motifs (heart, star, bow, flower, dot, diamond, tree, snowflake, moon, leaf, holly, gift, paw, ornament, candy cane) in the Edit tools and quick toolbar. Each starts at a real-life size converted to stitches for the current mesh (a 1-inch heart is 13 stitches tall on 13 mesh), in the selected color; make it Bigger or Smaller, turn, flip, drag, tap a color in its toolbar to recolor, then Done.
- **Blank canvas**: on the Design step (Artwork), Blank canvas asks for width and height in inches and starts an empty stitch grid at the current mesh with ten starter DMC colors, for drawing your own design. The previous design is kept in Earlier designs.
- **Show or hide colors**: under the color list, each color has a checkbox to hide it on screen (it shows as a faint ghost), plus Show all and Only selected. Hidden colors still print.
- **Ask Claude**: on the Design step, type a change in plain words ("make the background light blue", "add a 2-stitch red border", "clean up stray stitches") or a question ("which DMC for skin?"). Claude gets the stitch grid, the colors with DMC numbers and a picture of the design, and returns exact stitch changes the app applies; Undo takes them back. With a Select box active, only that area changes. Uses the viewer's own Claude usage and asks permission the first time.
- **Select & copy**: a tool on the Design step and in the quick toolbar. Drag a box around part of the design, then Copy, Cut, Delete or Select all. A copy floats over the design: drag it into place, turn it 90° or flip it, and tap Done. Paste places another copy. Bare spots in a copy stay see-through, so it doesn't erase what's under it, and a copy past the edge grows the design frame. On a computer, Ctrl+C, Ctrl+X, Ctrl+V and Delete work too.
- **Arrow pad**: when something can be moved (a floating copy or text, the design with Move stitches, or a scan point you tapped on the Map), arrow buttons appear above the Move button. Each tap moves it one stitch (a scan point moves a small step); hold an arrow to keep going. A floating copy can also be dragged from anywhere on the picture, and scan points are easier to grab with a finger.
- **Canvas area**: Show canvas area draws the bare canvas border (2 in by default) around the design, labeled with both the design size and the canvas size to cut.
- **Finishes**: the size list includes common finishes (mini key fob 1.2 × 1.2 in, bookmark 1 × 6 in, passport cover, luggage tag, card holder, coin purse, eyeglass case, coaster, wristlet, clutch, tray insert, stocking, ornament, pillow), sized to the inside stitch area. Save your own finisher's sizes as "My finishes". **Make copies** repeats a design in a grid with gaps so one canvas holds several minis.
- **Background removal from the full picture**: for artwork, Remove background finds the background in the original picture at full detail and rebuilds the stitches from what's left, so edges keep their true colors and thin parts survive. It stays removed when colors or size change; Bring the background back undoes it.
- **Crop and remove background**: on the Design step. Crop is a tool: drag a box over the part to keep. Remove background clears every color along the outside edge plus any backdrop that covers the whole picture (stripes, patterns, a background behind a border), the blurry fringe, leftover specks and stray bits of a border. A strength slider controls how many shades go, and an option clears gaps inside the design. **Magic erase** clears any tapped patch of similar color.
- **Point numbers and rulers on the Map**: every amber or red point has a number that stays the same after it is fixed, and the design's columns and rows are numbered along the top and left, counted like a chart from the design's top-left stitch. The selected point's number, column and row show under the picture, and Go to point number / Go to column, row jump straight to a spot.
- **Real thread count**: the Scan step reports the canvas's measured holes per inch across and down (measured on the page through the Carrier dots), and the Print step shows the design's true printed size on that canvas. Printing always follows the actual intersections, so the count only changes the finished size, never the alignment. Fit to exact size on this canvas changes the stitch count to the measured threads so the design prints at its planned size or its finish size (re-reading the picture if it has not been hand-edited, otherwise stretching the stitches); Undo puts it back.
- **Auto mesh**: the Scan step measures the canvas mesh and warns when it doesn't match the mesh the design is sized for, or the mesh you picked.
- **Photo canvas mode**: on the Print step, choose Stitch-painted (one clear color per intersection) or Photo. Photo prints the design's original picture itself, with smooth shading, carried onto the real threads through the scan and kept only on the design's stitches (outline stopped short next to bare canvas). With Match the photo's colors to my pattern (on by default), each stitch's area is shifted so its average is that stitch's pattern color, keeping the picture's light and dark detail inside it, so the canvas agrees with the color key; the Print step reports how many stitches land within a close match. Needs a design made from artwork; stitch files and blank canvases print stitch-painted.
- **Color dots print mode**: on the Print step, Color dots prints a round dot of each stitch's color on its thread crossing (size adjustable, 10-45% of a stitch) as a guide for painting the canvas by hand, using about a fifth of the ink of a full print. Cheat sheet (PDF) prints one page to paint from: the painted look beside the dots, a lettered close-up of the busiest spot, and each color's letter, paint swatch, closest DMC and stitch count.
- **Paper copy of my scanned canvas**: on the Print step (Printer nudge and test page), a dress rehearsal without canvas. It prints the scanned canvas on plain paper, mapped through the Carrier dots so the threads land exactly where the real canvas sits on the Carrier (threads gray, holes white, little ink). Load that paper like the Carrier and print the design PDF on it to see whether the ink lands on the threads.
- **Clean edges next to bare canvas**: where a stitch borders bare canvas, its ink stops just past its own crossing instead of running halfway down the thread toward the unpainted neighbor, so stitchers can tell which crossings are painted. Where two colors meet, they still meet halfway along the thread. Adjustable on the Print step (Color for canvas); at 100% the paint still covers the whole crossing. **Edge test** prints three small blocks with different edge settings on a scrap of canvas so you can pick the one that reads best.
- **Calibration sheet**: like a printer or Cricut alignment page, with no scanner needed. Print Step 1 on plain paper, put the same sheet back in like the Carrier, print Step 2, and read the numbers where the two rulers' lines meet in a straight line (across and up/down). Set my nudge applies them.
- **Clean color-to-color edges**: where two clearly different colors meet, each is printed short of the middle of the thread between them, so the ink spread meets on that thread instead of tinting the neighbor's crossing. Near-identical shades still meet halfway so areas stay solid.
- **Ink spread learning**: when you check a printed canvas with the blank scan of the same canvas still loaded, Check my print compares the two (lined up through the Carrier dots), measures how far the paint ran past the design outline on each side, and offers to print those edges shorter so the paint lands on the edge crossings. Map and Preview keep showing where the paint should end up.
- **Check my print**: at the end of the Print step, load a scan of a printed canvas (on its Carrier). The app measures where the ink landed on the threads and suggests a printer nudge if it's off by more than 1/10 of a stitch.

DMC color data: [craft-color-codes](https://www.npmjs.com/package/craft-color-codes) by [MakeBead](https://makebead.com/), CC BY 4.0. DMC doesn't publish screen colors, so all DMC matches are approximate; check against real floss.


## Tools panel: hide, fold, search (2026.11.18-b)
- **Hide ⟩** at the top of the panel tucks it away so the picture gets the full width; **⟨ Tools** (next to Full screen) brings it back. Remembered between visits.
- Tap any section heading in the panel to fold or unfold it (remembered too).
- **Search tools** box: type a word (circle, dots, nudge, ink spread, shapes…) and tap a result, or press Enter for the first one. The app jumps to that step, opens the section and flashes the tool. Press **/** anywhere to jump to the search box.

## Print without a scan: grid sheet (2026.11.18-c)
Print step → **Print without a scan: line up on a grid sheet**.
1. **Mesh gauge (PDF):** pick the mesh (10, 12, 13, 14, 16, 18); 21 strips of hole squares from half a hole below to half a hole above it, every 0.05 holes per inch. Lay the canvas on them to find its real count across, then turn it to find down.
2. **Grid sheet (PDF):** a Carrier (same four dots) with a black square under every hole position, anchored on the window center, red arrows on the middle row/column, numbered ticks every 5 holes (counted out from the arrows) on all four sides.
   "My design on the grid sheet": Outline only (default, a pink line around the stitched area along the hole rows/columns), In color (design under the hole squares), or Nothing.
3. Line the canvas up so every hole looks solid black, tape it down.
4. **Design for the grid sheet (PDF):** the design printed onto that exact lattice (no scan). Nudge, edge and ink-spread settings still apply; Photo mode falls back to solid stitches.

## Colors meet with no gap (2026.11.18-g)
Where two different colors touch, the print now meets exactly halfway (the white color-to-color pull-in is gone). Edges next to bare canvas still stop just past the crossing.

## Color legend on the canvas (2026.11.18-h)
Print step → "Color legend on the canvas": None / Beside the design (right) / Under the design. Prints a 3 x 3 stitch block of each used color, 4 stitches from the design, with its DMC number beside it (up to 12 per column, then wraps). Works for the scanned print, the grid-sheet print, Preview, and the grid sheet outline.

## Initials: remove, resize, place by hand; Preview without a scan (2026.11.18-i)
- Print step, under Edit initials: **Smaller / Bigger** (block letters step down to new *Tiny block letters*, 5 stitches tall), **Remove initials**, and arrow buttons that move them 1 stitch. Or drag the initials on the Preview. The hand placement (dx, dy) is saved with the initials.
- With no scan loaded, **Preview** shows the design, initials and color legend on a plain canvas at the grid sheet mesh.
- 2026.11.18-j: the initials box takes a whole name (up to 32 characters).

## Cross stitch chart PDFs (2026.11.19-a)
**Open stitch file** with a chart PDF: every page is rendered, the chart grid is found from its long grid lines, each square is read by its most common color, and colors are named from the DMC numbers in the legend text. The empty grid border is trimmed. Black-and-white symbol pages are grouped by symbol shape with placeholder colors. Backstitches are ignored. Tested on a PCStitch color-block chart (80 x 80 grid read as the stated 69 x 72 design, 6 legend colors).

## Size fixes (2026.11.19-b)
- Read a painted canvas: the mesh measurer could lock onto half a stitch when threads and holes are about equally wide (each thread has two edges), doubling the stitch count (a 2 in ornament read as about 4 in). It now checks the thread/hole brightness, which only repeats once per stitch, and doubles the period when needed.
- Chart PDFs: the app reads the size the chart states (stitches, inches, fabric count), confirms the stitch count, and offers "Keep every stitch" or "Make it the chart's size in inches".
- Mesh gauge and grid sheet have a 5 inch ruler to check the page printed at 100%.

## Mesh and room (2026.11.19-c)
- Changing the mesh now keeps the size in inches by default (finer mesh = more stitches; the picture is re-read, a stitch-only design is stretched with Undo). Untick "keep the size in inches" to keep the stitch count instead.
- **More room / Less room** add or remove 2 stitches of space on every side without changing the design. Less room never cuts the design or picture; with a background color the room is filled with it.
- 2026.11.19-d: resizing after a crop, erase or paint scales the edited stitches (most common stitch per area when shrinking, bare canvas included) instead of re-reading the whole picture, and keeps the cropped shape when proportions are locked. Before any edits it still re-reads the picture for the sharpest result.
- 2026.11.19-e: chart reader handles charts whose thin lines and border are gray with bold lines every 5 or 10 (finds the stitch count between bold lines from the thin lines, then follows thin lines out to the border); reads each square from a band inside its edges so symbols and the center marker are ignored; reads Pattern Keeper style legends (D500, DB5200, D02) and "Pattern size / Fabric count". Tested on a 3-page chart (cover, chart, color list): 45 x 70 grid, stitch counts per color match its color list exactly.
- 2026.11.20-a: grid sheet "Outline only" now marks each edge stitch with a pink dot on its thread crossing (between the hole squares) instead of a line along the hole rows, which looked like the design sat on the holes.
- 2026.11.20-c: **Paint crosses** (Adjust colors for canvas, on by default): edge stitches also get short arms of paint along each thread toward bare canvas (a "+"), so one-stitch lines and lone stitches show paint on both sides of the crossing instead of a dash. Arms are about a third of a stitch wide, stop before the next crossing, and are never shortened below 0.38 stitch by a learned ink spread.
- 2026.11.20-d: **Check a grid sheet print (scan)**: measures where the paint sits against the canvas holes on a scan of the printed canvas (paint and hole positions averaged around the stitch repeat; sticky notes and tape at the page edges ignored), suggests a nudge with a Use this nudge button, flags drift between the left and right of the design, and reports the holes per inch it measured. Tested on Scan_10 (0.10 stitch right) and Scan_11 (0.12 stitch left).

## Print a picture with a line-up grid (2026.11.23-a)
Print step → **Print a picture (no stitches) with a line-up grid**. Choose any picture (or use the artwork), set the width or height in inches (the other follows the picture, never stretched), optionally move it. **1. Line-up sheet**: the grid sheet (hole squares at the grid sheet mesh, arrows, numbers, 5 in ruler) plus a pink box where the picture lands, inch rulers along its top and left edges, dashed center lines carried out past the canvas, and the picture shown faintly. **2. Picture print**: just the picture at that exact place and size (nudge applied).
- 2026.11.23-b: picture print has an on-screen preview (picture on a canvas look, with the line-up box), a **Lighten for canvas** slider (default 30%, a curve that lifts midtones and shadows, whites stay white), and the line-up sheet hole squares default to light gray so they don't darken the picture through the canvas holes (medium gray or black are options).
- 2026.11.23-c: picture print asks for a border (inches each side, remembered), shows the design size and the canvas size to cut (inches and holes), and draws the canvas edge as a dashed line on the line-up sheet.
- 2026.11.23-d: **Picture** view on the big screen (appears once a picture is chosen, switches on while the Print a picture section is open): the whole page with the canvas cut to the border, the picture on a canvas look, the pink picture box and dashed canvas edge; it refits as you change size or border unless you zoomed yourself.
- 2026.11.23-e: picture print trims plain white (or see-through) edges off the picture by default, so the size is the design itself, not the blank page around it (tick box to turn off). Sizes are labeled Paper / Design / Canvas to cut, and the Picture view marks the border width.
- 2026.11.23-f: the Print a picture section has its own holes-per-inch (across, down) and Mesh gauge (with the mesh picker), kept in step with the grid sheet section and remembered.
- 2026.11.24-a: **Remove black outline**. Design step button: thin near-black outline stitches (not part of a solid 3 x 3 dark block) are refilled with the most common neighbor, bare canvas included (Undo restores). Print a picture checkbox: thin dark lines (not inside a solid dark square about 1.4% of the picture wide) plus their soft gray edges are painted over from the colors beside them; solid black areas stay.
- 2026.11.24-b: **Snap to the grid** for picture prints (on by default, remembered): the picture is rounded to a whole number of stitches each way and its edges are placed on hole lines of the same lattice the line-up sheet prints; re-snaps on every resize or move. Shows the stitch count and the small shape change from rounding. Verified edges land on hole centers within 1.5 px at 600 dpi.
- 2026.11.24-c: **Touch up** for picture prints: Heal (fills the brushed spot from its surroundings, dark specks at the edge included), Erase to white, and Paint (any color), brushed on the big Picture view; brush size in stitches; Undo touch-up (12 steps) and Start over. Touch-ups are kept on a working copy, used by the preview, line-up sheet and print.

## Pattern PDF with symbols (2026.11.24-d)
Design step → **Pattern with symbols (PDF)**: a multi-page pattern. Cover: name, picture, design size, finished size on the mesh, canvas to cut with the border, color count, stitch count, and a color key (symbol on its color, DMC number and name, stitches per color, most used first). Chart pages: colored squares with symbols (white on dark colors), thin lines every stitch, bold every 10 (counted across the whole design), numbers every 10, pink center arrows; one page when squares can stay at least 0.105 in, otherwise 0.13 in squares split into even pages.
- 2026.11.24-e: **Background** picker above the picture (Canvas, Blue, Pink, Gray, Dark): colors the empty squares in the Design view and the canvas in the picture previews so white stitches and white in pictures stand out. Screen only and remembered; print files, grid sheets, the pattern PDF and the color key always use plain canvas.
- 2026.11.24-f/g: with an editing background, picture previews tint only the white (no-ink) parts of the picture; threads under the picture are drawn plain so colors stay true. The no-scan stitch Preview is drawn sharper (240 px per inch) and not smoothed when zoomed in, so edges no longer look like they bleed.
- 2026.11.25-a: **Test marks in the border first**: prints four small light-blue "#" marks (thin lines every other stitch, 7 stitches) about half an inch outside each side of the design, with the same placement, nudge and settings as the design, leaving out any that fall off the mapped canvas. Scan, Check my print (or the grid sheet check), Use this nudge, then print the design. Also in the grid sheet section. Verified Check my print measures 169 line spots from the marks alone.
- 2026.11.25-b: **A cross on every intersection** (Print step, under the print styles, on by default): each stitch is painted as a small square on its crossing plus arms along both threads (about 0.38 stitch wide), meeting the neighbor halfway when it's painted and stopping short toward bare canvas; holes stay clean even in solid areas.
- 2026.11.25-c: initials on picture prints (Picture view, panel preview, line-up sheet in pink, and the picture print in the initials color), placed under the picture in canvas stitches as crosses, using the same position, distance and arrow nudges. New initials default to 0.5 in below (was 2 in), and on a scanned canvas the app warns when initials fall past the mapped canvas (they would not show or print).
- 2026.11.25-d: crosses widened to the full thread width (arms 0.62 stitch wide, center 0.66) so no white thread shows inside painted stitches; same for initials on picture prints.

## xTool M2 (inkjet module) export (2026.11.26-a)
**Export for xTool M2 (SVG)** on the Print step: the design only, at exact size in millimeters on a clear background, drawn on the canvas holes per inch from the grid sheet section, with the current print style (crosses), initials and legend. **Picture for xTool M2 (SVG)** in Print a picture: the picture at its exact (snapped) size with initials. Import into xTool Studio, keep the size, position over the canvas with the camera, print.
- 2026.11.26-b: xTool M2 box on the Print step: the steps (measure once per roll, enter across/down, keep the canvas the same way round, keep the SVG size, line up at the center, check the far edges, test on a scrap), holes-per-inch boxes (kept in step with the grid sheet and picture sections) and the mesh gauge, right above Export for xTool M2.
- 2026.11.26-c: **Design for the grid sheet (PNG)**: the design only (crosses, initials, legend) at exact size on a clear background, 600 dpi, with the size stored in the PNG (pHYs) so apps place it at its real size.
- 2026.11.26-d: Check a grid sheet print (scan) also gives the xTool M2 move in millimeters for xTool Studio, and flags when the holes per inch measured on the scan differ from the setting. Mentioned in the M2 steps.
- 2026.11.26-e: **Check the placement from a Studio screenshot** (xTool M2 box): load a zoomed screenshot of the camera view with the design placed over the canvas; the app finds the canvas holes (locally darker spots repeating every stitch) and the design paint, and says how many mm to move the design in xTool Studio; shows the screenshot with the found crossings marked. Verified on a synthetic screenshot (0.30/0.19 stitch measured for 0.3/0.2 placed).
- 2026.11.26-f: the xTool M2 box now holds everything for the M2: steps, holes per inch, gauge, SVG and PNG export, Check a printed scrap (scan; gives the xTool Studio move in mm, no HP nudge) and Check the placement from a Studio screenshot. Print without a scan stays for the paper-fed printer.
- 2026.11.26-g: the M2 box remembers the correction from the last scrap test ("Your M2 correction"): the mm to add to X and Y in xTool Studio after lining up, with a tip to recalibrate in Studio if it is always the same.
- 2026.11.26-h: **Exact numbers for xTool Studio** in the M2 box: the exact width and height (mm) from the last export; type the X and Y Studio shows now and get the exact X and Y to type, with the latest correction (scrap test or screenshot check) and whole-stitch moves (one stitch = 25.4 / holes per inch mm).
- 2026.11.27-a: the xTool SVG merges touching stitches of the same color into one shape (a line is one bar; a filled area is one piece with its holes cut out, even-odd fill). The strawberry went from 10,800 pieces to 127 shapes with the same printed result (21 of 1.44M pixels differ, edge smoothing only). Dots mode keeps one shape per dot.
- 2026.11.27-b: xTool SVG shapes are solid by default (no little hole boxes inside); only openings bigger than about half a stitch, where another color sits inside, stay cut out, so no two colors overlap (checked: 0 overlapping pixels). Tick "Cut the canvas holes out" to get the hole cut-outs back.
- 2026.11.27-c: **Plain rectangles** for the xTool SVG (on by default): each run of same-color stitches becomes one <rect>, extended down over matching rows; sides meet neighbors halfway and stop 0.45 stitch toward bare canvas. Strawberry: 313 rectangles, 0 overlapping pixels. Untick for the merged outlines.

### 2026.11.27-d
- xTool exports no longer include a white or light-gray background. White stitches count as bare canvas in every
  print and export. Before, "Deepen" turned white into a light gray (#eaeaea) that exported as a box around the design.
- Picture SVG for the xTool: white areas (paper, erased spots, removed background) are now see-through instead of a
  solid white rectangle.

### 2026.11.28-a
- xTool SVG: every piece (box or outline shape) is its own group, so xTool Studio doesn't lump one color together.
  Ungroup once in Studio and each piece can be grabbed by itself. A hint under "Plain rectangles" explains it.

### 2026.11.28-b
- M2 box: "Design on my real canvas (M2 camera picture)". Load a screenshot of the canvas from xTool Studio's camera.
  The app maps every crossing in it (small pictures are enlarged first) and shows the design on that picture in Preview.
  Move right / Move down place the design.
- While a camera picture is in use, the xTool SVG (plain rectangles or outlines) is built on the real mapped crossings,
  so uneven threads are followed. It's scaled by the holes per inch typed in the M2 box, from the crossings' typical
  spacing in the picture. "Stop using the camera picture" goes back to the straight grid.

### 2026.11.28-c
- M2 camera picture: crossings hidden by glare from the camera light are filled in from their neighbors (only inside the
  canvas). Tested on a real M2 screenshot: before, 40 stitches were dropped at the glare spots; now none are.

### 2026.11.28-d
- M2 camera picture: "Place it on Studio's grid". Tap two of xTool Studio's grid crossings in the picture (Preview) and
  type their X/Y from Studio's rulers. The picture's scale then comes from Studio's grid (mm per pixel), not from the holes
  per inch. Exporting gives the exact X/Y (top-left of the file) and size to type in Studio, and the canvas's measured
  holes per inch across and down.

### 2026.11.28-e
- M2 box: "Studio shows inches / mm" (inches by default, remembered). Studio numbers typed in and shown (ruler marks,
  X/Y to type, size, the exact-numbers calculator) use it. Switching converts what's already typed.
- Placing on the camera picture now uses Studio's rulers: tap two marks on the top ruler (X) and two on the left ruler
  (Y), and type their numbers. A grid crossing still works if the grid is visible.

### 2026.11.29-a
- xTool SVG: "Group the boxes" choice (remembered):
  - each box on its own
  - in parts (default): touching boxes of one color are one group, e.g. a leaf or a seed
  - color layers, then parts
  Groups are named by DMC number.
- "One file per color": saves one SVG per color and lists where to put each: X/Y relative to the design's top-left, or
  exact Studio X/Y when the camera picture's ruler marks are set. Each file's size is listed too.

### 2026.11.29-b
- M2 camera picture: shows the canvas size found (stitches and inches). Uneven spots are found and shaded orange in
  Preview: blocks of 8 × 8 crossings whose hole spacing is more than 3% off the rest, meaning the canvas isn't lying
  flat there.

### 2026.11.29-c
- M2 camera picture:
  - The canvas size ignores stray "holes" found on the bed mat. It counts only rows and columns with at least a
    quarter of the usual number of crossings.
  - Uneven spots are flagged at 5% (was 3%), because low-resolution camera pictures flagged flat areas.

### 2026.11.29-d
- M2 camera picture: "Place it using Studio's grid (easiest)". The app finds Studio's grid lines in the picture by
  itself: light lines on the bed around the canvas, with one spacing for both directions. You tap one grid crossing (it
  snaps to the nearest one) and type its X/Y. The grid spacing (default 1 in) gives the true scale. The ruler-marks
  method is still there.
  On Dani's two pictures, both gave 13.15–13.18 holes per inch.

### 2026.11.29-e
- "PNG in parts (one per color)": one 600 dpi PNG per color, each the full design size with a transparent background,
  named by DMC number. Placed at the same X/Y and size in xTool Studio, they stack into the whole design.

### 2026.11.29-f
- M2 box: "Place it with Studio's Measurement tool (simplest)". In Studio, measure the hole where the design's top-left
  corner should go and type the Start point x/y (mm). The app gives the X/Y to type for the design, in mm and inches.
  It uses where that corner hole sits inside the last exported file, which every export now records (SVG, PNG, PNG
  parts, camera picture).

### 2026.11.29-g
- M2 camera picture: "Place it using Studio's rulers (automatic)". The app finds the numbers printed on Studio's top
  and left rulers in the screenshot. You type the first two top numbers and the first left number. It fits picture
  pixels to Studio mm and shows the numbers it assigned in green on Preview so they can be checked. Export then gives
  X/Y on the canvas's real holes, plus the measured holes per inch.
  On Dani's zoomed screenshot it put the canvas's left edge at 152.2 mm (152.3 by hand). Zoomed-out screenshots
  (4–7 px per stitch with lots of bed around) don't map; zoom in.

### 2026.11.29-h
- Save the design as **.stitchly** (Stitchly, StitchAlign) or **.oxs** (Open Cross Stitch: StitchAlign, Pattern
  Keeper, KG-Chart). Both are under "Save the design". Colors are written as their closest DMC threads, with the mesh
  and the design name. Bare canvas stays empty.
  - .stitchly: an NSKeyedArchiver binary plist built from a real Stitchly 3.17 file (template inside the app),
    wrapped in the XML plist Stitchly uses. Python's plistlib reads it back correctly.
  - Saving the 54 × 54 Christmas Tree chart and opening it again gives every stitch back unchanged.
- **Sookie's Stitch Editor** (`editor/index.html`, built by `python3 make-editor.py`): the same app with only the
  Design step, plus a "Save for StitchAlign" box at the top. Rebuild it after changing index.html.

### 2026.11.29-i
- Saving inside claude.ai: the page may only save certain file types (gif, png, jpg, webp, mp4, webm, mov, txt, json,
  md, docx, pptx, epub, csv, ttf, html, svg, pdf, xlsx, zip, fig). Before, .oxs and .stitchly saves were refused
  quietly but still said "Saved". Any other type is now put inside a .zip (stored, one file) named `<file>.zip`;
  double-clicking it gives the file back. A failed save now says so instead of claiming success.

### 2026.12.04-a
- The Circle guide is now the **Shape guide**: Circle, **Box** or **Oval**. Box and Oval take a width and height in
  inches.
  - Box: every stitch of the rectangle's edge.
  - Oval: the circle's rule on an ellipse.
  The guide still shows on screen only, marks design stitches outside the shape, moves with the arrows, and can be
  stitched in. The circle is unchanged (52 across = the 13-4 chart, 144 stitches around).

### 2026.12.04-b
- 27 more fonts for initials and the Text tool (Google Fonts), grouped:
  - Script & cursive: Pacifico, Lobster, Satisfy, Sacramento, Allura, Parisienne, Alex Brush, Pinyon Script, Kaushan
    Script, Yellowtail, Cookie, Playball
  - Bold & fun: Bebas Neue, Abril Fatface, Luckiest Guy, Lilita One, Fredoka, Chewy, Bungee, Alfa Slab One,
    Righteous, Graduate, Rye
  - Classic: Libre Baskerville, Cormorant Garamond, Quicksand
  - Handwritten: Caveat, Amatic SC, Patrick Hand
  Each font is drawn at the weight it's loaded in (FONT_WEIGHT). Text height now goes up to 80 stitches (was 24).

### 2026.12.04-c
- Text and initials: **Layout**
  - In a row
  - Stacked (letters top to bottom, for bookmarks)
  - One word per line
  Pieces are drawn at the size the whole text would be (small letters stay small) and centered. Stacked letters have a
  gap of about 1/5 of the height; words get about 3/10.

### 2026.12.04-d
- Text dialog:
  - "Letter height" is explained in the label (how many stitches tall each letter is).
  - The note shows the text's full width × height in stitches and whether it fits the design. If not, it says how
    many stitches too wide or too tall.
  - New layout: **Sideways** (reads bottom to top), for running a name along a bookmark.
  - **Fit to my design** picks the biggest letter height that fits, with a stitch to spare on each side.

### 2026.12.04-e
- Font menu: each font shows the smallest letter height it stays readable at ("· 10+ stitches tall"). The text dialog
  warns when the letter height is below that font's minimum (FONT_MIN), replacing the old one-size 12-stitch hint.

### 2026.12.04-f
- Placed text and shapes (the bar under the design):
  - Bigger / Smaller change text by one stitch of letter height (was about 15%, and 7 at a time for block letters).
    Block letters step through their whole sizes (7, 14, 21…) with a note.
  - Quarter turns (90°) are exact: each stitch moves to its turned spot. Four turns give back the original.
  - New **Fit** button: the biggest size that fits inside the design at the current turn.
  - The info shows the letter height and the whole text's size, and whether it fits the design.

### 2026.12.05-a / b
- Stitchly chart PDFs that split a pattern into sections (one per page, "Section N", row and column numbers drawn as
  pictures) are read whole:
  - Each section page's grid lines are found in the image. The threshold comes from the typical grid line, so a
    full-width footer rule doesn't hide them.
  - Every square's color is read from its four corners, clear of the symbol. White squares are bare.
  - Colors are snapped to the DMC threads listed in the PDF's color list.
  - Sections are placed by number (left to right, then down; section size from the largest page).
  - The mesh comes from "Fabric count".
  Christmas Jellycat (72 × 72, 6 sections) reads with every color's stitch count equal to the PDF's list (2,309
  total). Other chart PDFs are unchanged.

### 2026.12.05-c / d
- Chart PDFs whose pages each state "Pattern Size: W x H" (Canva-made chart bundles and single charts) are read page
  by page, one chart per page:
  - The grid is the longest run of evenly spaced full-length lines (gray or black, any thickness).
  - The counted grid wins over the stated size, so a page listing height × width is still read correctly.
  - Each square's color is the majority of a 7 × 7 sample, ignoring the symbol's black and white strokes. White
    squares with a mark are white stitches; plain white squares are bare.
  - The "center of chart" mark (a lone odd square at the center) takes its neighbors' color.
  - Colors are grouped and named by their closest DMC thread. The mesh comes from "Fabric Count".
- A PDF with several charts opens the first and shows **This PDF has N charts**, with a thumbnail of each; tap one to
  open it. Traditional Christmas Minis: all 9 read.
- New **Open a chart PDF** button next to Open stitch file (same reader).

### 2026.12.05-e / f
- Reads Pattern Keeper-style charts (WinStitch / XStitchHeroes): charts split over numbered pages, with column and row
  numbers in the margins. Each section is placed by its numbers and they're put together into one design.
  - Colors come from the swatches printed in the chart's key, so close shades (702 Kelly Green vs 703 Chartreuse)
    stay apart.
  - White stitches that only show as symbols are picked up from the symbol pages.
  - Mickey Christmas ornament 2: 54 × 49 on 14 count, every DMC count matches the key.
- A PDF of several separate charts isn't mistaken for one chart in sections.

### 2026.12.06-a
- New **Logo** button (next to Shapes) and a **My logo** tile in Shapes. Pick your logo picture once; it's saved on
  this device and turned into stitches at 1 in tall, in its own colors as DMC threads (up to 6). Bigger / Smaller /
  Fit / turn / flip / drag like a shape; tap a color to make it all one color. **New logo** swaps the picture.
  See-through PNGs work best; on a plain picture the white or corner background is left out.

### 2026.12.07-a
- New **Stitch guide** button (tool row, next to Logo). Each color is an area: name it, pick one of 16 decorative
  stitches (basketweave, continental, cross, Scotch, mosaic, cashmere, Scotch checkerboard, Smyrna, rice, upright cross,
  upright and slanted Gobelin, brick, Parisian, Hungarian, French knots), a thread (DMC floss, pearl cotton, silks,
  Kreinik, Rainbow Gallery…), color number, strands and notes. Shows a numbered diagram and a stitched preview.
- **Save stitch guide (PDF)**: cover with the stitched picture, a threads-and-stitches table with strands and rough
  skein amounts for the mesh, and one block per area with its diagram, how-to and where it goes. Saved with the design.

### 2026.12.07-b
- Stitch guide **Pictures in the PDF** (kit safe by default, so nobody can paint the canvas from the guide):
  soft blurry cover picture and no area maps; your own cover photo and no maps; no pictures; or Full (stitched
  picture plus where each area goes).

### 2026.12.07-c
- Stitch guide pictures, like commercial guides: the blurry option is gone. **Kit safe: my photo** (the default) puts
  your photo of the stitched model on the cover; tap an area in the list, then tap the photo to drop a numbered label
  that matches the area's section. Also **No pictures** and **Full**.
- **Close-up photo** per area: shown in that area's section ("Stitched").
- **Load my Square item list** (Square: Items → Export library, CSV or Excel). Finds DMC colors and other thread brands
  with stock counts; each area says "in your shop" or "not in your Square list"; **Match colors to my threads** picks
  the closest in-stock DMC color for every area. The list stays on this device.

### 2026.12.07-d
- **Outline** button in the tool row (next to Shapes), plus Circle / Box / Oval outline tiles in Shapes: turns on the
  outline, picks the shape and scrolls to its size controls. **Stitch it in** makes it stitches.
- Fix: the stitch guide (12.07-a to -c) shared its saved settings with the outline guide and could break the outline.
  The stitch guide now keeps its own; guides saved in those versions still open.

### 2026.12.07-e
- Stitch guide for **beginner kits**: **Include the full chart** adds a how-to page for continental stitch (numbered
  diagram plus 7 steps: threading, reading the chart, starting without a knot, the stitch, turning for the next row,
  finishing, tips) and the whole chart: each square in its color with a symbol, bold lines every 10, numbers, red
  center arrows and a key on every page. Small designs fit one page; big ones split evenly. The thread table shows each
  color's symbol. **Set up a beginner kit** sets every area to continental and turns the chart on.

### 2026.12.08-a
- Select tool: **Flip ↔** and **Flip ↕** mirror the stitches inside the selection box in place (Undo flips back).

### 2026.12.08-b
- **My own threads (Milan and other brands)**: the color picker (Pick thread / Pick DMC) has a new **Add my own threads** section. Add a thread by brand, number, name and color; take the color from a photo of the card (tap the thread); copy a DMC color; or paste a list (`1520, Coral, DMC 351` or `1521, Sky, #8FB8DE`), or load a CSV. Threads are saved on this device, and **Save my threads as a file** moves them to the other app or another device. DMC stays: the picker has a tab per brand plus DMC.
- A design color that is exactly one of your threads shows that brand and number on the palette, color key PDF, chart legend, kit thread list and stitch guide. Other colors show the closest DMC. Files for stitching apps (OXS, Stitchly) still use the closest DMC.
- On a brand's tab, **Change every design color to the closest of these** turns a whole design into that brand's threads (Undo takes it back). Tick **Tap a color to remove it** to delete a thread.

### 2026.12.08-c
- Milan threads built in: Tilli Tomas Milan 2526 Begonia (~DMC 355) and 2587 Mai Tai (~DMC 3830) are already in the color picker's **Milan** tab. Colors come from photos of the cards.

### 2026.12.08-d
- Milan 2767 Gopher (~DMC 645) built in.

### 2026.12.08-e
- Milan 2599 Auburn (~DMC 975) built in.

### 2026.12.08-f
- Milan built in: 2642 Bell Bottom (~DMC 3838), 2586 Peach (~356), 2659 Waltz (~31/797), 2750 Butterfly (~210), 2861 Foxtrot (~3836), 2862 Lindy (~553).

### 2026.12.08-g
- Milan 2757 Space (~DMC 33 or 3607) built in. Butterfly made lighter (photos read dark); a saved Butterfly still in the old color updates itself.

### 2026.12.08-h
- The whole Tilli Tomas Milan line is built in: 265 colors with names, numbered like the cards (skein number + 1000). Colors come from Planet Earth's color card (scanned by Stitching Fox); the 11 cards photographed so far keep their own colors.

### 2026.12.08-i
- Turn things a little: ⟲ 5° / ⟳ 5° buttons and an angle slider (any angle) next to the 15° and 90° turns, for text, shapes and copies.
- New **Turn** button in Select: turns the stitches in the box right where they are (picks them up, you turn and Done; Undo puts them back). Copies keep every stitch color when turned.

### 2026.12.08-j
- Copies can be made **Bigger** or **Smaller** (about a tenth at a time) and **Fit** fills the design; the size shows as a percent. Select's button is now **Turn / Size**. Always resized from the original, so going up and down loses nothing.
- **Cancel** after Cut or Turn / Size now puts the stitches back where they were (before, they stayed cut).

### 2026.12.08-k
- Reshape shapes and copies: **Wider**, **Narrower**, **Taller**, **Shorter** stretch one way only (about a tenth a click), **Reset shape** puts the proportions back. Shapes are redrawn at the new proportions so their outline stays smooth.

### 2026.12.08-l
- Initials: new **Where** choice, **In a blank spot of the design** (now the default for new initials). Finds the empty part of the design box with the most room, keeping at least one bare stitch between the letters and the design. If nothing is big enough, they go below the design as before. Drag or nudge to adjust.

### 2026.12.08-m
- **Add a file to this design** (Artwork): puts a picture, saved design file, Stitchly/OXS stitch file or chart PDF into the design that is open, as a piece you drag, turn, size and stretch before Done. Pictures become stitches (white or see-through background left bare, colors matched to DMC) and are redrawn sharp when made bigger or smaller. Cancel leaves the design unchanged.

### 2026.12.08-n
- **Blank spot** button while placing anything (logo, text, shapes, copies, added files): moves it to the empty part of the design with the most room. The logo now starts in a blank spot by itself. Logo help says a screenshot or phone photo works when there is no logo file.

### 2026.12.08-o
- Initials **Where** now lists spots in the blank border around the design: below (right, center, left), the right or left side, or above (right or left), plus the blank spot inside the design. New initials default to the border, bottom right. The note says whether they fit inside your border (2 in by default).

### 2026.12.08-p
- Phones: the bar for placing text, shapes, logos, copies and added files sits along the bottom of the screen, full width, with Cancel and Done first, so every option shows and the design stays visible. Every slider gets ◀ value ▶ arrow buttons on phones (hold to keep going).

### 2026.12.08-q
- Phones: every number box (inches, stitches, copies, border and the rest) gets ▼ ▲ arrow buttons beside it. Tap to go down or up one step, hold to keep going; typing still works.

### 2026.12.08-r
- The size buttons show arrows: ▼ Smaller / ▲ Bigger (placing pieces and initials), ▼ Shorter / ▲ Taller.

### 2026.12.08-s
- Phones: the artwork layer controls (Opacity, Size, Left / right, Up / down) now get arrow buttons too; Up / down uses ▲ ▼.

### 2026.12.08-s
- Phones: the artwork layer controls (Opacity, Size, Left / right, Up / down) now get arrow buttons too; Up / down uses ▲ ▼.

### 2026.12.08-t
- **Egg** for Easter: an Egg outline (like the circle: shows on screen, Stitch it in makes it real stitches; width and height in inches, starts 3 × 4 in) and a filled Egg shape you can place, size, turn and recolor. Search "egg" or "easter" finds it.

### 2026.12.08-u
- **Stripes inside the outline**: fill any outline (egg, circle, oval, box) with stripes: Across, Up and down, Slanted, Zigzag or Wavy; stripe width in stitches; tap the colors in order (Bare leaves canvas bare). Optionally stitches the outline too and can leave existing stitches alone. One Undo takes it back.

### 2026.12.08-v
- Stripe directions renamed: Horizontal (across) and Vertical (up and down).

### 2026.12.08-w
- Stripes keep details: new **Stripe over** choice. It starts on "Only the main color inside", so stripes replace the main color (an owl body, or bare canvas in an empty egg) and leave eyes, beaks and other details alone. Also: only the selected color, only blank canvas, or everything inside.

### 2026.12.08-x
- **☰ Contents** button (always at the bottom left, and next to the tool search): lists every section by step, with shortcuts to tools inside them (Shapes, Outline, Stripes, Initials, Text, Logo, layers and more). Tap one to jump straight there.

### 2026.12.08-y
- **Suggested colors** under your color list: for the selected color, DMC threads that go with it. Lighter and darker shades, colors that go with it (opposite on the color wheel, next to it, a third of the way round), and neutrals. Threads already in the design are skipped. Tap a suggestion to add it and paint with it.

### 2026.12.08-z
- **Borders** (Edit stitches): Solid line, Double line, Dashes / color blocks, Dots, Candy stripe, Checkerboard, Rickrack, Scallops and Vine with leaves. Put one around the edge of the design, around your stitches (follows any shape, so a stocking or heart gets a border that hugs it), just inside the edge of your stitches, or inside or outside the Outline (circle, oval, egg, box). Set the width, the space from the edge and how often the pattern repeats; tap colors in order (Bare leaves gaps). The design frame grows if an outside border needs room. One Undo takes it back.

### 2026.12.09-a
- Borders: new **A square / rectangle / circle / oval around the design** choices (the default). Each is sized to fit around everything stitched, with the space you set, so the border is a clean shape, not one that hugs the design. "Hugging my stitches" is still there for borders that follow the shape.

### 2026.12.09-b
- Square and rectangle borders around the design keep sharp corners.

### 2026.12.09-c
- **Bookmarks**: borders can be a bookmark around the design, with a pointed end or a ribbon (notched) end. The Outline also has Bookmark (pointed end) and Bookmark (ribbon end) shapes, starting at the 1 × 6 in bookmark finish, so stripes and borders work inside a bookmark too.
- Borders that need room grow the design area only on the sides that need it (a bookmark point adds room at the bottom only).

### 2026.12.09-d
- Bookmark borders are long rectangles now: pick the size (1 × 6, 1.5 × 6, 2 × 6, 2 × 7, 2.5 × 7, 2.5 × 8, 3 × 8 in, or fitted to the design at 3 times as tall as wide) and the bottom end (square, pointed or ribbon). If the design is bigger than the inside of the bookmark it says so and stitches nothing.

### 2026.12.09-e
- **Reads symbol charts whose symbols are text in the PDF** (one letter or sign per square, row and column numbers, and a thread key such as "X 310 Black 33" or "X DMC 321 / Red 1008 stitches").
  - Each symbol is placed by its exact position, so blank squares stay blank and every color comes straight from the key's DMC number.
  - A key symbol drawn as a picture instead of text (like a white dot) is found by looking for a mark in the squares with no text symbol.
  - Each page with a chart is its own chart, so a multi-page PDF opens the "This PDF has N charts" picker.
  - When the key lists stitch counts, they're checked; the message says when every color's count matches.

### 2026.12.09-f
- Symbol chart keys with several colors on one line ("X 519 Sky blue   O 304 Red   + Blanc White") are read in full.
- Header text like "/ 13 MESH" and names like "DMC Blanc / White" are no longer mistaken for key entries.
- A chart that says "13 MESH" sets the mesh to 13.

### 2026.12.09-g
- **Shrinking keeps small details.** Making a design smaller (fewer stitches) used to keep the most common color in each area, which voted away eyes, snowflakes, buckles and thin lines. Now:
  - each new stitch weighs the old stitches by how much of them it covers, and a color that's rare nearby (a thin outline, the gap between two legs) counts for more than the big area around it;
  - tiny shapes (a snowflake, an eye, a button) become one neat stitch at their middle instead of a ragged blob;
  - any small shape that still vanished gets back its best-covered stitch.
- **Reads Canvas Press's own pattern PDFs back in exactly.** Charts split over several pages ("columns 52 to 102, rows 1 to 55") with the key on the cover page are put back together from their symbols, and the key's stitch counts (with commas, like 3,683) are checked.
- Row and column numbers placed on the grid line after their square (as Canvas Press prints them) are told apart from numbers centered over the square, so no symbol lands one square off.

### 2026.12.09-h
- **"Make it smaller" buttons** in Canvas and size: ▼ 10% smaller, and 4 in / 3.5 in / 3 in on the longest side (at the current mesh). They keep the design's proportions and its small details, and Undo puts it back. Also in ☰ Contents, and search finds it under shrink, smaller, resize and reduce.

### 2026.12.09-i
- **Every tool and color in the bar over the design shows.** The rows used to scroll sideways with no scrollbar, so the tools and colors past the edge looked missing. Now they wrap onto more lines.
- **Phones:** one row of everyday tools (Paint, Fill, Erase, Pick, ↶ Undo, ↷ Redo) plus **More ▾** for the rest (Magic erase, Select, Shapes, Outline, Logo, Stitch guide, Move view). A tool from More that's in use stays showing. Colors are a little smaller and wrap, the bar is more compact, and the picture area is a bit taller (54% of the screen).

### 2026.12.10-a
- **Thread cards** (new section on the Design step, also in ☰ Contents; search "card", "cards" or "pull"):
  - Number and name the cards, one per part of the canvas (1 Hair, 2 Skin…). Names come with suggestions, and ＋ Add a card / × removes one.
  - Every color has a drop-down to put it on a card. Each color gets a spot on its card (1-1, 1-2…), lightest first. There are no DMC names, so any thread brand works.
  - A preview lights up the chosen card's part of the design (tap a card).
  - **Print thread cards (PDF):** cut-out cards, 8 to a page. Each card has its number and name, a little picture with its part lit up, and a spot for each color: swatch, spot number, a circle to punch or loop the thread through, stitch count and a "your thread" write-in line.
  - The **pattern PDF's color key** lists the colors by card and spot (CARD 1-2, PART Hair) instead of DMC. A checkbox turns that off.
  - Saved with the design (design files, My designs, earlier designs); keyed by color, so edits don't mix them up.

### 2026.12.10-b
- Thread cards: each color now has its own name box ("Light skin", "Shadow"…) under its card drop-down. The name prints next to its spot on the thread card and in the pattern key's PART column ("Skin - Light skin").
- Phones: tapping a name box un-pins the picture at the top so it can't cover the box while the keyboard is up; it pins again when you're done typing.

### 2026.12.10-c
- Thread cards: new "Print one list of all cards (PDF)" button. It puts every card on one list (a pull sheet): each card's number and name, then a row for each of its colors with its spot (1-1, 1-2…), color name, stitch count, a line to write your thread, and a box to tick. Colors not on a card yet come last. Long lists carry on to the next page.

### 2026.12.10-d
- Thread cards: "Print packing checklist (PDF)" with no pictures, only small color squares. A KIT section has boxes for the canvas (size and mesh), the threads (total yards), the thread cards, the needle (tapestry size picked for the mesh: #18 for 10 mesh, #20 for 12–14, #22 for 18, #24 finer), the needle threader, the pattern/stitch guide, and anything typed in "Also pack". A THREADS section gives each color a box, its spot, card and color name, yardage, and a line for your thread. "Packed by" and "Date" lines go at the bottom.
- Yardage for each color: about 1 yard per 10 × mesh stitches (tent stitch, tails counted), plus 15% extra, rounded up to the half yard, with at least 1 yard. Shown on the checklist, the one-list PDF (YARDS column, plus totals per card) and the thread cards.
- New "Leave the picture off the thread cards (saves ink)" option.

### 2026.12.10-e
- Thread yardage now uses the same math as the Kit Calculator and follows the mesh and the stitch:
  - Basketweave yd per sq in = 1.5 × (mesh/13)^0.88, which gives 1.19 on 10 mesh, 1.5 on 13 and 2.0 on 18. Shop guides give 1–1.5 on 13 and 1.9–2.0 on 18.
  - Per color: stitches × that ÷ (mesh × mesh) × the stitch picked for that color in the Stitch guide, plus extra for waste (20% by default), rounded up to the half yard.
  - Stitch multipliers: continental 1, cross 1.6, Scotch/cashmere/Parisian/Hungarian/upright cross 1.3, mosaic/Gobelin/brick/checker 1.2, slanted Gobelin 1.1, French knots 1.5, Smyrna/rice 2.
- New "Thread yardage" section in Thread cards: extra for waste (10–30%) and "My test square" yards per sq in for this mesh, which replaces the estimate for that mesh only. Both are saved with the design.
- Each color row shows its yards live, and changing the mesh updates them.
- Stitch guide floss skein counts now come from the same yards (a skein is 8.7 yd × 6 strands ÷ the strands you use).

### 2026.12.10-f
- Stitch thread numbers now come from thread-path math. For each stitch, the thread on the front, the thread on the back, and a little for each pass through the canvas are worked out per square of canvas and compared with basketweave. The same math gives 1.49 yd/sq in for basketweave on 13 mesh and 2.06 on 18, matching the shop figures, and half cross at about ¼ less, matching the guides. No published per-stitch chart was found for decorative stitches. Decorative stitches get +10% for compensating stitches and extra starts.
- Continental 1.05; Gobelin, brick, Parisian 0.65; slanted Gobelin and Hungarian 0.75; Scotch and cashmere 0.9; mosaic 0.95; Scotch checker 1; upright cross 1.1; Smyrna 1.4; French knots 1.5; cross 1.65; rice 1.7.
- The Kit Calculator and Quick Thread Calculator were updated to the same numbers (half cross 0.75 there).

### 2026.12.10-g
- New "Enough for any stitch" option in Thread yardage, on by default. Every color's yards assume rice stitch (×1.7), the stitch that uses the most thread, because the customer could use any stitch. Turn it off to use the Stitch guide's stitch per color, never less than basketweave.
- Kit Calculator and Quick Thread Calculator: "Any stitch (most thread) ×1.7" is the new default stitch, and no stitch counts as less than basketweave.

### 2026.12.10-h
- Extra for waste is now 10% by default when "Enough for any stitch" is on, because the rice-stitch amount already has room built in. It stays at 20% for a known stitch. A waste you picked yourself is kept. The calculators were changed the same way.

### 2026.12.10-i
- Yardage is back to basketweave plus 20% extra by default. "Enough for any stitch" (×1.7) is now off unless ticked, and its 10% waste rule is gone: the extra is always 20% unless you change it. A stitch picked in the Stitch guide still uses its own number, never less than basketweave. The calculators are the same, with Basketweave as the default stitch at 20%.

### 2026.12.10-j
- Packing checklist: the "Thread cards" line now gives how many cards there are, followed by a box for each card ("Card 1 - Hair", with its color count and yards), so you can tick off every card as it goes in the kit.

### 2026.12.10-k
- Thread cards are now called thread boxes everywhere: the panel ("Thread boxes", "Add a box"), the drop-down, the printouts (box cards, box list, packing checklist) and the pattern key's BOX column.
- The drop-down next to each color always lists Box 1 to Box 12 (more once you have more boxes). Picking a number that has no box yet makes that box, so you don't need to press "Add a box" first.

### 2026.12.10-l
- Back to calling them cards ("Thread cards", "Card 1 · Hair"), as before 2026.12.10-k.
- The drop-down still lists Card 1 to Card 12. Picking a card that has no name yet jumps to its name box so you can type what it is (Hair, Skin…), and the name then shows in every drop-down.
- The packing checklist and the one-list PDF show every named card, even one with no colors on it yet ("no colors on it yet"), so the card count includes them all.

### 2026.12.10-m
- Yardage is off the customer printouts. The thread cards and the one list of all cards show stitches, not yards. Yards stay on the packing checklist and in the Thread cards panel, which are for you.

### 2026.12.10-n
- The customer printouts (thread cards and the card list) say "1 stitch = 1 canvas intersection" in the footer, so customers know what the stitch counts mean.

### 2026.12.10-zm
- **Realistic canvas mockup** redone to look like a shop photo of a real painted canvas: the whole picture is canvas (design plus 2" bare border, no table or shadow), bright cool-white threads, paint on the threads with slightly soft edges, holes showing a pale tint of the paint around them (pale gray on bare canvas), fiber texture and a little camera softness.

### 2026.12.10-zl
- New **Realistic canvas mockup** next to Canvas mockup: a photo-like hand-painted canvas. The stair-step stitch edges are smoothed into rounded painted shapes, laid on soft mesh (thread shading, little square holes, fibers, light from the top left) with 2" of bare canvas around and a soft shadow on a light table. Saves the picture plus the same listing text file.

### 2026.12.10-zk
- After **Open a chart PDF**, a **Make it smaller** row sits right under the chart-size row: **▼ 10% smaller**, or type the longest side in inches and tap **Make it this size** (keeps the shape and small details; Undo puts it back). Fixed the chart-size row sharing an id with the older "Keep every stitch" row, which kept it hidden on some charts.

### 2026.12.10-zj
- After **Open a chart PDF**, a "Chart size wrong?" row shows the size it read (stitches across × down). Type the right size from the chart's edge numbers and tap **Read again at this size** to re-read the same PDF at exactly that grid. Undo goes back to the first read.

### 2026.12.10-zi
- Chart pictures (Boxer in Pink Heart Glasses): the stated 70w × 80h size is kept for the picture-chart grid (an earlier step had flipped it), a read in the printed orientation beats a flipped one, and the bold every-10 grid is searched with square stitches on both axes (also fixes the second disco ball chart opening shifted). White squares with a symbol in the middle are white stitches (chest patch, eye sparkles), not bare paper.

### 2026.12.10-zh
- **Canvas mockup** now saves two files: the picture (no text on it) and a listing text file (name, design size and stitches, mesh, canvas size with the 2" bare border, "Printed canvas, not stitched. Colors may vary."), ready to paste. The picture now looks like printed mono canvas before stitching: thin threads with open holes, colors printed on the threads, bare white canvas around.

### 2026.12.10-zg
- The canvas mockup has a write-up under the canvas: the design's name (from My designs), design size in inches and stitches with the mesh, the full canvas size with its 2" bare border, and "Printed canvas, not stitched. Colors may vary." The same text is copied for pasting into a listing (where the browser allows). Long lines shrink to fit.

### 2026.12.10-zf
- New **Canvas mockup (PNG)** in Save the design: a listing picture of the design painted on mono canvas with exactly 2 inches of bare canvas on every side (2 × mesh stitches), on a soft background with a shadow. The file name and message give the design and full canvas sizes.

### 2026.12.10-ze
- **Open a chart PDF** reads one-page Stitchly charts like Beginner Bow exactly (52 × 52, 319 + 52 + 646 stitches): black every-5 lines and their gray edges no longer break the grid, lines hidden under colored squares are filled in, printed colors pair one to one with the key's threads (DMC 605 printed close to 604 no longer swaps), and the center-marked square takes the color the key's stitch counts call for. Stated-size charts try every page and keep the one with the most stitches (a cover picture can't win). Other charts read as before.

### 2026.12.10-zd
- New shape: **Beginner bow**, stitch for stitch from Dani's chart (38 × 40 stitches, DMC 601, 604, 605; 319 + 52 + 646 = 1,017 stitches). Shapes can now be exact charts ("grid" motifs): they open at their charted size in their own DMC colors, and Bigger/Smaller scale them stitch by stitch.

### 2026.12.10-zc
- Picture charts (AI-made, e.g. Gemini) line up with the chart's bold every-10 lines, which match its numbers, even when the thin lines don't. White paper and gray grid lines stay bare canvas (no more white stripes or gray specks). In-between shades on a few squares join the closest main color. Drawn charts read as before.

### 2026.12.10-zb
- **Open a chart PDF** reads charts that are pictures (made by AI image tools like Gemini): it finds the faint, evenly spaced grid lines even where colored squares break them, uses the grid size the page states ("80 × 80 grid"), and snaps each square to the nearest thread in the DMC key. White paper stays bare canvas. Drawn charts read exactly as before.

### 2026.12.10-za
- Painting and erasing follow only the finger, pen or mouse that started the stroke: another finger or a resting hand can't draw a line from the last stitch to where it is. A second finger landing right after the first (a pinch) takes back that first stroke. After you use a pen (Apple Pencil), touches move the view instead of painting for a minute (palm rejection). A mouse button released outside the window ends the stroke.

### 2026.12.10-z
- New **Checkerboard** pattern: in Edit stitches, "Stripes and checkerboard" (now its own box, no Outline needed). Pick 2 colors and a square size; it fills the design's background (the main color) and keeps the design itself. With the Outline on, it fills inside the shape instead. Stripes work the same way now, on the whole background too.

### 2026.12.10-y
- Open a chart PDF reads symbol charts whose key gives each color as a code ("P Plum #52206e / 916") instead of a DMC number, like King of the Bayou: every square's symbol is read from the text, so the colors are the key's exact colors and each stitch count matches the key. The mesh comes from "14 COUNT".
- A chart whose stated size ("70 x 70 stitches") doesn't match what the picture reader found is read again at the stated size; charts with a color-code key snap every square to the nearest key color.

### 2026.12.10-x
- Artwork always opens unfolded: when the app opens and after Start over (every other section starts folded).

### 2026.12.10-w
- Open a chart PDF reads charts whose stitches cover the grid lines in whole rows (letters) and whose thin lines are very pale gray, like Out of Office: the columns set the grid, then the rows are counted from the line pixels inside it. Out of Office opens at 55 × 36 stitches with its white squares left unprinted.

### 2026.12.10-v
- Start over folds every section in all three steps (and closes any open boxes), so you start from a short list. Tap a section title to open it; it remembers what you open.

### 2026.12.10-u
- New **Measure** tool (in the stitch screen's tools, and in Contents/search): drag across the design and a yellow ruler line shows the size in inches and stitches right beside it. The ends snap to the lines between stitches, so it's always whole stitches. The bar under the design and a note also give centimeters and the straight-line length. Uses the design's mesh. It doesn't change any stitches.

### 2026.12.10-t
- Open a chart PDF reads one-page color charts that state their size ("13 mesh / 36 × 55 stitches") even when the grid lines are colored instead of gray (like the Passport Princess chart). It finds the chart block, splits it into the stated number of stitches, and takes the mesh from the text.
- On those flat color charts, near-white stitches (ivory, cream) are kept as stitches instead of bare canvas, and close colors (ivory next to blush) stay separate.

### 2026.12.10-s
- Picking a size or finish now makes the stitch area exactly that size (e.g. passport cover 2.75 × 4.25 in = 36 × 55 stitches on 13 mesh). The artwork still keeps its proportions and fits inside; empty room fills the rest, split evenly. Before, the area shrank to the artwork, so the numbers never matched the finish.

### 2026.12.10-r
- Passport cover size fixed to 2.75 × 4.25 in (was 3.25 × 4.75).

### 2026.12.10-q
- Each printed thread card lists its parts by number with their color: 1-1 Buckle, 1-2 Skin… (the name comes from the name box next to each color; no name leaves a line to write one).
- The card's picture has a small tag (1-1, 1-2…) set inside each part, so the customer can match every number to its spot on the canvas. Tags move apart when parts are close. The on-screen card picture shows the tags too.

### 2026.12.10-p
- Printed thread cards are now just a guide to where each part is on the canvas: the card's number, its name and a big picture with that card's colors bright and everything else faded. No thread spots, holes or write-in lines.
- Cards you don't name are simply "Card 1", "Card 2"… Picking a card in a color's drop-down no longer jumps to its name box.
- A card with no colors picked yet shows the whole picture faded (not all bright) and says so, on screen and on the printout. Every card you've added prints.
- Saved cards, names and colors are kept as they were.

### 2026.12.10-o
- Print thread cards includes every named card, even one with no colors picked yet. Such a card prints with its number, name, picture and 4 blank spots (1-1…1-4) to fill in by hand. Before, cards without colors were left out, and if none had colors nothing printed.

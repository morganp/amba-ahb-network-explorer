# AMBA Design Kit

The design system behind the **AMBA Interface Explorer** family — interactive, signal-level
teaching tools for hardware engineers learning the AMBA bus protocols. Each explorer is a
self-contained page that steps a real transfer through a real topology, cycle by cycle, with
every wire, block and register visible while it happens.

These are teaching tools, not marketing pages. Everything in this kit exists to make a
protocol legible: a wire whose colour tells you what is on it, a waveform that lines every
channel up on one time axis, a trace log that names the rule that just fired, a block card
that shows its own state.

---

## Products in the family

| Surface | What it is |
|---|---|
| **AMBA hub** (`index.html`) | Family landing page — one card per interface, channel chips, status pill, link into each explorer. |
| **AXI Explorer** | AXI4 signal-level walkthrough: five channels, bursts, IDs, out-of-order completion. Accent hue 235. |
| **AXI Issue L Explorer** | Credit-based transport (IHI 0022L): credit ledger, grant→spend→stall→return stepper, multi-Resource-Plane interleave. Accent 165. |
| **ACE Explorer** | AXI Coherency Extensions: AC/CR/CD snoop channels, MOESI states, coherent read. Accent 195. |
| **APB Explorer** | Two-phase peripheral bus: SETUP → ACCESS, wait states, error response. Accent 70. |
| **APB Network Explorer** | Network-scale APB: requester → decoder → completers, live address decode, register targeting, waveform + trace. The newest and most complete explorer shape. |
| **LPI Explorer** | Low-Power Interface: Q-Channel clock/power gating, P-Channel power-state negotiation. Accent 155. |
| **LPI Network Simulator** | System-scale LPI: PPU → LPD-Q → leaf components through clock gates, combiners and a P-to-Q converter, driven by on-card controls. |
| **AXI Directions study** | A visual-direction study (three takes) — not a shipped explorer. |

### Sources this kit was built from

Not all readers will have access; recorded here in case they do.

- **AXI family (canonical source)** — `https://claude.ai/design/p/7a03ea55-3f9e-46dc-902d-08be0401a4a2`
  Read: `AGENTS_NETWORK_BUILDER.md`, `CLAUDE.md`, `HANDOFF.md`, and
  `public/{index.html, AXI-Explorer.dc.html, AXI-Explorer-Directions.dc.html,
  AXI-IssueL-Explorer.dc.html, ACE-Explorer.dc.html, APB-Explorer.dc.html,
  LPI-Explorer.dc.html, LPI-Network.dc.html}`.
- **LPI explorer** — `https://claude.ai/design/p/8846441a-a7ba-4c5f-a3bc-eadf81ba4e58`
  (`LPI-Network.dc.html`).
- **APB network explorer** — `https://claude.ai/design/p/b22c4f21-7cdf-45b0-927b-ba8b31940df9`
  (`APB Network Explorer.dc.html`).
- Protocol facts trace to the Arm specifications and TRMs the explorers name in their own
  provenance lines: AMBA AXI (IHI 0022), AMBA APB, AMBA LPI, and the CoreLink PCK-600 TRM.
  A copy of the Power Policy Unit architecture spec (ARM DEN 0051E) sits in the source
  project's `uploads/`.

**No logo or brand mark exists in any source.** Nothing has been drawn to fill the gap: the
name is set in plain type wherever a mark would go (see the Wordmark card).

---

## ADHERENCE CORE — drawing hardware network diagrams

The rules below are reproduced verbatim from `AGENTS_NETWORK_BUILDER.md` in the canonical
source project. They are the non-negotiable core of this design system: every diagram, every
explorer, every slide built with this kit must satisfy them. They are written as corrections,
because every one of them was learned by getting it wrong first.

### 1. One block, drawn once

If a block appears twice in a diagram, the diagram is wrong — even if the two
appearances are "the same block seen from two interfaces". A reader counts boxes.

The failure mode is subtle: you draw CPU on its Q-Channel row, then want to show
the clock reaching it, so you add a ghost/port/reference box for the clock. Now
there are two CPUs. **Draw one CPU with two ports instead.**

Corollary: if two levels of a progressive diagram show the same block reached by
different interfaces (Q-Channel at L2, P-Channel at L4), the later level must
*replace* the earlier connection, not add to it. Check by counting.

### 2. Flex/grid cannot express multi-port connectivity — use one SVG

A row of divs with wire-shaped spans between them only expresses **one axis of
adjacency**. The moment a block has ports on more than one edge (a clock gate:
`clk_in` left, `clk_en` top, `clk_out` right) the div approach silently produces
nonsense — signals chain end-to-end so an enable appears to *become* a clock.

Symptoms that mean "stop patching, switch to SVG":
- a connector needs to reach a block in a different flex row
- you are absolutely positioning a line inside a content-height container
  (it cannot span past its own box — this cannot be fixed with pixels)
- two wire segments are colinear but at different `y`, so they read as a kink
- you are adding margins to make a wire "sit near" a port

**Draw the whole sub-circuit as one SVG.** Every terminal then shares one
coordinate system and cannot drift apart. Prefer one SVG per *level* or per
*sub-circuit*, not per wire.

### 3. Every signal terminates on a port, not in the air

A wire must start at a pad and end at a pad or an arrowhead on a block edge.

- **Port pad**: small filled rect (≈5×6px) centred on the wire, on the block's edge.
- **Arrowhead**: apex ON the edge, base *outside* the block. Getting this
  backwards points the arrow into the block interior and reads as an output.
- Label the port with its real signal name (`clk_en`, `devq_qreqn_o`) next to the pad.
- A wire that ends in a text label and nothing else ("to CPU") is unfinished —
  route it to the actual block.

Route **around** blocks, never through them: go below/above, then turn into the
edge. A line crossing a box reads as a short circuit.

### 4. Clocks are waveforms, not textures

A CSS `repeating-linear-gradient` is a barcode. It has no rise/fall edges, no
period, and cannot terminate on a port.

Draw a real square wave as an SVG path: baseline `lo`, high `hi`, period `p`,
alternating `L x,lo L x,hi L x+p/2,hi L x+p/2,lo`. Draw it 2× the visible width,
clip it, and animate a `translateX` of exactly one period — so it loops seamlessly.

- **Direction matters.** A signal travelling left-to-right must march
  left-to-right: `from{translateX(-p)} to{translateX(0)}`. The reverse looks
  like the clock is running backwards and users notice immediately.
- **Stopped ≠ frozen.** A gated clock is a dashed flat line held at its idle
  level, visibly different from a paused animation.
- **A clock has a source.** It comes from a clock tree, PLL or pad — usually
  *not* from the block that gates it. If the wave starts at the PPU's edge,
  readers conclude the PPU generates it. Give it its own origin terminal with a
  caption.

### 5. Protocols vs. wires — do not conflate them

Draw them differently, because they *are* different:

| | drawn as |
|---|---|
| Handshake channel (Q, P) | line with arrowheads at **both** ends, named `Q-Channel` |
| Single control wire (enable, reset) | one arrowhead, labelled "one wire, no handshake" |
| Clock | waveform |

A clock gate has an **enable**, not a Q-Channel. What carries the Q-Channel is
the *controller* wrapped around the gate. Blur this and the whole diagram
teaches the wrong mental model.

### 6. Progressive levels: each adds exactly one idea

Start at the smallest arrangement that still teaches something (for LPI: 3 blocks
— controller, component, gate). Every level after adds one concept to the
previous picture, and the copy for that level must mention **nothing that is not
on screen**.

Things that silently break when you insert a level:
- header/chain chips gated by level number (`at: N`)
- default selection (`state.sel`) pointing at a block that no longer exists at L1
- status/log strings naming an aggregator that only exists from L3
- labels derived from the wrong device list (`qDevs` when the level uses `pDevs`)

Grep for every hardcoded block name in strings after any renumber.

### 7. Simulator state must be visible on the block, not only in a log

Each block shows its own state (`Q_RUN`, `clk_en = 1`, `passing`/`blocking`), and
each wire shows what is on it right now. Idle wires are grey and static —
**motion must always mean real traffic**, or the animation is decoration.

Controls belong on the cards, not behind right-click alone. Right-click is an
accelerator, never the only route; a user who does not know it exists must still
be able to drive everything.

### Checklist before shipping a diagram

- [ ] Every block appears exactly once
- [ ] Every wire ends on a pad or an arrowhead, on an edge
- [ ] No wire crosses a block
- [ ] Arrowheads point *into* the edge they terminate on
- [ ] Clocks march in the direction they travel; stopped clocks look stopped
- [ ] Clock sources are not implied to be the controller
- [ ] Handshakes have two arrowheads; single wires have one
- [ ] Copy for the level names only blocks visible at that level
- [ ] The diagram fits the canvas at default width, or scrolls deliberately
- [ ] Screenshot it. Diagram bugs are visual and do not appear in the DOM.

### Working method

Screenshot after every geometry change — `eval_js` measurements confirm numbers
but will not tell you a wire looks like it kinks. Measure coordinates
(`getBoundingClientRect`) when you need to prove two things touch: "card right
edge = wire left edge" is a fact; "looks connected" is not.

---

## CONTENT FUNDAMENTALS

**Voice: plain, second-person, no hype.** The reader is a hardware engineer. Copy explains
what the signals do and what to press, and nothing else. There is no marketing register
anywhere in the family — no "powerful", no "seamless", no "revolutionise", no exclamation
marks.

**Every claim about signals is technically exact.** Names, widths, polarity and timing come
from the spec, verbatim: `QACCEPTn` keeps its `n`, `dev_qacceptn_i<X>` keeps its index form,
`PREADY` is not "the ready signal". If a rule has a condition, the condition is stated:
"`ctrl_qacceptn_o` goes LOW only when *all* devices accepted". Vague verbs ("handles",
"manages") are replaced with the mechanism.

**Second person for actions, third person for the protocol.** You are told what to press;
the protocol is described as fact.

> Every component is clickable — **press a block** to point the transfer at it, then set the
> address and data below and press **1 CLK** to advance the model.

> APB is the low-power, low-bandwidth member of AMBA — built for register and peripheral
> access. Every transfer is just two phases: a one-cycle SETUP, then an ACCESS phase the
> completer can stretch with wait states. No bursts, no pipelining.

**Sentence-case everything except signal names and eyebrows.** Headings are sentence case
("A simple two-phase peripheral bus", "Drive the network yourself"). Eyebrow labels are
uppercase mono with wide tracking (`NETWORK`, `EXPLORE`, `REGISTERS · click to target`).
Signal names are always exact spec casing, always mono.

**Colour is used as vocabulary inside prose.** When copy explains the animation, the words
are tinted to match the wires they describe: "<span>blue moving right</span> is address and
write data going out, <span>green moving left</span> is a completed transfer coming back,
<span>amber</span> a completer stalling with PREADY low, <span>red</span> an error response."

**Levels are titled by what they add**, 2–4 words: "One completer", "Add the decoder",
"Two completers", "Wait states". Trace lines are one sentence, past-tense-of-fact, naming
the rule: "PENABLE high. Completer holds PREADY low — one wait state."

**Provenance is always stated.** Every explorer's rail carries a line saying which spec or
TRM the port names follow ("Signal names follow the AMBA APB specification.", "Blocks are
CoreLink PCK-600 components. Port names follow the PCK-600 TRM."). Never imply a rule the
spec does not state; when something is a house simplification, say so.

**No emoji, anywhere.** Not in copy, not in cards, not in the trace. Unicode is used only
for arrows and mathematical glyphs: `→`, `←`, `·`, `×`, `–`. Hex addresses use underscore
grouping: `0x4000_1000`.

---

## VISUAL FOUNDATIONS

**Palette.** One dark neutral family, hue 258, at very low chroma (0.005–0.013) — every
surface, line and text step is a lightness step on that one hue, which is why the accents
read so cleanly on top. Page `L 0.145`, header `0.13`, diagram canvas `0.128` (the canvas is
*darker* than the page, so a diagram reads as a recessed instrument panel), cards `0.175`,
note cards `0.155`, blocks and chips `0.20`. All colour is authored in `oklch()`; mixes use
`color-mix(in oklch, …)`. Tints are systematic: **14% fill, 38% border** for a chip in its
own hue, 12% fill for status pills.

**Accents are assigned, never chosen.** One hue per interface — AXI 235, ACE 195, LPI 155,
APB 70, Issue L 165, P-Channel 300 — and one per channel — AW 35, W 90, B 155, AR 235, R 305,
AC 195, CR 330, CD 275. A new page gets a hue that is not already taken, and the assignment
is then permanent. Never re-use another interface's hue for decoration.

**Signal semantics are the heart of the system.** Wire colour means what is on the wire:
blue `--sig-request` travelling out, green `--sig-accept` coming back, amber `--sig-stall`
for a stall or a raised activity line, red `--sig-error` for a deny or error response, grey
`--sig-idle` for no traffic. Grey wires never move. Motion always means real traffic.

**Type.** Two faces only. IBM Plex Sans (400/500/600) for headings and prose; JetBrains Mono
(400/500/600/700) for every signal name, port, address, cycle count, eyebrow and control
label. The split is semantic, not decorative: **if it names something in hardware, it is
mono.** Display 46px/-0.025em, page titles 40px/700/-0.022em, section h1 30px/600/-0.02em,
page subtitle 23px/700. Prose 17px at 1.65 capped at 76ch; card copy 14px at 1.6;
mono meta 12px → 8.5px. Eyebrows are 10–11px mono, uppercase, tracked 0.16em–0.3em.
`text-wrap: pretty` on prose.

**Spacing and layout.** 4px base, but the source's real off-grid values are kept verbatim
(13.5px, 15.5px, 9.5px, 11px paddings) — never snapped to a grid. Fixed layout: sticky
header at `top: 0`, 252px left rail sticky at `top: 78`, content column `32px 38px 90px`
capped at 1180px, hub grid `repeat(auto-fit, minmax(310px, 1fr))` with 18px gaps. Waveforms
are 64px per cycle with a 118px name gutter and 34px rows.

**Radii.** 2px wire caps and port pads, 6px chips, 7px nav rows and level tiles, 9–10px
topology blocks, 11px note cards, 12–14px panels and canvases, 20px status pills. Note cards
are the one asymmetric shape: `0 11px 11px 0` with a 2px accent left border.

**Cards.** Flat fill, 1px `--line-card` border, no drop shadow at rest. A card's identity
comes from a **2px top border in its accent hue** (hub cards, phase cards, inspector) or a
2px left border (note cards). Shadow appears only on hover and only as an accent glow:
`0 0 0 1px <accent 40%>, 0 18px 42px -16px <accent>` with `translateY(-4px)`. A selected
block gets `0 0 0 1px <accent 40%>, 0 0 22px -8px <accent>` and its label switches to the
accent colour.

**Backgrounds.** No images, no gradients, no illustration, no texture, no grain — a diagram
of a bus protocol is the only picture on the page. The single gradient in the whole system is
the 6px dashed `repeating-linear-gradient` used to draw a *held* wire, and that is a signal
state, not decoration. There is no photography, so there is no imagery colour temperature to
match; the palette's own cool 258 hue is the visual temperature.

**Transparency and blur.** Used in exactly two places: `backdrop-filter: blur(6px)` on the
sticky header, and `color-mix(… n%, transparent)` tints for chips, pills and glows. No frosted
panels, no scrims, no protection gradients — text sits on solid fills, so it never needs one.

**Animation.** Linear and short, and it always carries information. Flow dots travel a wire
in 1.6s linear (`flowR` / `flowL`, keyed on `left` so they cross the whole wire); routed SVG
edges march their dash at 0.9s (`flowF` / `flowB`); clocks march exactly one period at 0.9s
(`clkMarch`); ready pills pulse a halo over 2.2s ease-in-out; a raised-but-unanswered line
breathes with `softPulse`. Interaction transitions are 120–140ms `ease` on transform, border
and shadow. Nothing bounces, nothing springs, nothing eases in over half a second.

**Hover.** Rows lighten to `--surface-hover` (`L 0.21`); cards lift 4px and gain an accent
ring plus a coloured glow; links lighten within their own hue (`0.78 → 0.88` L). Nothing
changes size on hover except that 4px lift.

**Press / active.** Controls are chips: pressing one switches it into its engaged state
(accent 16% fill, 44% border, accent text) rather than shrinking or darkening. State is
communicated by the engaged style persisting, since these controls are stateful — `RUN`
becomes `PAUSE`, a stall control stays lit while the stall is armed.

**Scrollbars and selection are themed:** 10px thumbs at `L 0.34` (hover `0.42`), transparent
track; `::selection` is the page accent at 30–35% alpha.

**Density.** High but never cramped: a full explorer shows a topology diagram, an inspector,
a register table, a waveform and a trace log on one scroll. Padding is generous inside panels
(18–24px) and tight inside chips (4–5px vertical).

---

## ICONOGRAPHY

**There is no icon set, and that is deliberate.** Not one SVG icon, icon font, sprite sheet
or PNG glyph appears anywhere in the source projects. Nothing has been substituted from a CDN,
because introducing Lucide or Heroicons here would invent a visual language the family does
not have.

What is used instead:

- **Unicode arrows and marks, in the mono face**: `→` for hop chains, phase progressions and
  "Explore" affordances; `←` for back links; `·` as the universal separator (`T7 · ACCESS`,
  `L4 · APB4`); `×` and `–` in ranges and error marks. Arrow glyphs are always tinted to the
  accent or signal colour of the thing they belong to.
- **Geometric primitives as status marks**: a 7×7px square with 2px radius as the nav row
  dot, a 7px circle as a status-pill dot or a flow dot, a 5px circle as a rules bullet, a 3px
  rounded bar as a wire. These are `<div>`s and `<span>`s, not icons.
- **SVG is reserved for circuitry** — square-wave clocks, routed edges, arrowheads on block
  edges, port pads. Arrowheads are `<marker>` elements, sized 7×7, in the edge's own colour.
- **Signal names do the work an icon would do.** A block is identified by its name in mono
  and its role line, never by a pictogram.
- **No emoji, ever** — including in trace logs and controls.

If a future surface genuinely needs UI icons (a settings gear, a download tray), raise it
rather than adding a set silently: the correct answer is probably still a mono word.

---

## Components

Reusable primitives, grouped by concern. Each directory has a `@dsCard` HTML showing its
states, and each component a `.d.ts` props contract plus a `.prompt.md` usage note.

**`components/shell/`** — the explorer frame
- **ExplorerShell** — full page shell: sticky header, hop chain, EXPLORE rail, content column
- **HopChain** — live hop-chain breadcrumbs for the header
- **SidebarNav** — EXPLORE / REFERENCE rail with provenance note
- **ClockControls** — 1 CLK / RUN / RESET plus the `T<n> · phase` readout

**`components/diagram/`** — the network canvas
- **BlockNode** — a block card with its live state and its own controls
- **Wire** — a single wire in a flex row: port label, live signal colour, flow dot, message
- **WireEdge** — a routed wire inside a network SVG, with arrowheads and dash march
- **ClockWave** — a clock as a real square wave; gated clocks look stopped
- **EdgeLabel** — a wire's signal name pinned in canvas coordinates

**`components/signals/`** — signal vocabulary
- **SignalChip** — a signal or channel name chip in its channel hue
- **DirBadge** — which side drives a signal
- **StatusPill** — Ready / Soon / error pill with optional pulse

**`components/data/`** — the instruments
- **Waveform** — cycle-accurate waveform with clock, single-bit and bus rows
- **TraceLog** — cycle-by-cycle trace naming the rule that fired
- **RegisterTable** — register block / address map, rows clickable to target a transfer
- **ReferenceTable** — signal · encoding · meaning rows for the REFERENCE view

**`components/teaching/`** — progressive explanation
- **LevelLadder** — the level tiles for a progressive diagram
- **NoteCard** — the one-sentence note for what a level adds
- **InspectorCard** — selected block: description, rules, real ports

### Intentional additions

Everything above has a direct counterpart in the source explorers. Two are consolidations
rather than new inventions, noted for honesty:

- **ExplorerShell** composes the header + rail + clock pattern that every explorer re-writes
  by hand, so a new explorer starts as a real screen rather than an empty page.
- **EdgeLabel** is the wire-label pattern from the same canvases, extracted so the canvas owns coordinates and the label owns its own style.
- **WireEdge** extracts the routed-SVG-edge pattern from the APB and LPI network canvases
  into one component, because rule 2 of the adherence core makes it mandatory.

---

## Templates

- **`templates/protocol-explorer/`** — a working protocol explorer: sticky header with live
  hop chain, EXPLORE rail, clock controls, level ladder, network canvas with routed edges,
  block inspector, register table, waveform and trace log. Start every new explorer here.

---

## Index

| Path | What it is |
|---|---|
| `readme.md` | This file — context, adherence core, content and visual foundations, index |
| `SKILL.md` | Agent-skill front matter for using this kit outside the platform |
| `styles.css` | Global entry point — `@import` lines only |
| `tokens/colors.css` | Surfaces, lines, text, protocol accents, channel hues, signal semantics |
| `tokens/typography.css` | Font stacks, display / prose / mono scales, eyebrow tracking |
| `tokens/spacing.css` | Spacing scale, radii, layout metrics |
| `tokens/motion.css` | Flow, dash-march, clock-march, pulse keyframes and durations |
| `tokens/fonts.css` | IBM Plex Sans + JetBrains Mono (loaded from Google Fonts) |
| `guidelines/*.card.html` | 15 foundation specimen cards (Colors, Type, Spacing, Brand) |
| `components/{shell,diagram,signals,data,teaching}/` | 19 components with contracts, prompts and cards |
| `templates/protocol-explorer/` | The protocol-explorer starting screen |
| `thumbnail.html` | Homepage tile |

### Font substitution

No font binaries exist in the sources — both faces are loaded from Google Fonts exactly as
the explorers do (`IBM Plex Sans` 400/500/600, `JetBrains Mono` 400/500/600/700). If you have
licensed local copies, drop them in `assets/fonts/` and replace the `@import` in
`tokens/fonts.css` with `@font-face` rules.

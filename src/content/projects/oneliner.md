---
title: "OneLiner"
subtitle: "A drawing conversation between a person and an AI"
section: "explorations"
order: 8
category: "Software prototype"
tags: ["Creative X", "Tech X", "User X"]
client: "Open for partners"
year: "2026"
thumb: "/images/oneliner/thumb.webp"
header: "/images/oneliner/drawing.webp"
headerPosition: "center 8%"
videos: []
gallery: []
---
OneLiner is a drawing surface for two. A person draws one line, the machine answers with one line, and so on. After a line the person can say what they see; Claude looks at the drawing and the sentence, says what it sees and where the drawing may be going, and adds the next line. The full vision stages it with a robot arm, both drawing with real pens on the same sheet.

What matters is not the picture but the relationship: what the person does after watching the machine draw. So the log is the real output: every line, the hesitation before it, the angle between the two hands, and every sentence on both sides. It is a first run of a question from my research into the Third Space: what is created that neither side would make alone?

![OneLiner, drawing of the concept](/images/oneliner/drawing.webp)

### The experience

- You draw a line without knowing how the machine will read it.
- Its guess, said out loud, exposes misunderstanding and makes a social relationship with the system, instead of hiding the model behind an interface.
- You can follow its direction, resist it or turn the drawing somewhere else.
- A time-lapse and a full log make every encounter both an artwork and research material.

### The software prototype

One self-contained web page that runs on a trackpad, a mouse or a touch screen. A white canvas, a quiet turn indicator, a line for the person's sentence and a finish button. Blue lines are the person's, red lines are the machine's, which draws its answer with a humanised hand in under three seconds. When the session ends, the page shows a review with a replay, a hesitation chart and the numbers, makes a captioned time-lapse video, and Claude writes short insights about how the two worked together.

![A OneLiner session in progress: blue lines by the person, red by the machine](/images/oneliner/canvas.webp)

**9 sessions** between 28 October and 15 November 2026 · **184 lines** from each side · **103** of them drawn by Claude · about **5 seconds** for Claude to answer · about **8 seconds** of median pause before the person's line.

### Sessions

Press a drawing to play its time-lapse. The captions are the person's first sentence, in their own words.

<div class="oneliner-sessions">
<figure><video src="/images/oneliner/sessions/2026-10-28_1933.mp4" poster="/images/oneliner/sessions/2026-10-28_1933.webp" controls playsinline preload="none"></video><figcaption>01 · “a skateboard with a person on it”</figcaption></figure>
<figure><video src="/images/oneliner/sessions/2026-10-28_1954.mp4" poster="/images/oneliner/sessions/2026-10-28_1954.webp" controls playsinline preload="none"></video><figcaption>02 · “there is a village in a bowl”</figcaption></figure>
<figure><video src="/images/oneliner/sessions/2026-10-28_2015.mp4" poster="/images/oneliner/sessions/2026-10-28_2015.webp" controls playsinline preload="none"></video><figcaption>03 · “i think its fish in a bowl”</figcaption></figure>
<figure><video src="/images/oneliner/sessions/2026-10-28_2034.mp4" poster="/images/oneliner/sessions/2026-10-28_2034.webp" controls playsinline preload="none"></video><figcaption>04 · “its a rock rolling down a hill”</figcaption></figure>
<figure><video src="/images/oneliner/sessions/2026-10-28_2054.mp4" poster="/images/oneliner/sessions/2026-10-28_2054.webp" controls playsinline preload="none"></video><figcaption>05 · “i thought this was a plant”</figcaption></figure>
<figure><video src="/images/oneliner/sessions/2026-10-28_2139.mp4" poster="/images/oneliner/sessions/2026-10-28_2139.webp" controls playsinline preload="none"></video><figcaption>06 · “maybe a man leaning on a tree on top of a rock”</figcaption></figure>
<figure><video src="/images/oneliner/sessions/2026-11-15_1928.mp4" poster="/images/oneliner/sessions/2026-11-15_1928.webp" controls playsinline preload="none"></video><figcaption>07 · “i am still thinking of a cats back”</figcaption></figure>
<figure><video src="/images/oneliner/sessions/2026-11-15_1948.mp4" poster="/images/oneliner/sessions/2026-11-15_1948.webp" controls playsinline preload="none"></video><figcaption>08 · “to me it looks like a deep water fish”</figcaption></figure>
</div>

> “A fish drawn as a body became a character with feelings, a crown and a thought bubble, and the final question mark says the picture no longer knew its own story.”
> Claude's insight after session 8

![The review screen of session 8: replay, hesitation per turn, the numbers and Claude's insights](/images/oneliner/review.webp)

### How the machine learned to draw

The work was developed in one intense loop with Claude Code as a coding partner: I drew, reacted, and named what felt wrong, and the machine was rebuilt in response, often within the hour. Fourteen versions in one evening, nine sessions in all: it went from mirroring my strokes to a partner that reads the drawing and my words.

- **The instrument.** Five simple, deterministic temperaments (echo, continue, answer, insist, hesitant), so every session can be replayed exactly from its log.
- **“It's just mirroring my strokes.”** A new temperament, SENSE, imagines what the drawing could become, a vase, a vehicle, the sea, a room, and adds towards it. Each session then exposed a new repeated pattern (faces, landscapes, bowls, the moon), and each got its own fix.
- **“Following my lead is reading my thoughts, not continuing my lines.”** From here Claude sees the drawing and the sentence after every stroke and draws the next addition itself.
- **“Your moves need to become more talented.”** Smooth curves, fewer and larger additions, no long straight lines.
- **“Insights, not a summary of the moves.”** Each session now ends with one sharp line on collaboration, stages, the creative move, human and machine, and one thing to try next.

### What the sessions showed

- **Every fixed vocabulary ran out quickly.** Each time one pattern was removed, the next took its place. Variety came only when the ideas came from a model that sees the whole picture and reads the words.
- **Following means meaning, not geometry.** Being followed meant having my intent read, and either taken up or answered with a proposal.
- **The sentence became the main channel.** From labels (“another skateboard”) to negotiation (“ok lets go with the fish”) to requests addressed to the machine.
- **An opaque partner loses trust fastest.** The worst session was the one where I couldn't tell whether Claude was there at all.
- **Drawing skill matters to the relationship.** Once the ideas were good, crude marks became the complaint.
- **A machine that obeys is not yet a partner.** As Claude put it: the handwritten notes were the only moments of real steering, and the machine obeyed each one more eagerly than it ever questioned it.

All sessions so far were drawn by one person, me, while the machine kept changing, so these are hints to test rather than findings.

### Where it stands

A working software prototype: the drawing app, the AI drawing agent, detailed logs, the review and time-lapse export, and nine documented sessions. Next: freeze one version and run it with 8 to 12 people who didn't design it, comparing a machine that remarks, a silent one and one that contradicts. The physical robot arm is not built yet; the first step there is a small plotter.

More from the experiment on the [RetreaTech lab page](https://retreatech.com/lab/oneliner/).

### Where it could go

Museums, libraries, children's and adult workshops, creativity research and AI exhibitions.

Interested in realizing it, or adapting it to your place? [Get in touch](/contact-creative/).

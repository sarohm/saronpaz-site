---
title: "SubText"
subtitle: "A street light that speaks in Morse code"
section: "explorations"
order: 5
category: "Working prototype"
tags: ["Public X", "Tech X", "Social X"]
client: "Open for partners"
year: "2026"
thumb: "/images/subtext/thumb.webp"
header: "/images/subtext/drawing.webp"
headerPosition: "center 8%"
videos: ["-EU3B55zuYs", "file:/images/subtext/amsterdam.mp4"]
gallery: []
---
SubText turns light into a public language. A light on a street-light pole sends text as Morse-code flashes. Any phone with a camera can find the light, learn its timing and translate the flashes into readable text, with no network connection.

![SubText, drawing of the concept](/images/subtext/drawing.webp)

### The experience

- A distant light seems to blink at random, until someone raises a phone and reveals the hidden message.
- It makes a quiet kind of communication across a square, a harbor, a river or a border.
- In a second mode a phone screen becomes the transmitter, so it works without any dedicated hardware.
- Messages can come from curators, communities or the participants themselves.

### How it works

- An Arduino turns Hebrew or English text into short and long pulses and drives the light.
- A browser-based camera reader finds the bright point, measures the pulse length and decodes the message on the phone.

### Ten lanterns

*A penumbra is a message you can see but cannot yet read.*

In December 2026 SubText became a proposal for a city, developed with Zvika Markfeld as [ForReal Team](/portfolio/forreal/) and submitted to two light festivals: Amsterdam Light Festival, Edition 16, and Allt ljus på Uppsala 2027.

![SubText in Uppsala, a visualization](/images/subtext/uppsala.webp)

Ten existing street lanterns stand in sequence, and each one blinks a single word in Morse code. The words belong to the people passing by. Anyone can choose to read a light, or to write one word to it.

Nobody joins the words into a sentence. If there is one, it is assembled only in the head of the person walking the route. On a given evening the line might read *grief, bicycle, mother, now*. Nobody wrote that. Everybody did.

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px">
<img src="/images/subtext/read.webp" alt="Reading a lantern: the phone decodes the word mother, a visualization" />
<img src="/images/subtext/write.webp" alt="Writing to a lantern: the word now, waiting in the queue, a visualization" />
</div>

- **Read it.** Stand at a lamp and decode a word with nothing but patience, using the Morse key at eye level, or aim a phone at the light.
- **Write it.** One word, from anyone passing. That is the whole constraint, and it is deliberate.
- **Keep it.** The street forgets, but an open log keeps every word the city sent.

### Two cities

**Amsterdam.** From a canal boat, the work is a rhythm travelling along the quay: ten points of light pulsing in sequence, which need no decoding to be beautiful. From the land it becomes legible, and writable.

![SubText on an Amsterdam canal, a visualization](/images/subtext/amsterdam.webp)

**Uppsala.** The festival's theme is time, and Morse is a code made of time. A dot and a dash differ only in how long the light stays on. Look away and the word is gone. An obsolete code on an old lantern, in a city whose university turns 550 in 2027, is a small argument about what knowledge survives and why.

### Borrowing a lantern

Nothing is added to the street: no new object, no plinth, no pole. Custom LED panels clamp around the lantern from the outside, so it keeps its silhouette, and the electronics sit in a box on the post, at eye level, with a QR code. The lantern is never opened and nothing is drilled. When the festival ends, the lanterns are handed back unchanged.

[![Technical sketch of the lantern add-on](/images/subtext/technical-sketch.webp)](/images/subtext/technical-sketch.webp)

### Where it stands

The phone reader and the Morse transmitter are built and open source, in Hebrew and English, and the decoder passes every simulated camera test. A web console that gives each of the ten lanterns its word is running. The lantern firmware is written but has not yet run on its board, and the LED panels are still to be built. [Try the reader](https://sarohm.github.io/SubText/).

### Where it could go

Harbors and lighthouses, memorial evenings, schools and coding workshops, separated communities and light festivals.

Interested in realizing it, or adapting it to your place? [Get in touch](/contact-creative/).

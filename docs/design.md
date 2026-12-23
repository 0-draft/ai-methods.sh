# Visual design

The site asks who signs off where, so it is drawn as a Japanese approval sheet (決裁書). Every visual device comes from that form and carries a meaning.

| Mark | Meaning |
| --- | --- |
| Round vermilion seal (`H`, or `人` in Japanese) | A human approves. |
| Square ink stamp (`AI`) | The AI approves. |
| Empty box | The method covers the phase and nobody signs. |
| Slash through the box | The method does not cover the phase. |
| `?` | Unverified. |
| Circled word | A selected choice in a filter. |
| Ruler with a pointer | Position between human and AI. |

## Rules

- Black on white, with grey for inner rules, header fills and secondary text. Vermilion is the only colour and means a human approved. The logo repeats the two marks; nothing else is coloured.
- The typeface is BIZ UDPGothic, a face made for Japanese business documents. Code uses BIZ UDGothic. Japanese glyphs load only on Japanese pages.
- A mark must read without colour: shape and letter come first.
- Comparable things go in a table. Dated things go in a `ledger` list.
- A filter option shows how many methods it would return, and one that would return none is disabled. An empty result says what to do.
- Compare takes three methods on a wide screen and two on a phone. Its header row stays visible, and picking one more replaces the last pick.
- On a phone a wide table becomes labelled blocks; only the home matrix scrolls sideways.
- Colours live in `src/styles/global.css`. `src/lib/map.ts` repeats them for the README image, so change both.

## Do not add

- A second accent colour, or vermilion on anything that is not a human approval.
- Gradients as decoration, shadows, glass, pills, rounded cards or card grids.
- Small labels above headings, uppercase labels, monospace labels, arrows after link text.
- Colour for rings. The word is enough.
- Entrance or scroll animation.

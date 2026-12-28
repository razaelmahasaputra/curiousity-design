# Curiosity Design replaces Midnight Fox as the design language

The site's visual identity rules from ADR 0001 to ADR 0004 (mandatory monochrome navy, no second accent, no surface gradients, spring `bounce: 0`, anti-terminal motif policy) are retired as a package, and the design language is re-founded as **Curiosity Design**: a language whose fun lives in motion and micro-interaction, not in busy color or copy. The owner chose a controlled break ("bebas terkendali") over both keeping the old boundaries and freeing everything: the old rules fall, and Curiosity Design's own enumerated rules replace them. Midnight Fox survives only as the historical name of the palette, not as the name of the language.

## Considered Options

- **Combination "Midnight Fox"** (monochrome skin + prompt voice + live-proof behavior + playful rhythm, four layers in one): rejected by the owner in favor of a pure Fun Systems direction, so the language has one clear character instead of four.
- **Keep all ADR 0001-0004 boundaries**: rejected by the owner ("bebas, tinggalkan batas lama"); the boundaries were treated as the source of genericness, not as the identity.
- **Free-for-all** (new palette, light mode, many accents, gradients everywhere): rejected in favor of a controlled set of replacement rules, so the result is still a language rather than accumulation.
- **Curiosity Design (chosen)**: pure Fun Systems character, named by the owner, implemented first as a pilot on the website (all pages plus the project modal), and only later propagated to `Mux-NF`, `cosmos`, and subdomains if the pilot proves it.

## Consequences

- The dark navy canvas (`#030409`) and favicon blue (`#193d9a` solid, `#7393e8` text) are **re-chosen** under the new language, not inherited: the Fox Spark is a star and needs a night sky, and the brand mark lives on navy. GitHub language colors on repo cards are adopted as secondary data color; the blue remains the only accent for actions and states.
- Geometry changes: cards and primary buttons get a fox-facet cut on the top-right corner; small controls (inputs, chips, secondary buttons) stay rounded or pill so they still read as controls.
- Motion changes: springy motion with measured bounce at entrance, press, and success moments; hover and passive scroll stay calm. The previous `bounce: 0` rule is retired.
- The four-point star on the brand mark's forehead is named **Fox Spark** and becomes the signature element: it appears only at real success moments (live data loaded, message sent, modal opened) and in bounded easter eggs (repeated logo clicks, the 404 page), never as general decoration.
- Data states get tone rules: a playful placeholder is allowed only for a genuinely empty state and must never resemble data; errors may be playful in tone but must state the failure explicitly and offer retry. Fabricated metadata remains forbidden.
- Reduced motion is honored without exception: under `prefers-reduced-motion`, the Fox Spark appears statically and bounce is off. This was explicitly re-decided after an initial "full animation anyway" answer, because the OS signal is an accessibility need, not a preference to override.
- Glass stays at the existing low dose (floating panels only: modal, status tooltip), re-adopted as a Curiosity Design rule rather than inherited.
- `DESIGN.md` is revised to specify Curiosity Design and `GLOSSARY.md` gains **Curiosity Design** and **Fox Spark** terms, with **Midnight Fox palette** marked historical. The pilot is implemented on branch `curiosity-design` (all pages plus the project modal); `website/preview` still reflects the old rules until the pilot is committed and merged.

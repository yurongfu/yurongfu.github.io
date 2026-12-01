# Yurong's Archive — Art Direction Bible

## Artistic Vision

Yurong's Archive is a handmade personal website with the feeling of an old
Japanese fantasy artbook transformed into a personal homepage around 2003. It
combines late-Showa romantic shoujo manga and vintage Japanese illustrated
magazines, early-Heisei gothic fantasy illustration, early-2000s Japanese
personal websites, and the dense, expressive layouts and elaborate decorative
framing of cherished independent web shrines.

The atmosphere is mysterious, romantic, intimate, slightly eerie, and lovingly
assembled by its owner. It should feel printed, collected, annotated, and
layered rather than polished into a contemporary portfolio template. Japanese
retro identity comes from the illustration, page rhythm, print sensibility,
and personal-web details—not from generic cultural motifs or invented
decorations.

The approved homepage direction is a compact illustrated masthead above an
asymmetrical old-web layout: a decorative navigation sidebar, a portrait-led
welcome section, irregular personal update panels, and a clearly visible
Projects / Arcana link. Preserve this as the starting composition. The portrait
may cross paper and frame edges. Projects / Arcana may use a separate tarot
orbit/card composition; do not turn the homepage itself into a tarot layout.

This is not a SaaS landing page, startup website, modern portfolio, or
conventional developer homepage.

## Color Palette

Preserve the established palette:

Primary:
- Dark Plum: `#342039`
- Smoky Mauve: `#715575`
- Crimson: `#A83F40`
- Sunset Orange: `#F05A24`
- Pale Lilac: `#DDD1DE`
- Ink Black: `#171316`

Accents:
- Antique Gold: `#B69A60`
- Parchment: `#E8DCCF`
- Dusty Rose: `#C9A7B5`

Gold is for fine borders, lettering, and ornamental details. Sunset orange
belongs mainly in illustrations and selected dramatic accents. Parchment,
slightly faded ink, and subdued mauve can create an aged printed-paper
impression without changing the palette or washing out legibility.

## Visual Language and Motifs

- Late-Showa and early-Heisei shoujo illustration sensibility: expressive
  characters, romantic silhouettes, detailed clothing, and dramatic
  composition.
- Vintage Japanese fantasy-magazine and illustrated-artbook framing.
- Early-2000s personal-site details: compact navigation, small badges, visitor
  counters, update notes, hand-kept labels, and modest animated GIFs.
- Aged printed paper, faded ink, subtle halftone or print grain, paper edges,
  antique lace, and fine repeating textures.
- Intricate gold frames, corner filigree, vintage dividers, seals, and layered
  diary-paper elements. Ornament should frame and guide the eye, not overwhelm
  the character or text.
- Gothic bats and bat wings, crescent moons, celestial marks, roses and thorny
  vines, angel feathers, chains, seals, and occasional gothic arches.
- Tarot imagery belongs especially to Projects / Arcana and its individual
  project cards.
- Handwritten marginal notes, chapter numbers, small captions, and slightly
  irregular spacing give the page its personal, collected character.

## Typography

- Decorative display serif: Cinzel Decorative
- Editorial headings: Cormorant Garamond
- Body: Inter or Source Sans 3

Keep the established type choices. Typography should remain literary,
expressive, and readable. Handwritten annotations may be used sparingly when
an approved font or artwork is available; do not approximate handwriting with
unreadable novelty type.

## Layout Principles

- Preserve the approved compact masthead, visible navigation sidebar,
  portrait-led welcome section, uneven personal widgets, site-news area, and
  prominent Projects / Arcana link.
- Favor dense, expressive, intentionally irregular page composition over
  evenly sized columns or repeated cards. Vary panel widths, heights, borders,
  and paper treatments.
- Let approved character art overlap frame or paper edges without distorting,
  recoloring, or obscuring it.
- Layer ornaments and textures around a clear reading hierarchy. Keep essential
  copy, navigation, and links legible.
- Use a continuous, scrollable page that feels like a personal digital diary.
- Keep the homepage distinct from the separate tarot-inspired Projects /
  Arcana experience.
- Reflow the handmade composition for mobile rather than shrinking a desktop
  grid. Keep navigation discoverable and text readable.

## Texture and Motion

Use approved raster textures and small decorative assets when available.
Textures should be subtle and tile cleanly; halftone and aged-paper effects
must not impair contrast or reduce page performance.

Animated details may include a small bat flap, a slow star twinkle, or a quiet
crescent shimmer. Keep them sparse, small, and decorative, like old personal
site GIFs. Respect `prefers-reduced-motion` by disabling or replacing motion
with a still image. Do not animate the whole page or make motion necessary to
understand an interaction.

## Strictly Avoid

- Generic AI-generated landing-page aesthetics
- Purple gradients, glassmorphism, neon, or modern SaaS components
- Oversized full-screen portfolio heroes or generic dashboard styling
- Showa cafe styling or an overly European Victorian visual direction
- Excessive European Gothic ornament that displaces the Japanese shoujo and
  fantasy-magazine influences
- Uniform three-column card grids, oversized rounded cards, and overly clean,
  minimalist editorial layouts
- Emoji as visual artwork or unapproved substitute illustrations
- Excessive floating particles, constant animation, or scroll hijacking
- Replacing, stretching, recoloring, or cropping supplied character artwork
  without approval
- Changing the established palette or inventing personal updates and facts

## Prioritized Asset Checklist

All artwork must be supplied or explicitly approved by the human art director.
Do not download, generate, or substitute artwork without approval. Dimensions
below are starting recommendations and may be adjusted to the final layout.

| Priority | Asset | Recommended format and approximate dimensions | Placement | Suggested filename |
|---|---|---|---|---|
| Existing | Character portrait | Transparent PNG or WebP with alpha; retain the supplied source dimensions and aspect ratio | Welcome section; overlaps the diary-paper edge | `public/illustrations/character.png` |
| 1 | Repeating aged-paper / damask texture | Seamless PNG or WebP, 256 × 256 or 512 × 512 px; subtle, tileable, low contrast | Page background, sidebar or paper panels | `public/textures/damask-paper-tile.webp` |
| 1 | Antique lace edge or corner trim | Transparent PNG or SVG; horizontal strip around 800 × 48 px, plus optional 128 × 128 px corner | Masthead, welcome paper edge, section dividers | `public/ornaments/lace-edge.png`, `public/ornaments/lace-corner.svg` |
| 1 | Ornate gold frame / filigree set | Transparent SVG for scalable linework or PNG at 2× display size; corner around 160 × 160 px, edge strips around 800 × 48 px | Welcome paper, side panels, feature link | `public/ornaments/gold-frame-corner.svg`, `public/ornaments/gold-frame-edge.svg` |
| 2 | Small animated bat | Optimized GIF, approximately 48 × 32 or 64 × 48 px; short, low-frame-count loop and transparent background if supported | Sidebar decoration or near the welcome illustration | `public/ornaments/bat-flap.gif` |
| 2 | Twinkling star marks | Transparent GIF, approximately 24 × 24 or 32 × 32 px; slow, subtle loop; include a still PNG | Sparse masthead and diary margins | `public/ornaments/star-twinkle.gif`, `public/ornaments/star-still.png` |
| 2 | Vintage divider | Transparent PNG or SVG; approximately 600 × 36 px at 2× display size | Between update entries, welcome text, and footer | `public/ornaments/vintage-divider.svg` |
| 2 | 88 × 31 website button | PNG or GIF, exactly 88 × 31 px; static by default, optional restrained animation | Sidebar badge area and outbound site links | `public/buttons/yurongs-archive-88x31.png` |
| 3 | Masthead illustration or seal | Transparent PNG or SVG; around 240 × 72 px, with a square 96 × 96 px seal variant if needed | Compact header beside or behind the wordmark | `public/illustrations/masthead-seal.png` |
| 3 | Rose, crescent, and tarot mini ornaments | Transparent PNG or SVG; each around 24–96 px square | Chapter labels, Arcana link, update notes | `public/ornaments/rose-mini.svg`, `public/ornaments/crescent-mini.svg`, `public/ornaments/tarot-seal.svg` |
| 3 | Handwritten marginal-note marks | Approved handwriting font or transparent PNG lettering, sized for short annotations | Welcome caption, date marks, margin notes | `public/ornaments/marginal-note.png` |

For animated GIFs, provide an equivalent still asset and ensure reduced-motion
users receive a non-animated presentation. Keep textures optimized and avoid
large full-page raster backgrounds.

## Creative Authority

The human art director controls visual design decisions. Preserve established
assets, colors, layout decisions, and approved references. Ask before adding,
replacing, downloading, or generating artwork or changing the visual direction.

## December 2026 redesign: the tarot chessboard

This direction replaces the old-web sidebar layout described above. The whole
site is now one game: a tarot spread laid on a chessboard.

- Palette: the eleven colour tokens from Yurong's design system (gold, red,
  inkblack, green, sage, antiquegold, lilac, ivory, petrol, redpurple, olive),
  defined in `src/index.css`.
- Composition: the homepage opens on "0 · The Keeper", an original SVG portrait
  of Yurong leaning over a board under a hanging lamp and lifting a queen
  (`src/components/AvatarScene.tsx`). Her eyes follow the cursor; the ivory
  pieces on her board are links.
- Drawing style: flat, slightly angular shapes, muted petrol/ivory/ink colour,
  dotted stitch lines and a printed grain, like a painted chess illustration.
- Structure: every section of the archive is a tarot card on a checked cloth
  ("The Spread"); every project on `/arcana` is a card whose emblem is a chess
  piece. Navigation is the top rank of the board (a8, c8, e8, g8).
- The opening animation (`public/intro/`) still plays before the homepage.

## Storybook revision (December 2026)

The board moved from the red velvet room to an old fairy-tale book.

- **Board:** one giant tarot card lies on the ground. Its printed frame (`public/scene/tarot-frame.webp`) holds the 8×8 grid, which is inked in code: a plum wash multiplied over the paper, hand-uneven ink lines and a gold rule. The banner reads "Yurong's Archive" and the oval reads "0".
- **Backdrop:** a castle-and-dragon panorama (`public/scene/backdrop.webp`) is wrapped on a curved backdrop. The valley runs on below the card, and the top and side edges fade into the dusk colour.
- **Dragons:** two cut-out paper dragons (`public/scene/dragon.webp`) sweep slowly across the far sky.
- **Keeper:** the keeper card and portrait are storybook plates. The keeper card's back uses `public/scene/card-back.webp`, which also appears as the face-down deck on the All cards page.
- **Pieces:** painted, waxed wood rather than lacquer.
- **Grading:** the canvas gets a light sepia grade in CSS.
- **Reading card:** a yellowed page with a double rule and a drop cap.
- **Images:** all source images come from Jimeng. Their watermarks were patched out by mirroring the symmetric side of each card. The panorama was cropped, and a 562 px band of plain vines was cut from the frame to make it roughly 3:4.

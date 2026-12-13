# VERDANT — Design Direction

## Brief

A premium plant nursery and gardening eCommerce storefront for Pakistani customers, with a customer account area and a complete admin console. Single brand, no vendors. The visitor is someone furnishing a home or balcony who wants beautiful plants *and* to know how to keep them alive. The page must drive one action: browse and add a plant (or pot) to the cart. Emotional register: calm, tactile, trustworthy, a little editorial. Proof available: real botanical species names, care facts, pot sizes, and honest delivery notes.

## Three directions considered

### 1. Glasshouse Modern
A bright, almost clinical greenhouse look: lots of white, one mint accent, oversized sans-serif type, rounded cards, soft shadows, floating pill navigation.
- **Reference lineage:** contemporary DTC wellness brands.
- **Type:** Space Grotesk + Inter.
- **Palette:** white, mint, charcoal.
- **Grid:** centred 12-col with generous gaps.
- **Risk:** reads like every other plant startup; visually close to the existing marketplace project in this workspace.

### 2. Herbarium Archive (chosen)
A botanical catalogue crossed with a premium nursery: warm ivory paper, forest ink, fine 1px rules, numbered index marks, an editorial serif for voice and a quiet geometric sans for utility. Photography sits in arch and organic masks like a glasshouse window or a pressed specimen plate.
- **Reference lineage:** Kew herbarium sheets, Japanese retail catalogues, European plant boutiques.
- **Type:** Marcellus (display) + Jost (body/UI).
- **Palette:** warm ivory `#F7F7F0`, forest `#203B2C`, botanical `#668568`, sage `#A7B89D`, earth beige `#D9CDBB`, clay accent `#A45A38`.
- **Grid:** asymmetric 12-col; hero split 0.92/1.08, category mosaic with a tall first tile and five supporting cells.
- **Nav pattern:** an editorial contents bar: numbered links (`01 Shop`) centred between the wordmark and utility icons, with a ruled underline that draws in on hover.
- **Hero idea:** oversized serif headline on the left, a full-height arch-masked campaign photograph on the right, caption and scroll cue over the image bottom.
- **Motion idea:** opacity/translate page fades, slow image scale on hover, marquee ticker with pause on hover, all disabled under reduced motion.
- **Risk:** serif-heavy can tip into wedding-stationery if not balanced with a matter-of-fact sans and real product data. The care-fact tables and admin console keep it grounded.

### 3. Night Garden
Cinematic dark green, deep shadows, giant photography, small gold type, full-bleed imagery.
- **Reference lineage:** luxury perfume and whisky sites.
- **Type:** Cormorant Garamond + Manrope.
- **Risk:** poor fit for a nursery’s daylight optimism, and a dark-first identity is already used by other projects here. Dark mode is still designed as a first-class theme (deep forest, ivory ink, sage accents), but not the primary face.

## Chosen direction

**Herbarium Archive.** It gives the store a specific point of view that could not be swapped onto another brand: botanical names are real, index numbers act as a catalogue system, arch imagery references a glasshouse, and the copy speaks plainly about care. It also scales cleanly into dashboards because the same rules, numerals and serif headings carry into tables and forms.

## Design tokens

- **Colour:** every colour is a CSS custom property in `src/styles/themes.css`; light and dark are designed independently (not inverted). Semantic variants cover success, warning, danger and info. Charts have their own series tokens.
- **Type:** fluid `clamp()` scale in `src/styles/variables.css`; display faces never below 2rem, body never below 1rem.
- **Space:** 4px rhythm, section padding `clamp(3.5rem, 7vw, 7rem)`.
- **Shape:** 2px editorial radii for buttons/cards, pill tags, arch (`999px 999px 0 0`) for hero imagery, one organic blob mask for a single editorial moment.
- **Motion:** 140/220/380ms tokens, `cubic-bezier(.22,1,.36,1)` ease-out; transform/opacity only.
- **Theme:** light default, dark designed, system preference honoured until the visitor chooses.

## Key surfaces

- **Header:** announcement rule, wordmark with sub-line, numbered primary nav, icon utilities. Mobile becomes a full-height drawer with large serif links.
- **Hero:** arch photograph, copy bottom-aligned, two CTAs, caption overlay, fits within the first viewport at 1280×800 and stacks at 390.
- **Product card:** 4:5 image field, badges top-left, actions bottom-right (visible on touch), category micro-label, serif name, price + stock note.
- **Product page:** sticky gallery left, sticky-ish buy column right, care-fact matrix, accordion for details/care/delivery/safety, related guides and products.
- **Admin:** deep forest sidebar, ivory content field, compact stat cards and Recharts charts that read in both themes.

## Revision 2 - Spruce & Citron

The owner asked for a bolder, more premium face for the store. The Herbarium structure (rules, arches, editorial serif) stayed, but the surface language was replaced:

- **Palette:** warm bone `#F3F0E6`, deep spruce `#16352A`, botanical `#557A5C`, lichen sage `#A9B99B`, terracotta `#A9563C` and a new signature citron `#C9D96B`. Dark mode flips the primary to citron with near-black text, so the two modes feel designed rather than inverted.
- **Header:** numbered links were removed. Navigation now uses a text-roll hover (each label slides up into a botanical duplicate), a citron active dot, and three full-width mega menus (Shop, Collections, Care Guides) built from live catalog data.
- **Search:** a command-palette overlay - oversized serif field, category rail, recent/trending terms, live product results and keyboard hints - replacing the small centered dialog.
- **Hero:** a layered composition instead of a single arch image: oversized three-line headline with a citron-underlined accent, a portrait frame, an overlapping circular detail shot, a floating specimen card, a rotating seal, a three-figure meta row and a 'shop by need' rail.
- **Surface craft:** custom scrollbars, a subtle paper grain, pill buttons, larger soft radii, and themed chart colours.

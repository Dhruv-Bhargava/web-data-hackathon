# NODE0 brand and component system

NODE0 is a source-backed startup directory and research workspace for Jaipur. Keep the existing uppercase name and connected N. The mark pairs the terracotta brand colour with a near-black glyph. Keep one-quarter of the mark width clear around standalone uses. [Vector mark](../apps/web/public/brand/node0-mark.svg)

## Colour

Dark is the default. The header appearance control remembers the user's choice.

| Token | Dark | Light |
| --- | --- | --- |
| Canvas | #09090B | #FAFAFA |
| Surface | #111113 | #F4F4F5 |
| Elevated | #18181B | #FFFFFF |
| Divider | #27272A | #E4E4E7 |
| Text | #FAFAFA | #18181B |
| Secondary text | #A1A1AA | #52525B |
| Brand swatch | #D97745 | #D97745 |
| Interactive accent | #D97745 | #A2431B |
| Accent hover | #C26435 | #803316 |
| Input outline | #71717A | #71717A |

The light interactive accent uses a darker terracotta for readable links and focus indicators. Semantic colours are success #22C55E, warning #EAB308, error #EF4444 and information #3B82F6. Pair status colour with text or an icon.

## Typography and spacing

Use locally bundled Geist for UI and Geist Mono for dates and numeric metadata. Target 56 to 72 px for the desktop landing headline, 14 to 16 px for body text and 11 to 12 px for compact metadata. Use an 8 px spacing grid, 40 px default controls, 32 px compact controls, an 8 px control radius and a 12 px panel radius. Use one-pixel borders to establish hierarchy.

## Components

The app owns its component source. The Button follows the shadcn/ui composition pattern with Radix Slot and CVA variants, while using NODE0's native CSS tokens. Use Button with asChild for links, Input with a visible label, and Notice for status or error messages. Use Lucide for new icons and hide decorative icons from assistive technology. Keep keyboard focus visible. Respect reduced motion for transitions.

- [Shared tokens](../apps/web/app/ui/tokens.css)
- [Component styles](../apps/web/app/ui/components.css)
- [Button](../apps/web/app/ui/button.tsx)
- [Input](../apps/web/app/ui/input.tsx)
- [Notice](../apps/web/app/ui/notice.tsx)

Use Jaipur architectural imagery on the public landing page. The current hero is a generated interpretation of Hawa Mahal. Profiles and research should show attributable source material.

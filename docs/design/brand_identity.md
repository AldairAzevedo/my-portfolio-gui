# Visual Identity

> Approved by Aldair Azevedo.

## Idea

Two rivers of different colors meet and run side by side for a long way without mixing. my-portfolio works the same way: applications with different technologies go in the same direction, and each one keeps its own character.

This idea appears in three places, and only in them:

- **Logo:** two strokes, side by side, that form an "A".
- **Landing page:** each application is a current. The ones in development are thick and sand-colored.
- **Controls:** buttons with rounded ends, like the strokes of the logo.

## Logo

| File                     | Use                                                |
| :----------------------- | :------------------------------------------------- |
| `src/shared/ui/logo.tsx` | Interface. The first stroke follows the text color |
| `src/app/icon.svg`       | Browser tab                                        |
| `src/app/apple-icon.png` | iOS home screen                                    |
| `public/icon-*.png`      | Installed application                              |
| `public/sharing.png`     | Preview of shared links                            |

The second stroke is always sand. The name is always in lowercase, in the wide width of the font. Do not distort, rotate, or add effects.

## Colors

The colors live in `src/shared/theme/palette.ts`. Each one has a meaning and is used only for it.

| Color        | Light     | Dark      | What it conveys                   | Where it is used                                         |
| :----------- | :-------- | :-------- | :-------------------------------- | :------------------------------------------------------- |
| `brand.deep` | `#0B2E35` | `#0B2E35` | Depth and stability               | Header, hero, and menu                                   |
| `brand.sand` | `#E3B04B` | `#E3B04B` | Energy of what is moving          | Logo and currents in development                         |
| `primary`    | `#0E5A66` | `#82CBD3` | Trust and calm                    | Main action, links, selection, and avatar                |
| `secondary`  | `#E3B04B` | `#E3B04B` | Attention without alarm           | Call to action on dark, current page, and in development |
| `info`       | `#27599F` | `#94BCF2` | Neutral information               | Sample account                                           |
| `success`    | `#1F7048` | `#7BCB9F` | It worked                         | Export completed                                         |
| `warning`    | `#A8440F` | `#F2A47A` | Needs attention, nothing was lost | Session ended                                            |
| `error`      | `#AE2335` | `#F2929C` | It failed                         | Sign-in and fields with errors                           |
| `background` | `#F0F5F5` | `#08191D` | Silence                           | Page background, with `paper` for surfaces               |

- Color never conveys a state alone: there is always a text or an icon.
- `warning` is rust, and not yellow, to stay far from sand.
- Text on any background of the table has a contrast of at least 5.5:1, and sand on `brand.deep` has 7.3:1. WCAG AA asks for 4.5:1.

## Typography

[Archivo](https://fonts.google.com/specimen/Archivo), variable, in one file. The hierarchy comes from the width, not from a second font.

| Role             | Width | Weight  |
| :--------------- | :---- | :------ |
| Titles and logo  | 118   | 620     |
| Names and labels | 100   | 600–620 |
| Text             | 100   | 400     |

Sentences use normal capitalization, never all caps.

## Shape

| Element          | Radius       |
| :--------------- | :----------- |
| Buttons and menu | Rounded ends |
| Fields           | 10 px        |
| Surfaces         | 16 px        |

Surfaces on the page are separated by color and line. Only menus, which open above it, have a shadow.

## Motion

There is only one automatic animation: the currents of the landing page run once, on load. The rest is an answer to an action. With `prefers-reduced-motion`, nothing moves.

## Keeping it lean

A color, a typographic variant, or a component customization exists only while some screen uses it. To add one, start with the use. When the last use leaves, the definition leaves too.

---
name: pop-art
description: >-
  Builds pop art and vintage comic animations, videos, posters and lettering in code: thick black ink, dot screens, flat
  colours, sun rays, speech balloons, explosions, sound words and comic panels, printed slightly out of register and
  exported as MP4 (vertical 9:16 or any size). Use when something should look like pop art, a retro comic or a printed
  cartoon advert, or when the user asks for arte pop, cómic, viñetas u onomatopeyas. Not for photo collage, manga, or
  copies of known panels, portraits or packaging.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Pop Art

Pop art takes **an everyday thing and shouts it**, with the tools of a cheap comic: black ink, a few flat colours, dots. `assets/pop.js` has the two plates and the drawing tools, `assets/stage.js` the press and the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **One thing, huge.** A telephone, a burger, two eyes. It fills the page and touches its edges.
2. **Four or five colours,** flat: yellow, red, blue, a sky or a pink, and cream. No gradients: light and shade are made with dots.
3. **Black does the work.** Outlines of 9 to 13, solid black on the dark side of things, and brush lines that swell inside.
4. **Dots have a direction.** They grow towards the shade with `grow(x, y)`. Different sizes for the background and the characters.
5. **The background is energy:** rays, explosion, big dots or stripes. Never empty, never more important than the hero.
6. **Words are drawings.** One sound word per scene, tilted, with its solid side. Short: up to seven letters.
7. **It cuts, it does not glide.** Things slap in, hold, and jump to another panel. Backgrounds change colour on the beat.

## Steps

1. **Write it as a comic:** three to six panels, with one thing and one word in each.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Draw each character** around (0, 0), as a function with its colours in an object, so that the same drawing works in other colours.
4. **Draw every pose** in `draw(t)`, back to front. What is painted later covers colour and ink.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/burger.js` is a second, shorter scene.

## How it moves

- **Slap:** `s: pop(t, start, 0.25)`, or from 1.8 to 1 in two poses for titles.
- **On the beat:** `beat(t, start, 0.25)` counts. Use it to turn the rays a little, or to swap colours.
- **Shake** when something rings or explodes: one unit to each side, every pose.
- **Faces change at once:** open, wink, wow. Hold each one at least a third of a second.
- **Impact:** squash the thing with `sy: 0.88` for two poses, and let the explosion open behind it.
- **Change scene** with a hard cut, with an explosion that fills the page, or with panels that land one by one.

## Before rendering

- [ ] It is clear at the size of a stamp.
- [ ] The dots can be seen, and they do not make strange patterns: size 12 to 20 in backgrounds.
- [ ] There is solid black in every scene.
- [ ] Words do not touch the sides, and the balloon points to who is speaking.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy known panels, portraits of famous people, soup cans, or a brand's packaging that is not the user's.
- Draw comic heroes or cartoon characters that belong to somebody. Design the user's own.
- Put a dot filter over a photo and call it pop art.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has capital letters only.

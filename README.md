# Pop Art

**A pop art animation skill for AI agents.** Comics printed big: thick black ink that swells and thins, dot screens, flat colours, speech balloons, explosions and fat lettering, with the colours slightly out of register. All in code: no image generator and no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="A red telephone rings, a robot in a polka-dot suit answers and winks, the page breaks into four coloured panels, and everything ends with a POW"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A telephone rings twice and a gloved hand picks it up. A robot in a polka-dot suit answers, and winks. In the second row the page breaks into four panels that swap their colours. Then two huge eyes, a "POW!", and the signature.

## Install

```bash
npx skills add costacx/pop-art
```

Or copy `skills/pop-art/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the pop-art skill. Vertical 6-second video for a burger restaurant: the burger falls into place layer by layer, then "CRUNCH!" over an explosion, and a balloon that says "YUM!".

> Use the pop-art skill. Announce my sale as a comic: a telephone rings, a character answers, "50% OFF!" explodes, and my website closes in a yellow box. 8 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/pop-art/MANUAL.md).

## What it does

- **Two printing plates,** one for the colours and one for the black, that never match exactly.
- **Dot screens** of any size, that grow and shrink to make light and shade.
- **An ink brush** with lines that swell, for contours, lashes and folds.
- **Sun rays, explosions, sparkles, hearts, stripes and polka dots.**
- **Sound words** with a solid side and a screen inside, speech balloons and caption boxes.
- **Comic panels** with their white gutters, and the same drawing in different colours.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The robot winking on the telephone](media/frame-1.jpg) | ![The four panels in different colours](media/frame-2.jpg) | ![The signature](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/pop-art/scripts/requirements.txt
python3 skills/pop-art/scripts/capture.py skills/pop-art/assets sheet   # contact sheet
python3 skills/pop-art/scripts/capture.py skills/pop-art/assets video   # 1080x1920 MP4
```

To play it live, run `python3 -m http.server -d skills/pop-art/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

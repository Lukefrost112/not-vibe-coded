# not-vibe-coded

**A skill for Claude Code that makes your app look designed instead of generated.**

[Website](https://lukefrost112.github.io/not-vibe-coded/) · [All components, live](https://lukefrost112.github.io/not-vibe-coded/gallery/) · [The other half: ux-that-works](https://github.com/Lukefrost112/ux-that-works)

<a href="https://lukefrost112.github.io/not-vibe-coded/"><img src="site/share.png" alt="The same tide app twice. Left as an AI makes it, with eight numbered corrections: purple gradient, gradient letters, pills, three equal cards, emoji. Right after them: the time of high water, large, and a chart that shows when it is deep enough"></a>

Press the numbers yourself on the [website](https://lukefrost112.github.io/not-vibe-coded/).

Ask for "a nice app" and you get the average of every app: purple gradient, cards in cards, three equal columns, an emoji per heading. Another component library doesn't cure that. Deciding does. This skill makes Claude decide the layout, the colours, the type and the one memorable thing first, build with parts that are already right, and then look at the result.

## Install

In Claude Code:

```
/plugin marketplace add Lukefrost112/not-vibe-coded
/plugin install not-vibe-coded@not-vibe-coded-marketplace
/reload-plugins
```

A skill is a folder of instructions that Claude Code reads when your request fits it.

Or as a plain folder, for every project:

```sh
git clone https://github.com/Lukefrost112/not-vibe-coded ~/.claude/skills/not-vibe-coded
```

Then ask as you normally would: "this screen looks AI-made, fix it", "I need a settings page", "show me three looks for this". Claude loads the skill when it fits. By hand: `/not-vibe-coded`, or `/not-vibe-coded:not-vibe-coded` if you installed it as a plugin.

## What's in it

| | |
|---|---|
| [`SKILL.md`](SKILL.md) | How to work: decide in writing, the numbers, thirteen rules, samples, checks |
| [`components/`](components) | Over 130 React components with their states and animations, in sixteen palettes, light and dark. Use them with React, with Tailwind, or as plain HTML and CSS. `gallery.html` opens with a double click |
| [`references/`](references) | Layout, colour, type, space, states, words, motion, pictures, modern CSS, accessibility, Arabic, desktop, phone, websites, icons, critique. Claude reads only the one it needs |
| [`references/slop-list.md`](references/slop-list.md) | 62 things that give a generated page away, and what to do instead |
| [`scripts/`](scripts) | `look.mjs` photographs and measures every state you list: contrast, sizes, targets, cut-off text. `film.mjs` stops each animation at four moments. `palettes.py` makes and measures palettes |

Every rule says where it comes from: talks, articles and guidelines, with how each was read and where good sources disagree ([sources](references/sources.md), [more](references/more-sources.md)).

Without Claude it's a component kit and a book. Both are fine to use alone.

The scripts need [Node](https://nodejs.org) and a browser of their own. Once, in any folder: `npm init -y && npm i playwright && npx playwright install --with-deps chromium`. Then run them with `PLAYWRIGHT_FROM=<that folder>`. Everything else works without.

## Make it better

Something it told you was wrong, a component misbehaves, or a new tell is everywhere? [Open an issue](https://github.com/Lukefrost112/not-vibe-coded/issues) with a picture. For a pull request:

```sh
cd components && npm ci && npm run dev      # the gallery
npm run build                               # types, and gallery.html again
```

Keep each reference file able to stand alone, say where a rule comes from, and look at the gallery in a few palettes, light and dark, after changing a component.

## Licence

[MIT](LICENSE). The list of 62 comes from [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), see [NOTICE](NOTICE). Fonts and libraries in the built gallery: [fonts](components/FONT-LICENCES.txt), [code](components/CODE-LICENCES.txt). Not made by or connected to Anthropic.

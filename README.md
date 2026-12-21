# not-vibe-coded

**A skill for Claude Code. Your app looks designed instead of generated, and your website has an idea of its own.**

[Website](https://lukefrost112.github.io/not-vibe-coded/) · [All components, live](https://lukefrost112.github.io/not-vibe-coded/gallery/) · [The other half: ux-that-works](https://github.com/Lukefrost112/ux-that-works)

<a href="https://lukefrost112.github.io/not-vibe-coded/"><img src="site/story.webp" width="960" alt="A tide app as an AI makes it, on cream paper with one orange italic word, little code-font labels and three equal cards, remade step by step: a red pen circles the tells, they come off, the tide becomes the page, then the words, the colours and the motion. It ends as a page that says High water at 14:12, with the deep-enough water in yellow"></a>

That's the website, in 13 seconds. [Scroll through it yourself](https://lukefrost112.github.io/not-vibe-coded/).

Ask for "a nice app" and you get the average of every app: these days most often a cream page with one orange italic word, little code-font labels and three equal cards with an icon each, and if you steer it away, a near-black page with one acid green or a newspaper of hairlines. (Two years ago it was a purple gradient; the default moves.) Take those out and you get a clean page that nobody remembers. This skill has a cure for both halves: for a **website**, a way from what your thing does to one idea shown large, with a gate the first screen has to pass; for an **app**, the rules and numbers that make it quiet and exact. Then it makes Claude look at the result.

It has no style of its own. Two projects made with it shouldn't look related.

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
| [`SKILL.md`](SKILL.md) | How to work. First question: must this page win somebody, or is it a tool? |
| [`references/memorable.md`](references/memorable.md) | From a subject to a page people remember: the sentence, the grey-box gate, eleven checks, and what nobody knows |
| [`references/moments.md`](references/moments.md) | How sixteen sites got there, how each idea goes stale, what each kind takes to build |
| [`references/`](references) | Layout, colour, type, space, states, words, motion, pictures, modern CSS, accessibility, Arabic, desktop, phone, websites, icons, drawing, critique. Claude reads only the one it needs |
| [`references/slop-list.md`](references/slop-list.md) | 62 things that give a generated page away, and what to do instead |
| [`scripts/`](scripts) | `first.mjs` photographs a site's first screen in five ways and at four more window sizes, and measures its pace. `look.mjs` photographs and measures every state you list: contrast, sizes, targets, cut-off text. `film.mjs` stops each animation at four moments, also the ones that play when a page opens. `related.mjs` says how much two first screens share, and how much of this year's default look each wears. `palettes.py` makes and measures palettes |
| [`components/`](components) | Parts for apps: over 130 in React or plain HTML and CSS, with their states. `gallery.html` opens with a double click. They take your colours and type, they don't bring a look |

Every rule says where it comes from: talks, articles and guidelines, with how each was read and where good sources disagree ([sources](references/sources.md), [more](references/more-sources.md)).

Without Claude it's a book and a box of parts. Both are fine to use alone.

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

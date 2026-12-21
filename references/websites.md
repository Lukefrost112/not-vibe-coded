# Websites and landing pages

Other rules than a tool. A visitor decides within a screen whether to stay; nobody spends eight hours there. Here you can be louder,
but with *one* idea.

## Order

1. **What it is and for whom**, in one heading that a competitor couldn't use.
2. **What it looks like**: the real product, large. If it can be tried right there, better than any picture. Our site has the window
   itself in the page, with a switch "by the rules / without them".
3. **Why it's different**: two or three things, shown, not claimed.
4. **Proof**, if it's real. Never invent a customer, a number or a quotation.
5. **One thing to do.**

"Frankenstein the wireframe": write down the order of sections of three good sites, choose, then throw away their look.

## Identity

- Take the palette **from pictures of the subject**. A restaurant tool should have seen a restaurant.
- Real photos, or pictures of the product. Not drawings from a model where a photo belongs, not stock photos of people pointing at
  laptops.
- A second typeface is allowed if the subject has one: a serif like on a printed menu.
- **One standout moment a page.** One animated hero, one interactive thing, one strange layout.

## The sections everyone generates

Centred headline with two buttons · a row of grey logos · three cards with an icon each · a big number row · alternating picture and
text · testimonials in cards · three prices with the middle one raised · questions that fold · a last banner.

None is wrong alone. All of them in this order is the generated page. Keep those that carry something, join two, and give at least one
an own shape: a table, a comparison, a timeline, a real example.

## Details

- Type: one display size with `clamp()`, text 16 to 18, lines up to 65 characters. Headings break well (`text-wrap: balance`).
- Space between sections 96 to 144 px, the same each time; inside a section much less.
- Text on a photo: a dark gradient behind the text only.
- Scroll effects: at most one kind, and the page must work without.
- `prefers-color-scheme` if the product has both.
- A 404 page with a sentence that sounds like you.
- Prices: small plan name, large price, what the next one adds, three plans at most.
- Shops: design with the worst photo; icons on photos get a container; price and rating near the name; amount next to the button; the
  total **in** the button.

## Playful sites

Objects round a centred heading can say what it's about before a word is read. They're context, not decoration: clear of the text,
pointing to the middle, large ones low, small ones high, and one fewer than you'd like. Each moves the way its object would.

## Technical

- Fast: the first picture in the right size (`width`, `height`, `srcset`), the rest `loading="lazy"`; two font files at most, cut down.
- One small page: put CSS and script **inside** it. No flash, and no second file that can fail to load. A strict policy still works
  with hashes: `script-src 'sha256-…'`. If something else writes your policy and it only allows `'self'`, keep them as files beside the page.
- Without JavaScript the text must be there.
- `<title>`, a description, a picture for sharing, an icon.
- Tables on a phone: turn rows into blocks, or let the table alone scroll.
- Test in Chromium, Firefox and Safari's engine.

## Site parts in the kit

`components/docs/site.md`: skip link, comparison switch, 60/30/10 bar, type table, habit table, figure grid, footer.

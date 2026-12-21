#!/usr/bin/env python3
"""Build palettes in OKLCH, convert to sRGB hex, measure WCAG 2 contrast on the final hex.

Writes palettes.json and palettes.md into the folder given as argv[1].
Exits non-zero if any required pair fails.

Required (my reading of the brief, stated in palettes.md):
  text, dim            >= 4.5 on ground, panel and raised
  strong outline       >= 3.0 on ground, panel and raised  (control borders: input, checkbox)
  focus                >= 3.0 on ground, panel and raised
  on-accent            >= 4.5 on accent
  danger/warning/success (as text/icon colour) >= 4.5 on panel, >= 3.0 on ground and raised
  dark theme steps     panel:ground >= 1.10, raised:panel >= 1.20 (the skill asks "about 1.3")
Hairline outline is decorative and has no minimum; reported only.
"""
import json, math, os, sys

# ---------- colour maths (Björn Ottosson's OKLab, sRGB transfer, WCAG 2.x luminance) ----------

def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def lin_to_srgb(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055

def oklab_to_linrgb(L, a, b):
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    return (
        +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
    )

def linrgb_to_oklab(r, g, b):
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = l ** (1 / 3), m ** (1 / 3), s ** (1 / 3)
    return (
        0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
        1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
        0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_,
    )

def in_gamut(rgb, eps=1e-6):
    return all(-eps <= c <= 1 + eps for c in rgb)

def oklch_to_hex(L, C, h):
    """Reduce chroma until it fits sRGB (keeps L and h), then round to hex."""
    lo, hi = 0.0, C
    def lin(Cc):
        a, b = Cc * math.cos(math.radians(h)), Cc * math.sin(math.radians(h))
        return oklab_to_linrgb(L, a, b)
    if not in_gamut(lin(C)):
        for _ in range(40):
            mid = (lo + hi) / 2
            if in_gamut(lin(mid)):
                lo = mid
            else:
                hi = mid
        C = lo
    r, g, b = (min(1, max(0, lin_to_srgb(max(0, c)))) for c in lin(C))
    return "#%02x%02x%02x" % tuple(round(v * 255) for v in (r, g, b))

def hex_to_rgb01(hx):
    hx = hx.lstrip("#")
    return tuple(int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4))

def hex_to_oklch(hx):
    L, a, b = linrgb_to_oklab(*(srgb_to_lin(c) for c in hex_to_rgb01(hx)))
    return L, math.hypot(a, b), (math.degrees(math.atan2(b, a)) % 360)

def lum(hx):
    r, g, b = (srgb_to_lin(c) for c in hex_to_rgb01(hx))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def ratio(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

# ---------- sanity checks against known values ----------
_checks = [("#767676", "#ffffff", 4.54), ("#ecece5", "#252722", 12.7), ("#f2b51d", "#fdfdfa", 1.8),
           ("#000000", "#ffffff", 21.0)]
for fg, bg, want in _checks:
    got = ratio(fg, bg)
    assert abs(got - want) < 0.06, (fg, bg, got, want)
# OKLCH round trip: pure white is L=1, C=0
assert abs(hex_to_oklch("#ffffff")[0] - 1) < 1e-3 and hex_to_oklch("#ffffff")[1] < 1e-3

# ---------- search helpers ----------

def min_ratio(fg, surfaces):
    return min(ratio(fg, s) for s in surfaces)

def search_L(C, h, surfaces, target, lighter_is_dimmer, lo=0.0, hi=1.0):
    """Find the colour of hue h, chroma C, that meets `target` against every surface and is as close to the
    surfaces as allowed (dimmest legible). lighter_is_dimmer=True for light themes (text darker than surfaces)."""
    best = None
    steps = 400
    rng = [lo + (hi - lo) * i / steps for i in range(steps + 1)]
    if lighter_is_dimmer:
        rng = list(reversed(rng))  # start light (dim) and go darker until it passes
    for L in rng:
        hx = oklch_to_hex(L, C, h)
        if min_ratio(hx, surfaces) >= target:
            best = hx
            break
    return best

# ---------- palette definitions ----------
# Each: neutral hue/chroma, accent hue, accent L/C per theme, and the colours of meaning.
# Notes are my own judgement unless a source is named in palettes.md.
P = [
    dict(id="clay-cobalt", name="Clay and cobalt", nh=55, nc=0.012, ah=262,
         acc_light=(0.47, 0.19), acc_dark=(0.76, 0.12),
         idea="warm clay-tinted greys with one cobalt blue; the warm ground makes the blue look deliberate, not corporate",
         for_="writing tools, editors, documentation, anything read for long"),
    dict(id="slate-tangerine", name="Slate and tangerine", nh=245, nc=0.014, ah=50,
         acc_light=(0.66, 0.19), acc_dark=(0.76, 0.16),
         idea="cool blue-grey frame, a hot orange that is only ever the main button and what needs you",
         for_="dashboards, ops and monitoring tools, dark-first developer tools"),
    dict(id="graphite-lime", name="Graphite and lime", nh=265, nc=0.006, ah=128,
         acc_light=(0.88, 0.20), acc_dark=(0.88, 0.20),
         idea="nearly neutral graphite with an electric lime fill and dark text on it; lime is a fill, never text",
         for_="creative tools, audio or video apps, a dark-first app with character"),
    dict(id="brick-sky", name="Brick and sky", nh=30, nc=0.016, ah=235,
         acc_light=(0.50, 0.13), acc_dark=(0.78, 0.10),
         idea="rosy brick-tinted greys with a clear sky blue: warm room, cool signal",
         for_="consumer tools, travel, booking, planning"),
    dict(id="kelp-amber", name="Kelp and amber", nh=195, nc=0.022, ah=72,
         acc_light=(0.80, 0.16), acc_dark=(0.82, 0.15),
         idea="deep sea-green greys with amber, like a ship's instrument light; dark text on the amber",
         for_="maps, field tools, night use, data watched for hours"),
    dict(id="moss-copper", name="Moss and copper", nh=125, nc=0.016, ah=45,
         acc_light=(0.54, 0.13), acc_dark=(0.74, 0.11),
         idea="mossy greys with a burnt copper; earthy but not beige, sans-serif, no paper texture",
         for_="gardening, food, outdoors, craft and maker tools"),
    dict(id="ink-lemon", name="Ink and lemon", nh=255, nc=0.018, ah=102,
         acc_light=(0.92, 0.17), acc_dark=(0.91, 0.17),
         idea="blue-black ink greys with a road-sign lemon fill; the strongest contrast of the set, for a loud brand kept to one place",
         for_="transport, events, sports, a tool that must be seen across a room"),
    dict(id="fjord-jade", name="Fjord and jade", nh=225, nc=0.018, ah=168,
         acc_light=(0.52, 0.10), acc_dark=(0.80, 0.11),
         idea="cold blue-grey with a jade that is bluer than pine and greener than turquoise",
         for_="health, science, finance that should feel calm; light-first"),
    dict(id="sandstone-carbon", name="Sandstone and carbon", nh=75, nc=0.020, ah=75,
         acc_light=(0.27, 0.012), acc_dark=(0.93, 0.010),
         idea="pale sandstone greys (yellower than beige, no serif) and no accent hue at all: the main button is near-black (near-white in dark), as Schoger does when a brand colour won't carry text; colour is left entirely to meaning",
         for_="education, reference, course sites, archives, any app whose content is the colour"),
    dict(id="charcoal-signal", name="Charcoal and signal red-orange", nh=40, nc=0.008, ah=36,
         acc_light=(0.58, 0.19), acc_dark=(0.70, 0.17),
         danger_h=5, danger_note="accent and danger are close in hue, so danger here is a darker crimson AND always an icon plus words",
         idea="warm charcoal with a signal red-orange: the riskiest of the set, kept because many good brands are red",
         for_="media, news, a brand that is red already"),
]

THEMES = {
    "light": dict(ground=0.955, panel=0.995, raised=0.925, outline=0.895, text=0.24),
    "dark": dict(ground=0.160, panel=0.212, raised=0.285, outline=0.33, text=0.95),
}

CVD_MIN = 0.08   # my threshold, not a standard
CVD_PAIRS = (("danger", "success"), ("danger", "warning"), ("warning", "success"),
             ("accent", "danger"), ("accent", "warning"), ("accent", "success"))

def pick_meaning(p, c, surfaces, light):
    import itertools
    dhs = [p.get("danger_h", 27)] + [h for h in (15, 5, 355, 35) if h != p.get("danger_h", 27)]
    whs = [75, 55, 90, 45, 100] if not (60 <= p["ah"] <= 110) else [55, 45, 40]
    if p["ah"] < 60 or p["ah"] > 340:      # warm accent: try a yellower warning so it parts from the accent
        whs = whs + [105, 110]
    shs = [165, 150, 180, 140] if not (130 <= p["ah"] <= 190) else [135, 125, 200, 145]
    if light:
        tgt = [(7.0, 4.6, 4.6), (7.0, 4.6, 5.6), (6.0, 4.6, 5.0), (8.0, 4.6, 6.0), (5.0, 7.0, 4.6), (7.0, 5.6, 4.6),
               (9.0, 4.6, 6.0), (9.0, 5.5, 4.6), (4.6, 8.0, 6.0), (4.6, 6.0, 8.0)]
    else:
        tgt = [(4.8, 7.0, 10.0), (4.8, 10.0, 7.0), (4.8, 8.0, 11.5), (5.5, 11.0, 8.0), (4.8, 12.0, 9.0),
               (8.0, 12.0, 5.0), (10.0, 6.0, 4.8), (4.8, 12.5, 6.5)]
    C = {"danger": 0.17, "warning": 0.14, "success": 0.14}
    for (td, tw, ts), dh, wh, sh in itertools.product(tgt, dhs, whs, shs):
        m = {}
        for key, h, t in (("danger", dh, td), ("warning", wh, tw), ("success", sh, ts)):
            if light:
                m[key] = search_L(C[key], h, surfaces, t, lighter_is_dimmer=True, lo=0.1, hi=0.9)
            else:
                m[key] = search_L(C[key] * 0.75, h, surfaces, t, lighter_is_dimmer=False, lo=0.4, hi=1.0)
        if None in m.values():
            continue
        trial = dict(c, **m)
        if min_cvd(trial) >= CVD_MIN:
            return m
    return {"danger": None, "warning": None, "success": None}

def min_cvd(c):
    return min(min(r["protan"], r["deutan"]) for r in cvd_report(c).values())

def accent_is_neutral(c):
    return hex_to_oklch(c["accent"])[1] < 0.03

def build(p, theme):
    """Build a theme; if no meaning colours pass the colour-blind gate, move the accent's lightness a little and retry."""
    for dL in (0.0, -0.05, -0.09, 0.05, -0.13, 0.09):
        c = _build(dict(p, _dL=dL), theme)
        if c["danger"] is not None and None not in c.values() and not failures(measure(c, theme), theme):
            if dL:
                c["_accent_moved"] = dL
            return c
    return c

def _build(p, theme):
    t = THEMES[theme]
    nh, nc = p["nh"], p["nc"]
    light = theme == "light"
    c = {}
    c["ground"] = oklch_to_hex(t["ground"], nc * (0.9 if light else 1.0), nh)
    c["panel"] = oklch_to_hex(t["panel"], nc * 0.35 if light else nc, nh)
    c["raised"] = oklch_to_hex(t["raised"], nc * (1.3 if light else 1.0), nh)
    surfaces = [c["ground"], c["panel"], c["raised"]]
    c["outline"] = oklch_to_hex(t["outline"] if light else t["outline"] + 0.02, nc * 1.4, nh)
    c["outline_strong"] = search_L(nc * 1.6, nh, surfaces, 3.05, lighter_is_dimmer=light,
                                   lo=0.0 if light else 0.3, hi=0.95 if light else 1.0) if light else \
        search_L(nc * 1.6, nh, surfaces, 3.05, lighter_is_dimmer=False, lo=0.3, hi=1.0)
    c["text"] = oklch_to_hex(t["text"], nc * (1.5 if light else 0.8), nh)
    # dim: the dimmest colour that still makes 4.5 on every surface (a little margin: 4.6)
    if light:
        c["dim"] = search_L(nc * 2.2, nh, surfaces, 4.6, lighter_is_dimmer=True, lo=0.2, hi=0.9)
    else:
        c["dim"] = search_L(nc * 2.0, nh, surfaces, 4.6, lighter_is_dimmer=False, lo=0.4, hi=1.0)
    aL, aC = p["acc_light"] if light else p["acc_dark"]
    aL += p.get("_dL", 0.0)
    c["accent"] = oklch_to_hex(aL, aC, p["ah"])
    # text on accent: white or a very dark accent-hued ink, whichever is stronger
    dark_ink = oklch_to_hex(0.22, 0.05, p["ah"])
    c["on_accent"] = "#ffffff" if ratio("#ffffff", c["accent"]) >= ratio(dark_ink, c["accent"]) else dark_ink
    # focus: the accent if it reaches 3:1 on every surface, else the nearest accent-hued colour that does
    if min_ratio(c["accent"], surfaces) >= 3.0:
        c["focus"] = c["accent"]
    else:
        c["focus"] = search_L(min(aC, 0.16), p["ah"], surfaces, 3.05, lighter_is_dimmer=light,
                              lo=0.2 if light else 0.4, hi=0.95 if light else 1.0) if light else \
            search_L(min(aC, 0.16), p["ah"], surfaces, 3.05, lighter_is_dimmer=False, lo=0.4, hi=1.0)
    # Meaning colours (danger, warning, success): 4.5:1 on ALL three surfaces, so they work as words anywhere.
    # They get different lightness targets and the hues are searched over a small grid (defaults first), so that
    # every pair stays at least CVD_MIN apart in OKLab under protan and deutan simulation (Datawrapper: vary
    # lightness, not only hue). The first combination that passes wins; if none does, the palette fails.
    c.update(pick_meaning(p, c, surfaces, light))
    return c

def measure(c, theme):
    s = {"ground": c["ground"], "panel": c["panel"], "raised": c["raised"]}
    m = {}
    for fg in ("text", "dim", "outline", "outline_strong", "focus", "accent"):
        for sn, sv in s.items():
            m[f"{fg}/{sn}"] = round(ratio(c[fg], sv), 2)
    m["on_accent/accent"] = round(ratio(c["on_accent"], c["accent"]), 2)
    for k in ("danger", "warning", "success"):
        for sn, sv in s.items():
            m[f"{k}/{sn}"] = round(ratio(c[k], sv), 2)
    m["panel:ground"] = round(ratio(c["panel"], c["ground"]), 2)
    m["raised:panel"] = round(ratio(c["raised"], c["panel"]), 2)
    return m

def failures(m, theme):
    f = []
    for k, v in m.items():
        fg, _, sn = k.partition("/")
        need = None
        if fg in ("text", "dim"):
            need = 4.5
        elif fg in ("outline_strong", "focus"):
            need = 3.0
        elif fg == "on_accent":
            need = 4.5
        elif fg in ("danger", "warning", "success"):
            need = 4.5
        if need and v < need:
            f.append(f"{k} {v} < {need}")
    if theme == "dark":
        if m["panel:ground"] < 1.10:
            f.append(f"panel:ground {m['panel:ground']} < 1.10")
        if m["raised:panel"] < 1.20:
            f.append(f"raised:panel {m['raised:panel']} < 1.20")
    return f

# ---------- colour-vision deficiency check (Viénot 1999 matrices, from libDaltonLens, public domain) ----------
VIENOT = {
    "protan": ((0.11238, 0.88762, 0.0), (0.11238, 0.88762, 0.0), (0.00401, -0.00401, 1.0)),
    "deutan": ((0.29275, 0.70725, 0.0), (0.29275, 0.70725, 0.0), (-0.02234, 0.02234, 1.0)),
}

def lin_of(hx):
    return [srgb_to_lin(c) for c in hex_to_rgb01(hx)]

def ok_dist(lin_a, lin_b):
    a, b = linrgb_to_oklab(*[max(0, v) for v in lin_a]), linrgb_to_oklab(*[max(0, v) for v in lin_b])
    return math.dist(a, b)

def sim(lin, m):
    return [sum(m[r][k] * lin[k] for k in range(3)) for r in range(3)]

def cvd_report(c):
    out = {}
    for x, y in CVD_PAIRS:
        if x == "accent" and hex_to_oklch(c["accent"])[1] < 0.03:
            continue   # a hue-less accent (near-black or near-white button) carries no hue to confuse
        la, lb = lin_of(c[x]), lin_of(c[y])
        row = {"normal": round(ok_dist(la, lb), 3)}
        for kind, m in VIENOT.items():
            row[kind] = round(ok_dist(sim(la, m), sim(lb, m)), 3)
        out[f"{x}~{y}"] = row
    return out

def lch_str(hx):
    L, C, h = hex_to_oklch(hx)
    return f"oklch({L*100:.1f}% {C:.3f} {h:.0f})"

def main(out):
    result, bad = [], []
    for p in P:
        entry = {k: p[k] for k in ("id", "name", "idea", "for_")}
        entry["for"] = entry.pop("for_")
        if "danger_note" in p:
            entry["note"] = p["danger_note"]
        entry["accent_is_fill_only"] = {}
        for theme in ("light", "dark"):
            c = build(p, theme)
            moved = c.pop("_accent_moved", None)
            if moved:
                entry.setdefault("accent_lightness_moved", {})[theme] = moved
            missing = [k for k, v in c.items() if v is None]
            if missing:
                bad.append(f"{p['id']} {theme}: no colour found for {missing}")
                continue
            m = measure(c, theme)
            f = failures(m, theme)
            if f:
                bad.append(f"{p['id']} {theme}: " + "; ".join(f))
            entry[theme] = {"colours": c, "oklch": {k: lch_str(v) for k, v in c.items()}, "contrast": m,
                            "cvd_oklab_distance": cvd_report(c)}
            entry["accent_is_fill_only"][theme] = m["accent/panel"] < 3.0
            if min_cvd(c) < CVD_MIN:
                bad.append(f"{p['id']} {theme}: colour-blind distance {min_cvd(c):.3f} < {CVD_MIN}")
        result.append(entry)
    os.makedirs(out, exist_ok=True)
    with open(f"{out}/palettes.json", "w") as fh:
        json.dump({"generated_by": "palettes.py (OKLCH -> sRGB hex; WCAG 2.x ratios measured on the rounded hex)",
                   "rules": __doc__.strip(), "palettes": result}, fh, indent=2)
    write_md(out, result)
    if bad:
        print("FAILURES:\n" + "\n".join(bad))
        sys.exit(1)
    print(f"ok: {len(result)} palettes, every required pair passes")

ROWS = [("ground", "ground"), ("panel", "panel"), ("raised", "raised"), ("outline", "outline (hairline)"),
        ("outline_strong", "strong outline"), ("text", "text"), ("dim", "dim text"), ("accent", "accent"),
        ("on_accent", "text on accent"), ("focus", "focus"), ("danger", "danger"), ("warning", "warning"),
        ("success", "success")]

def write_md(out, result):
    L = []
    L.append("# Ten palettes, measured\n")
    L.append("Generated by `palettes.py` (kept next to this research in `skill-research-tools/`). Every colour was chosen in OKLCH, "
             "converted to sRGB hex, and **every ratio below was measured on the rounded hex**, not typed by hand. "
             "The script checks itself first against known values (#767676 on white = 4.54; the skill's own 12.7 and 1.8).\n")
    L.append("**How the script decides (my reading of the brief).** Text and dim text must make 4.5:1 on ground, panel *and* raised "
             "(the skill asks dim text to pass on every surface it can land on). \"Outlines of controls\" means the **strong outline** "
             "(input and checkbox borders): 3:1 on all three surfaces. The hairline outline separates rows and is decorative, so it has "
             "no minimum (WCAG 1.4.11 exempts borders that are not needed to identify a control). Focus: 3:1 on all three surfaces. "
             "Text on accent: 4.5:1. Danger, warning and success: 4.5:1 on panel (they are used as words there), 3:1 on ground and raised "
             "(icons). Dark themes also keep the skill's own steps: panel on ground at least 1.10, raised on panel at least 1.20.\n")
    L.append("**What the script searches for, and what is my choice.** I chose the hue and chroma of the greys, the accent's hue, "
             "lightness and chroma, and the surface lightnesses. The script then finds the *dimmest* dim text, strong outline and "
             "focus that still pass, so these sit as close to the surfaces as the rules allow. If the accent fails 3:1 as a focus ring, "
             "focus becomes a darker (light theme) or lighter (dark theme) colour of the accent's hue.\n")
    L.append("**Accent as fill only.** Where the accent is under 3:1 against the panel, it can be a filled button with its own text "
             "colour, but never text, a link, a thin line or an icon on the panel. These are marked. On light themes give such a button a 1 px border in the strong outline colour, so its edge passes 3:1 (WCAG 1.4.11); the skill's own Soft palette has the same issue (marigold at 1.8 on its panel).\n")
    L.append("**Meaning colours.** Danger, warning and success are not set at one contrast. Each palette searches a small grid of "
             "hues (warning 40–100, success a bluish green 125–200) and lightness targets (light theme: danger darkest; dark theme: "
             "danger dimmest, success or warning brightest), defaults first, and keeps the first combination that passes both the "
             "contrast rules and the colour-blind check below (Datawrapper: vary lightness, not only hue). The grid and its order are "
             "my judgement.\n")
    L.append("**Colour-blind check (a gate, not a report).** For each theme the script simulates protanopia and deuteranopia with "
             "the Viénot 1999 matrices (as published in libDaltonLens, public domain; DaltonLens rates Viénot and Brettel best for "
             "these two) and measures the OKLab distance between every pair of danger, warning, success and accent. Every pair must "
             "stay at least 0.08 apart or the script fails. The 0.08 threshold is my judgement, not a standard; tritanopia is not "
             "checked. Passing this does not make colour alone enough: the skill's rule of a word or shape beside every colour stands.\n")
    L.append("**Not done: APCA.** See `advice.md`, colour section. WCAG 2 ratios are what the brief asked for and what law cites.\n")
    for e in result:
        L.append(f"\n## {e['name']} (`{e['id']}`)\n")
        L.append(f"{e['idea'][0].upper() + e['idea'][1:]}. For: {e['for']}.\n")
        if e.get("note"):
            L.append(f"**Note.** {e['note']}.\n")
        fill = [t for t, v in e["accent_is_fill_only"].items() if v]
        if fill:
            L.append(f"**Accent is a fill only** in: {', '.join(fill)} (under 3:1 on the panel).\n")
        L.append("| token | light | dark |\n|---|---|---|")
        for k, label in ROWS:
            L.append(f"| {label} | `{e['light']['colours'][k]}` | `{e['dark']['colours'][k]}` |")
        L.append("\nMeasured (WCAG 2 ratio, light / dark):\n")
        L.append("| pair | on ground | on panel | on raised |\n|---|---|---|---|")
        for fg, label in (("text", "text"), ("dim", "dim text"), ("outline_strong", "strong outline"), ("focus", "focus"),
                          ("accent", "accent"), ("danger", "danger"), ("warning", "warning"), ("success", "success"),
                          ("outline", "hairline (no minimum)")):
            cells = []
            for sn in ("ground", "panel", "raised"):
                cells.append(f"{e['light']['contrast'][f'{fg}/{sn}']} / {e['dark']['contrast'][f'{fg}/{sn}']}")
            L.append(f"| {label} | " + " | ".join(cells) + " |")
        L.append(f"\nText on accent: {e['light']['contrast']['on_accent/accent']} / {e['dark']['contrast']['on_accent/accent']}. "
                 f"Dark steps: panel on ground {e['dark']['contrast']['panel:ground']}, raised on panel {e['dark']['contrast']['raised:panel']}.\n")
        if e.get("accent_lightness_moved"):
            L.append("**Accent moved.** " + "; ".join(f"{t}: accent lightness moved by {d:+.2f} from my first choice, so it parts from the colours of meaning under colour blindness" for t, d in e["accent_lightness_moved"].items()) + ".\n")
        mins = {t: min(min(r["protan"], r["deutan"]) for r in e[t]["cvd_oklab_distance"].values()) for t in ("light", "dark")}
        L.append(f"Colour-blind check: closest pair under protan/deutan simulation is {mins['light']:.3f} (light) and "
                 f"{mins['dark']:.3f} (dark) apart in OKLab; the floor is 0.08.\n")
        L.append("```css\n[data-palette=\"%s\"] {" % e["id"])
        tok = {"ground": "--ground", "panel": "--panel", "raised": "--lift", "outline": "--outline",
               "outline_strong": "--outline-strong", "text": "--text", "dim": "--dim", "accent": "--accent",
               "on_accent": "--on-accent", "focus": "--focus", "danger": "--danger", "warning": "--warning",
               "success": "--success"}
        for k, v in tok.items():
            L.append(f"  {v}: light-dark({e['light']['colours'][k]}, {e['dark']['colours'][k]});")
        L.append("}\n```")
    with open(f"{out}/palettes.md", "w") as fh:
        fh.write("\n".join(L) + "\n")

if __name__ == "__main__":
    main(sys.argv[1])

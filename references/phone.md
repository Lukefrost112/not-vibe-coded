# Phone apps

From videos 6 and 15 (one practitioner each), the Android and Apple guidelines, and the rule here that the class opens everything on
a phone. For Compose performance and motion use `jetpack-compose-performance` and `compose-animations`.

## Different from a desktop

- **One job per screen**, one main button, at the bottom where the thumb is.
- 44 pt (Apple) or 48 dp (Android) to touch. 8 between targets.
- No hover: nothing may depend on it.
- Text 16 at least in inputs: below that, iOS zooms in.
- A dialog becomes a **sheet** from the bottom, with a grip, that can be dragged shut. Use a library: a handmade one usually doesn't drag.
- The keyboard covers half of it: the field and its button stay visible.
- Safe areas: `env(safe-area-inset-bottom)`.
- Back always works, and goes where people expect.
- Bars at the bottom: 3 to 5 places. The chosen one has the **filled** icon.

## Feel

- Vibration, sparingly: light for things you tap in a row, stronger for something finished. Not on every tap, though video 15 does it.
  Follow the system's setting.
- A page pushes in from the side it belongs to; tabs may slide. 250 to 350 ms.
- Pull, swipe and drag follow the finger exactly, and let go with the finger's speed.
- A drawn character only if it has a job. If you could delete it and nothing changes, delete it.

## Outside the app

A widget, a live activity or a notification may be the most important screen: two seconds, one number, one action. A notification says
something specific at the right time ("The tests failed: 2 of 48"), and never "Don't forget us!".

## A web page on a phone

- `<meta name="viewport" content="width=device-width, initial-scale=1">`, never `maximum-scale=1`.
- `100dvh`, not `100vh`.
- Test 360, 390 and 430 px wide, and in landscape.
- Nothing scrolls sideways, except a table in its own box.

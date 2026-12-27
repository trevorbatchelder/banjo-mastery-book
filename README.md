# banjo-mastery-book
The five-string banjo in open G (working name: Banjo). Right Hand opens first: rolls, clawhammer, licks and three
traditional tunes, each finger shown on the banjo and in five-line tab. Then Chords (open, movable, changes), Scales,
Create (records an idea and writes it as banjo tab) and Learn. No game. The banjo's sound is modelled, not recorded.

It is built from the shared core of the string-instrument family (in the Fretloom repo, `core/`):
`node core/apps/banjo/gen-data.mjs && node core/build.mjs banjo ../banjo-mastery-book` writes `index.html` here; its own
parts are in `core/apps/banjo/`. `sw.js`, the manifest and the icons are this repo's own: raise the version in `sw.js` at
each publish. Its progress is kept under `bj2.` keys, its caches are `banjo-root-*`, its recordings are in `banjo-memos`.

The first banjo app is kept at `/classic/` with its own progress (`bj.` keys) and its own caches (`banjo-classic-*`).

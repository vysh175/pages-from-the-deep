# Pages from the deep

A daily journal set in a living 3D ocean. It installs on iPhone and Mac and works offline. Sign in to keep one journal across your devices. Pages are encrypted on your device before they sync, so the database only holds scrambled text.

Built with Claude. The 3D animals use [three.js](https://threejs.org) (MIT licence). Fonts: Young Serif and Figtree (SIL Open Font License).

| File | What it does |
| --- | --- |
| `index.html` | The page itself: layout, style and behaviour |
| `prompts.js`, `path.js` | The words: daily prompts, chapters and weekly outings |
| `creatures.js`, `sound.js` | The animals, the reef and the ocean sound |
| `manifest.webmanifest` | The app's name, icon and colours |
| `sw.js`, `app.js` | Makes it work offline |
| `sync.js`, `sync-config.js` | The account: sign-in, encryption and syncing through Supabase |

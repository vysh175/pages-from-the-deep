# Pages from the deep

A daily journal set in a living 3D ocean. **[Open the app](https://vysh175.github.io/pages-from-the-deep/)** and choose "Explore as a guest" to look around.

![Six sea animals swimming over a coral reef](images/cover.jpg)

## What it does

- Gives you a different journaling prompt for every day of 2027
- Has six 3D sea animals that swim freely and think their own thoughts
- Moves to a new ocean depth each month, from the sunlit surface to 1,200 metres
- Includes morning pages, a weekly solo outing and monthly creative tasks, inspired by the practices in Julia Cameron's *The Artist's Way*
- Installs on iPhone, Mac, Windows and Android, and works offline
- Syncs one account across devices

<img src="images/phone.jpg" alt="The daily prompt on a phone" width="260"> <img src="images/signin.jpg" alt="The sign-in screen on a phone" width="260">

## How it was made

I designed and directed this project and built it with Claude, Anthropic's AI assistant, which wrote the code. I set the theme, features and priorities, tested each version and asked for changes. I then set up the GitHub repository, the hosting and the Supabase database.

## How it works

| Part | Built with |
| --- | --- |
| 3D animals, reef and water | three.js and WebGL, modelled in code |
| Ocean sound | Web Audio, generated live with no recordings |
| Offline use and installing | Web app manifest and service worker |
| Accounts and sync | Supabase (PostgreSQL) with Row Level Security |
| Privacy | Pages are encrypted on the device with AES-GCM before they sync |

There are no frameworks and no build step.

## What's in the folders

```
index.html               the page, its styles and its behaviour
manifest.webmanifest     app name, colours and icons
sw.js                    offline helper (has to stay at the top level)
js/                      animals, sound, prompts, sync and the three.js library
fonts/  icons/  images/  what you see
database/setup.sql       the table, permissions and sync rule
```

## Run your own copy

1. Fork this repository and turn on GitHub Pages.
2. Create a free Supabase project and run `database/setup.sql` in the SQL Editor.
3. Put your project URL and publishable key in `js/sync-config.js`.

## Credits

[three.js](https://threejs.org) (MIT). Young Serif and Figtree fonts (SIL Open Font License).

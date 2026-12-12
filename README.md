# Isa Hatamzade’s portfolio

A static portfolio of three ADA University team projects, built with HTML, CSS, and JavaScript. It includes a homepage, an About page, and a scrolling Projects section with inline games, photos and videos.

- **Building Logic Gates** covers the SITE 1101 transistor circuits for NOT, AND, OR, and bonus XOR.
- **Hour of AI** documents a school visit in Ramani with a student-led coding session and an ADA University presentation.
- **Robotics** explains how a LEGO robot used reflected light to follow two routes with the same proportional controller.

## ISA OS — The Digital Journey

Open `index.html` to play the ten chapters. The map shows unlocked stops and lets visitors return to skipped challenges. Progress is saved locally under `isa-os-v1`. Sound starts muted. Restart clears Journey progress and the shared project exercises. The console score is independent.

- `world.js` draws the waterfront and chapter environments. `images/byte.svg` is the companion sprite.
- `journey.js` handles navigation, discovery activities and the final game. Use the arrow keys, WASD or on-screen controls for The System Glitch.
- Robotics uses illustrative routes and starts at speed 18 and gain 1.2. Select Report settings for the original speed 10 and gain 0.9. Both use target 35.
- Chapters 04–06 form one scrolling sequence. Both modes render the same inline content from `reports.js` and games from `projects.js`. Jump directly to `#logic`, `#ai` or `#robotics` on either homepage. Legacy project URLs redirect to the corresponding Standard section. Embedded YouTube playback requires connectivity and a supported web origin.

Open `classic.html` for direct access to the original portfolio. The Standard and Journey tabs switch modes. Journey opens the saved chapter. Standard opens the corresponding report, profile, or homepage. The ISA OS logo returns to the current mode’s homepage.

Both modes use `shared.css` and `shared.js` for navigation, colors, typography and preferences. The language selector supports English, Azerbaijani and Russian. The sun and moon button switches themes. Preferences are stored as `isa-language` and `isa-theme`. Translations live in `languages.js`. When changing English text, update the corresponding translation key.

Journey awards 100 XP for logic, 150 XP for the classifier and 200 XP for robotics. Skipping unlocks the next chapter without granting its predecessor’s reward. The console keeps a separate score.

## Interactive resume in Standard Mode

Open the Console button or press the backtick key. Tap a suggestion or type a command and press Enter.

| Command | What it shows |
| --- | --- |
| `help` | Available commands |
| `whoami`, `education`, `skills` | Isa’s profile, ADA University degree program, and skill cards |
| `achievements`, `experience` | SAT and TOEFL results, exploration badges, and ADA FinTech Club leadership |
| `projects`, `contact` | Links to the SITE 1101 projects and GitHub |
| `secret` | A bonus circuit Easter egg |
| `ls`, `pwd`, `cd <page>` | List pages, show the current path, or navigate to a page |
| `clear`, `exit` | Clear terminal output or close the console |
| `reset`, `reset confirm` | Review and confirm a reset of saved exploration progress |

Tab autocompletes a typed command. Up and Down recall recent commands. Escape closes the console.

## Gamified features

- Each of the eight main commands, from `help` through `contact`, earns 10 XP the first time it runs. The progress bar tracks discoveries out of eight, and discovering all eight earns **Portfolio Explorer**.
- Run `education` and `skills` for **ADA Student**, and `achievements` and `experience` for **Beyond the Classroom**. Visit all three project sections for **SITE 1101 Field Notes** and run `secret` for **Bonus Gate**.
- Progress persists in browser storage. Project exercises share the `isa-labs-v2` save between modes. Resetting an exercise starts a new attempt and keeps previously earned Journey XP.

## Editing and publishing

Open `index.html` to start. Update the inline project reports and media in `reports.js`. Photos and the local robot clip go in `images/`.

For branch-based GitHub Pages publishing, use the `main` branch and `/ (root)` as the source.

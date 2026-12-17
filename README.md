# Memory Game (2024)

A card-flipping memory game (also called *Concentration* or *Pairs*): turn over two cards at a time and find all 8 matching letters before you run out of time or clicks. Vintage poster letters on cream cards, on a black pixel-art background.

**▶ Play it: https://jennifercheng11111.github.io/memory-game/**

## How to play

- Press **Start**. The timer only begins then.
- 16 cards lie face down: letters A to H, two of each.
- Click a card to turn it over, then click a second one.
  - Same letter: the pair stays face up and glows.
  - Different letters: both turn back over after a second.
- Match all 8 pairs to win (**You Win!**).
- You have **60 seconds** and **30 clicks**. Run out of either and it's **Game Over**.

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install     # first time only: downloads the libraries into node_modules/
npm run dev
```

Open **http://localhost:5174**. The page reloads by itself when you save a file. Press `Ctrl + C` in the terminal to stop it.

To play on your phone, connect it to the same Wi-Fi and open the **Network** address that `npm run dev` prints (it looks like `http://192.168.x.x:5174`).

## Tests (Cypress)

Start the game with `npm run dev`, then in a second terminal:

```bash
npm run cypress:run    # runs every test in the terminal
npm run cypress:open   # or watch them run in a browser window
```

The tests (`cypress/e2e/memory_game_spec.cy.js`) cover the Start screen, the starting board, the timer, flipping, letters not being mirrored, matching and mismatching pairs, ignored extra clicks, winning, both ways of losing, Play again, and phone and desktop screen sizes.

To check the code for type errors: `npm run typecheck`.

## Put it online (GitHub Pages)

```bash
npm run deploy
```

This builds the game and uploads it to the `gh-pages` branch. The first time, on GitHub go to **Settings → Pages** and set **Source** to **Deploy from a branch**, branch **`gh-pages`**, folder **`/ (root)`**. After a minute it's live at the link at the top.

Pushing to `main` saves your code but doesn't update the live game. Run `npm run deploy` for that.

## Files

| File | What it does |
| --- | --- |
| `src/App.tsx` | title, the Start screen, the end screen and Play again |
| `src/components/Board.tsx` | game rules: shuffling, timer, clicks, matching, win/lose |
| `src/components/Card.tsx` | one two-sided card: pixel-heart back, letter front |
| `src/index.css` | the look, including each letter's poster style (`.tile-A` to `.tile-H`) |
| `src/assets/pixel-bg.svg` | the pixel-art background |
| `public/favicon.svg` | the browser-tab icon |

Fonts are from Google Fonts (Silkscreen, Alfa Slab One, Bungee, Bungee Shade, Bungee Inline, Abril Fatface; SIL Open Font License). The background, card art and icon are original.

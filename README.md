# Hand Betting Game

A polished web-based Mahjong hand betting game. The player sees a five-tile
current hand, then bets whether the next hand total will be higher or lower.
The game is built with React, TypeScript, Vite, Zustand, Tailwind CSS, Motion,
Vitest, and localStorage leaderboard persistence.

## Setup

```bash
pnpm install
pnpm dev
```

Production build:

```bash
pnpm build
```

Run the game-engine tests:

```bash
pnpm test
```

## Gameplay Rules

- Each round starts with a current five-tile Mahjong hand and its total.
- The player chooses `Bet Higher` or `Bet Lower`.
- The engine draws the next five-tile hand and compares its total to the
  current hand total.
- Correct bets award `+10` score and increase the streak by one.
- Wrong bets award `0` score and reset the streak.
- Ties are a push: no score change, no streak change, and no tile value scaling.
- On a win, honor tiles in the newly drawn hand increase by `+1`.
- On a loss, honor tiles in the newly drawn hand decrease by `-1`.
- The previous current hand moves to the discard pile after the round resolves.
- The new hand becomes the current hand.

## Explicit Assumptions

- Hand size is `5` tiles.
- The player bets whether the next hand total is higher or lower than the
  current hand total.
- The newly drawn hand determines win/loss effects.
- A tie is a push: no score change, no tile scaling.
- Correct bet gives `+10` points.
- Wrong bet gives `0` points and resets streak.
- Honor tiles are Winds and Dragons.
- Number tiles never change value.
- Non-number tile value changes are specific to the physical tile instance.
- Game ends when any tile value reaches `0` or `10`.
- Game ends when the draw pile is exhausted for the third time.
- On reshuffle, the new draw pile is built from one fresh 136-tile deck plus
  the discard pile. Any short remainder in the previous draw pile is considered
  exhausted.

## Mahjong Deck

The engine creates a 136-tile Mahjong-style deck:

- Bamboo tiles: ranks 1-9, 4 copies each.
- Character tiles: ranks 1-9, 4 copies each.
- Dot tiles: ranks 1-9, 4 copies each.
- Winds: East, South, West, North, 4 copies each.
- Dragons: Red, Green, White, 4 copies each.

Number tile values match their rank. Winds and Dragons start at value `5`.

## Architecture

Game rules live outside React in `src/game`.

- `config.ts` stores the rule constants.
- `types.ts` defines the core game model.
- `tiles.ts` builds physical Mahjong tile instances.
- `deck.ts` shuffles and draws from piles.
- `hand.ts` calculates hand totals.
- `scoring.ts` resolves higher/lower outcomes and honor scaling.
- `engine.ts` owns round flow, reshuffle behavior, scoring, history, and
  game-over checks.
- `engine.test.ts` covers the core game mechanics with Vitest.

React surfaces live in `src/components`, and UI-facing state lives in
`src/stores`. The Zustand game store dispatches to the pure engine rather than
implementing rules in components.

Leaderboard persistence is behind the `LeaderboardRepository` interface in
`src/lib/storage.ts`. The current implementation uses localStorage and stores
only the top five scores, but the UI can later swap this repository for an API
backed implementation.

## UI

The interface is designed as a dark table game:

- Dark green table background.
- Ivory Mahjong tile visuals.
- Suit-specific colors.
- Large current hand total.
- Visible score, streak, draw pile, discard pile, and reshuffle counters.
- Smooth Motion tile reveal and game-over transitions.
- Responsive layout for mobile and desktop.
- Landing page with game loop explanation and top-five leaderboard.
- Game-over dialog with final score, reason, name input, save score, play
  again, and return actions.

## Testing Coverage

Vitest covers:

- 136-tile deck creation.
- Number tile face values.
- Wind and Dragon starting values.
- Hand total calculation.
- Higher bet resolution.
- Lower bet resolution.
- Tie push behavior.
- Winning honor tile scaling.
- Losing honor tile scaling.
- Game-over at tile value `0`.
- Game-over at tile value `10`.
- Draw pile count updates.
- Discard pile count updates.
- Reshuffle using a fresh deck plus discard pile.
- Third draw-pile exhaustion ending the game.

## Known Tradeoffs

- There is no backend. Leaderboard data is local to the browser.
- Reshuffle follows the brief literally by rebuilding from a fresh deck plus
  discard pile once the draw pile cannot provide a full hand.
- The UI uses CSS-rendered Mahjong-style tiles instead of image assets, keeping
  the project lightweight and easy to theme.

## Video Walkthrough Checklist

1. Show landing page and leaderboard.
2. Start a new game.
3. Demonstrate higher/lower betting.
4. Show tile value scaling.
5. Show history and pile counters.
6. Trigger or explain game-over conditions.
7. Show the code architecture.
8. Explain why the game engine is separate from React.
9. Show unit tests.
10. Explain how a future feature could be added safely.

## AI Usage Disclosure

> AI was used for brainstorming architecture, edge-case review, and wording support. The implementation, tests, final design decisions, and code review were completed and verified by me.

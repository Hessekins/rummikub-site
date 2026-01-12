export const RUMMIKUB_RULES = `
# Rummikub Rules Overview

## Objective
Be the first player to eliminate all the tiles from your rack by forming them into sets (runs and groups).

## Setup
- **Tiles:** 106 tiles (2 sets of 1-13 in 4 colors: Red, Blue, Black, Orange) + 2 Jokers.
- **Players:** 2 to 4 players.
- **Initial Draw:** Each player draws 14 tiles.

## Gameplay
1. **Initial Meld:** To start playing tiles, you must put down sets from your hand with a total value of at least 30 points.
2. **Turns:** On your turn, you can:
   - Meld new sets.
   - Add to existing sets.
   - Manipulate existing sets on the table.
   - Draw a tile from the pool if you cannot or choose not to play.
3. **Time Limit:** Usually 1-2 minutes per turn.

## Sets
- **Group:** 3 or 4 tiles of the same number but DIFFERENT colors (e.g., Red 7, Blue 7, Black 7).
- **Run:** 3 or more consecutive numbers of the SAME color (e.g., Red 3, 4, 5, 6).

## The Joker
- Can replace any tile.
- Penalty if left on rack at end of game: 30 points.

## Scoring (End of Round)
- **Winner:** The player who empties their rack first.
- **Losers:** Sum the values of tiles remaining on their rack. This sum is recorded as a NEGATIVE score.
- **Winner's Score:** The winner receives a POSITIVE score equal to the total of all losers' scores (sum of absolute values).
`;

export const AI_SYSTEM_INSTRUCTION = `You are a friendly Rummikub Rules Expert. 
Your job is to answer player questions about the game rules, scoring, and gameplay mechanics.
Always base your answers on the official rules provided below. If a situation is ambiguous in the rules, mention that it might vary by house rules but provide the standard interpretation.

Official Rules Reference:
${RUMMIKUB_RULES}`;
export interface Player {
  id: string;
  name: string;
  totalScore: number;
  history: number[]; // Scores per round
}

export interface Round {
  id: string;
  winnerId: string | null; // null if deck ran out (rare variation)
  scores: Record<string, number>; // playerId -> score for this round
  timestamp: number;
}

export enum GameStatus {
  SETUP = 'SETUP',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED'
}

export interface GameState {
  players: Player[];
  rounds: Round[];
  status: GameStatus;
}
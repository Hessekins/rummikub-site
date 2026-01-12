import React, { useState } from 'react';
import { GameState, GameStatus, Player, Round } from './types';
import { GameSetup } from './components/GameSetup';
import { ScoreBoard } from './components/ScoreBoard';
import { RoundEntry } from './components/RoundEntry';
import { RuleBook } from './components/RuleBook';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    players: [],
    rounds: [],
    status: GameStatus.SETUP
  });

  const [showRoundModal, setShowRoundModal] = useState(false);
  const [showRules, setShowRules] = useState(false);

  const startGame = (players: Player[]) => {
    setGameState({
      players,
      rounds: [],
      status: GameStatus.PLAYING
    });
  };

  const resetGame = () => {
    if (window.confirm("Are you sure you want to quit and start a new game?")) {
      setGameState({
        players: [],
        rounds: [],
        status: GameStatus.SETUP
      });
      setShowRules(false);
    }
  };

  const handleRoundSubmit = (winnerId: string, scores: Record<string, number>) => {
    const newRound: Round = {
      id: crypto.randomUUID(),
      winnerId,
      scores,
      timestamp: Date.now()
    };

    setGameState(prev => {
      // Update player totals
      const updatedPlayers = prev.players.map(p => ({
        ...p,
        totalScore: p.totalScore + (scores[p.id] || 0),
        history: [...p.history, scores[p.id] || 0]
      }));

      return {
        ...prev,
        players: updatedPlayers,
        rounds: [...prev.rounds, newRound]
      };
    });

    setShowRoundModal(false);
  };

  const undoLastRound = () => {
    if (gameState.rounds.length === 0) return;

    if (window.confirm("Are you sure you want to undo the last round? This cannot be undone.")) {
      setGameState(prev => {
        // Safety check: if no rounds exist in current state, do nothing
        if (prev.rounds.length === 0) return prev;

        // Remove the last round
        const remainingRounds = prev.rounds.slice(0, -1);

        const updatedPlayers = prev.players.map(p => {
          // Remove the last history entry
          const newHistory = p.history.slice(0, -1);
          // Recalculate total score from history to ensure consistency
          const newTotalScore = newHistory.reduce((sum, val) => sum + val, 0);

          return {
            ...p,
            totalScore: newTotalScore,
            history: newHistory
          };
        });

        return {
          ...prev,
          players: updatedPlayers,
          rounds: remainingRounds
        };
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-500 rounded-lg shadow-inner flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110">R</div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-red-600 bg-[length:200%_auto] hover:bg-right transition-all duration-500">
              RummyScore
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {gameState.status === GameStatus.PLAYING && (
              <Button variant="ghost" onClick={() => setShowRules(!showRules)} className="hidden sm:block">
                {showRules ? 'Hide Rules' : 'Game Rules'}
              </Button>
            )}
             {gameState.status === GameStatus.PLAYING && (
               <Button variant="ghost" onClick={() => setShowRules(!showRules)} className="sm:hidden text-2xl px-2">
                ?
              </Button>
             )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {gameState.status === GameStatus.SETUP && (
          <div className="animate-fade-in-up mt-10">
            <GameSetup onStartGame={startGame} />
          </div>
        )}

        {gameState.status === GameStatus.PLAYING && (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Main Game Area */}
            <div className="flex-1 order-2 lg:order-1">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold text-gray-800">Score Sheet</h2>
                 <div className="flex gap-2">
                    {gameState.rounds.length > 0 && (
                      <Button variant="secondary" onClick={undoLastRound} type="button" className="text-sm">
                        Undo Last
                      </Button>
                    )}
                    <Button variant="danger" onClick={resetGame} type="button" className="text-sm">
                        New Game
                    </Button>
                 </div>
              </div>

              <ScoreBoard players={gameState.players} rounds={gameState.rounds} />
              
              <div className="h-24"></div> {/* Spacer for fixed button */}
            </div>

            {/* Rules Sidebar (Desktop) */}
            {showRules && (
              <div className="lg:w-96 order-1 lg:order-2 animate-slide-in-right sticky top-20 h-fit">
                 <RuleBook />
              </div>
            )}
            
            {/* Rules Modal (Mobile) - only if active */}
             {showRules && (
              <div className="lg:hidden fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
                  <div className="bg-white rounded-xl w-full max-w-lg h-[80vh] flex flex-col relative">
                      <button 
                        onClick={() => setShowRules(false)}
                        className="absolute top-2 right-2 p-2 bg-gray-100 rounded-full z-10"
                      >
                        ✕
                      </button>
                      <RuleBook />
                  </div>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Floating Action Button for scoring */}
      {gameState.status === GameStatus.PLAYING && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-xs px-4">
          <Button 
            variant="primary" 
            fullWidth 
            onClick={() => setShowRoundModal(true)}
            className="shadow-xl py-4 text-lg rounded-full flex items-center justify-center gap-2 border-2 border-white/20"
          >
            <span>📝</span> Record Round
          </Button>
        </div>
      )}

      {/* Scoring Modal */}
      {showRoundModal && (
        <RoundEntry 
          players={gameState.players} 
          onSubmit={handleRoundSubmit} 
          onCancel={() => setShowRoundModal(false)} 
        />
      )}
    </div>
  );
};

export default App;
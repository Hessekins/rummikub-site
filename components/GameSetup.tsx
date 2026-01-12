import React, { useState } from 'react';
import { Button } from './Button';
import { Player } from '../types';

interface GameSetupProps {
  onStartGame: (players: Player[]) => void;
}

export const GameSetup: React.FC<GameSetupProps> = ({ onStartGame }) => {
  const [names, setNames] = useState<string[]>(['', '']); // Start with 2 inputs

  const handleNameChange = (index: number, value: string) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
  };

  const addPlayer = () => {
    if (names.length < 4) {
      setNames([...names, '']);
    }
  };

  const removePlayer = (index: number) => {
    if (names.length > 2) {
      const newNames = names.filter((_, i) => i !== index);
      setNames(newNames);
    }
  };

  const handleStart = () => {
    const validNames = names.filter(n => n.trim().length > 0);
    if (validNames.length < 2) return;

    const players: Player[] = validNames.map(name => ({
      id: crypto.randomUUID(),
      name: name.trim(),
      totalScore: 0,
      history: []
    }));
    onStartGame(players);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">New Game</h2>
        <p className="text-gray-500">Enter player names (2-4 players)</p>
      </div>

      <div className="space-y-4 mb-8">
        {names.map((name, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(index, e.target.value)}
              placeholder={`Player ${index + 1}`}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            {names.length > 2 && (
              <button 
                onClick={() => removePlayer(index)}
                className="text-red-500 hover:text-red-700 px-2"
                aria-label="Remove player"
              >
                ✕
              </button>
            )}
          </div>
        ))}
        
        {names.length < 4 && (
          <Button 
            variant="ghost" 
            onClick={addPlayer} 
            className="w-full border-2 border-dashed border-gray-300 text-gray-500 hover:border-gray-400"
          >
            + Add Player
          </Button>
        )}
      </div>

      <Button 
        fullWidth 
        onClick={handleStart}
        disabled={names.filter(n => n.trim().length > 0).length < 2}
      >
        Start Game
      </Button>
    </div>
  );
};
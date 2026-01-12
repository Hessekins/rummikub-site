import React, { useState } from 'react';
import { Player } from '../types';
import { Button } from './Button';

interface RoundEntryProps {
  players: Player[];
  onSubmit: (winnerId: string, scores: Record<string, number>) => void;
  onCancel: () => void;
}

export const RoundEntry: React.FC<RoundEntryProps> = ({ players, onSubmit, onCancel }) => {
  const [winnerId, setWinnerId] = useState<string>('');
  // We track the raw points remaining on rack for losers.
  // The logic will convert these to negative scores later.
  const [rackPoints, setRackPoints] = useState<Record<string, string>>({});

  const handlePointChange = (playerId: string, value: string) => {
    // Only allow numbers
    if (/^\d*$/.test(value)) {
      setRackPoints(prev => ({ ...prev, [playerId]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!winnerId) return;

    const roundScores: Record<string, number> = {};
    let winnerScore = 0;

    players.forEach(p => {
      if (p.id === winnerId) {
        // Will set winner score after calculating others
        return; 
      }
      
      const points = parseInt(rackPoints[p.id] || '0', 10);
      // Standard rule: Loser gets minus the value of tiles on rack
      const score = -points;
      roundScores[p.id] = score;
      
      // Winner gets the sum of the absolute values
      winnerScore += points;
    });

    roundScores[winnerId] = winnerScore;
    onSubmit(winnerId, roundScores);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
        <div className="bg-blue-600 p-4">
          <h3 className="text-xl font-bold text-white text-center">End Round</h3>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Who went out (Winner)?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {players.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setWinnerId(p.id)}
                  className={`p-3 rounded-lg border-2 text-left transition-all ${
                    winnerId === p.id 
                      ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold' 
                      : 'border-gray-200 hover:border-blue-300 text-gray-600'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {winnerId && (
            <div className="mb-6 space-y-4">
              <p className="text-sm text-gray-600 mb-2">
                Enter remaining tile values for other players:
                <br/>
                <span className="text-xs text-red-500">* Joker on rack = 30 points</span>
              </p>
              
              {players.filter(p => p.id !== winnerId).map(p => (
                <div key={p.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium text-gray-800">{p.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">Rack Total:</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={rackPoints[p.id] || ''}
                      onChange={(e) => handlePointChange(p.id, e.target.value)}
                      className="w-24 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none text-right font-mono"
                      placeholder="0"
                      required
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-3 pt-4 border-t">
            <Button type="button" variant="ghost" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="flex-1" disabled={!winnerId}>
              Save Scores
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
import React from 'react';
import { Player, Round } from '../types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface ScoreBoardProps {
  players: Player[];
  rounds: Round[];
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ players, rounds }) => {
  // Prepare data for the chart
  const chartData = rounds.map((_, index) => {
    const point: any = { name: `R${index + 1}` };
    players.forEach(p => {
      // Calculate cumulative score up to this round
      const scoreUpToRound = p.history.slice(0, index + 1).reduce((a, b) => a + b, 0);
      point[p.name] = scoreUpToRound;
    });
    return point;
  });

  // Add initial 0 point
  const fullChartData = [{ name: 'Start', ...players.reduce((acc, p) => ({...acc, [p.name]: 0}), {}) }, ...chartData];

  const colors = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B']; // Red, Blue, Green, Yellow

  return (
    <div className="space-y-6">
      {/* Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {players.map((p, idx) => (
          <div key={p.id} className="bg-white p-4 rounded-xl shadow-md border-t-4" style={{ borderColor: colors[idx % colors.length] }}>
            <h3 className="font-bold text-gray-600 truncate">{p.name}</h3>
            <p className={`text-3xl font-bold mt-2 ${p.totalScore >= 0 ? 'text-gray-900' : 'text-red-500'}`}>
              {p.totalScore}
            </p>
          </div>
        ))}
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3">Round</th>
                {players.map(p => (
                  <th key={p.id} className="px-6 py-3 font-bold text-gray-900">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rounds.map((round, rIdx) => (
                <tr key={round.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    #{rIdx + 1}
                  </td>
                  {players.map(p => {
                    const score = round.scores[p.id];
                    return (
                      <td key={p.id} className="px-6 py-4">
                         <span className={`font-semibold ${
                           score > 0 ? 'text-green-600' : score < 0 ? 'text-red-600' : 'text-gray-400'
                         }`}>
                           {score > 0 ? '+' : ''}{score}
                         </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
              {rounds.length === 0 && (
                <tr>
                  <td colSpan={players.length + 1} className="px-6 py-8 text-center text-gray-400">
                    No rounds played yet. Start the game!
                  </td>
                </tr>
              )}
            </tbody>
            {rounds.length > 0 && (
            <tfoot className="font-bold bg-gray-100 text-gray-900">
                <tr>
                    <td className="px-6 py-3">Total</td>
                    {players.map(p => (
                        <td key={p.id} className="px-6 py-3">
                             <span className={p.totalScore < 0 ? 'text-red-600' : 'text-green-600'}>
                                {p.totalScore}
                             </span>
                        </td>
                    ))}
                </tr>
            </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* Chart */}
      {rounds.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Score History</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fullChartData}>
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                />
                {players.map((p, idx) => (
                  <Line 
                    key={p.id}
                    type="monotone" 
                    dataKey={p.name} 
                    stroke={colors[idx % colors.length]} 
                    strokeWidth={3}
                    dot={{ r: 4, fill: colors[idx % colors.length], strokeWidth: 0 }}
                    activeDot={{ r: 6 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
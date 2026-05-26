import { motion } from 'framer-motion';

const MOCK_MATCHES = [
  { id: 1, status: 'LIVE', time: "76'", home: 'Дордой', away: 'Абдыш-Ата', homeScore: 2, awayScore: 1, sport: 'Футбол' },
  { id: 2, status: 'LIVE', time: "3Q", home: 'Лейкерс', away: 'Уорриорз', homeScore: 84, awayScore: 79, sport: 'Баскетбол' },
  { id: 3, status: 'TODAY', time: '21:00', home: 'Реал Мадрид', away: 'Барселона', homeScore: '-', awayScore: '-', sport: 'Футбол' },
  { id: 4, status: 'TODAY', time: '23:30', home: 'Джошуа', away: 'Уайт', homeScore: '-', awayScore: '-', sport: 'Бокс' },
];

export default function LiveMatches() {
  return (
    <div className="w-full bg-primary-darker/50 border-y border-white/5 py-4 overflow-x-auto hide-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-4 min-w-max">
          {MOCK_MATCHES.map((match, index) => (
            <motion.div 
              key={match.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel w-64 p-4 rounded-xl flex flex-col gap-3 hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-gray-400">{match.sport}</span>
                {match.status === 'LIVE' ? (
                  <div className="flex items-center gap-1.5 text-accent-red">
                    <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse"></span>
                    {match.time}
                  </div>
                ) : (
                  <span className="text-accent-blue">{match.time}</span>
                )}
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center font-bold">
                  <span className="text-white truncate pr-2">{match.home}</span>
                  <span className={match.homeScore > match.awayScore ? 'text-accent-red' : 'text-gray-300'}>{match.homeScore}</span>
                </div>
                <div className="flex justify-between items-center font-bold">
                  <span className="text-white truncate pr-2">{match.away}</span>
                  <span className={match.awayScore > match.homeScore ? 'text-accent-red' : 'text-gray-300'}>{match.awayScore}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

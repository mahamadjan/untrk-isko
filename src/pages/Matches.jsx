import { CalendarDays } from 'lucide-react';

const MOCK_MATCHES = [
  { id: 1, date: 'Сегодня, 21:00', tournament: 'Премьер-Лига Кыргызстана', home: 'Дордой', away: 'Абдыш-Ата', homeScore: '-', awayScore: '-', status: 'UPCOMING', logoHome: 'D', logoAway: 'A' },
  { id: 2, date: 'Сегодня, 23:30', tournament: 'Лига Чемпионов АФК', home: 'Аль-Хиляль', away: 'Урава Ред', homeScore: 2, awayScore: 1, status: 'LIVE', logoHome: 'H', logoAway: 'U' },
  { id: 3, date: 'Вчера', tournament: 'Товарищеский матч', home: 'Кыргызстан', away: 'Оман', homeScore: 1, awayScore: 0, status: 'COMPLETED', logoHome: 'KG', logoAway: 'OM' },
  { id: 4, date: 'Завтра, 18:00', tournament: 'Кубок Азии', home: 'Узбекистан', away: 'Таджикистан', homeScore: '-', awayScore: '-', status: 'UPCOMING', logoHome: 'UZ', logoAway: 'TJ' },
];

export default function Matches() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3">
          <CalendarDays className="w-8 h-8 text-accent-blue" />
          Матчи и Результаты
        </h1>
        <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-accent-blue">
          <option value="all">Все турниры</option>
          <option value="kpl">Премьер-Лига КР</option>
          <option value="afc">Лига Чемпионов АФК</option>
        </select>
      </div>

      <div className="space-y-4">
        {MOCK_MATCHES.map(match => (
          <div key={match.id} className="glass-panel p-4 md:p-6 rounded-xl hover:bg-white/10 transition-colors border border-white/5 group relative overflow-hidden">
            {match.status === 'LIVE' && (
              <div className="absolute top-0 left-0 w-1 h-full bg-accent-red shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            )}
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="text-center md:text-left md:w-1/4">
                <div className="text-sm text-gray-400 mb-1">{match.tournament}</div>
                <div className="text-sm font-semibold flex items-center justify-center md:justify-start gap-2 text-gray-200">
                  {match.status === 'LIVE' && <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse"></span>}
                  {match.date}
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 md:gap-8 flex-grow">
                {/* Home Team */}
                <div className="flex flex-col md:flex-row items-center gap-3 flex-1 justify-end">
                  <span className="font-bold text-lg text-white text-center md:text-right">{match.home}</span>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-gray-300 border border-white/5">
                    {match.logoHome}
                  </div>
                </div>

                {/* Score */}
                <div className="flex flex-col items-center justify-center min-w-[80px]">
                  <div className={`text-3xl font-black tracking-widest ${match.status === 'LIVE' ? 'text-accent-red' : 'text-white'}`}>
                    {match.homeScore}:{match.awayScore}
                  </div>
                  {match.status === 'LIVE' && <span className="text-xs text-accent-red font-bold uppercase mt-1">Идет 76'</span>}
                  {match.status === 'COMPLETED' && <span className="text-xs text-gray-500 uppercase mt-1">Завершен</span>}
                </div>

                {/* Away Team */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-3 flex-1 justify-end md:justify-start">
                  <span className="font-bold text-lg text-white text-center md:text-left">{match.away}</span>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-gray-300 border border-white/5">
                    {match.logoAway}
                  </div>
                </div>
              </div>

              <div className="md:w-1/4 flex justify-center md:justify-end">
                {match.status === 'UPCOMING' ? (
                  <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-sm text-white transition-colors">
                    Уведомить
                  </button>
                ) : (
                  <button className="px-4 py-2 bg-accent-blue/20 hover:bg-accent-blue/30 text-accent-blue border border-accent-blue/50 rounded text-sm transition-colors font-medium">
                    Статистика
                  </button>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

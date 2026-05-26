import { Trophy } from 'lucide-react';

const MOCK_STANDINGS = [
  { rank: 1, team: 'Абдыш-Ата', logo: 'A', played: 14, won: 10, drawn: 3, lost: 1, goalsFor: 30, goalsAgainst: 10, points: 33 },
  { rank: 2, team: 'Дордой', logo: 'D', played: 14, won: 9, drawn: 4, lost: 1, goalsFor: 25, goalsAgainst: 12, points: 31 },
  { rank: 3, team: 'Алай', logo: 'AL', played: 14, won: 8, drawn: 3, lost: 3, goalsFor: 20, goalsAgainst: 15, points: 27 },
  { rank: 4, team: 'Мурас Юнайтед', logo: 'M', played: 14, won: 7, drawn: 3, lost: 4, goalsFor: 22, goalsAgainst: 18, points: 24 },
  { rank: 5, team: 'Нефтчи', logo: 'N', played: 14, won: 6, drawn: 4, lost: 4, goalsFor: 18, goalsAgainst: 16, points: 22 },
  { rank: 6, team: 'Талант', logo: 'T', played: 14, won: 4, drawn: 5, lost: 5, goalsFor: 15, goalsAgainst: 20, points: 17 },
  { rank: 7, team: 'Илбирс', logo: 'I', played: 14, won: 3, drawn: 2, lost: 9, goalsFor: 10, goalsAgainst: 25, points: 11 },
  { rank: 8, team: 'Кыргызалтын', logo: 'K', played: 14, won: 2, drawn: 3, lost: 9, goalsFor: 12, goalsAgainst: 28, points: 9 },
  { rank: 9, team: 'ОшМУ-Алдиер', logo: 'O', played: 14, won: 1, drawn: 4, lost: 9, goalsFor: 8, goalsAgainst: 24, points: 7 },
  { rank: 10, team: 'Алга', logo: 'AG', played: 14, won: 1, drawn: 3, lost: 10, goalsFor: 7, goalsAgainst: 27, points: 6 },
];

export default function Standings() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3">
          <Trophy className="w-8 h-8 text-accent-blue" />
          Турнирные таблицы
        </h1>
        <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-accent-blue">
          <option value="kpl">Премьер-Лига Кыргызстана 2024</option>
          <option value="afc">Кубок АФК</option>
        </select>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white/5 text-gray-400 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium w-16 text-center">#</th>
                <th className="px-6 py-4 font-medium">Команда</th>
                <th className="px-6 py-4 font-medium text-center" title="Сыграно матчей">И</th>
                <th className="px-6 py-4 font-medium text-center" title="Победы">В</th>
                <th className="px-6 py-4 font-medium text-center" title="Ничьи">Н</th>
                <th className="px-6 py-4 font-medium text-center" title="Поражения">П</th>
                <th className="px-6 py-4 font-medium text-center hidden md:table-cell" title="Забитые">ЗМ</th>
                <th className="px-6 py-4 font-medium text-center hidden md:table-cell" title="Пропущенные">ПМ</th>
                <th className="px-6 py-4 font-medium text-center hidden md:table-cell" title="Разница">РМ</th>
                <th className="px-6 py-4 font-bold text-accent-blue text-center" title="Очки">О</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MOCK_STANDINGS.map((team, index) => (
                <tr 
                  key={team.rank} 
                  className={`hover:bg-white/5 transition-colors ${index < 2 ? 'border-l-4 border-l-accent-blue' : index > 7 ? 'border-l-4 border-l-accent-red' : 'border-l-4 border-l-transparent'}`}
                >
                  <td className="px-6 py-4 text-center font-medium text-gray-300">{team.rank}</td>
                  <td className="px-6 py-4 font-bold text-white flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs border border-white/5">
                      {team.logo}
                    </div>
                    {team.team}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-300">{team.played}</td>
                  <td className="px-6 py-4 text-center text-gray-300">{team.won}</td>
                  <td className="px-6 py-4 text-center text-gray-300">{team.drawn}</td>
                  <td className="px-6 py-4 text-center text-gray-300">{team.lost}</td>
                  <td className="px-6 py-4 text-center text-gray-400 hidden md:table-cell">{team.goalsFor}</td>
                  <td className="px-6 py-4 text-center text-gray-400 hidden md:table-cell">{team.goalsAgainst}</td>
                  <td className="px-6 py-4 text-center text-gray-400 hidden md:table-cell">
                    {team.goalsFor - team.goalsAgainst > 0 ? `+${team.goalsFor - team.goalsAgainst}` : team.goalsFor - team.goalsAgainst}
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-white text-base">{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-accent-blue rounded-sm"></div>
          <span>Квалификация Лиги Чемпионов АФК</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-accent-red rounded-sm"></div>
          <span>Вылет в Национальную Лигу</span>
        </div>
      </div>
    </div>
  );
}

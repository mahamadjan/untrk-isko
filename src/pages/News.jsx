import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import NewsCard from '../components/NewsCard';

const CATEGORIES = ['Все', 'Футбол', 'Бокс', 'UFC', 'Борьба', 'Хоккей', 'Теннис', 'Киберспорт'];

const MOCK_NEWS = [
  { id: 1, title: 'Сборная Кыргызстана по футболу готовится к отборочным матчам', summary: 'Главный тренер огласил расширенный состав...', category: 'Футбол', date: '2 часа назад', image: '/images/football_kg_team_1779775895291.png' },
  { id: 2, title: 'Акжол Махмудов завоевал золото на международном турнире', summary: 'В финальной схватке кыргызстанский борец одолел соперника...', category: 'Борьба', date: '5 часов назад', image: '/images/wrestling_match_1779775916778.png' },
  { id: 3, title: 'Новый сезон Премьер-лиги стартует на этой неделе', summary: 'Обзор команд, главные интриги...', category: 'Футбол', date: 'Вчера', image: '/images/football_stadium_1779775940364.png' },
  { id: 4, title: 'Турнир по UFC в Бишкеке: где смотреть', summary: 'Важнейшие бои пройдут в эту субботу...', category: 'UFC', date: 'Вчера', image: '/images/ufc_fighter_1779775958886.png' },
  { id: 5, title: 'Киберспорт: Команда из СНГ вышла в финал The International', summary: 'Сенсационная победа над фаворитами турнира...', category: 'Киберспорт', date: '2 дня назад', image: '/images/esports_stage_1779775980649.png' },
  { id: 6, title: 'Теннис: Итоги турнира Большого Шлема', summary: 'Неожиданные результаты финала...', category: 'Теннис', date: '3 дня назад', image: '/images/tennis_match_1779775997731.png' },
];

export default function News() {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = MOCK_NEWS.filter(news => {
    const matchesCategory = activeCategory === 'Все' || news.category === activeCategory;
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-bold text-white mb-8">Новости Спорта</h1>
      
      <div className="flex flex-col md:flex-row gap-6 mb-10 justify-between">
        {/* Categories */}
        <div className="flex-1 overflow-x-auto hide-scrollbar">
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category 
                  ? 'bg-accent-blue text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="flex gap-4">
          <div className="relative group">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent-blue transition-colors" />
            <input 
              type="text" 
              placeholder="Поиск новостей..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all w-full md:w-64"
            />
          </div>
          <button className="bg-white/5 border border-white/10 rounded-lg p-2 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredNews.length > 0 ? (
          filteredNews.map(news => (
            <NewsCard key={news.id} news={news} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-gray-400">
            По вашему запросу ничего не найдено.
          </div>
        )}
      </div>
    </div>
  );
}

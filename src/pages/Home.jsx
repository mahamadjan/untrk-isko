import HeroBanner from '../components/HeroBanner';
import LiveMatches from '../components/LiveMatches';
import NewsCard from '../components/NewsCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_NEWS = [
  {
    id: 1,
    title: 'Сборная Кыргызстана по футболу готовится к отборочным матчам Чемпионата Мира',
    summary: 'Главный тренер огласил расширенный состав на предстоящие игры. Команда проведет сборы в Катаре.',
    category: 'Футбол',
    date: '2 часа назад',
    image: '/images/football_kg_team_1779775895291.png'
  },
  {
    id: 2,
    title: 'Акжол Махмудов завоевал золото на международном турнире',
    summary: 'В финальной схватке кыргызстанский борец одолел соперника со счетом 8:0.',
    category: 'Борьба',
    date: '5 часов назад',
    image: '/images/wrestling_match_1779775916778.png'
  },
  {
    id: 3,
    title: 'Новый сезон Премьер-лиги стартует на этой неделе',
    summary: 'Обзор команд, главные интриги и расписание первых туров национального первенства.',
    category: 'Футбол',
    date: 'Вчера',
    image: '/images/football_stadium_1779775940364.png'
  },
  {
    id: 4,
    title: 'Чемпионат Азии по боксу пройдет в Бишкеке',
    summary: 'Столица Кыргызстана примет лучших боксеров континента. Узнайте расписание боев.',
    category: 'Бокс',
    date: 'Вчера',
    image: '/images/ufc_fighter_1779775958886.png'
  }
];

export default function Home() {
  return (
    <div className="pb-20">
      <HeroBanner />
      <LiveMatches />
      
      {/* Latest News Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div className="relative">
            <div className="absolute -left-4 top-0 w-1.5 h-full bg-accent-red rounded-full"></div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight pl-2">
              ПОСЛЕДНИЕ <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-red">НОВОСТИ</span>
            </h2>
            <p className="text-gray-400 text-lg pl-2">Самые свежие спортивные события Кыргызстана и мира</p>
          </div>
          <Link to="/news" className="hidden sm:flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-all group font-medium">
            Все новости <ArrowRight className="w-5 h-5 group-hover:translate-x-1 text-accent-blue transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_NEWS.map(news => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
        
        <Link to="/news" className="sm:hidden mt-6 flex justify-center items-center gap-2 text-accent-blue font-medium glass-panel py-3 rounded-lg w-full">
          Все новости <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Broadcast Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="glass-panel rounded-2xl overflow-hidden flex flex-col lg:flex-row relative">
          <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center relative z-10">
            <div className="inline-block px-3 py-1 bg-accent-blue/20 text-accent-blue rounded border border-accent-blue/30 text-sm font-bold mb-6 w-max">
              УТРК Спорт HD
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Спортивный телеканал №1 <br />в Кыргызстане
            </h2>
            <p className="text-gray-300 mb-8 max-w-md leading-relaxed">
              Смотрите прямые трансляции главных спортивных событий в HD качестве. Болейте за наших в прямом эфире!
            </p>
            <Link to="/live" className="bg-white text-primary-darker hover:bg-gray-200 px-8 py-3 rounded-lg font-bold transition-colors w-max flex items-center gap-2">
              Смотреть онлайн
            </Link>
          </div>
          <div className="lg:w-1/2 h-64 lg:h-auto relative">
             <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-primary-dark/80 to-transparent z-10"></div>
             <img 
               src="/images/football_kg_team_1779775895291.png" 
               alt="Broadcast" 
               className="w-full h-full object-cover"
             />
          </div>
        </div>
      </section>
    </div>
  );
}

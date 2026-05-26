import { Video as VideoIcon, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_VIDEOS = [
  { id: 1, title: 'Обзор финала Лиги Чемпионов: Реал Мадрид - Боруссия Д', duration: '12:45', views: '142K', category: 'Футбол', image: '/images/football_stadium_1779775940364.png' },
  { id: 2, title: 'Лучшие моменты: Акжол Махмудов на Чемпионате Азии', duration: '08:20', views: '85K', category: 'Борьба', image: '/images/wrestling_match_1779775916778.png' },
  { id: 3, title: 'Топ-10 нокаутов года в UFC', duration: '15:30', views: '230K', category: 'UFC', image: '/images/ufc_fighter_1779775958886.png' },
  { id: 4, title: 'Эксклюзивное интервью с главным тренером сборной', duration: '45:00', views: '45K', category: 'Интервью', image: '/images/football_kg_team_1779775895291.png' },
  { id: 5, title: 'Highlights: Дордой - Абдыш-Ата', duration: '10:15', views: '32K', category: 'Футбол', image: '/images/football_kg_team_1779775895291.png' },
  { id: 6, title: 'Как тренируются чемпионы: один день из жизни боксера', duration: '22:10', views: '67K', category: 'Документальный', image: '/images/ufc_fighter_1779775958886.png' },
];

export default function Videos() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3">
          <VideoIcon className="w-8 h-8 text-accent-blue" />
          Видео и Обзоры
        </h1>
      </div>

      {/* Featured Video */}
      <div className="mb-12 relative rounded-2xl overflow-hidden group cursor-pointer border border-white/10">
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
        <img 
          src={MOCK_VIDEOS[0].image} 
          alt={MOCK_VIDEOS[0].title}
          className="w-full h-[60vh] object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="w-20 h-20 bg-accent-red/90 rounded-full flex items-center justify-center text-white backdrop-blur-md shadow-[0_0_30px_rgba(239,68,68,0.6)]"
          >
            <PlayCircle className="w-10 h-10 ml-1" />
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-primary-darker via-primary-darker/80 to-transparent z-20">
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 bg-accent-blue text-white text-xs font-bold rounded uppercase">{MOCK_VIDEOS[0].category}</span>
            <span className="text-gray-300 text-sm">{MOCK_VIDEOS[0].duration}</span>
            <span className="text-gray-300 text-sm">• {MOCK_VIDEOS[0].views} просмотров</span>
          </div>
          <h2 className="text-3xl font-bold text-white group-hover:text-accent-blue transition-colors">{MOCK_VIDEOS[0].title}</h2>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Последние видео</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_VIDEOS.slice(1).map(video => (
          <div key={video.id} className="glass-panel rounded-xl overflow-hidden group cursor-pointer border border-white/5 flex flex-col">
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={video.image} 
                alt={video.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs font-bold text-white backdrop-blur-md">
                {video.duration}
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <PlayCircle className="w-12 h-12 text-accent-red filter drop-shadow-lg" />
              </div>
            </div>
            <div className="p-4 flex-grow flex flex-col">
              <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                <span className="text-accent-blue font-semibold uppercase">{video.category}</span>
                <span>{video.views} просмотров</span>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-accent-blue transition-colors line-clamp-2">
                {video.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

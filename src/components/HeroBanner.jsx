import { motion } from 'framer-motion';
import { PlayCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroBanner() {
  return (
    <div className="relative h-[70vh] lg:h-[80vh] w-full overflow-hidden">
      {/* Background Image / Video overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/football_stadium_1779775940364.png")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-primary-darker via-primary-dark/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-darker via-primary-dark/50 to-transparent"></div>
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-accent-red/20 border border-accent-red/50 text-accent-red rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-sm animate-pulse">
                Live Now
              </span>
              <span className="text-gray-300 text-sm font-medium">Финал Лиги Чемпионов Азии</span>
            </div>
          </motion.div>

          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            БИТВА ЗА <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-red">
              ЧЕМПИОНСТВО
            </span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Смотрите прямую трансляцию решающего матча турнира. Эксклюзивно на УТРК Спорт с комментариями экспертов.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link 
              to="/live" 
              className="flex items-center gap-2 bg-accent-red hover:bg-red-600 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] transform hover:-translate-y-1"
            >
              <PlayCircle className="w-5 h-5" />
              Смотреть эфир
            </Link>
            
            <Link 
              to="/news" 
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 transform hover:-translate-y-1"
            >
              Подробности
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NewsCard({ news }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel rounded-xl overflow-hidden group flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={news.image} 
          alt={news.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 px-2.5 py-1 bg-primary-darker/80 backdrop-blur-md rounded text-xs font-bold text-accent-blue uppercase tracking-wide">
          {news.category}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
          <Clock className="w-3.5 h-3.5" />
          <span>{news.date}</span>
        </div>
        <h3 className="text-white font-bold text-lg leading-tight mb-3 group-hover:text-accent-blue transition-colors">
          <Link to={`/news/${news.id}`}>{news.title}</Link>
        </h3>
        <p className="text-gray-400 text-sm line-clamp-2 mt-auto">
          {news.summary}
        </p>
      </div>
    </motion.div>
  );
}

import { useState } from 'react';
import { Settings, Maximize, Volume2, Users, Send } from 'lucide-react';

export default function LiveStream() {
  const [chatMessage, setChatMessage] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-3 h-3 bg-accent-red rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
        <h1 className="text-2xl font-bold text-white">Прямой эфир: Финал Лиги Чемпионов Азии</h1>
        <span className="ml-auto bg-white/10 px-3 py-1 rounded text-sm text-gray-300 flex items-center gap-2 border border-white/5">
          <Users className="w-4 h-4" /> 12,458 зрителей
        </span>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Video Player */}
        <div className="flex-grow flex flex-col gap-4">
          <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/10 group">
            {/* Placeholder for real player like video.js or hls.js */}
            <img 
              src="/images/football_stadium_1779775940364.png" 
              alt="Live Stream" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
              <div className="w-full p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button className="text-white hover:text-accent-blue"><Volume2 className="w-6 h-6" /></button>
                  <div className="text-white font-medium text-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent-red rounded-full"></div> LIVE
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <button className="hover:text-accent-blue text-sm font-medium flex items-center gap-1">1080p <Settings className="w-4 h-4" /></button>
                  <button className="hover:text-accent-blue"><Maximize className="w-5 h-5" /></button>
                </div>
              </div>
            </div>
            
            {/* Fake Play overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
               {/* Hidden for live feel, but usually there's a play button until started */}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl">
            <h2 className="text-xl font-bold text-white mb-2">Аль-Хиляль vs Урава Ред Даймондс</h2>
            <p className="text-gray-400 text-sm">
              Смотрите прямую трансляцию решающего матча турнира эксклюзивно на УТРК Спорт.
              Комментаторы: Адилет Кубанычбеков и Рустам Сагыналиев.
            </p>
          </div>
        </div>

        {/* Live Chat */}
        <div className="w-full xl:w-96 glass-panel rounded-xl flex flex-col h-[600px] xl:h-auto border border-white/10">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5 rounded-t-xl">
            <h3 className="font-bold text-white">Чат трансляции</h3>
            <div className="flex items-center gap-2 text-xs text-green-400">
               <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div> Подключено
            </div>
          </div>
          
          <div className="flex-grow p-4 overflow-y-auto space-y-4 hide-scrollbar">
            {/* Mock Messages */}
            {[
              { user: 'Azamat', text: 'Алга Кыргызстан! Хоть мы и не играем тут)', time: '21:03' },
              { user: 'Beka_99', text: 'Аль-Хиляль мощно давит', time: '21:04' },
              { user: 'FootballFan', text: 'Качество топ, спасибо УТРК', time: '21:05', highlight: true },
              { user: 'Rustam', text: 'Гооооооооооол!!!', time: '21:08' },
            ].map((msg, i) => (
              <div key={i} className="text-sm">
                <span className="text-gray-500 text-xs mr-2">{msg.time}</span>
                <span className={`font-bold mr-2 ${msg.highlight ? 'text-accent-red' : 'text-accent-blue'}`}>{msg.user}:</span>
                <span className="text-gray-300">{msg.text}</span>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-white/10 bg-primary-darker/50 rounded-b-xl">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Написать сообщение..." 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-4 pr-12 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent-blue hover:text-white transition-colors bg-accent-blue/10 hover:bg-accent-blue rounded-md">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

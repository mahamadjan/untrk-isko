import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-primary-darker border-t border-white/10 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-accent-red rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl italic">U</span>
              </div>
              <span className="font-bold text-2xl tracking-wider text-white">
                UTRK<span className="text-accent-red">SPORT</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Официальный спортивный портал Кыргызстана. Главные новости спорта, прямые трансляции, турнирные таблицы и эксклюзивные интервью.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-accent-blue hover:text-white transition-all duration-300">
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-accent-blue hover:text-white transition-all duration-300">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-pink-600 hover:text-white transition-all duration-300">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-red-600 hover:text-white transition-all duration-300">
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wider uppercase text-sm">Разделы</h3>
            <ul className="space-y-3">
              <li><Link to="/news" className="text-gray-400 hover:text-white transition-colors text-sm">Новости</Link></li>
              <li><Link to="/live" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">Прямой эфир <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse"></span></Link></li>
              <li><Link to="/matches" className="text-gray-400 hover:text-white transition-colors text-sm">Матчи и результаты</Link></li>
              <li><Link to="/standings" className="text-gray-400 hover:text-white transition-colors text-sm">Турнирные таблицы</Link></li>
              <li><Link to="/videos" className="text-gray-400 hover:text-white transition-colors text-sm">Видео и обзоры</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wider uppercase text-sm">Виды спорта</h3>
            <ul className="space-y-3">
              <li><Link to="/news?category=football" className="text-gray-400 hover:text-accent-blue transition-colors text-sm">Футбол</Link></li>
              <li><Link to="/news?category=wrestling" className="text-gray-400 hover:text-accent-blue transition-colors text-sm">Борьба</Link></li>
              <li><Link to="/news?category=mma" className="text-gray-400 hover:text-accent-blue transition-colors text-sm">ММА / UFC</Link></li>
              <li><Link to="/news?category=boxing" className="text-gray-400 hover:text-accent-blue transition-colors text-sm">Бокс</Link></li>
              <li><Link to="/news?category=esports" className="text-gray-400 hover:text-accent-blue transition-colors text-sm">Киберспорт</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wider uppercase text-sm">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-accent-red shrink-0" />
                <span>Кыргызстан, г. Бишкек,<br />пр. Молодой Гвардии, 59</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-5 h-5 text-accent-red shrink-0" />
                <span>+996 (312) 65-05-05</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-5 h-5 text-accent-red shrink-0" />
                <span>sport@utrk.kg</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} УТРК Спорт. Все права защищены.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Пользовательское соглашение</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

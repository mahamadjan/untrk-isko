import { MapPin, Phone, Mail, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-bold text-white mb-2">Контакты</h1>
      <p className="text-gray-400 mb-10 max-w-2xl">
        Свяжитесь с нами для предложений, сотрудничества или по вопросам работы портала УТРК Спорт.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col items-center text-center group hover:border-accent-blue/50 transition-colors">
            <div className="w-14 h-14 rounded-full bg-accent-blue/10 flex items-center justify-center mb-4 group-hover:bg-accent-blue/20 transition-colors">
              <MapPin className="w-7 h-7 text-accent-blue" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Наш адрес</h3>
            <p className="text-gray-400 text-sm">
              Кыргызская Республика, г. Бишкек,<br />
              пр. Молодой Гвардии, 59
            </p>
          </div>

          <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col items-center text-center group hover:border-accent-red/50 transition-colors">
            <div className="w-14 h-14 rounded-full bg-accent-red/10 flex items-center justify-center mb-4 group-hover:bg-accent-red/20 transition-colors">
              <Phone className="w-7 h-7 text-accent-red" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Телефоны</h3>
            <p className="text-gray-400 text-sm">
              Редакция: +996 (312) 65-05-05<br />
              Реклама: +996 (312) 65-00-00
            </p>
          </div>

          <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col items-center text-center group hover:border-accent-blue/50 transition-colors">
            <div className="w-14 h-14 rounded-full bg-accent-blue/10 flex items-center justify-center mb-4 group-hover:bg-accent-blue/20 transition-colors">
              <Mail className="w-7 h-7 text-accent-blue" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Email</h3>
            <p className="text-gray-400 text-sm">
              sport@utrk.kg<br />
              info@utrk.kg
            </p>
          </div>
        </div>

        {/* Feedback Form & Map */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="glass-panel p-8 rounded-xl border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6">Форма обратной связи</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Имя</label>
                  <input 
                    type="text" 
                    className="w-full bg-primary-darker border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-primary-darker border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors"
                    placeholder="ваш@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Тема сообщения</label>
                <input 
                  type="text" 
                  className="w-full bg-primary-darker border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors"
                  placeholder="Тема"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Сообщение</label>
                <textarea 
                  rows="5"
                  className="w-full bg-primary-darker border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors resize-none"
                  placeholder="Напишите ваше сообщение здесь..."
                ></textarea>
              </div>
              <button 
                type="button"
                className="bg-accent-blue hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
              >
                Отправить <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="glass-panel p-2 rounded-xl border border-white/5 h-64 overflow-hidden relative">
            <div className="absolute inset-0 bg-primary-darker/50 flex flex-col items-center justify-center text-center p-4 z-10 backdrop-blur-sm hover:backdrop-blur-none hover:bg-transparent transition-all duration-500">
               <span className="text-white font-bold text-xl mb-2 drop-shadow-md">Интерактивная карта</span>
               <span className="text-gray-300 text-sm drop-shadow-md">Наведите чтобы посмотреть</span>
            </div>
            {/* Simple static map placeholder */}
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
              alt="Map" 
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, HeartPulse, Plane, Bot } from 'lucide-react';
import { BOTS } from '../constants';
import { BotType } from '../types';

const Home: React.FC = () => {
  const getIcon = (type: BotType) => {
    switch (type) {
      case BotType.RESTAURANT: return <Utensils className="w-8 h-8" />;
      case BotType.HEALTH: return <HeartPulse className="w-8 h-8" />;
      case BotType.TRAVEL: return <Plane className="w-8 h-8" />;
      default: return <Bot className="w-8 h-8" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      
      <div className="text-center mb-12 max-w-2xl">
        <div className="inline-block p-3 rounded-2xl bg-indigo-100 text-indigo-600 mb-4 shadow-sm">
          <Bot className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
          AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Chatbots</span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Choose a category below to start chatting. Our AI is ready to help you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
        {Object.values(BOTS).map((bot) => (
          <Link 
            key={bot.id} 
            to={`/chat/${bot.id}`}
            className={`group relative bg-white rounded-3xl p-8 border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col items-center text-center overflow-hidden`}
          >
            {/* Background Decor */}
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${
              bot.id === BotType.RESTAURANT ? 'from-orange-400 to-red-500' :
              bot.id === BotType.HEALTH ? 'from-emerald-400 to-teal-500' :
              'from-sky-400 to-blue-500'
            }`} />
            
            <div className={`mb-6 p-4 rounded-2xl transition-colors duration-300 ${bot.themeColor}`}>
              {getIcon(bot.id)}
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">
              {bot.name}
            </h3>
            
            <p className="text-gray-500 leading-relaxed mb-6">
              {bot.description}
            </p>

            <span className="mt-auto text-sm font-semibold text-indigo-500 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center">
              Start Chat <span className="ml-1">→</span>
            </span>
          </Link>
        ))}
      </div>

      <footer className="mt-16 text-center text-gray-400 text-sm">
        <p>© 2024 AI Chatbot System. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default Home;
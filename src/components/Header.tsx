import { Zap, Home, MessageSquare } from 'lucide-react';

interface HeaderProps {
  page: 'home' | 'contact';
  onNavigate: (page: 'home' | 'contact') => void;
}

export default function Header({ page, onNavigate }: HeaderProps) {
  return (
    <header className="bg-black/50 backdrop-blur-md border-b border-yellow-700/30">
      <nav className="max-w-[1200px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer bg-transparent border-none"
            aria-label="Domů"
          >
            <Zap className="w-8 h-8 text-yellow-500" strokeWidth={2} />
            <h1 className="text-2xl font-bold text-yellow-500">
              Drobné Elektro Práce
            </h1>
          </button>

          <div className="flex gap-8 max-md:gap-4">
            <button
              onClick={() => onNavigate('home')}
              className={`flex items-center gap-2 bg-transparent border-none px-2 py-2 text-base font-medium transition-colors duration-300 cursor-pointer ${
                page === 'home'
                  ? 'text-yellow-500'
                  : 'text-gray-300 hover:text-yellow-500'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="max-[480px]:hidden">Domů</span>
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className={`flex items-center gap-2 bg-transparent border-none px-2 py-2 text-base font-medium transition-colors duration-300 cursor-pointer ${
                page === 'contact'
                  ? 'text-yellow-500'
                  : 'text-gray-300 hover:text-yellow-500'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="max-[480px]:hidden">Kontakt</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

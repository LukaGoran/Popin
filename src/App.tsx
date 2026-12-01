import { useState } from 'react';
import Header from '@/components/Header';
import HomePage from '@/components/HomePage';
import ContactPage from '@/components/ContactPage';
import Footer from '@/components/Footer';

type Page = 'home' | 'contact';

function App() {
  const [page, setPage] = useState<Page>('home');

  const navigate = (next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <div
        className="fixed inset-0 z-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://semeder.workspace-sosceskybrod.cz/Final/public/image.png')",
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />

      <div className="relative z-10 min-h-screen flex flex-col">
        <Header page={page} onNavigate={navigate} />
        <main className="flex-1 py-12 max-w-[1200px] w-full mx-auto px-6">
          {page === 'home' ? <HomePage onNavigate={navigate} /> : <ContactPage />}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;

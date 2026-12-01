import { Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/80 backdrop-blur-md border-t border-yellow-700/30 mt-auto">
      <div className="max-w-[1200px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-md:gap-8 max-w-[900px] mx-auto md:px-8 mb-8">
          <div>
            <h4 className="font-bold text-yellow-500 mb-4 text-lg">Kontakt</h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+420602101515"
                className="flex items-center gap-2 text-gray-400 no-underline text-sm transition-colors duration-300 hover:text-yellow-500"
              >
                <Phone className="w-4 h-4" />
                <span>+420 602 101 515</span>
              </a>
              <a
                href="mailto:sses.pupin@gmail.com"
                className="flex items-center gap-2 text-gray-400 no-underline text-sm transition-colors duration-300 hover:text-yellow-500"
              >
                <Mail className="w-4 h-4" />
                <span>sses.pupin@gmail.com</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-yellow-500 mb-4 text-lg">Služby</h4>
            <ul className="list-none flex flex-col gap-2 text-gray-400 text-sm">
              <li>Osvětlení a zásuvky</li>
              <li>Rozvaděče</li>
              <li>Rozvody sílové a sdělovací</li>
              <li>Opravy elektrospotřebičů</li>
              <li>Instalace spotřebičů</li>
              <li>Kabeláž</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-yellow-700/20 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Elektro Práce. Všechna práva
            vyhrazena.
          </p>
        </div>
      </div>
    </footer>
  );
}

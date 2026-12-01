import { Phone, Mail, Plug, Car, Clock, Coins, Zap, Lightbulb, Fan, Wind, Flame, CookingPot, Droplets, WashingMachine, Info } from 'lucide-react';

const PRICES: { icon: typeof Plug; service: string; price: string }[] = [
  { icon: Car, service: 'Doprava v Praze', price: '700 Kč' },
  { icon: Coins, service: 'Parkovné', price: '70 Kč / hod.' },
  { icon: Clock, service: 'Práce', price: '500 Kč / hod.' },
  { icon: Zap, service: 'Zapojení jističe', price: 'od 300 Kč' },
  { icon: Plug, service: 'Zásuvky a vypínače', price: '300 Kč' },
  { icon: Lightbulb, service: 'Rozvaděč', price: 'od 5 000 Kč' },
  { icon: Lightbulb, service: 'Zapojení svítidla', price: 'od 300 Kč' },
  { icon: Fan, service: 'Montáž ventilátoru', price: 'od 500 Kč' },
  { icon: Wind, service: 'Instalace digestoře', price: 'od 1 300 Kč' },
  { icon: Flame, service: 'Instalace sporáku', price: 'od 1 000 Kč' },
  { icon: CookingPot, service: 'Instalace varné desky', price: 'od 1 200 Kč' },
  { icon: Droplets, service: 'Instalace myčky', price: 'od 1 400 Kč' },
  { icon: WashingMachine, service: 'Instalace pračky', price: '500 Kč' },
];

export default function ContactPage() {
  return (
    <div>
      <section className="max-w-[900px] mx-auto bg-black/60 backdrop-blur-lg rounded-2xl p-12 border border-yellow-700/30 shadow-2xl max-md:p-8 max-md:px-6">
        <h2 className="text-4xl font-bold text-yellow-500 mb-8 text-center">
          Kontaktujte Nás
        </h2>

        <div className="flex flex-col gap-8">
          <div className="flex gap-4 p-6 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
            <Phone className="w-8 h-8 text-yellow-500 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-yellow-500 mb-2">Telefon</h3>
              <a
                href="tel:+420602101515"
                className="text-2xl text-gray-300 no-underline transition-colors duration-300 hover:text-yellow-500 block break-all max-[480px]:text-lg"
              >
                +420 602 101 515
              </a>
            </div>
          </div>

          <div className="flex gap-4 p-6 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
            <Mail className="w-8 h-8 text-yellow-500 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-yellow-500 mb-2">Email</h3>
              <a
                href="mailto:sses.pupin@gmail.com"
                className="text-2xl text-gray-300 no-underline transition-colors duration-300 hover:text-yellow-500 block break-all max-[480px]:text-lg"
              >
                sses.pupin@gmail.com
              </a>
            </div>
          </div>

          <div className="mt-4 p-8 bg-gradient-to-br from-yellow-700/20 to-yellow-500/10 rounded-xl border border-yellow-500/30">
            <h3 className="text-2xl font-bold text-yellow-500 mb-8 text-center">
              Orientační ceník elektroprací
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
              {PRICES.map(({ icon: Icon, service, price }, i) => (
                <div
                  key={service}
                  className={`flex items-center gap-3 py-3.5 border-b border-yellow-500/15 ${
                    i === PRICES.length - 1 ? 'border-b-0' : ''
                  } ${i % 2 === 0 ? 'md:pr-2' : 'md:pl-2'}`}
                >
                  <Icon className="w-4 h-4 text-yellow-500/80 shrink-0" />
                  <span className="text-gray-200 text-base leading-relaxed flex-1">
                    {service}
                  </span>
                  <span className="font-bold text-yellow-500 whitespace-nowrap text-base leading-relaxed">
                    {price}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-yellow-500/25 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center sm:text-left">
              <Info className="w-5 h-5 text-yellow-500 shrink-0" />
              <div className="text-gray-300 text-sm sm:text-base leading-relaxed">
                <p className="font-semibold text-gray-100">Dario Semeder</p>
                <p>IČO: 60485515</p>
                <p>Nejsem plátce DPH</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

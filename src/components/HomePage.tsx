export default function HomePage({
  onNavigate,
}: {
  onNavigate: (page: 'contact' | 'home') => void;
}) {
  return (
    <div>
      <section className="w-full mb-16 rounded-2xl overflow-hidden shadow-2xl">
        <img
          src="https://semeder.workspace-sosceskybrod.cz/Final/public/image.png"
          alt="Elektro práce"
          className="w-full h-[70vh] object-cover block max-md:h-[50vh] max-[480px]:h-[40vh]"
        />
      </section>

      <section className="text-center bg-gradient-to-r from-yellow-700/20 to-yellow-500/20 rounded-2xl p-12 border border-yellow-500/30">
        <h3 className="text-3xl font-bold text-yellow-500 mb-4">
          Potřebujete Elektrikáře?
        </h3>
        <p className="text-xl text-gray-300 mb-8">
          Neváhejte nás kontaktovat pro nezávaznou konzultaci
        </p>
        <button
          onClick={() => onNavigate('contact')}
          className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold text-lg border-none cursor-pointer shadow-lg transition-all duration-300 hover:bg-yellow-400 hover:shadow-[0_10px_15px_-3px_rgba(234,179,8,0.5)]"
        >
          Kontaktujte Nás
        </button>
      </section>
    </div>
  );
}

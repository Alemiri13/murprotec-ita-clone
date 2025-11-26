import monicaMicci from "@/assets/monica_micci.png";
import mauroTognin from "@/assets/mauro_tognin.png";
import lauraManaresi from "@/assets/laura_manaresi.png";

export const Testimonials = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://cdn.lugc.link/9a18d8d8-c8d7-4cdb-b66a-33457cc2c71c/-/stretch/off/-/resize/x688/-/format/auto/)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <p className="text-2xl md:text-3xl font-bold text-white mb-2">
            Oltre 19.000 clienti soddisfatti nel 2024
          </p>
          <p className="text-xl md:text-2xl font-semibold text-white/90">
            Oltre 70 anni di esperienza
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto">
          <div className="bg-white rounded-lg p-6 shadow-2xl">
            <div className="flex flex-col items-center mb-4">
              <img 
                src={monicaMicci}
                alt="Monica Micci"
                className="w-24 h-24 rounded-full mb-3"
              />
              <h3 className="font-bold text-lg">Monica Micci</h3>
              <p className="text-sm text-gray-600 mb-2">Opinione di Google</p>
              <img 
                src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
                alt="Google"
                className="h-8 mb-4"
              />
            </div>
            <p className="text-sm italic text-gray-700">
              Personale gentile, professionale, molto preparato. Dal commerciale, al tecnico, agli operai. È stato molto piacevole aver conosciuto questa azienda. Non vediamo l'ora di vedere i risultati tanto attesi dopo l'installazione della CTA. come ci hanno detto.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-2xl">
            <div className="flex flex-col items-center mb-4">
              <img 
                src={mauroTognin}
                alt="Mauro Tognin"
                className="w-24 h-24 rounded-full mb-3"
              />
              <h3 className="font-bold text-lg">Mauro Tognin</h3>
              <p className="text-sm text-gray-600 mb-2">Opinione di Google</p>
              <img 
                src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
                alt="Google"
                className="h-8 mb-4"
              />
            </div>
            <p className="text-sm italic text-gray-700">
              Ho acquistato un'abitazione d ristrutturare, durante la fase di lavorazione, già terminato l'impianto radiante ed il massetto, ci siamo accorti di un'importante problema di risalita da alcuni muri interni ed esterni. Dopo aver sentito diversi professionisti ho contattato Murprotect, l'unica azienda che offriva garanzie reali tra quelle da me contattate. Hanno eseguito il sopralluogo in brevissimo tempo, Daniel che ha analizzato il problema in loco è stato professionale e chiaro. L'intervento e stato realizzato in tempi rapidi con grande professionalità! Grazie.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-2xl">
            <div className="flex flex-col items-center mb-4">
              <img 
                src={lauraManaresi}
                alt="Laura Manaresi"
                className="w-24 h-24 rounded-full mb-3"
              />
              <h3 className="font-bold text-lg">Laura Manaresi</h3>
              <p className="text-sm text-gray-600 mb-2">Opinione di Google</p>
              <img 
                src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
                alt="Google"
                className="h-8 mb-4"
              />
            </div>
            <p className="text-sm italic text-gray-700">
              Esperienza totalmente positiva. Molto accurato il sopralluogo iniziale, chiare le spiegazioni riguardo all'origine dei due diversi problemi della muffa e dell'umidità di risalita. La qualità e l'odore dell'aria, una volta installato il sistema di filtri, sono cambiate immediatamente. Molto seri.
            </p>
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={scrollToForm}
            className="font-bold text-lg px-12 py-4 rounded-full transition-transform hover:scale-105"
            style={{
              background: '#fbbf24',
              color: '#000000',
              boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)'
            }}
          >
            RICHIEDI DIAGNOSI GRATUITA
          </button>
        </div>
      </div>
    </section>
  );
};
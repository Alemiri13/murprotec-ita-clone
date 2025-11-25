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
        <div className="text-center mb-8">
          <p className="text-2xl md:text-3xl font-bold text-white mb-2">
            Oltre 19.000 clienti soddisfatti nel 2024
          </p>
          <p className="text-xl md:text-2xl font-semibold text-white/90">
            Oltre 70 anni di esperienza
          </p>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-normal text-center mb-12 text-white">
          I nostri clienti raccontano come hanno eliminato l'umidità dalle loro case
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto">
          <div className="bg-white rounded-lg p-6 shadow-2xl">
            <div className="flex flex-col items-center mb-4">
              <img 
                src="https://cdn.lugc.link/1fe0427f-b83f-4d93-87c0-f81ccf1f57b8/-/preview/120x120/-/format/auto/"
                alt="María Ramirez"
                className="w-24 h-24 rounded-full mb-3"
              />
              <h3 className="font-bold text-lg">María Ramirez</h3>
              <p className="text-sm text-gray-600 mb-2">Opinione di Google</p>
              <img 
                src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
                alt="Google"
                className="h-8 mb-4"
              />
            </div>
            <p className="text-sm italic mb-4 text-gray-700">
              Avevo problemi di umidità per condensazione con macchie nere sulle pareti (muffe) e me l'hanno risolto definitivamente con un sistema di ventilazione forzata chiamato CTA e con garanzia a vita.
            </p>
            <p className="text-sm italic text-gray-700">
              Le muffe sono scomparse e non sono più ricomparse.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-2xl">
            <div className="flex flex-col items-center mb-4">
              <img 
                src="https://cdn.lugc.link/24e4e2be-2bfa-4545-b565-aad1f7c62d47/-/preview/120x120/-/format/auto/"
                alt="Angela Mc Grath"
                className="w-24 h-24 rounded-full mb-3"
              />
              <h3 className="font-bold text-lg">Angela Mc Grath</h3>
              <p className="text-sm text-gray-600 mb-2">Opinione di Google</p>
              <img 
                src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
                alt="Google"
                className="h-8 mb-4"
              />
            </div>
            <p className="text-sm italic mb-4 text-gray-700">
              Ho contrattato i servizi di questa azienda per combattere le umidità della mia casa al mare e posso solo dire che hanno fatto un lavoro eccezionale, sono molto soddisfatta dei risultati.
            </p>
            <p className="text-sm italic mb-4 text-gray-700">
              Mi sono messa in contatto con loro su raccomandazione di un amico e l'attenzione è stata molto professionale, finalmente posso andare in vacanza senza preoccuparmi dell'umidità in casa.
            </p>
            <p className="text-sm italic text-gray-700">
              Il tecnico molto gentile e disponibile a spiegare tutto.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-2xl">
            <div className="flex flex-col items-center mb-4">
              <img 
                src="https://cdn.lugc.link/53a3eac7-7ed6-433d-ae94-26354a85f39b/-/preview/120x120/-/format/auto/"
                alt="Laura Pérez"
                className="w-24 h-24 rounded-full mb-3"
              />
              <h3 className="font-bold text-lg">Laura Pérez</h3>
              <p className="text-sm text-gray-600 mb-2">Opinione di Google</p>
              <img 
                src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
                alt="Google"
                className="h-8 mb-4"
              />
            </div>
            <p className="text-sm italic text-gray-700">
              Avevo problemi di umidità per condensazione con macchie nere sulle pareti (muffe) e me l'hanno risolto definitivamente con un sistema di ventilazione forzata chiamato CTA e con garanzia a vita. Le muffe sono scomparse e non sono più ricomparse.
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
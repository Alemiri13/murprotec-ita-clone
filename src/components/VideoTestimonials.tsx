export const VideoTestimonials = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-2xl md:text-3xl font-light text-center mb-4 text-titleYellow">
          I <span className="font-bold">nostri Clienti</span> raccontano come hanno{" "}
          <span className="font-bold">Eliminato</span> l'<span className="font-bold">Umidità</span> dalle loro case
        </h3>
        
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {/* Video 1 */}
          <div>
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/IFH5OpOm7r4"
                title="Video testimonianza Ravenna"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              Raccontiamo la storia di una proprietaria di un attico a Ravenna che per anni ha combattuto contro un problema sempre più diffuso: muffa, aria pesante e umidità persistente.
            </p>
          </div>

          {/* Video 2 */}
          <div>
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/uFi0i8q3KU0"
                title="Video testimonianza famiglia ligure"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              In questa video testimonianza una famiglia ligure racconta come la muffa aveva invaso la loro abitazione, causando odori forti, pareti umide e disagi quotidiani.
            </p>
          </div>

          {/* Video 3 */}
          <div>
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/DbVF42a2vX0"
                title="Video testimonianza Vanessa Pérez"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              Vanessa Pérez, cliente della Catalogna racconta come aumentavano le umidità in casa sua e come Murprotec ha posto fine definitivamente ai suoi problemi di umidità.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={scrollToForm}
            className="bg-buttonYellow text-black font-bold text-lg px-12 py-4 rounded-full transition-transform hover:scale-105 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
          >
            RICHIEDI DIAGNOSI GRATUITA
          </button>
        </div>
      </div>
    </section>
  );
};

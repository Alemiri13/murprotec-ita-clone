export const VideoTestimonials = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-3xl md:text-4xl font-titillium font-light text-center mb-4 text-primary">
          I <span className="font-bold">nostri Clienti</span> raccontano come hanno{" "}
          <span className="font-bold">Eliminato</span> l'<span className="font-bold">Umidità</span> dalle loro case
        </h3>
        
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {/* Video 1 */}
          <div>
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/Qa--YK5YGPI"
                title="Video testimonianza Oliver Torres"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              Oliver Torres, calciatore del Sevilla FC racconta la sua esperienza con l'umidità e Murprotec.
            </p>
          </div>

          {/* Video 2 */}
          <div>
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/Qx_U10SXOR4"
                title="Video testimonianza Eva e Damián"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              Murprotec pone fine all'umidità nella casa di Eva e Damián, a Minorca.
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

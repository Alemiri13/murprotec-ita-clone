export const VideoTestimonialsRoma = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-xl md:text-2xl font-bold text-center mb-12 text-titleYellow uppercase tracking-wide leading-tight animate-fade-in">
          I nostri Clienti a Roma raccontano come hanno Eliminato l'Umidità dalle loro case
        </h3>
        
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {/* Video 1 */}
          <div className="animate-slide-in-up">
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/IFH5OpOm7r4"
                title="Video testimonianza umidità Roma"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              Raccontiamo la storia di una proprietaria di un attico a Ravenna che per anni ha combattuto contro un problema sempre più diffuso: muffa, aria pesante e umidità persistente.
            </p>
          </div>

          {/* Video 2 */}
          <div className="animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/uFi0i8q3KU0"
                title="Video testimonianza muffa Roma"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              In questa video testimonianza una famiglia ligure racconta come la muffa aveva invaso la loro abitazione, causando odori forti, pareti umide e disagi quotidiani.
            </p>
          </div>

          {/* Video 3 - Santa Marinella (near Rome) */}
          <div className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full pb-[56.25%] bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/tDmqpv2SyCE"
                title="Video testimonianza Santa Marinella Roma"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-center text-muted-foreground">
              In questo video viene raccontata l'esperienza di una famiglia che vive in una villetta a Santa Marinella, in provincia di Roma, alle prese con un grave problema di umidità diffusa.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={scrollToForm}
            className="bg-buttonYellow text-black font-bold text-lg px-12 py-4 rounded-full transition-transform hover:scale-105 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
          >
            RICHIEDI UNA DIAGNOSI TECNICA A ROMA
          </button>
        </div>
      </div>
    </section>
  );
};

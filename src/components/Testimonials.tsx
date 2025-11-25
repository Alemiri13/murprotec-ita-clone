export const Testimonials = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Più di 19.000 clienti soddisfatti nel 2024
          </h3>
          <h3 className="text-2xl md:text-3xl font-bold mb-8">
            Più di 70 anni di esperienza.
          </h3>
          <button 
            onClick={scrollToForm}
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-lg px-8 py-4 rounded-md transition-colors"
          >
            RICHIEDI DIAGNOSI GRATUITA
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {/* Testimonianza 1 - María Ramirez */}
          <div className="bg-card rounded-lg p-6 shadow-lg">
            <p className="text-muted-foreground mb-4">
              Avevo problemi di umidità da condensazione con macchie nere sulle pareti (muffe) e me li hanno risolti definitivamente con un sistema di ventilazione forzata chiamato CTA e con garanzia a vita.
            </p>
            <p className="text-muted-foreground mb-6">
              Le muffe sono scomparse e non sono più ricomparse.
            </p>
            <div className="flex items-center gap-4 mb-4">
              <img 
                src="https://cdn.lugc.link/1fe0427f-b83f-4d93-87c0-f81ccf1f57b8/-/preview/120x120/-/format/auto/"
                alt=""
                className="w-20 h-20 rounded-full"
              />
              <div>
                <p className="font-bold">María Ramirez</p>
                <p className="text-sm text-muted-foreground">Recensione di Google</p>
              </div>
            </div>
            <img 
              src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
              alt="Google"
              className="h-11"
            />
          </div>

          {/* Testimonianza 2 - Angela Mc Grath */}
          <div className="bg-card rounded-lg p-6 shadow-lg">
            <p className="text-muted-foreground mb-4">
              Ho contrattato i servizi di questa azienda per combattere l'umidità della mia casa al mare e posso solo dire che hanno fatto un lavoro eccezionale, sono entusiasta dei risultati.
            </p>
            <p className="text-muted-foreground mb-6">
              Mi sono messa in contatto con loro su raccomandazione di un amico e l'attenzione è stata molto professionale, finalmente posso andare in vacanza senza preoccuparmi dell'umidità in casa.
            </p>
            <div className="flex items-center gap-4 mb-4">
              <img 
                src="https://cdn.lugc.link/24e4e2be-2bfa-4545-b565-aad1f7c62d47/-/preview/120x120/-/format/auto/"
                alt=""
                className="w-20 h-20 rounded-full"
              />
              <div>
                <p className="font-bold">Angela Mc Grath</p>
                <p className="text-sm text-muted-foreground">Recensione di Google</p>
              </div>
            </div>
            <img 
              src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
              alt="Google"
              className="h-11"
            />
          </div>

          {/* Testimonianza 3 - Laura Pérez */}
          <div className="bg-card rounded-lg p-6 shadow-lg">
            <p className="text-muted-foreground mb-6">
              Il tecnico molto gentile e disponibile a spiegare tutto.
            </p>
            <div className="flex items-center gap-4 mb-4">
              <img 
                src="https://cdn.lugc.link/53a3eac7-7ed6-433d-ae94-26354a85f39b/-/preview/120x120/-/format/auto/"
                alt=""
                className="w-20 h-20 rounded-full"
              />
              <div>
                <p className="font-bold">Laura Pérez</p>
                <p className="text-sm text-muted-foreground">Recensione di Google</p>
              </div>
            </div>
            <img 
              src="https://cdn.lugc.link/58a5e579-4b3f-4bde-ab21-a6ed8cc965a8/-/preview/136x44/-/format/auto/"
              alt="Google"
              className="h-11"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

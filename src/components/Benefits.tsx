export const Benefits = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-center mb-16 text-titleYellow uppercase tracking-wide leading-tight animate-fade-in">
          Interveniamo per <span className="font-bold">eliminare</span> in modo{" "}
          <span className="font-bold">definitivo e garantito</span> tutti i tipi di{" "}
          <span className="font-bold">umidità</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="text-center animate-scale-in\">
            <img 
              src="https://cdn.lugc.link/4c6e7ca7-ffe2-4e39-928c-8b1244784bf2/-/preview/64x76/-/format/auto/"
              alt="Trattamenti umidità"
              className="mx-auto mb-4\"
              width="64"
              height="76"
              loading="lazy"
            />
            <p className="font-semibold">
              Trattamenti per tutti i tipi di umidità
            </p>
          </div>

          <div className="text-center">
            <img 
              src="https://cdn.lugc.link/14acad23-5702-4cbd-9302-dd693358b6ce/-/preview/88x88/-/format/auto/"
              alt=""
              className="mx-auto mb-4"
              width="88"
              height="88"
            />
            <p className="font-semibold">
              Un ambiente più sano per te e la tua famiglia
            </p>
          </div>

          <div className="text-center">
            <img 
              src="https://cdn.lugc.link/bd6de68d-a24b-4c84-a0c3-2f01a6ff857e/-/preview/85x82/-/format/auto/"
              alt=""
              className="mx-auto mb-4"
              width="85"
              height="82"
            />
            <p className="font-semibold">
              Tecnologie proprietarie di trattamento
            </p>
          </div>

          <div className="text-center">
            <img 
              src="https://cdn.lugc.link/d0a02dd3-bc8b-4e51-91d2-2dab24c67d8c/-/preview/81x90/-/format/auto/"
              alt=""
              className="mx-auto mb-4"
              width="81"
              height="90"
            />
            <p className="font-semibold">
              Garantiamo i tempi di esecuzione
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

import newLogo from "@/assets/murprotec-logo-new.png";

export const CTASection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-titleYellow">
          "Risolvi in modo definitivo il problema di umidità della tua abitazione o attività commerciale."
        </h2>
        
        <img 
          src={newLogo}
          alt="Murprotec"
          className="mx-auto"
          width="399"
          height="106"
        />
      </div>
    </section>
  );
};

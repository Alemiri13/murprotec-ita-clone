import newLogo from "@/assets/murprotec-logo-new.png";

export const CTASectionNordOvest = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-12 text-titleYellow italic tracking-wide animate-fade-in">
          "Risolvi in modo definitivo il problema di umidità della tua abitazione o attività commerciale nel Nord-Ovest Italia."
        </h2>
        
        <img 
          src={newLogo}
          alt="Murprotec Nord-Ovest Italia - Logo"
          className="mx-auto animate-scale-in"
          width="399"
          height="106"
        />
      </div>
    </section>
  );
};

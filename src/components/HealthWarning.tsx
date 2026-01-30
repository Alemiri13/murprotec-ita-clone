import { useEffect, useRef, useState } from "react";

export const HealthWarning = () => {
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-titleYellow uppercase tracking-wide leading-tight animate-fade-in">
          Umidità e muffa: un pericolo per la salute
        </h2>
        
        <p className="text-center text-foreground text-lg leading-relaxed mb-10 animate-fade-in">
          <strong>Umidità e muffa</strong> negli ambienti interni non sono solo un problema estetico, ma un{" "}
          <span ref={textRef} className="relative inline-block font-bold">
            rischio concreto per la salute
            <span 
              className={`absolute left-0 bottom-0 w-full h-[3px] bg-buttonYellow origin-left transition-transform duration-700 ease-out ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            ></span>
          </span>
          . Le spore presenti nell'aria possono causare{" "}
          <strong>allergie, disturbi respiratori</strong> e peggiorare patologie come{" "}
          <strong>asma e bronchiti</strong>, soprattutto nei soggetti più vulnerabili.
        </p>

        <div className="animate-slide-in-up">
          <div className="relative w-full max-w-3xl mx-auto pb-[56.25%] bg-black rounded-lg overflow-hidden shadow-lg">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/ANryK3TQDiE"
              title="Spot TV Murprotec - Umidità e salute"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};

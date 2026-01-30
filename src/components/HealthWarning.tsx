import { useEffect, useRef, useState } from "react";

export const HealthWarning = () => {
  const [progress, setProgress] = useState(0);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!textRef.current) return;

      const rect = textRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress based on element position in viewport
      // When element enters from bottom: progress starts at 0
      // When element is at center: progress is 0.5
      // When element passes center going up: progress reaches 1
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      
      // Start animation when element is in lower third, complete when in upper third
      const startPoint = windowHeight * 0.8;
      const endPoint = windowHeight * 0.3;
      
      let newProgress = 0;
      if (elementCenter <= startPoint && elementCenter >= endPoint) {
        newProgress = (startPoint - elementCenter) / (startPoint - endPoint);
      } else if (elementCenter < endPoint) {
        newProgress = 1;
      }
      
      setProgress(Math.max(0, Math.min(1, newProgress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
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
              className="absolute left-0 bottom-0 w-full h-[3px] bg-buttonYellow origin-left"
              style={{ transform: `scaleX(${progress})` }}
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

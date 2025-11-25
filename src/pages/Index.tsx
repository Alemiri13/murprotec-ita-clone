import { useEffect } from "react";
import { MurprotecHeader } from "@/components/murprotec/MurprotecHeader";
import { MurprotecHero } from "@/components/murprotec/MurprotecHero";

const Index = () => {
  useEffect(() => {
    // Carica gli script di tracking
    const trackingScript = document.createElement('script');
    trackingScript.src = '/scripts/tracking.js';
    trackingScript.async = true;
    document.body.appendChild(trackingScript);

    const enhancedScript = document.createElement('script');
    enhancedScript.src = '/scripts/enhanced-conversions.js';
    enhancedScript.async = true;
    document.body.appendChild(trackingScript);

    const virtualScript = document.createElement('script');
    virtualScript.src = '/scripts/virtual-pageview.js';
    virtualScript.async = true;
    document.body.appendChild(virtualScript);

    return () => {
      document.body.removeChild(trackingScript);
      document.body.removeChild(enhancedScript);
      document.body.removeChild(virtualScript);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <MurprotecHeader />
      <main>
        <MurprotecHero />
      </main>
    </div>
  );
};

export default Index;

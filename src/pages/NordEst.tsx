import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSectionNordEst } from "@/components/nord-est/HeroSectionNordEst";
import { HeroFeaturesNordEst } from "@/components/nord-est/HeroFeaturesNordEst";
import { HealthWarning } from "@/components/HealthWarning";
import { HumidityTypesNordEst } from "@/components/nord-est/HumidityTypesNordEst";
import { BenefitsNordEst } from "@/components/nord-est/BenefitsNordEst";
import { Testimonials } from "@/components/Testimonials";
import { VideoTestimonialsNordEst } from "@/components/nord-est/VideoTestimonialsNordEst";
import { CTASectionNordEst } from "@/components/nord-est/CTASectionNordEst";
import { FooterNordEst } from "@/components/nord-est/FooterNordEst";

const NordEst = () => {
  useEffect(() => {
    // Carica script di tracking
    const scripts = [
      '/scripts/tracking.js',
      '/scripts/enhanced-conversions.js',
      '/scripts/virtual-pageview.js'
    ];

    const loadedScripts: HTMLScriptElement[] = [];

    scripts.forEach(src => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      document.body.appendChild(script);
      loadedScripts.push(script);
    });

    return () => {
      loadedScripts.forEach(script => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      });
    };
  }, []);

  // Schema.org LocalBusiness markup for Nord-Est
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Murprotec Nord-Est Italia",
    "description": "Trattamenti definitivi contro muffa e umidità nel Nord-Est Italia: Bologna, Modena, Ravenna, Cesena, Verona, Vicenza, Treviso, Venezia, Padova. Diagnosi gratuita e 30 anni di garanzia.",
    "url": "https://www.murprotec.it/nord-est",
    "telephone": "+39-800-000-000",
    "areaServed": [
      { "@type": "City", "name": "Bologna" },
      { "@type": "City", "name": "Modena" },
      { "@type": "City", "name": "Ravenna" },
      { "@type": "City", "name": "Cesena" },
      { "@type": "City", "name": "Verona" },
      { "@type": "City", "name": "Vicenza" },
      { "@type": "City", "name": "Treviso" },
      { "@type": "City", "name": "Venezia" },
      { "@type": "City", "name": "Padova" }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "Nord-Est Italia",
      "addressCountry": "IT"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "priceRange": "€€",
    "image": "https://www.murprotec.it/logo.png",
    "sameAs": [
      "https://www.facebook.com/murprotec",
      "https://www.instagram.com/murprotec"
    ]
  };

  return (
    <>
      <Helmet>
        <title>Trattamenti Muffa e Umidità Nord-Est Italia | Murprotec - Diagnosi Gratuita</title>
        <meta 
          name="description" 
          content="Eliminazione definitiva di muffa, umidità di risalita e condensa nel Nord-Est Italia: Bologna, Modena, Ravenna, Cesena, Verona, Vicenza, Treviso, Venezia, Padova. Diagnosi gratuita, 30 anni di garanzia."
        />
        <meta name="keywords" content="muffa Nord-Est, umidità risalita Emilia Romagna, condensa Veneto, trattamento umidità Bologna, eliminare muffa Verona, Murprotec Nord-Est" />
        <link rel="canonical" href="https://www.murprotec.it/nord-est" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSectionNordEst />
          <HeroFeaturesNordEst />
          <HealthWarning />
          <HumidityTypesNordEst />
          <BenefitsNordEst />
          <VideoTestimonialsNordEst />
          <Testimonials />
          <CTASectionNordEst />
        </main>
        <FooterNordEst />
      </div>
    </>
  );
};

export default NordEst;

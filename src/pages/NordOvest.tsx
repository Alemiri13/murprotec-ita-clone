import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSectionNordOvest } from "@/components/nord-ovest/HeroSectionNordOvest";
import { HeroFeaturesNordOvest } from "@/components/nord-ovest/HeroFeaturesNordOvest";
import { HealthWarning } from "@/components/HealthWarning";
import { HumidityTypesNordOvest } from "@/components/nord-ovest/HumidityTypesNordOvest";
import { BenefitsNordOvest } from "@/components/nord-ovest/BenefitsNordOvest";
import { Testimonials } from "@/components/Testimonials";
import { VideoTestimonialsNordOvest } from "@/components/nord-ovest/VideoTestimonialsNordOvest";
import { CTASectionNordOvest } from "@/components/nord-ovest/CTASectionNordOvest";
import { FooterNordOvest } from "@/components/nord-ovest/FooterNordOvest";

const NordOvest = () => {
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

  // Schema.org LocalBusiness markup for Nord-Ovest
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Murprotec Nord-Ovest Italia",
    "description": "Trattamenti definitivi contro muffa e umidità nel Nord-Ovest Italia: Alessandria, Asti, Verbano Cusio Ossola, Genova, Como, Varese, Cremona, Pavia. Diagnosi gratuita e 30 anni di garanzia.",
    "url": "https://www.murprotec.it/nord-ovest",
    "telephone": "+39-800-000-000",
    "areaServed": [
      { "@type": "City", "name": "Alessandria" },
      { "@type": "City", "name": "Asti" },
      { "@type": "City", "name": "Verbano Cusio Ossola" },
      { "@type": "City", "name": "Genova" },
      { "@type": "City", "name": "Como" },
      { "@type": "City", "name": "Varese" },
      { "@type": "City", "name": "Cremona" },
      { "@type": "City", "name": "Pavia" }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "Nord-Ovest Italia",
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
        <title>Trattamenti Muffa e Umidità Nord-Ovest Italia | Murprotec - Diagnosi Gratuita</title>
        <meta 
          name="description" 
          content="Eliminazione definitiva di muffa, umidità di risalita e condensa nel Nord-Ovest Italia: Alessandria, Asti, Verbano Cusio Ossola, Genova, Como, Varese, Cremona, Pavia. Diagnosi gratuita, 30 anni di garanzia."
        />
        <meta name="keywords" content="muffa Nord-Ovest, umidità risalita Piemonte, condensa Liguria, trattamento umidità Genova, eliminare muffa Como, Murprotec Nord-Ovest" />
        <link rel="canonical" href="https://www.murprotec.it/nord-ovest" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSectionNordOvest />
          <HeroFeaturesNordOvest />
          <HealthWarning />
          <HumidityTypesNordOvest />
          <BenefitsNordOvest />
          <VideoTestimonialsNordOvest />
          <Testimonials />
          <CTASectionNordOvest />
        </main>
        <FooterNordOvest />
      </div>
    </>
  );
};

export default NordOvest;

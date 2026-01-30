import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSectionRoma } from "@/components/roma/HeroSectionRoma";
import { HeroFeaturesRoma } from "@/components/roma/HeroFeaturesRoma";
import { HealthWarning } from "@/components/HealthWarning";
import { HumidityTypesRoma } from "@/components/roma/HumidityTypesRoma";
import { BenefitsRoma } from "@/components/roma/BenefitsRoma";
import { Testimonials } from "@/components/Testimonials";
import { VideoTestimonialsRoma } from "@/components/roma/VideoTestimonialsRoma";
import { CTASectionRoma } from "@/components/roma/CTASectionRoma";
import { FooterRoma } from "@/components/roma/FooterRoma";

const Roma = () => {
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

  // Schema.org LocalBusiness markup for Rome
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Murprotec Roma",
    "description": "Trattamenti definitivi contro muffa e umidità a Roma e provincia. Diagnosi gratuita e 30 anni di garanzia.",
    "url": "https://www.murprotec.it/roma",
    "telephone": "+39-800-000-000",
    "areaServed": {
      "@type": "City",
      "name": "Roma",
      "containedInPlace": {
        "@type": "AdministrativeArea",
        "name": "Lazio"
      }
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Roma",
      "addressRegion": "Lazio",
      "addressCountry": "IT"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "41.9028",
      "longitude": "12.4964"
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
        <title>Trattamenti Muffa e Umidità Roma | Murprotec - Diagnosi Gratuita</title>
        <meta 
          name="description" 
          content="Eliminazione definitiva di muffa, umidità di risalita e condensa a Roma e zone limitrofe. Diagnosi gratuita, 30 anni di garanzia. Interveniamo in tutta la provincia di Roma."
        />
        <meta name="keywords" content="muffa Roma, umidità risalita Roma, condensa Roma, trattamento umidità Roma, eliminare muffa Roma, Murprotec Roma" />
        <link rel="canonical" href="https://www.murprotec.it/roma" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSectionRoma />
          <HeroFeaturesRoma />
          <HealthWarning />
          <HumidityTypesRoma />
          <BenefitsRoma />
          <VideoTestimonialsRoma />
          <Testimonials />
          <CTASectionRoma />
        </main>
        <FooterRoma />
      </div>
    </>
  );
};

export default Roma;

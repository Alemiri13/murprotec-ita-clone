import { useEffect } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HeroFeatures } from "@/components/HeroFeatures";
import { HealthWarning } from "@/components/HealthWarning";
import { HumidityTypes } from "@/components/HumidityTypes";
import { Benefits } from "@/components/Benefits";
import { Testimonials } from "@/components/Testimonials";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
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

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <HeroFeatures />
        <HealthWarning />
        <HumidityTypes />
        <Benefits />
        <VideoTestimonials />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

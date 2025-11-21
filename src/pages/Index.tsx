import { useEffect, useRef } from "react";
import * as THREE from "three";
import FOG from "vanta/dist/vanta.fog.min";
import ImageCarousel from "@/components/ui/image-carousel";
import Navbar from "@/components/ui/navbar";
import FeatureCard from "@/components/ui/FeatureCard";
import LifestyleSection from "@/components/ui/lifestyle";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";

const Index = () => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  useEffect(() => {
    if (!vantaEffect.current && vantaRef.current) {
      vantaEffect.current = FOG({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: window.innerHeight,
        minWidth: window.innerWidth,
        highlightColor: 0xa8e6a3,
        midtoneColor: 0x7fcf7a,
        lowlightColor: 0x4da356,
        baseColor: 0xdaf0d4,
        blurFactor: 0.45,
        speed: 1.2,
        zoom: 1.25,
      });
    }
    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
    };
  }, []);

  return (
    <div className="relative w-screen min-h-screen overflow-hidden">
      {/* Vanta background */}
      <div ref={vantaRef} className="absolute inset-0 -z-10 w-full h-full" />

      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-100/40 via-green-200/30 to-green-300/50 pointer-events-none -z-5" />

      {/* Navbar */}
      <div className="absolute top-0 left-0 w-full z-30">
        <Navbar />
      </div>

      {/* Hero Section */}
      <div className="relative z-20 flex flex-col items-center justify-center w-full min-h-screen px-6 text-center space-y-10">
        <div className="max-w-4xl mt-28 sm:mt-36">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-white via-emerald-200 to-emerald-600 bg-clip-text text-transparent drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)] mb-3">
            Smart Cooking Made Simple
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] mb-10">
            Plan Better, Eat Smarter, and Waste Less
          </h2>

          <Link to="/chatbot">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 text-primary-foreground font-semibold gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              Try Our Cooking Assistant
            </Button>
          </Link>
        </div>

        {/* Carousel */}
        <div className="w-full max-w-5xl mb-8 sm:mb-12">
          <ImageCarousel />
        </div>

        {/* Feature Cards */}
        <div className="w-full max-w-6xl px-4 mb-24">
          <FeatureCard />
        </div>
      </div>

      {/* Lifestyle Section */}
      <div className="relative z-10 bg-gradient-to-b from-green-200/40 via-yellow-100/60 to-yellow-200/80 pt-10">
        <LifestyleSection />
      </div>

      {/* Footer Section */}
      <div className="relative z-10">
        <Footer />
      </div>

      {/* Bottom soft fade */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-green-300/70 to-transparent blur-md z-10" />
    </div>
  );
};

export default Index;

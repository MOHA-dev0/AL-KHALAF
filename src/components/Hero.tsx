import { useEffect, useRef } from "react";
import heroImage from "@/assets/hero-shawarma.jpg";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        const parallaxSpeed = 0.5;
        heroRef.current.style.setProperty(
          "--parallax-y",
          `${scrolled * parallaxSpeed}px`
        );
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          transform: "translateY(var(--parallax-y, 0))",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-primary/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-32 left-10 w-48 h-48 rounded-full bg-gold/15 blur-3xl animate-pulse delay-300" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center">
        {/* Main Title */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-black text-cream mb-6 leading-tight animate-fade-up opacity-0"
          style={{ animationDelay: "400ms" }}
        >
          مطعم
          <span className="text-gradient-gold block md:inline"> الخلف</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-xl md:text-2xl lg:text-3xl text-cream/90 max-w-3xl mx-auto mb-10 leading-relaxed font-light animate-fade-up opacity-0"
          style={{ animationDelay: "600ms" }}
        >
          أصالة الطعم السوري بلمسة عصرية
          <br className="hidden md:block" />
          <span className="text-gold-light font-medium">
            شاورما • ساندويشات • برغر
          </span>
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 animate-fade-up opacity-0"
          style={{ animationDelay: "800ms" }}
        >
          <a href="#menu" className="btn-gold w-full sm:w-auto">
            عرض المنيو
          </a>
          <a
            href="#order"
            className="btn-outline-gold border-cream/50 text-cream hover:bg-cream hover:text-charcoal w-full sm:w-auto"
          >
            اطلب الآن
          </a>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-6 md:gap-12 mt-16 max-w-2xl mx-auto animate-fade-up opacity-0"
          style={{ animationDelay: "1000ms" }}
        >
          {[
            { number: "+١٠٠٠", label: "عميل سعيد" },
            { number: "+٥٠", label: "وجبة مميزة" },
            { number: "٤.٩", label: "تقييم العملاء" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-gold-light mb-1">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-cream/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 rounded-full border-2 border-cream/40 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-cream/60 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

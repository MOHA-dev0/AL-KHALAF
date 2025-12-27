import { useRef, useEffect, useState } from "react";
import { Phone, MapPin, Clock } from "lucide-react";
import heroImage from "@/assets/hero-shawarma.jpg";

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="order"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-gold/15 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-6 py-2 rounded-full bg-primary/20 text-gold-light text-sm md:text-base font-medium mb-6 backdrop-blur-sm border border-primary/30">
            🍽️ جاهزين لخدمتك
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 leading-tight">
            جرّب الطعم الأصيل
            <br />
            <span className="text-gradient-gold">اليوم!</span>
          </h2>

          <p className="text-xl text-cream/80 max-w-2xl mx-auto mb-10">
            اطلب الآن واستمتع بأشهى المأكولات السورية والعالمية
            <br />
            توصيل سريع أو استمتع في المطعم
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="tel:+966500000000"
              className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              اتصل للطلب
            </a>
            <a
              href="#contact"
              className="btn-outline-gold border-cream/50 text-cream hover:bg-cream hover:text-charcoal w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <MapPin size={20} />
              موقعنا
            </a>
          </div>

          {/* Contact Info Cards */}
          <div
            className={`grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {[
              {
                icon: Phone,
                title: "اتصل بنا",
                info: "9630000+",
              },
              {
                icon: Clock,
                title: "أوقات العمل",
                info: "١٢ ظهراً - ١٢ منتصف الليل",
              },
              {
                icon: MapPin,
                title: "الموقع",
                info: "سوريا - دير عطية",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-background/10 backdrop-blur-md rounded-2xl p-6 border border-cream/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-gold-light" size={24} />
                </div>
                <h3 className="text-lg font-bold text-cream mb-2">
                  {item.title}
                </h3>
                <p className="text-cream/70">{item.info}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

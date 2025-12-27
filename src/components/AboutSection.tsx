import { useRef, useEffect, useState } from 'react';
import restaurantInterior from '@/assets/restaurant-interior.jpg';

const AboutSection = () => {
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
      id="about"
      ref={sectionRef}
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden shadow-card">
                <img
                  src={restaurantInterior}
                  alt="مطعم الخلف من الداخل"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 md:-left-12 bg-card p-6 rounded-2xl shadow-card max-w-[200px]">
                <div className="text-4xl font-bold text-primary mb-1">+١٠</div>
                <div className="text-sm text-muted-foreground">سنوات من الخبرة في الطعم الأصيل</div>
              </div>

              {/* Decorative Frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-primary/20 rounded-3xl -z-10" />
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              من نحن
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              قصة <span className="text-gradient-gold">حب</span> مع
              <br />
              الطعم السوري الأصيل
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              من قلب سوريا إلى مائدتكم، نحمل معنا إرث الأجداد وأسرار النكهات التي توارثناها جيلاً بعد جيل. في مطعم الخلف، نؤمن بأن كل وجبة هي رحلة تعود بكم إلى أصالة المذاق الشامي.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              نختار أجود المكونات الطازجة يومياً، ونحضر كل طبق بعناية فائقة وشغف لا ينتهي. من الشاورما المشوية على الفحم إلى الساندويشات العصرية، نجمع بين الأصالة والتجديد.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: '🥩', text: 'مكونات طازجة يومياً' },
                { icon: '👨‍🍳', text: 'طهاة محترفون' },
                { icon: '🌟', text: 'وصفات أصيلة' },
                { icon: '💝', text: 'حب في كل وجبة' },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-card rounded-xl shadow-soft hover:shadow-card transition-shadow"
                >
                  <span className="text-2xl">{feature.icon}</span>
                  <span className="font-medium text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            <a href="#menu" className="btn-gold inline-block">
              اكتشف المنيو
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

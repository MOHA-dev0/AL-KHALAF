import { useRef, useEffect, useState } from 'react';
import { Leaf, Clock, Sparkles, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'مكونات طازجة',
    description: 'نختار أجود المكونات الطازجة يومياً من أفضل الموردين لضمان جودة لا مثيل لها',
    color: 'bg-olive/10 text-olive',
  },
  {
    icon: Sparkles,
    title: 'طعم سوري أصيل',
    description: 'وصفات سورية أصيلة متوارثة، محضرة بنفس الطريقة التقليدية التي نحبها',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Clock,
    title: 'خدمة سريعة',
    description: 'نحترم وقتك الثمين، نضمن لك وجبة لذيذة في أسرع وقت ممكن',
    color: 'bg-burgundy/10 text-burgundy',
  },
  {
    icon: ShieldCheck,
    title: 'نظافة وجودة',
    description: 'أعلى معايير النظافة والجودة في تحضير وتقديم كل وجباتنا',
    color: 'bg-accent/10 text-accent',
  },
];

const WhyUsSection = () => {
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
      id="why-us"
      ref={sectionRef}
      className="section-padding bg-secondary relative overflow-hidden"
    >
      {/* Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-background text-primary text-sm font-medium mb-4">
            مميزاتنا
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            لماذا <span className="text-gradient-gold">تختارنا</span>؟
          </h2>
          <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto">
            نقدم لك تجربة طعام استثنائية تجمع بين الأصالة والجودة والخدمة المميزة
          </p>
          <div className="ornament mt-8" />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group bg-background rounded-3xl p-8 shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(index + 2) * 150}ms` }}
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon size={32} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div
          className={`mt-16 bg-background rounded-3xl p-8 md:p-12 shadow-card transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '+١٠٠٠', label: 'عميل سعيد' },
              { number: '+٥٠', label: 'وجبة مميزة' },
              { number: '+١٠', label: 'سنوات خبرة' },
              { number: '٤.٩', label: 'تقييم عملائنا' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;

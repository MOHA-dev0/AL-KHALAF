import { useState, useRef, useEffect } from "react";
import shawarmaLamb from "@/assets/shawarma-lamb.jpg";
import shawarmaChicken from "@/assets/shawarma-chicken.jpg";
import crispyChicken from "@/assets/crispy-chicken.jpg";
import burger from "@/assets/burger.jpg";
import falafel from "@/assets/falafel.jpg";
import zinger from "@/assets/zinger.jpg";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  popular?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "شاورما لحم",
    description: "شاورما لحم طازجة مع صلصة الطحينة والمخللات",
    price: "٢٥",
    image: shawarmaLamb,
    category: "شاورما",
    popular: true,
  },
  {
    id: 2,
    name: "شاورما دجاج",
    description: "شاورما دجاج مشوية مع صلصة الثوم الخاصة",
    price: "٢٠",
    image: shawarmaChicken,
    category: "شاورما",
    popular: true,
  },
  {
    id: 3,
    name: "ساندويش فلافل",
    description: "فلافل مقرمشة مع الطحينة والخضار الطازجة",
    price: "١٥",
    image: falafel,
    category: "ساندويشات",
  },
  {
    id: 4,
    name: "كريسبي تشيكن",
    description: "دجاج مقرمش مع صوص خاص وخس طازج",
    price: "٢٨",
    image: crispyChicken,
    category: "وجبات غربية",
    popular: true,
  },
  {
    id: 5,
    name: "زنجر حار",
    description: "ساندويش دجاج حار مع هالابينو وصوص حار",
    price: "٣٠",
    image: zinger,
    category: "وجبات غربية",
  },
  {
    id: 6,
    name: "برغر لحم",
    description: "برغر لحم أنغوس مع جبنة شيدر وبصل كاراميل",
    price: "٣٥",
    image: burger,
    category: "وجبات غربية",
    popular: true,
  },
];

const categories = ["الكل", "شاورما", "ساندويشات", "وجبات غربية"];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredItems =
    activeCategory === "الكل"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="section-padding bg-gradient-warm relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            منيو مميز
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            اكتشف <span className="text-gradient-gold">أطباقنا</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            تذوق أشهى المأكولات السورية والعالمية المحضرة بأجود المكونات
          </p>
          <div className="ornament mt-8" />
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-xl font-medium text-base transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-gold"
                  : "bg-card text-foreground hover:bg-primary/10 shadow-soft"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`menu-card group transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-56 md:h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Popular Badge */}
                {item.popular && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-primary rounded-full text-primary-foreground text-sm font-medium shadow-gold">
                    الأكثر طلباً ⭐
                  </div>
                )}

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-soft">
                  <span className="text-2xl font-bold text-primary">
                    {item.price}
                  </span>
                  <span className="text-sm text-muted-foreground mr-1">
                    ل.س
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <button className="w-full py-3 rounded-xl bg-primary/10 text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  أضف للسلة
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div
          className={`text-center mt-12 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a href="#order" className="btn-gold inline-block">
            عرض المنيو كاملاً
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;

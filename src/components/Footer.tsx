import {
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-charcoal text-cream pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-bold text-gradient-gold mb-4">
              مطعم الخلف
            </h3>
            <p className="text-cream/70 leading-relaxed mb-6">
              أصالة الطعم السوري بلمسة عصرية. نقدم لكم أشهى المأكولات السورية
              والعالمية.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-cream/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:-translate-y-1"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-cream mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              {[
                { name: "الرئيسية", href: "#hero" },
                { name: "المنيو", href: "#menu" },
                { name: "من نحن", href: "#about" },
                { name: "تواصل معنا", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-primary transition-colors duration-300 relative inline-block group"
                  >
                    {link.name}
                    <span className="absolute -bottom-0.5 right-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h4 className="text-lg font-bold text-cream mb-6">المنيو</h4>
            <ul className="space-y-3">
              {[
                "شاورما لحم",
                "شاورما دجاج",
                "ساندويشات سورية",
                "برغر",
                "كريسبي تشيكن",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#menu"
                    className="text-cream/70 hover:text-primary transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-cream mb-6">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
                <span className="text-cream/70">سوريا</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary flex-shrink-0" size={20} />
                <a
                  href="tel:+966500000000"
                  className="text-cream/70 hover:text-primary transition-colors"
                >
                  ٩٦٦٥٠٠٠٠٠٠٠٠+
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary flex-shrink-0" size={20} />
                <a
                  href="mailto:info@alkhalaf.com"
                  className="text-cream/70 hover:text-primary transition-colors"
                >
                  info@alkhalaf.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="ornament-line mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-cream/50 text-sm">
          <p>© {currentYear} مطعم الخلف. جميع الحقوق محفوظة.</p>
          <p>صُنع بـ ❤️ في سوريا</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

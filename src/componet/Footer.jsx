import { Link } from "wouter";

export default function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
  ];

  const products = [
    "Wildflower Honey",
    "Acacia Honey",
    "Buckwheat Honey",
    "",
    "",
    "Gift Sets",
  ];

  const socialLinks = [
    { href: "#", label: "Facebook", icon: "📘", testId: "social-facebook" },
    { href: "#", label: "Instagram", icon: "📷", testId: "social-instagram" },
    { href: "#", label: "YouTube", icon: "📺", testId: "social-youtube" },
    { href: "#", label: "Twitter", icon: "🐦", testId: "social-twitter" },
  ];

  const policies = [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Shipping Policy" },
  ];

  return (
    <footer className="bg-foreground text-background py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-primary text-2xl">🐝</span>
              <span className="font-serif font-bold text-xl">God is faithful store</span>
            </div>
            <p className="text-background/80 mb-4">
              Premium artisanal honey from our family's sustainable apiaries.
             generations of beekeeping excellence.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-background/60 hover:text-primary transition-colors"
                  data-testid={social.testId}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Products</h3>
            <ul className="space-y-2">
              {products.map((product) => (
                <li key={product}>
                  <a
                    href="#"
                    className="text-background/80 hover:text-primary transition-colors"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <span className="text-primary mt-1">📍</span>
                <span className="text-background/80">
                  ikorodu, Lagos State
                  <br />
                  gberigbe, Ogun State
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-primary">📞</span>
                <span className="text-background/80">08150607961   08150914988</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-primary">✉️</span>
                <span className="text-background/80"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} God is faithful. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {policies.map((policy) => (
              <a
                key={policy.label}
                href={policy.href}
                className="text-background/60 hover:text-primary text-sm transition-colors"
              >
                {policy.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

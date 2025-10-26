import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    Shop: ["Women", "Men", "Kids", "Accessories", "Sale"],
    Company: ["About Us", "Careers", "Press", "Sustainability"],
    Support: ["Contact", "FAQ", "Shipping", "Returns", "Size Guide"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm uppercase tracking-wide mb-4">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-gray-600 hover:text-black text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            © 2024 FASHION. All rights reserved.
          </p>
          
          <div className="flex space-x-6">
            <a
              href="#facebook"
              className="text-gray-600 hover:text-black transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="#instagram"
              className="text-gray-600 hover:text-black transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="#twitter"
              className="text-gray-600 hover:text-black transition-colors"
            >
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import { Plane, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = {
  account: [
    { name: "Login / Sign Up", path: "/auth" },
    { name: "My Account", path: "/account" },
    { name: "My Profile", path: "/account/profile" },
    { name: "Booking History", path: "/account/bookings" },
    { name: "Saved Payments", path: "/account/payments" },
  ],
  support: [
    { name: "FAQs", path: "/faqs" },
    { name: "Customer Service", path: "/support" },
    { name: "Contact Us", path: "/contact" },
    { name: "Refunds & Cancellations", path: "/refunds" },
    { name: "Account Settings", path: "/account/settings" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Mission & Vision", path: "/mission" },
    { name: "Partners", path: "/partners" },
    { name: "Press", path: "/press" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Newsletter Section */}
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Get Exclusive Travel Deals
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Subscribe to our newsletter and never miss out on amazing destinations and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-primary-foreground"
              />
              <Button variant="sunset" size="lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center">
                  <Plane className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-display text-xl font-bold">TIXR</span>
              </Link>
              <p className="text-primary-foreground/70 mb-6 max-w-sm">
                Discover the world's most breathtaking destinations. From luxury resorts to unique stays, your perfect getaway awaits.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-primary-foreground/70">
                  <Mail className="w-5 h-5" />
                  <span>hello@tixr.com</span>
                </div>
                <div className="flex items-center gap-3 text-primary-foreground/70">
                  <Phone className="w-5 h-5" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-primary-foreground/70">
                  <MapPin className="w-5 h-5" />
                  <span>123 Travel Street, CA 90210</span>
                </div>
              </div>
            </div>

            {/* Account Links */}
            <div>
              <h4 className="font-display text-lg font-semibold mb-4">Account</h4>
              <ul className="space-y-3">
                {footerLinks.account.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="font-display text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-display text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © 2025 TIXR. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

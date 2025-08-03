import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Twitter, Send, MessageCircle, Github, Mail, ArrowUp } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const socialLinks = [
    { icon: Twitter, href: "https://twitter.com/cryptopulse", label: "Twitter" },
    { icon: Send, href: "https://t.me/cryptopulse", label: "Telegram" },
    { icon: MessageCircle, href: "https://discord.gg/cryptopulse", label: "Discord" },
    { icon: Github, href: "https://github.com/cryptopulse", label: "GitHub" },
  ];

  const quickLinks = [
    { name: "Whitepaper", href: "#" },
    { name: "Audit Report", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "Bug Bounty", href: "#" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
    { name: "Disclaimer", href: "#" },
  ];

  const supportLinks = [
    { name: "Help Center", href: "#" },
    { name: "Contact Support", href: "#" },
    { name: "System Status", href: "#" },
    { name: "Media Kit", href: "#" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-br from-background via-card to-background border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Newsletter Section */}
        <div className="glass rounded-2xl p-8 mb-16 border border-primary/20">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-3xl font-orbitron font-bold text-gradient mb-4">
              Stay in the Loop
            </h3>
            <p className="text-muted-foreground font-space mb-6">
              Get the latest updates, announcements, and exclusive insights delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 glass border-primary/20 bg-background/50 font-space"
              />
              <Button variant="hero" className="group">
                <Mail className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                Subscribe
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-4 font-space">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img src={logo} alt="CryptoPulse" className="w-10 h-10" />
              <span className="text-2xl font-orbitron font-bold text-gradient">
                CryptoPulse
              </span>
            </div>
            
            <p className="text-muted-foreground font-space mb-6 max-w-md">
              Revolutionizing DeFi with cutting-edge technology, unparalleled security, 
              and innovative yield generation mechanisms.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  size="icon"
                  variant="ghost"
                  className="hover-glow-accent transition-all duration-300 hover:-translate-y-1"
                  asChild
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-orbitron font-bold text-foreground mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 font-space"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-orbitron font-bold text-foreground mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 font-space"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-lg font-orbitron font-bold text-foreground mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 font-space"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50">
          <div className="text-muted-foreground font-space text-sm mb-4 md:mb-0">
            © 2024 CryptoPulse. All rights reserved.
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground font-space text-sm">
              Built with ❤️ for the DeFi community
            </span>
            <Button
              size="icon"
              variant="ghost"
              onClick={scrollToTop}
              className="hover-glow-primary transition-all duration-300 hover:-translate-y-1"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
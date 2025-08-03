import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Coins } from "lucide-react";

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set launch date to 30 days from now
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate.getTime() - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const features = [
    { icon: Zap, text: "Lightning Fast", color: "text-accent" },
    { icon: Shield, text: "Ultra Secure", color: "text-primary" },
    { icon: Coins, text: "High Yield", color: "text-accent" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 animated-bg"></div>
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float delay-1000"></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-glass border border-primary/20 rounded-full px-6 py-2 mb-8 fade-in-up">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow"></div>
            <span className="text-sm font-space text-muted-foreground">
              Revolutionary DeFi Protocol
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-orbitron font-black mb-6 fade-in-up delay-100">
            <span className="text-gradient">Next-Gen</span>
            <br />
            <span className="text-foreground">DeFi Token</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto font-space fade-in-up delay-200">
            Experience the future of decentralized finance with CryptoPulse. 
            Revolutionary technology meets unprecedented yields in the ultimate DeFi ecosystem.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 fade-in-up delay-300">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-glass border border-white/10 rounded-full px-6 py-3 hover-glow-primary"
              >
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
                <span className="text-sm font-space font-medium">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Countdown Timer */}
          <div className="mb-12 fade-in-up delay-400">
            <h3 className="text-xl font-orbitron font-bold mb-6 text-primary">
              Launch Countdown
            </h3>
            <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="glass rounded-xl p-4 neon-border pulse-glow">
                  <div className="text-3xl font-orbitron font-bold text-gradient">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-sm text-muted-foreground capitalize font-space">
                    {unit}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up delay-500">
            <Button variant="hero" size="xl" className="group">
              Join Presale
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="neon" size="xl">
              Read Whitepaper
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 fade-in-up delay-600">
            <div className="text-center">
              <div className="text-4xl font-orbitron font-bold text-gradient mb-2">$10M+</div>
              <div className="text-muted-foreground font-space">TVL Locked</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-orbitron font-bold text-gradient mb-2">50K+</div>
              <div className="text-muted-foreground font-space">Community Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-orbitron font-bold text-gradient mb-2">99.9%</div>
              <div className="text-muted-foreground font-space">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
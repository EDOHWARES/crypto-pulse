import { Card, CardContent } from "@/components/ui/card";
import { 
  Shield, 
  Zap, 
  Coins, 
  BarChart3, 
  Users, 
  Globe,
  Lock,
  TrendingUp,
  Smartphone
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Military-Grade Security",
      description: "Advanced cryptographic protocols and multi-layer security ensure your assets are always protected.",
      color: "text-primary",
      gradient: "from-primary/20 to-primary/5"
    },
    {
      icon: Zap,
      title: "Lightning Fast Transactions",
      description: "Process transactions in milliseconds with our optimized blockchain architecture.",
      color: "text-accent",
      gradient: "from-accent/20 to-accent/5"
    },
    {
      icon: Coins,
      title: "High Yield Staking",
      description: "Earn up to 15% APY through our innovative staking mechanisms and liquidity mining.",
      color: "text-success",
      gradient: "from-success/20 to-success/5"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Real-time insights and comprehensive analytics to track your portfolio performance.",
      color: "text-warning",
      gradient: "from-warning/20 to-warning/5"
    },
    {
      icon: Users,
      title: "Community Governance",
      description: "Participate in protocol decisions through our decentralized autonomous organization.",
      color: "text-primary",
      gradient: "from-primary/20 to-primary/5"
    },
    {
      icon: Globe,
      title: "Cross-Chain Bridge",
      description: "Seamlessly transfer assets across multiple blockchains with our bridge technology.",
      color: "text-accent",
      gradient: "from-accent/20 to-accent/5"
    },
    {
      icon: Lock,
      title: "Smart Contract Audited",
      description: "Thoroughly audited by leading security firms to ensure bulletproof smart contracts.",
      color: "text-success",
      gradient: "from-success/20 to-success/5"
    },
    {
      icon: TrendingUp,
      title: "Deflationary Mechanics",
      description: "Built-in token burning mechanisms to maintain scarcity and drive value appreciation.",
      color: "text-warning",
      gradient: "from-warning/20 to-warning/5"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Access your portfolio and trade on-the-go with our intuitive mobile application.",
      color: "text-primary",
      gradient: "from-primary/20 to-primary/5"
    }
  ];

  return (
    <section id="features" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-primary/5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6">
            <span className="text-gradient">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-space">
            Cutting-edge technology and innovative features that set CryptoPulse apart from the competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="glass hover-glow-primary transition-all duration-500 hover:-translate-y-2 group border-0 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <CardContent className="p-8 relative z-10">
                <div className="mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl glass border border-white/10 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-8 h-8 ${feature.color} group-hover:animate-pulse`} />
                  </div>
                  
                  <h3 className="text-xl font-orbitron font-bold text-foreground group-hover:text-gradient transition-all duration-300">
                    {feature.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground font-space leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-orbitron font-bold text-gradient mb-2">
              99.99%
            </div>
            <div className="text-muted-foreground font-space text-sm">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-orbitron font-bold text-gradient mb-2">
              &lt;100ms
            </div>
            <div className="text-muted-foreground font-space text-sm">Latency</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-orbitron font-bold text-gradient mb-2">
              256-bit
            </div>
            <div className="text-muted-foreground font-space text-sm">Encryption</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-orbitron font-bold text-gradient mb-2">
              24/7
            </div>
            <div className="text-muted-foreground font-space text-sm">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
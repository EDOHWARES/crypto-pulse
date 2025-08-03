import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Circle, Clock, Rocket } from "lucide-react";

const Roadmap = () => {
  const roadmapItems = [
    {
      phase: "Phase 1",
      title: "Foundation",
      status: "completed",
      date: "Q4 2023",
      items: [
        "Smart contract development",
        "Security audits",
        "Team formation",
        "Initial partnerships"
      ]
    },
    {
      phase: "Phase 2", 
      title: "Launch",
      status: "current",
      date: "Q1 2024",
      items: [
        "Token presale",
        "DEX listing",
        "Community building",
        "Marketing campaign"
      ]
    },
    {
      phase: "Phase 3",
      title: "Expansion",
      status: "upcoming",
      date: "Q2 2024",
      items: [
        "CEX listings",
        "Mobile app launch",
        "Advanced staking",
        "NFT marketplace"
      ]
    },
    {
      phase: "Phase 4",
      title: "Innovation",
      status: "future",
      date: "Q3 2024",
      items: [
        "Cross-chain bridge",
        "DeFi aggregator",
        "DAO governance",
        "Enterprise solutions"
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-6 h-6 text-success" />;
      case "current":
        return <Clock className="w-6 h-6 text-primary animate-pulse-glow" />;
      case "upcoming":
        return <Rocket className="w-6 h-6 text-accent" />;
      default:
        return <Circle className="w-6 h-6 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-success shadow-success/20";
      case "current":
        return "border-primary shadow-glow";
      case "upcoming":
        return "border-accent shadow-accent/20";
      default:
        return "border-muted";
    }
  };

  return (
    <section id="roadmap" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6">
            <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-space">
            Our journey to revolutionize DeFi. Follow our progress as we build the future of decentralized finance.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-accent to-primary"></div>
            
            {roadmapItems.map((item, index) => (
              <div
                key={index}
                className={`relative mb-16 ${
                  index % 2 === 0 ? "text-right pr-8" : "text-left pl-8 ml-auto"
                } w-1/2`}
              >
                {/* Timeline dot */}
                <div className="absolute top-0 w-4 h-4 bg-background border-4 border-primary rounded-full transform -translate-y-1/2 ${index % 2 === 0 ? '-right-2' : '-left-2'}"></div>
                
                <Card className={`glass hover-glow-primary transition-all duration-500 ${getStatusColor(item.status)}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {getStatusIcon(item.status)}
                      <div>
                        <h3 className="text-2xl font-orbitron font-bold text-gradient">
                          {item.phase}
                        </h3>
                        <p className="text-muted-foreground font-space">{item.date}</p>
                      </div>
                    </div>
                    
                    <h4 className="text-xl font-orbitron font-bold text-foreground mb-4">
                      {item.title}
                    </h4>
                    
                    <ul className="space-y-2">
                      {item.items.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex items-center gap-2 text-muted-foreground font-space">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {roadmapItems.map((item, index) => (
              <Card
                key={index}
                className={`glass hover-glow-primary transition-all duration-500 ${getStatusColor(item.status)}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    {getStatusIcon(item.status)}
                    <div>
                      <h3 className="text-2xl font-orbitron font-bold text-gradient">
                        {item.phase}
                      </h3>
                      <p className="text-muted-foreground font-space">{item.date}</p>
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-orbitron font-bold text-foreground mb-4">
                    {item.title}
                  </h4>
                  
                  <ul className="space-y-2">
                    {item.items.map((task, taskIndex) => (
                      <li key={taskIndex} className="flex items-center gap-2 text-muted-foreground font-space">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        {task}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
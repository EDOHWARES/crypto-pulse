import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Github } from "lucide-react";
import ceoDavid from "@/assets/team-ceo.jpg";
import ctoSarah from "@/assets/team-cto.jpg";
import cmoMike from "@/assets/team-cmo.jpg";

const Team = () => {
  const teamMembers = [
    {
      name: "David Chen",
      role: "CEO & Founder",
      image: ceoDavid,
      bio: "Former Goldman Sachs executive with 15+ years in traditional finance and blockchain technology.",
      socials: {
        twitter: "https://twitter.com",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
      },
      expertise: ["DeFi Strategy", "Corporate Finance", "Business Development"]
    },
    {
      name: "Sarah Rodriguez",
      role: "CTO & Co-Founder",
      image: ctoSarah,
      bio: "Blockchain architect and former senior engineer at Ethereum Foundation with expertise in smart contract development.",
      socials: {
        twitter: "https://twitter.com",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
      },
      expertise: ["Smart Contracts", "Blockchain Architecture", "Security Audits"]
    },
    {
      name: "Mike Thompson",
      role: "CMO",
      image: cmoMike,
      bio: "Digital marketing strategist who has launched successful campaigns for major crypto projects.",
      socials: {
        twitter: "https://twitter.com",
        linkedin: "https://linkedin.com",
        github: "https://github.com"
      },
      expertise: ["Growth Marketing", "Community Building", "Brand Strategy"]
    }
  ];

  const advisors = [
    {
      name: "Dr. Emily Watson",
      role: "Technical Advisor",
      company: "MIT Blockchain Lab"
    },
    {
      name: "Alex Morgan",
      role: "Strategic Advisor",
      company: "Former Coinbase VP"
    },
    {
      name: "Lisa Zhang",
      role: "Legal Advisor",
      company: "Crypto Law Partners"
    }
  ];

  return (
    <section id="team" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6">
            <span className="text-gradient">Our Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-space">
            Meet the visionaries and experts driving the CryptoPulse revolution forward.
          </p>
        </div>

        {/* Core Team */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="glass hover-glow-primary transition-all duration-500 hover:-translate-y-2 group overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Profile Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                  
                  {/* Social Links Overlay */}
                  <div className="absolute bottom-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      size="icon"
                      variant="glass"
                      className="w-8 h-8 hover-glow-accent"
                      asChild
                    >
                      <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer">
                        <Twitter className="w-4 h-4" />
                      </a>
                    </Button>
                    <Button
                      size="icon"
                      variant="glass"
                      className="w-8 h-8 hover-glow-accent"
                      asChild
                    >
                      <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </Button>
                    <Button
                      size="icon"
                      variant="glass"
                      className="w-8 h-8 hover-glow-accent"
                      asChild
                    >
                      <a href={member.socials.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Member Info */}
                <div className="p-6">
                  <h3 className="text-xl font-orbitron font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary font-space font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground font-space text-sm mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  
                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="inline-block bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-space"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advisors */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-orbitron font-bold text-center text-gradient mb-8">
            Strategic Advisors
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advisors.map((advisor, index) => (
              <Card
                key={index}
                className="glass hover-glow-accent transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-orbitron font-bold text-primary-foreground">
                      {advisor.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-orbitron font-bold text-foreground mb-1">
                    {advisor.name}
                  </h4>
                  <p className="text-accent font-space font-medium mb-2">
                    {advisor.role}
                  </p>
                  <p className="text-muted-foreground font-space text-sm">
                    {advisor.company}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const Tokenomics = () => {
  const tokenData = [
    { name: "Liquidity Pool", value: 30, color: "#8B5CF6" },
    { name: "Public Sale", value: 25, color: "#06B6D4" },
    { name: "Team & Advisors", value: 15, color: "#10B981" },
    { name: "Marketing", value: 12, color: "#F59E0B" },
    { name: "Development", value: 10, color: "#EF4444" },
    { name: "Reserve", value: 8, color: "#8B5CF6" },
  ];

  const tokenDetails = [
    { label: "Total Supply", value: "1,000,000,000 CP" },
    { label: "Initial Price", value: "$0.001" },
    { label: "Blockchain", value: "Ethereum" },
    { label: "Token Type", value: "ERC-20" },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-lg p-3 border border-primary/20">
          <p className="text-foreground font-space">
            {`${payload[0].name}: ${payload[0].value}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="tokenomics" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6">
            <span className="text-gradient">Tokenomics</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-space">
            Transparent and sustainable token distribution designed for long-term growth and community value.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Pie Chart */}
          <Card className="glass hover-glow-primary">
            <CardHeader>
              <CardTitle className="text-2xl font-orbitron text-center text-gradient">
                Token Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={tokenData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={140}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {tokenData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color}
                        className="hover:opacity-80 transition-opacity"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    wrapperStyle={{
                      paddingTop: "20px",
                      fontSize: "14px",
                      fontFamily: "Space Grotesk"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Token Details */}
          <div className="space-y-6">
            <h3 className="text-3xl font-orbitron font-bold text-gradient mb-8">
              Token Details
            </h3>
            
            <div className="grid gap-6">
              {tokenDetails.map((detail, index) => (
                <Card key={index} className="glass hover-glow-accent transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground font-space">{detail.label}</span>
                      <span className="text-xl font-orbitron font-bold text-foreground">
                        {detail.value}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 space-y-4">
              <h4 className="text-xl font-orbitron font-bold text-primary">Key Features</h4>
              <ul className="space-y-3 text-muted-foreground font-space">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Deflationary mechanism with 2% burn on transactions
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Staking rewards up to 15% APY
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Governance voting for protocol decisions
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Liquidity mining incentives
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
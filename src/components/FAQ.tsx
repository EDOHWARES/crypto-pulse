import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is CryptoPulse and how does it work?",
      answer: "CryptoPulse is a next-generation DeFi protocol that combines advanced yield farming, staking mechanisms, and cross-chain functionality. Our platform uses cutting-edge smart contracts to provide users with high yields while maintaining security and transparency through blockchain technology."
    },
    {
      question: "How can I participate in the token presale?",
      answer: "To participate in our presale, you'll need to connect your Web3 wallet (MetaMask, WalletConnect, etc.) and ensure you have ETH for the purchase and gas fees. Visit our presale page, enter the amount you wish to invest, and confirm the transaction. Minimum investment is 0.1 ETH."
    },
    {
      question: "What are the tokenomics and utility of CP tokens?",
      answer: "CP has a total supply of 1 billion tokens with deflationary mechanics. Token holders can stake for up to 15% APY, participate in governance voting, access premium features, and benefit from transaction fee discounts. 2% of each transaction is burned, creating scarcity over time."
    },
    {
      question: "Is the smart contract audited and secure?",
      answer: "Yes, our smart contracts have been thoroughly audited by leading security firms including CertiK and ConsenSys Diligence. We've implemented multiple security layers, multi-sig wallets, and time-locked functions to ensure maximum security for user funds."
    },
    {
      question: "What are the staking rewards and how do they work?",
      answer: "Staking rewards range from 8-15% APY depending on the lock-up period. Short-term staking (30 days) offers 8% APY, while long-term staking (365 days) provides up to 15% APY. Rewards are distributed daily and can be claimed or auto-compounded."
    },
    {
      question: "When will CP be listed on major exchanges?",
      answer: "We're in active discussions with several tier-1 exchanges. DEX listings will begin immediately after presale completion, with CEX listings planned for Q2 2024. We'll announce confirmed listings through our official channels."
    },
    {
      question: "How does the cross-chain bridge work?",
      answer: "Our cross-chain bridge allows seamless asset transfers between Ethereum, Binance Smart Chain, Polygon, and other major blockchains. The bridge uses advanced cryptographic proofs and validator networks to ensure secure and fast transfers with minimal fees."
    },
    {
      question: "What is the roadmap for future development?",
      answer: "Our roadmap includes mobile app launch (Q2 2024), NFT marketplace integration (Q3 2024), and expansion to additional blockchains. We're also developing enterprise solutions and exploring partnerships with traditional financial institutions."
    }
  ];

  return (
    <section id="faq" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-6">
            <span className="text-gradient">FAQ</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-space">
            Get answers to the most commonly asked questions about CryptoPulse and our DeFi ecosystem.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass border border-white/10 rounded-xl overflow-hidden hover-glow-primary transition-all duration-300"
              >
                <AccordionTrigger className="px-8 py-6 text-left hover:no-underline group">
                  <span className="text-lg font-orbitron font-semibold text-foreground group-hover:text-gradient transition-all duration-300">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6">
                  <div className="text-muted-foreground font-space leading-relaxed">
                    {faq.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact Support */}
          <div className="text-center mt-12">
            <div className="glass rounded-xl p-8 border border-primary/20">
              <h3 className="text-2xl font-orbitron font-bold text-gradient mb-4">
                Still have questions?
              </h3>
              <p className="text-muted-foreground font-space mb-6">
                Our team is here to help. Reach out to us for personalized support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:support@cryptopulse.io"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-space font-medium hover:bg-primary/90 transition-colors"
                >
                  Email Support
                </a>
                <a
                  href="https://discord.gg/cryptopulse"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground rounded-lg font-space font-medium hover:bg-accent/90 transition-colors"
                >
                  Join Discord
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
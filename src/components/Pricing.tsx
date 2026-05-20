import { motion } from 'motion/react';
import { Check, Heart } from 'lucide-react';
import { useState } from 'react';
import PaymentModal from './PaymentModal';

const tiers = [
  {
    name: "Essential",
    price: "From €399",
    description: "Perfect for small businesses just getting started online.",
    features: [
      "Mobile Friendly Design",
      "Up to 5 Pages",
      "Free SSL Certificate",
      "Contact Form & Google Maps",
      "One Year Free Hosting",
      "Basic SEO Setup"
    ],
    highlighted: false
  },
  {
    name: "Growth",
    price: "From €599",
    description: "The ideal package to increase visibility and attract more customers.",
    features: [
      "Everything in Essential, plus:",
      "Up to 10 Pages",
      "Keyword Research & XML Sitemap",
      "Google Analytics Setup",
      "Social Media Links"
    ],
    highlighted: true
  },
  {
    name: "Professional",
    price: "From €799",
    description: "Comprehensive package for established businesses that need more.",
    features: [
      "Everything in Growth, plus:",
      "Up to 15 Pages",
      "Custom Business Email",
      "Social Media & Sharing Integration",
      "Tap To Call Feature",
      "Priority Support"
    ],
    highlighted: false
  }
];

export default function Pricing() {
  const [selectedTier, setSelectedTier] = useState<{name: string, price: string} | null>(null);

  return (
    <section className="py-24 px-6 border-t border-white/10 relative overflow-hidden" id="pricing">
      {/* Background glow for the highlighted tier */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-8">
            Choose the package that best fits your business goals. No hidden fees, just high-quality web design.
          </p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium"
          >
            <Heart className="w-5 h-5 fill-emerald-400/20" />
            <span>10% of all profits are donated to local charities in Longford County.</span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl backdrop-blur-sm transition-transform hover:-translate-y-2 ${
                tier.highlighted 
                  ? 'bg-indigo-600/10 border border-indigo-500/50 shadow-2xl shadow-indigo-500/10' 
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-medium text-slate-300 mb-2">{tier.name}</h3>
                <div className="text-4xl font-bold text-white mb-4">{tier.price}</div>
                <p className="text-slate-400 text-sm h-10">{tier.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-slate-300">
                    <Check className={`w-5 h-5 shrink-0 ${tier.highlighted ? 'text-indigo-400' : 'text-slate-500'}`} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={(e) => { e.preventDefault(); setSelectedTier({ name: tier.name, price: tier.price }); }}
                className={`block w-full py-4 rounded-xl font-medium text-center transition-colors ${
                  tier.highlighted
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      
      <PaymentModal 
        isOpen={selectedTier !== null} 
        onClose={() => setSelectedTier(null)} 
        tierName={selectedTier?.name || ''} 
        price={selectedTier?.price || ''} 
      />
    </section>
  );
}

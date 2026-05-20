import { motion } from 'motion/react';
import { HeartHandshake, MapPin, Code2, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 px-6 border-t border-white/10" id="about">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="font-mono">Our Mission</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Web Design with a <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Meaningful Impact.
              </span>
            </h2>
            
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
              <p>
                As a freelance web developer based in the heart of Longford County, Ireland, I started <strong>Altruist Web Design</strong> with a simple but powerful idea: businesses need great websites, and our local community needs support.
              </p>
              <p>
                I specialize in crafting beautiful, high-performing websites that help businesses grow. But success means more to me than just writing clean code and delivering great designs. 
              </p>
              <p>
                That's why a percentage of every project's profit is donated directly to local charities and vital community services right here in Longford. When you work with Altruist Web Design, you're not just investing in your business's digital future—you're investing in the local community.
              </p>
            </div>
          </motion.div>

          {/* Visual/Card Side */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid gap-6"
          >
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/50 transition-colors">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
              <Code2 className="w-10 h-10 text-indigo-400 mb-6" />
              <h3 className="text-xl font-bold mb-3">Premium Digital Products</h3>
              <p className="text-slate-400">Delivering fast, secure, and modern websites tailored to represent your brand and convert visitors into loyal customers.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-red-500/50 transition-colors">
              <div className="absolute bottom-0 right-0 -mr-8 -mb-8 w-32 h-32 bg-red-500/20 rounded-full blur-3xl pointer-events-none" />
              <HeartHandshake className="w-10 h-10 text-red-400 mb-6" />
              <h3 className="text-xl font-bold mb-3">Community First</h3>
              <p className="text-slate-400">Committed to giving back. A portion of all proceeds directly supports charitable initiatives and those in need.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
              <div className="absolute top-1/2 right-0 -mr-8 -mt-8 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
              <MapPin className="w-10 h-10 text-emerald-400 mb-6" />
              <h3 className="text-xl font-bold mb-3">Proudly Local</h3>
              <p className="text-slate-400">Rooted in Longford County, Ireland, and dedicated to elevating local businesses alongside global clients.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

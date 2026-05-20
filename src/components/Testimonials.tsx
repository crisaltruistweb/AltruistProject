import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Working with them was a game-changer for our startup. They delivered a highly complex platform on time and exceeded our expectations in terms of performance and UI/UX.",
    author: "Sarah Jenkins",
    role: "CTO, TechNova",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    quote: "An exceptional developer who truly understands business needs. They didn't just write code; they helped us refine our product strategy and build something our users love.",
    author: "Marcus Chen",
    role: "Founder, GrowthStack",
    avatar: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    quote: "Reliable, communicative, and incredibly skilled. They integrated seamlessly with our internal team and brought an incredible level of expertise to our frontend architecture.",
    author: "Elena Rodriguez",
    role: "Engineering Manager, Innovate Corp",
    avatar: "https://i.pravatar.cc/150?u=elena"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-slate-900/50" id="testimonials">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Feedback</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Don't just take my word for it. Here's what some of my past clients 
            have to say about working together.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 relative flex flex-col"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5" />
              <p className="text-slate-300 leading-relaxed mb-8 flex-grow">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full border border-white/20"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.author}</h4>
                  <p className="text-sm text-slate-400 font-mono">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

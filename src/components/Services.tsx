import { motion } from 'motion/react';
import { 
  Search, 
  Smartphone, 
  Files, 
  LineChart, 
  Network, 
  Mail, 
  Share2, 
  Lock, 
  MapPin, 
  MessageSquare, 
  PhoneCall, 
  Server 
} from 'lucide-react';

const services = [
  {
    icon: <Search className="w-8 h-8 text-amber-400" />,
    title: "Keyword Research",
    description: "We research the best words for your website so customers can easily find you on search engines like Google."
  },
  {
    icon: <Smartphone className="w-8 h-8 text-blue-400" />,
    title: "Mobile Friendly",
    description: "Your website will look perfect and work smoothly on any device, from large desktop computers to small smartphones."
  },
  {
    icon: <Files className="w-8 h-8 text-emerald-400" />,
    title: "Multiple Pages",
    description: "We build up to 15 pages for your business website. We also include good quality stand-in images at no extra cost."
  },
  {
    icon: <LineChart className="w-8 h-8 text-indigo-400" />,
    title: "Google Analytics",
    description: "We connect your site to Google Analytics so you can see how many people visit, where they come from, and what they read."
  },
  {
    icon: <Network className="w-8 h-8 text-rose-400" />,
    title: "XML Sitemap",
    description: "We organize a special map of your website to help Google read and list your pages faster."
  },
  {
    icon: <Mail className="w-8 h-8 text-cyan-400" />,
    title: "Custom Email",
    description: "You get a professional email address that matches your website's name, for example, hello@yourbusiness.com."
  },
  {
    icon: <Share2 className="w-8 h-8 text-violet-400" />,
    title: "Social Media & Sharing",
    description: "We link your website directly to your active social media accounts and add simple sharing buttons, making it easy for customers to follow you and share your content."
  },
  {
    icon: <Lock className="w-8 h-8 text-teal-400" />,
    title: "Free SSL",
    description: "We keep your website safe with a free SSL certificate. It shows a secure lock icon, so visitors know their info is safe."
  },
  {
    icon: <MapPin className="w-8 h-8 text-red-400" />,
    title: "Google Maps",
    description: "We add an interactive map to your site. This helps local customers easily find their way to your store or office."
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-orange-400" />,
    title: "Contact Form",
    description: "We create an easy-to-use form on your website so people can send you messages and ask questions directly."
  },
  {
    icon: <PhoneCall className="w-8 h-8 text-green-400" />,
    title: "Tap To Call Feature",
    description: "People visiting on their mobile phones can ring your business instantly with just a single tap on the screen."
  },
  {
    icon: <Server className="w-8 h-8 text-slate-400" />,
    title: "One Year Free Hosting",
    description: "We provide you with fast and reliable website hosting for free for the first year, keeping your site online 24/7."
  }
];

export default function Services() {
  return (
    <section className="py-24 px-6 bg-slate-900/50" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Comprehensive Website Packages</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Everything your business needs to succeed online. From strategic SEO to secure hosting, 
            I provide end-to-end solutions that drive real results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors group flex flex-col"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-800/50 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm flex-grow">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

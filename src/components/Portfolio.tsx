import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for e-commerce platforms, built with React, Tailwind CSS, and Recharts. Real-time data visualization and inventory management.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    tags: ["React", "TypeScript", "Tailwind"],
    links: {
      live: "#",
      github: "#"
    }
  },
  {
    title: "AI Writing Assistant",
    description: "A SaaS application leveraging OpenAI's API to help writers generate ideas, structure articles, and overcome writer's block. Features a custom rich text editor.",
    image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&q=80&w=1000",
    tags: ["Next.js", "OpenAI", "Prisma"],
    links: {
      live: "#",
      github: "#"
    }
  },
  {
    title: "Pro Computer Ireland",
    description: "A custom built IT solutions and computer repair website for Pro Computer Ireland. Features include a service catalog, booking inquiries, and localized SEO optimization.",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=1000",
    tags: ["Web Design", "SEO", "Responsive"],
    links: {
      live: "https://www.procomputer.ie",
      github: "#"
    }
  }
];

export default function Portfolio() {
  return (
    <section className="py-24 px-6" id="portfolio">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work</h2>
            <p className="text-slate-400 max-w-xl">
              A selection of my recent projects. I've worked across various industries 
              building scalable, user-centric applications.
            </p>
          </div>
          <a href="#" className="text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-2">
            View All Projects
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col gap-8 md:gap-16 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
              } items-center`}
            >
              {/* Image Container */}
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl blur-xl group-hover:bg-indigo-500/30 transition-colors" />
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                <div className="p-6 bg-white/5 border border-white/10 rounded-xl mb-6 backdrop-blur-sm">
                  <p className="text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <ul className="flex flex-wrap gap-3 mb-8">
                  {project.tags.map(tag => (
                    <li key={tag} className="font-mono text-xs px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-6 text-slate-300">
                  <a href={project.links.github} className="hover:text-indigo-400 transition-colors flex items-center gap-2">
                    <Github className="w-5 h-5" />
                    <span>Source</span>
                  </a>
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
                    <ExternalLink className="w-5 h-5" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

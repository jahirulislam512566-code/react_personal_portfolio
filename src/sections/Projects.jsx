'use client';
import project_1 from '../assets/images/project_1.svg';
import project_2 from '../assets/images/project_2.svg';
import project_3 from '../assets/images/project_3.svg';
import project_4 from '../assets/images/project_4.svg';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: "News Portal (Laravel + React)",
    description: "A full-featured news website with categories, breaking news ticker, admin dashboard, and SEO optimization.",
    image: project_1,
    tech: ["Laravel", "React", "Tailwind CSS", "MySQL"],
    live: "#",
    github: "#",
  },
  {
    title: "E-Commerce Platform",
    description: "Modern e-commerce app with cart, checkout, product filters, and payment integration using Stripe.",
    image: project_2,
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    title: "Personal Portfolio",
    description: "Animated portfolio website with dark/light mode, smooth scrolling, and interactive project showcases.",
    image: project_3,
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    live: "#",
    github: "#",
  },
  {
    title: "Admin Dashboard",
    description: "Analytics dashboard with interactive charts, user management, and role-based authentication.",
    image: project_4,
    tech: ["Laravel", "Chart.js", "Tailwind CSS"],
    live: "#",
    github: "#",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 lg:py-32 relative bg-zinc-950 overflow-hidden">
      
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#14b8a620_0%,transparent_50%)]" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-4"
          >
            FEATURED WORK
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-4"
          >
            Selected <span className="text-teal-400">Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            Here are some of my recent works. Each project reflects my passion for clean code, beautiful UI, and real user impact.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-zinc-900/70 border border-white/10 rounded-3xl overflow-hidden hover:border-teal-500/30 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                  <div className="flex gap-3 w-full">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-medium py-3 rounded-2xl transition-all"
                    >
                      Live Demo
                      <ExternalLink size={18} />
                    </a>
                    
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white px-6 py-3 rounded-2xl transition-all"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-white group-hover:text-teal-400 transition-colors mb-3">
                  {project.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-4 py-1.5 rounded-full bg-zinc-800 border border-teal-500/20 text-teal-300 hover:border-teal-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-16">
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl border border-white/20 hover:border-teal-400 text-white font-medium transition-all"
          >
            View All Projects
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </div>
    </section>
  );
};
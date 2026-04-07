'use client';

import { motion } from 'framer-motion';
import { Code2, Rocket, Users, Lightbulb } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: "Clean & Scalable Code",
    description: "Writing maintainable, performant code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Lightning Fast Performance",
    description: "Optimized applications with exceptional load times and smooth interactions.",
  },
  {
    icon: Users,
    title: "User-Centered Design",
    description: "Crafting intuitive experiences that users love and businesses benefit from.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description: "Turning complex problems into elegant, creative digital solutions.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-28 lg:py-32 relative overflow-hidden bg-zinc-950">
      
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#14b8a630_0%,transparent_50%)]" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Top Content */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-20">
          
          {/* Left - Text */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium"
            >
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              WHO AM I
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold tracking-tighter leading-none text-white"
            >
              Building the future,{' '}
              <span className="font-serif italic font-normal text-teal-400">
                one pixel at a time.
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-lg text-zinc-400"
            >
              <p>
                I'm Jahirul, a passionate Frontend Developer from Bangladesh specializing 
                in React, Next.js, and Tailwind CSS. I love turning ideas into beautiful, 
                high-performance web experiences.
              </p>
              <p>
                With strong skills in both frontend and backend (Laravel), I build 
                complete digital solutions that are fast, responsive, and user-friendly.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              {[
                { number: "3+", label: "Years Experience" },
                { number: "25+", label: "Projects Delivered" },
                { number: "15+", label: "Happy Clients" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold text-teal-400">{stat.number}</div>
                  <div className="text-sm text-zinc-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 via-cyan-500/10 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] bg-[length:20px_20px]" />
              
              {/* Decorative elements */}
              <div className="absolute top-10 right-10 w-32 h-32 border border-teal-400/30 rounded-full" />
              <div className="absolute bottom-12 left-12 w-20 h-20 border border-cyan-400/30 rounded-full" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 glass px-6 py-4 rounded-2xl border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🇧🇩</div>
                <div>
                  <div className="font-semibold">Based in Bangladesh</div>
                  <div className="text-xs text-zinc-400">Open to remote &amp; freelance work</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        
       
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={idx}
                className="glass p-6 rounded-2xl hover:scale-105 transition-all duration-300 border border-white/10"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
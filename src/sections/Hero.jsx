'use client';

import { motion } from 'framer-motion';
import profile from '../assets/images/profile.png';
import {
  Download,
  Github,
  Linkedin,
  Facebook,
  Mail,
} from 'lucide-react';

export const Hero = () => {
  const skills = [
    'React',
    'Next.js',
    'Tailwind CSS',
    'TypeScript',
    'Framer Motion',
    'REST API',
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-zinc-950 via-black to-zinc-950 text-white pt-20 pb-16">
      
    <div className="container mx-auto">
        {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
        
        {/* Floating glowing orbs */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-teal-500/10 blur-3xl"
            style={{
              width: 300 + i * 80,
              height: 300 + i * 80,
              left: `${15 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              delay: i * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* LEFT - Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm font-medium text-teal-400"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500" />
              </span>
              Available for Freelance Projects • React & Next.js Specialist
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tighter leading-none"
            >
              Crafting{' '}
              <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                pixel-perfect
              </span>{' '}
              web experiences
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-zinc-400 max-w-lg mx-auto lg:mx-0"
            >
              I design and build fast, beautiful, and scalable web applications 
              that help businesses stand out and convert better.
            </motion.p>

            {/* Skills Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-5 py-2 text-sm rounded-full bg-zinc-900 border border-teal-500/30 text-teal-300 hover:border-teal-400 transition-all duration-300"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 font-semibold text-lg flex items-center justify-center gap-3 shadow-xl shadow-teal-500/30 hover:shadow-2xl transition-all"
              >
                Let's Work Together
                <span className="group-hover:rotate-12 transition-transform">→</span>
              </motion.button>

              <motion.a
                href="/cv.pdf"
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-2xl border border-zinc-700 bg-zinc-900/80 backdrop-blur-md hover:bg-white/5 flex items-center justify-center gap-3 font-medium transition-all"
              >
                <Download size={20} />
                Download CV
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-5 justify-center lg:justify-start pt-6"
            >
              {[Github, Linkedin, Facebook, Mail].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 8 }}
                  className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 transition-all duration-300"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex justify-center lg:justify-end relative"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <motion.div
                className="absolute -inset-8 bg-gradient-to-br from-teal-400/20 to-cyan-400/10 rounded-[4rem] blur-3xl"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              <div className="relative z-10">
                <img
                  src={profile}
                  alt="Jahirul Islam - Frontend Developer"
                  className="w-[420px] h-auto rounded-3xl border border-white/10 shadow-2xl object-cover"
                  loading="eager"
                />

                {/* Subtle shine overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-zinc-500"
      >
        <span>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ↓
        </motion.div>
      </motion.div>
    </div>
    </section>
  );
};
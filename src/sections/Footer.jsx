'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Facebook, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-white/10 pt-16 pb-10 relative">
      <div className="container mx-auto px-6">
        
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          
          {/* Left - Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tighter">Jahirul</span>
              <span className="text-teal-400 text-3xl">.</span>
            </div>
            
            <p className="text-zinc-400 max-w-xs">
              Frontend Developer crafting beautiful, fast, and user-friendly web experiences.
            </p>

            <div className="flex gap-4 pt-2">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="p-3 rounded-2xl bg-zinc-900 border border-white/10 hover:border-teal-500/50 transition-all"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="p-3 rounded-2xl bg-zinc-900 border border-white/10 hover:border-teal-500/50 transition-all"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2 }}
                className="p-3 rounded-2xl bg-zinc-900 border border-white/10 hover:border-teal-500/50 transition-all"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="mailto:your@email.com"
                whileHover={{ scale: 1.2 }}
                className="p-3 rounded-2xl bg-zinc-900 border border-white/10 hover:border-teal-500/50 transition-all"
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </div>

          {/* Middle - Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-6">Quick Links</h4>
            <div className="grid grid-cols-2 gap-y-3 text-sm">
              {[
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Experience", href: "#experience" },
                { label: "Testimonials", href: "#testimonials" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-zinc-400 hover:text-teal-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right - Availability */}
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-white mb-3">Currently Available</h4>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full text-teal-400 text-sm">
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                Open for Freelance & Full-time Opportunities
              </div>
            </div>

            <div>
              <p className="text-sm text-zinc-400">
                Based in <span className="text-white">Meghna, Cumilla, Bangladesh</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          
          <div className="flex items-center gap-1">
            © {currentYear} Jahirul Islam. All rights reserved.
          </div>

          <div className="flex items-center gap-1">
            Made with 
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart size={16} className="text-red-500 inline" />
            </motion.span>
            {' '}using React + Tailwind + Framer Motion
          </div>

         
        </div>
      </div>
    </footer>
  );
};
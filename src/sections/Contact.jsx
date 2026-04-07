'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Facebook } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 relative bg-gray-900 overflow-hidden">
      
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(at_bottom_right,#14b8a620_0%,transparent_60%)]" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-4"
          >
            LET'S TALK
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-4"
          >
            Let’s Work <span className="text-teal-400">Together</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            I'm currently available for freelance projects, full-time opportunities, 
            and interesting collaborations.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          
          {/* LEFT - Contact Info */}
          <div className="lg:col-span-2 space-y-10">
            
            <div>
              <h3 className="text-3xl font-semibold text-white mb-6">
                Get in touch
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Whether you have a project in mind or just want to say hi, 
                I'm always happy to connect. Let's create something great together.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-5">
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20">
                  <Mail className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Email</p>
                  <a href="mailto:jahirulislam512566@gmail.com" className="text-zinc-300 hover:text-teal-400 transition-colors">
                   jahirulislam512566@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20">
                  <Phone className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Phone / WhatsApp</p>
                  <a href="tel:+8801616547245" className="text-zinc-300 hover:text-teal-400 transition-colors">
                    +880 1616547245
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20">
                  <MapPin className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Location</p>
                  <p className="text-zinc-300">Meghna, Cumilla, Bangladesh</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-zinc-500 mb-4">Follow me</p>
              <div className="flex gap-4">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  className="p-4 rounded-2xl bg-zinc-900 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 transition-all"
                >
                  <Github size={22} />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  className="p-4 rounded-2xl bg-zinc-900 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 transition-all"
                >
                  <Linkedin size={22} />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  className="p-4 rounded-2xl bg-zinc-900 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 transition-all"
                >
                  <Facebook size={22} />
                </motion.a>
              </div>
            </div>
          </div>

          {/* RIGHT - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glass p-8 lg:p-10 rounded-3xl border border-white/10">
              <form className="space-y-6">
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm text-zinc-400 block mb-2">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-zinc-900 border border-white/10 rounded-2xl focus:outline-none focus:border-teal-500 transition-colors placeholder:text-zinc-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400 block mb-2">Email Address</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full px-5 py-4 bg-zinc-900 border border-white/10 rounded-2xl focus:outline-none focus:border-teal-500 transition-colors placeholder:text-zinc-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-zinc-400 block mb-2">Message</label>
                  <textarea
                    rows="6"
                    placeholder="Tell me about your project..."
                    className="w-full px-5 py-4 bg-zinc-900 border border-white/10 rounded-3xl focus:outline-none focus:border-teal-500 transition-colors resize-y min-h-[140px] placeholder:text-zinc-500"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-teal-500/30 transition-all"
                >
                  Send Message
                  <Send size={20} />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
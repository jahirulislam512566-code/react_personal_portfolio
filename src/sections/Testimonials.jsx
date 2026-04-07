'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import clint_1 from '../assets/images/clients/client_1.jpg';
import clint_2 from '../assets/images/clients/client_2.jpg';
import clint_3 from '../assets/images/clients/client_3.jpg';
const testimonials = [
  {
    name: "John Smith",
    role: "CEO, TechCorp",
    image: clint_1,
    feedback: "Working with Jahirul was an amazing experience. The project was delivered on time with exceptional quality and attention to detail.",
    rating: 5,
  },
  {
    name: "Sarah Khan",
    role: "Founder, StartupX",
    image: clint_2,
    feedback: "Highly professional and skilled developer. The UI/UX exceeded our expectations and helped us significantly increase user engagement.",
    rating: 5,
  },
  {
    name: "David Lee",
    role: "Product Manager, InnovateLab",
    image: clint_3,
    feedback: "Great communication, clean code, and outstanding technical expertise. Would definitely hire again for future projects.",
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 lg:py-32 relative bg-zinc-950 overflow-hidden">
      
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(at_center,#14b8a615_0%,transparent_70%)]" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-4"
          >
            <Quote className="w-4 h-4" />
            CLIENT VOICES
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-4"
          >
            What Clients <span className="text-teal-400">Say</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            Real feedback from people I've had the pleasure to work with.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-teal-500/30 group transition-all duration-300 flex flex-col h-full"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-teal-500/40 mb-6" />

              {/* Feedback */}
              <p className="text-zinc-300 text-[17px] leading-relaxed flex-1 mb-8">
                “{item.feedback}”
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-white/10"
                />
                <div>
                  <h4 className="font-semibold text-white group-hover:text-teal-400 transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-sm text-zinc-400">{item.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={`${
                      i < item.rating 
                        ? "text-yellow-400 fill-yellow-400" 
                        : "text-zinc-700"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16 text-zinc-500 text-sm"
        >
          Trusted by founders, startups, and growing businesses
        </motion.div>
      </div>
    </section>
  );
};
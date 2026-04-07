'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: "Frontend Developer",
    company: "Tech Solutions Ltd.",
    duration: "2024 - Present",
    location: "Dhaka, Bangladesh",
    description: [
      "Developed responsive web applications using React and Tailwind CSS.",
      "Improved performance by optimizing components and implementing lazy loading.",
      "Collaborated with backend team to integrate REST APIs seamlessly.",
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
  },
  {
    role: "Full Stack Developer",
    company: "Freelance",
    duration: "2023 - 2024",
    location: "Remote",
    description: [
      "Built complete full-stack applications using Laravel and React.",
      "Designed and implemented RESTful APIs with secure authentication.",
      "Delivered multiple client projects with modern UI/UX and high performance.",
    ],
    tech: ["Laravel", "React", "MySQL", "Tailwind CSS"],
  },
  {
    role: "Junior Developer",
    company: "Startup Hub",
    duration: "2022 - 2023",
    location: "Chittagong, Bangladesh",
    description: [
      "Assisted in developing admin dashboards and content management systems.",
      "Refactored legacy code and improved UI components for better UX.",
      "Worked closely with designers to implement pixel-perfect interfaces.",
    ],
    tech: ["PHP", "Bootstrap", "JavaScript", "jQuery"],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-20 lg:py-32 relative bg-zinc-950 overflow-hidden">
      
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(at_bottom_left,#14b8a620_0%,transparent_60%)]" />

      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-4"
          >
            <Briefcase className="w-4 h-4" />
            JOURNEY SO FAR
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-4"
          >
            Professional <span className="text-teal-400">Experience</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto px-4"
          >
            From junior roles to delivering real client impact — here's how I've grown as a developer.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto px-2">
          
          {/* Vertical Line - Hidden on mobile, visible on larger screens */}
          <div className="hidden sm:block absolute left-8 top-6 bottom-6 w-px bg-gradient-to-b from-teal-500/30 via-white/10 to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-12 lg:mb-16 last:mb-0"
            >
              {/* Timeline Dot - Adjusted for mobile */}
              <div className="hidden sm:block absolute left-6 w-5 h-5 bg-zinc-950 border-4 border-teal-400 rounded-full z-10" />

              {/* Experience Card */}
              <div className="sm:ml-20 glass p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-teal-500/30 transition-all duration-300 group">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-teal-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-teal-400 font-medium mt-1">{exp.company}</p>
                  </div>

                  {/* Date & Location - Stacked on mobile */}
                  <div className="flex flex-col sm:items-end text-sm text-zinc-400 gap-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-3 text-zinc-400 mb-7 text-[15px] leading-relaxed">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-teal-500 mt-1.5 text-lg leading-none">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 sm:px-4 py-1.5 rounded-full bg-zinc-900 border border-teal-500/20 text-teal-300 hover:border-teal-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
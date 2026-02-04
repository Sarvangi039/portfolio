import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

const experiences = [
  {
    title: 'Mobile App Development Intern',
    company: 'Imbuesoft Company',
    location: 'Offline',
    duration: '1 Month',
    period: '2025',
    description: 'Worked on developing mobile applications using Flutter framework. Gained hands-on experience in building real-world applications with proper architecture and best practices.',
    achievements: [
      'Developed mobile applications using Flutter',
      'Implemented multiple UI screens following Material Design principles',
      'Debugged, tested, and optimized app performance across different Android devices',
      'Learned best practices for mobile app architecture',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Github'],
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Work <span className="gradient-text-static">Experience</span>
          </h2>
          <p className="section-subheading">
            My professional journey in the tech industry
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent transform md:-translate-x-1/2" />
              
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-accent rounded-full transform -translate-x-1/2 md:-translate-x-1/2 shadow-lg shadow-accent/50" />

              <div className="pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-8">
                {/* Date column */}
                <div className="hidden md:flex md:justify-end md:pr-12 pt-6">
                  <div className="text-right">
                    <span className="inline-flex items-center gap-2 text-accent font-semibold">
                      <Calendar size={16} />
                      {exp.period}
                    </span>
                    <p className="text-muted-foreground text-sm mt-1">{exp.duration}</p>
                  </div>
                </div>

                {/* Content column */}
                <div className="md:pl-12">
                  <div className="glass-card p-6 md:p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
                        <Briefcase size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl">{exp.title}</h3>
                        <p className="text-accent font-medium">{exp.company}</p>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                          <MapPin size={14} />
                          {exp.location}
                          <span className="md:hidden">• {exp.duration}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6">{exp.description}</p>

                    <div className="space-y-3 mb-6">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle size={16} className="text-accent mt-1 shrink-0" />
                          <span className="text-sm text-muted-foreground">{achievement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

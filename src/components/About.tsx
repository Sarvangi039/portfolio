import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const educationJourney = [
  {
    period: 'January 2026 – Present',
    degree: 'B.Tech in Computer Engineering',
    institution: 'Charusat University',
  },
  {
    period: 'March 2023',
    degree: '12th Standard',
    institution: 'Shakti School',
  },
  {
    period: 'March 2021',
    degree: '10th Standard',
    institution: 'Shakti School',
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            About <span className="gradient-text-static">Me</span>
          </h2>
          <p className="section-subheading">
            Get to know me better
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left column - About text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div 
              className="glass-card p-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 }}
                >
                  I'm <motion.span 
                    className="text-foreground font-semibold"
                    animate={{ 
                      backgroundPosition: ["0%", "100%", "0%"],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    Sarvangi Zalavadia
                  </motion.span>, 
                  a passionate Computer Engineering professional focused on building intelligent, user-centric digital solutions using modern technologies.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                >
                  My journey in tech revolves around two core areas: <motion.span 
                    className="text-accent font-medium"
                    whileHover={{ scale: 1.05, display: "inline-block" }}
                  >
                    Mobile App Development
                  </motion.span> using Flutter and <motion.span 
                    className="text-primary font-medium"
                    whileHover={{ scale: 1.05, display: "inline-block" }}
                  >
                    Machine Learning
                  </motion.span> with Python. I enjoy combining clean, intuitive mobile experiences with data-driven intelligence to create applications that are both impactful and practical.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 }}
                >
                  From designing responsive Flutter applications to developing and integrating machine learning models into real-world systems, I focus on delivering efficient, scalable, and high-quality solutions. I continuously explore emerging technologies, contribute to projects, and refine my skills to stay aligned with industry trends.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 }}
                >
                  I thrive on learning, collaboration, and innovation, and I'm always eager to take on new challenges that push the boundaries of what technology can achieve.
                </motion.p>
              </div>
              
              <motion.div 
                className="mt-6 flex flex-wrap gap-3"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
              >
                {['Leadership', 'Management', 'Adaptability', 'Hardworking'].map((trait, index) => (
                  <motion.span
                    key={trait}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{ delay: 0.9 + index * 0.1, type: "spring", stiffness: 200 }}
                    whileHover={{ 
                      scale: 1.1, 
                      y: -3
                    }}
                    className="px-4 py-2 rounded-full bg-secondary text-sm font-medium cursor-default"
                  >
                    {trait}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right column - Education Journey */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.div 
              className="glass-card p-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <GraduationCap size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-display font-bold gradient-text-static">
                  Education Journey
                </h3>
              </div>

              <div className="space-y-6">
                {educationJourney.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="relative pl-8 pb-6 border-l-2 border-primary/30 last:border-l-0 last:pb-0"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background" />
                    <div className="flex items-start gap-3 mb-2">
                      <Calendar size={18} className="text-accent mt-1 flex-shrink-0" />
                      <span className="text-sm font-semibold text-accent">{edu.period}</span>
                    </div>
                    <h4 className="font-display font-semibold text-lg mb-1">{edu.degree}</h4>
                    <p className="text-muted-foreground">{edu.institution}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

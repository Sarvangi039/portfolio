import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Smartphone, Brain, Wallet, GraduationCap } from 'lucide-react';

const projects = [
  {
    title: 'Servixo',
    description: 'A Flutter-based home service application that connects users with trusted local service providers, streamlining service discovery, booking, appointment tracking, real-time updates, and provider reviews.',
    icon: Smartphone,
    tech: ['Flutter', 'Dart', 'Firebase', 'Provider'],
    gradient: 'from-violet-500 to-purple-600',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarvangi039/Servixo',
  },
  {
    title: 'SMS Spam Detection',
    description: 'Machine Learning project that classifies SMS messages as spam or legitimate using NLP techniques. Achieved high accuracy with various ML algorithms.',
    icon: Brain,
    tech: ['Python', 'Scikit-learn', 'NLP', 'Streamlit'],
    gradient: 'from-cyan-500 to-blue-600',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarvangi039/sms_spam_detection',
  },
  {
    title: 'Infonest',
    description: 'Mobile application for managing student-department interactions. Includes features like academic support tools, announcements, and resource sharing.',
    icon: GraduationCap,
    tech: ['Flutter', 'Firebase', 'Cloud Functions'],
    gradient: 'from-emerald-500 to-teal-600',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarvangi039/department_student',
  },
  {
    title: 'UrWay',
    description: 'An AI-powered personalized growth platform leveraging Graph Neural Networks (GNNs) and Agentic AI to generate dynamic career and academic roadmaps. Predicts user success probabilities based on behavioral habits and clusters similar profiles to offer tailored, data-driven mentorship paths.',
    icon: Brain,
    tech: ['Python', 'Graph Neural Networks (GNN)', 'GenAI'],
    gradient: 'from-orange-500 to-red-600',
    liveUrl: '#',
    githubUrl: '#',
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Featured <span className="gradient-text-static">Projects</span>
          </h2>
          <p className="section-subheading">
            Some of my recent work that I'm proud of
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="project-card group"
            >
              {/* Project header with gradient */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} p-6 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <project.icon size={28} className="text-white" />
                    </div>
                    <div className="flex gap-2">
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github size={18} className="text-white" />
                      </motion.a>
                      <motion.a
                        href={project.liveUrl}
                        target={project.liveUrl !== '#' ? '_blank' : undefined}
                        rel={project.liveUrl !== '#' ? 'noopener noreferrer' : undefined}
                        whileHover={{ scale: 1.1 }}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                        aria-label={`View ${project.title} live demo`}
                      >
                        <ExternalLink size={18} className="text-white" />
                      </motion.a>
                    </div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full" />
              </div>

              {/* Project content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-muted-foreground"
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

export default Projects;

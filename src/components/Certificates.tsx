import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Award, Trophy, FileCheck, Star, Eye, Download, X } from 'lucide-react';

const certificates = [
    {
    title: 'Intro to Deep Learning (Kaggle)',
    issuer: 'Kaggle',
    grade: 'Course Completed',
    icon: Trophy,
    color: 'from-green-500 to-blue-600',
    description: 'Completed the Intro to Deep Learning course on Kaggle, covering fundamental concepts and techniques in deep learning.',
    pdf: '/certificates/Intro to Deep Learning(Kaggle).pdf',
    img: null,
},

  {
    title: 'NPTEL DSA with Java',
    issuer: 'NPTEL (IIT Kharagpur)',
    grade: 'Elite - 76%',
    icon: Award,
    color: 'from-amber-500 to-orange-600',
    description: 'Completed Data Structures and Algorithms course with Java programming language.',
    // Actual PDF file provided: public/certificates/nptl certificate.pdf
    pdf: '/certificates/nptl certificate.pdf',
    img: null,
  },
  {
    title: 'Project Initiation',
    issuer: 'Google (Coursera)',
    grade: 'Course Completed',
    icon: Trophy,
    color: 'from-blue-500 to-indigo-600',
    description: 'Learned project initiation fundamentals including goal definition, stakeholder identification, and scope planning.',
    pdf: '/certificates/Project Initiation.pdf',
    img: null,
  },
  {
    title: 'Internship Certificate',
    issuer: 'Mobile App Development',
    grade: 'Completed',
    icon: FileCheck,
    color: 'from-blue-500 to-indigo-600',
    description: 'Successfully completed 1-month internship in Mobile App Development.',
    pdf: '/certificates/internship_certificate.pdf',
    img: null,
  },
  {
    title: 'Foundations of Project Management',
    issuer: 'Google (Coursera)',
    grade: 'Course Completed',
    icon: Trophy,
    color: 'from-indigo-500 to-purple-600',
    description: 'Learned core project management concepts including project lifecycles, roles, methodologies, and effective team collaboration.',
    pdf: '/certificates/foundation of project management.pdf',
    img: null,
  },
 
  {
    title: 'Machine Learning with Python',
    issuer: 'IBM (Coursera)',
    grade: 'Course Completed',
    icon: Trophy,
    color: 'from-cyan-500 to-teal-600',
    description: 'Completed hands-on training in machine learning using Python, covering data analysis, supervised and unsupervised learning, and model evaluation techniques.',
    pdf: '/certificates/Machine Learning with Python.pdf',
    img: null,
  },
  {
    title: 'Quantitative Research Job Simulation',
    issuer: 'Forage',
    grade: 'Certificate of Completion',
    icon: Trophy,
    color: 'from-orange-500 to-amber-600',
    description: 'Completed practical quantitative research tasks including price data analysis, commodity storage pricing, credit risk analysis, and FICO score bucketing.',
    pdf: '/certificates/Quantitative Research Job Simulation.pdf',
    img: null,
  },
];

const Certificates = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openCert, setOpenCert] = useState<any | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenCert(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (openCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [openCert]);

  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Certificates & <span className="gradient-text-static">Achievements</span>
          </h2>
          <p className="section-subheading">
            Recognition of my learning and accomplishments
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => (
            <div key={cert.title} className="group">
              <motion.div
                role="button"
                tabIndex={0}
                onClick={() => setOpenCert(cert)}
                onKeyDown={(e) => { if (e.key === 'Enter') setOpenCert(cert) }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-card p-6 group cursor-pointer relative overflow-hidden h-full flex flex-col"
                style={{ minHeight: '420px' }}
              >
                {/* Top-aligned preview (larger) */}
                <div className="relative z-10 mb-4 overflow-hidden rounded flex-shrink-0">
                  {cert.img ? (
                    <img
                      src={cert.img}
                      alt={`${cert.title} preview`}
                      className="w-full h-32 object-cover"
                    />
                  ) : (
                    <div className={`w-full h-32 flex items-center justify-center bg-gradient-to-br ${cert.color} rounded text-white`}> 
                      <span className="font-semibold text-center px-2 text-sm leading-tight line-clamp-2">{cert.title}</span>
                    </div>
                  )}
                </div>

                <div className={`relative z-10 w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform flex-shrink-0`}>
                  <cert.icon size={24} className="text-white" />
                </div>
                
                <h3 className="relative z-10 font-display font-bold text-base mb-1 group-hover:text-accent transition-colors line-clamp-2 flex-shrink-0">
                  {cert.title}
                </h3>
                
                <p className="relative z-10 text-accent text-xs font-medium mb-2 flex-shrink-0">{cert.grade}</p>
                
                <p className="relative z-10 text-muted-foreground text-xs mb-4 line-clamp-3 flex-grow">
                  {cert.description}
                </p>
                
                <div className="relative z-10 flex flex-col gap-3 mt-auto">
                  <span className="text-xs text-muted-foreground line-clamp-1">{cert.issuer}</span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <motion.button
                      onClick={(e) => { e.stopPropagation(); setOpenCert(cert); }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-primary to-accent text-white text-xs font-medium hover:shadow-lg hover:shadow-primary/30 transition-all flex-1"
                    >
                      <Eye size={14} />
                      View
                    </motion.button>

                    <motion.a
                      href={cert.pdf}
                      download
                      onClick={(e) => e.stopPropagation()}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/50 text-primary text-xs font-medium hover:bg-primary/10 transition-all flex-1"
                    >
                      <Download size={14} />
                      Download
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Modal / Lightbox */}
        {openCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${openCert.title} certificate`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-2 md:p-4"
            onClick={() => setOpenCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl max-h-[98vh] overflow-hidden flex flex-col bg-background rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header - Only Close Button */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex-1">
                  <h4 className="font-display font-bold text-lg md:text-xl">{openCert.title}</h4>
                  <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{openCert.issuer}</p>
                </div>
                <motion.button
                  onClick={() => setOpenCert(null)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors flex-shrink-0"
                  aria-label="Close"
                >
                  <X size={20} className="text-foreground" />
                </motion.button>
              </div>

              {/* PDF Viewer - Centered and Aligned */}
              <div className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 md:p-6">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-full h-full min-h-[75vh] max-h-[85vh] flex items-center justify-center">
                    <iframe
                      src={`${encodeURI(openCert.pdf)}#toolbar=0&navpanes=0&scrollbar=0&zoom=page-fit&view=FitH`}
                      title={openCert.title}
                      className="w-full h-full rounded-lg shadow-2xl"
                      style={{
                        border: 'none',
                        display: 'block',
                        minHeight: '75vh',
                        maxHeight: '85vh',
                        backgroundColor: '#ffffff'
                      }}
                      allow="fullscreen"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Certificates;

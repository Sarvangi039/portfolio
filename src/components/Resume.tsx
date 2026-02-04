import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FileText, Download, Eye, X } from 'lucide-react';

const Resume = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShowResume(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (showResume) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
  }, [showResume]);

  return (
    <section id="resume" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto px-4 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            My <span className="gradient-text-static">Resume</span>
          </h2>
          <p className="section-subheading">
            Download or view my professional resume
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12 relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 text-center">
              {/* Resume icon */}
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                  y: [0, -5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{ 
                  scale: 1.15,
                  rotate: 360,
                  transition: { duration: 0.6 }
                }}
                className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30"
              >
                <motion.div
                  animate={{ 
                    rotate: [0, -5, 5, 0],
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <FileText size={48} className="text-white" />
                </motion.div>
              </motion.div>

              <h3 className="font-display font-bold text-2xl mb-2">Sarvangi Zalavadia</h3>
              <p className="text-accent mb-2">Computer Engineering Student</p>
              <p className="text-muted-foreground mb-8">Mobile App Developer | ML Enthusiast</p>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  type="button"
                  onClick={() => setShowResume(true)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                  whileHover={{ 
                    scale: 1.05,
                    x: 5
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="glow-button inline-flex items-center justify-center gap-2"
                >
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Eye size={18} />
                  </motion.div>
                  View Resume
                </motion.button>
                <motion.a
                  href="/resume.pdf"
                  download="Sarvangi_Zalavadia_Resume.pdf"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  whileHover={{ 
                    scale: 1.05,
                    x: -5
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="outline-glow-button inline-flex items-center justify-center gap-2"
                >
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Download size={18} />
                  </motion.div>
                  Download Resume
                </motion.a>
              </div>

              {/* Resume Modal */}
              {showResume && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Resume"
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-2 md:p-4"
                  onClick={() => setShowResume(false)}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative w-full max-w-4xl max-h-[90vh] m-2 md:m-6 overflow-hidden flex flex-col bg-background rounded-2xl shadow-2xl border border-white/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Header - Only Close Button */}
                    <div className="flex items-center justify-between p-4 border-b border-white/10">
                      <div className="flex-1">
                        <h4 className="font-display font-bold text-lg md:text-xl">Resume</h4>
                        <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Sarvangi Zalavadia</p>
                      </div>
                      <motion.button
                        onClick={() => setShowResume(false)}
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors flex-shrink-0"
                        aria-label="Close"
                        title="Close (ESC)"
                      >
                        <X size={20} className="text-foreground" />
                      </motion.button>
                    </div>

                    {/* PDF Viewer - Centered and Aligned */}
                    <div className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 md:p-6">
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-full h-full min-h-[70vh] max-h-[82vh] flex items-center justify-center">
                          <iframe
                            src={`${encodeURI('/resume.pdf')}#toolbar=0&navpanes=0&scrollbar=0&zoom=page-fit&view=FitH`}
                            title="Resume"
                            className="w-full h-full rounded-lg shadow-2xl"
                            style={{
                              border: 'none',
                              display: 'block',
                              minHeight: '70vh',
                              maxHeight: '82vh',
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;

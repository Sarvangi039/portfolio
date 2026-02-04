import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sarvangi039/', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/Sarvangi039', label: 'GitHub' },
  { icon: Mail, href: 'mailto:sarvangi039@gmail.com', label: 'Email' },
];

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-2xl font-display font-bold gradient-text-static">
              SZ
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              © 2026 Sarvangi Zalavadia. All rights reserved.
            </p>
          </div>

          {/* Portfolio Tagline */}
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-1">Mobile App Developer & ML Enthusiast</p>
            <p className="text-xs">Building innovative solutions with Flutter & Python</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

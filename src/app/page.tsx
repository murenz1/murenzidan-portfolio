"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const skills = {
  "Programming Languages": ["HTML", "CSS", "JavaScript", "SQL"],
  "Frameworks & Libraries": ["React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS"],
  "Databases": ["MySQL", "Firebase"],
  "Tools & Platforms": ["Git", "GitHub", "Vercel", "REST APIs", "Responsive Web Design"],
};

const projects = [
  {
    title: "Globomart",
    description: "Full-stack e-commerce platform built with React, Next.js, Node.js, Express.js, MySQL, and Firebase.",
    link: "https://globomart.rw",
  },
  {
    title: "Vitrus Rwanda",
    description: "Founder. Virtual tour platform helping businesses showcase properties and commercial spaces through immersive digital experiences.",
    link: "https://vitrus.rw",
  },
  {
    title: "Mathare Kids",
    description: "Responsive client website focused on usability, performance, and modern web design.",
    link: "https://matharekids.com",
  },
];

const experience = [
  {
    title: "Freelance Web Developer",
    period: "2025 – Present",
    description: "Designed and developed client websites and web applications, customized solutions to business requirements, maintained and deployed production sites, worked directly with clients end-to-end.",
  },
  {
    title: "Founder — Vitrus Rwanda",
    period: "Present",
    description: "Founded and lead development, built and manage the web platform, deliver digital solutions through virtual tours and modern web technology.",
  },
];

const certifications = [
  {
    name: "High School Certificate — Glory Academy",
    file: "certificate-high-school.jpeg",
  },
  {
    name: "Freelancer Academy Certificate — ALX Rwanda",
    file: "certificate-freelancer-academy.jpeg" ,
  },
  {
    name: "Advanced Artificial Intelligence with Python — MindLuster",
    file: "certificate-ai-python.pdf",
  },
  {
    name: "Communication Skills — MindLuster",
    file: "certificate-communication.pdf",
  },
  {
    name: "Phase 1, CON VALORES Incubation Program — Incubadora Con Valores",
    file: "certificate-con-valores.pdf",
  },
];

const languages = ["English", "Kinyarwanda"];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="min-h-screen bg-background subtle-pattern relative overflow-hidden">
      {/* Decorative Background Shapes */}
      <div className="decorative-shape bg-primary w-96 h-96 -top-48 -right-48 fixed" />
      <div className="decorative-shape bg-secondary w-80 h-80 top-1/4 -left-40 fixed" />
      <div className="decorative-shape bg-primary w-64 h-64 bottom-1/4 -right-32 fixed" />
      
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#" className="text-primary font-semibold text-lg">
              MD
            </a>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-secondary-text hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-secondary-text"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block py-2 text-sm text-secondary-text hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            MURENZI DAN
          </motion.h1>
          
          <motion.p
            className="text-2xl sm:text-3xl text-secondary mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Software Developer
          </motion.p>
          
          <motion.p
            className="text-secondary-text mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Kigali, Rwanda
          </motion.p>
          
          <motion.p
            className="text-lg text-secondary-text max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Software Development graduate with practical experience designing and deploying full-stack web applications. Experienced in building responsive websites, e-commerce platforms, and business solutions using React, Next.js, Node.js, Express.js, MySQL, and Firebase.
          </motion.p>
          
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <a href="tel:+250786493820" className="flex items-center gap-2 text-secondary-text hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +250 786 493 820
            </a>
            <a href="mailto:murenzidan1@gmail.com" className="flex items-center gap-2 text-secondary-text hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              murenzidan1@gmail.com
            </a>
            <a href="https://github.com/murenz1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-secondary-text hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/murenzidan/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-secondary-text hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </motion.div>
          
          <motion.a
            href="/Murenzi_Dan_CV.pdf"
            className="inline-block bg-primary text-white px-6 py-3 rounded hover:bg-secondary transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Download CV
          </motion.a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 light-bg-gradient">
        <motion.div
          className="max-w-4xl mx-auto"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">About</h2>
          <div className="w-16 h-0.5 bg-primary mb-6"></div>
          <p className="text-lg text-secondary-text leading-relaxed">
            Software Development graduate with practical experience designing and deploying full-stack web applications. Experienced in building responsive websites, e-commerce platforms, and business solutions using React, Next.js, Node.js, Express.js, MySQL, and Firebase. Founder of Vitrus Rwanda, passionate about developing software that solves real-world problems.
          </p>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Technical Skills</h2>
          <div className="w-16 h-0.5 bg-primary mb-8"></div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-semibold text-primary mb-3">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-light-bg text-secondary-text text-sm rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 light-bg-gradient">
        <motion.div
          className="max-w-4xl mx-auto"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Featured Projects</h2>
          <div className="w-16 h-0.5 bg-primary mb-8"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="bg-white p-6 rounded shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <h3 className="font-semibold text-primary mb-2">{project.title}</h3>
                <p className="text-secondary-text text-sm mb-4">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-primary text-sm font-medium transition-colors"
                >
                  View Project →
                </a>
              </motion.div>
            ))}
          </div>
          
          <p className="mt-6 text-secondary-text text-sm">
            Additional projects and personal apps built with React, Next.js, Node.js, Express.js, MySQL, Firebase, and Vercel.
          </p>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Experience</h2>
          <div className="w-16 h-0.5 bg-primary mb-8"></div>
          
          <div className="space-y-8">
            {experience.map((item, index) => (
              <motion.div
                key={item.title}
                className="border-l-2 border-primary pl-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <h3 className="font-semibold text-primary">{item.title}</h3>
                <p className="text-secondary text-sm mb-2">{item.period}</p>
                <p className="text-secondary-text">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 light-bg-gradient">
        <motion.div
          className="max-w-4xl mx-auto"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Education</h2>
          <div className="w-16 h-0.5 bg-primary mb-8"></div>
          
          <div className="border-l-2 border-primary pl-6">
            <h3 className="font-semibold text-primary">Glory Academy</h3>
            <p className="text-secondary text-sm mb-2">TVET Level 5, Software Development</p>
            <p className="text-secondary-text">Graduated 2026</p>
          </div>
        </motion.div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Certifications</h2>
          <div className="w-16 h-0.5 bg-primary mb-8"></div>
          
          <ul className="space-y-3">
            {certifications.map((cert, index) => (
              <motion.li
                key={index}
                className="text-secondary-text flex items-start justify-between"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <span className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  {cert.name}
                </span>
                {cert.file && (
                  <button
                    onClick={() => setSelectedCertificate(cert.file)}
                    className="text-xs bg-primary text-white px-3 py-1 rounded hover:bg-secondary transition-colors ml-4 whitespace-nowrap"
                  >
                    View Certificate
                  </button>
                )}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="py-20 px-4 sm:px-6 lg:px-8 light-bg-gradient">
        <motion.div
          className="max-w-4xl mx-auto"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Languages</h2>
          <div className="w-16 h-0.5 bg-primary mb-8"></div>
          
          <div className="flex flex-wrap gap-4">
            {languages.map((lang) => (
              <span
                key={lang}
                className="px-4 py-2 bg-white text-secondary-text rounded shadow-sm"
              >
                {lang}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          {...fadeInUp}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Contact</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a href="mailto:murenzidan1@gmail.com" className="flex items-center gap-2 text-secondary-text hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              murenzidan1@gmail.com
            </a>
            <a href="tel:+250786493820" className="flex items-center gap-2 text-secondary-text hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +250 786 493 820
            </a>
          </div>
          
          <div className="flex justify-center gap-6">
            <a href="https://github.com/murenz1" target="_blank" rel="noopener noreferrer" className="text-secondary-text hover:text-primary transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/murenzidan/" target="_blank" rel="noopener noreferrer" className="text-secondary-text hover:text-primary transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.638.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 light-bg-gradient border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center text-secondary-text text-sm">
          <p>© {new Date().getFullYear()} Murenzi Dan. All rights reserved.</p>
        </div>
      </footer>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="font-semibold text-primary">Certificate</h3>
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="text-secondary-text hover:text-primary transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-4 h-[70vh]">
                <iframe
                  src={`/${selectedCertificate}`}
                  className="w-full h-full"
                  title="Certificate"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

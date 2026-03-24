/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Languages, 
  Palette, 
  Video, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  ExternalLink, 
  ChevronRight, 
  Menu, 
  X,
  CheckCircle2,
  MessageSquare,
  Send,
  Facebook,
  Instagram,
  Youtube,
  Send as TelegramIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const skills = [
  {
    category: "Artificial Intelligence",
    icon: <Brain className="w-6 h-6" />,
    items: ["Machine Learning", "Neural Networks", "Natural Language Processing", "AI Strategy"],
    color: "bg-blue-500"
  },
  {
    category: "English Teaching",
    icon: <Languages className="w-6 h-6" />,
    items: ["IELTS/TOEFL Prep", "Business English", "Curriculum Design", "Online Education"],
    color: "bg-green-500"
  },
  {
    category: "Graphic Design",
    icon: <Palette className="w-6 h-6" />,
    items: ["Brand Identity", "UI/UX Design", "Typography", "Vector Illustration"],
    color: "bg-purple-500"
  },
  {
    category: "Video Editing",
    icon: <Video className="w-6 h-6" />,
    items: ["Post-Production", "Motion Graphics", "Color Grading", "Storyboarding"],
    color: "bg-red-500"
  }
];

const projects = [
  {
    title: "AI-Powered Language Learning",
    description: "A platform integrating LLMs to provide personalized English tutoring experiences.",
    category: "AI + Education",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Eco-Brand Identity",
    description: "Complete visual branding for a sustainable tech startup, focusing on minimalist aesthetics.",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Documentary: Future of Tech",
    description: "A high-impact short film exploring the intersection of human creativity and AI.",
    category: "Video Editing",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Neural Network Visualizer",
    description: "An interactive web tool for visualizing complex neural network architectures.",
    category: "AI",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  }
];

const services = [
  {
    title: "AI Solutions",
    description: "Custom AI implementation and strategy to optimize your business workflows.",
    icon: <Brain className="w-8 h-8 text-blue-500" />
  },
  {
    title: "Language Coaching",
    description: "Professional English training tailored for technical and creative professionals.",
    icon: <Languages className="w-8 h-8 text-green-500" />
  },
  {
    title: "Creative Direction",
    description: "End-to-end design and video production that tells your brand's unique story.",
    icon: <Palette className="w-8 h-8 text-purple-500" />
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Tech CEO",
    content: "Yousof's ability to bridge the gap between technical AI concepts and creative design is truly unique.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "David Chen",
    role: "Product Manager",
    content: "The video editing quality exceeded our expectations. He captured the essence of our product perfectly.",
    avatar: "https://i.pravatar.cc/150?u=david"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter text-slate-900"
          >
            YH<span className="text-blue-600">.</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-all"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-900">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-4 text-base font-medium text-slate-600 hover:text-blue-600 border-b border-slate-50"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full blur-[128px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
              Multi-Skilled Professional
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
              Yousof Hemati
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Bridging the gap between <span className="text-blue-600 font-semibold">Artificial Intelligence</span> and <span className="text-purple-600 font-semibold">Creative Design</span>.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="#portfolio" 
                className="inline-flex items-center justify-center px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all group"
              >
                View Portfolio
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all"
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">About Me</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                I am a multidisciplinary professional passionate about the intersection of technology and human creativity. With a solid foundation in Artificial Intelligence and a keen eye for Graphic Design and Video Editing, I bring a unique perspective to every project.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                My background in English teaching allows me to communicate complex technical ideas clearly and effectively, making me an ideal collaborator for international teams and innovative startups.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                {[
                  "Adaptable & Innovative",
                  "Client-Focused Approach",
                  "Technical & Creative",
                  "Lifelong Learner"
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Expertise & Skills</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A diverse toolkit designed to tackle complex challenges across multiple domains.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, idx) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
              >
                <div className={`${skill.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6`}>
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{skill.category}</h3>
                <ul className="space-y-3">
                  {skill.items.map((item) => (
                    <li key={item} className="text-slate-600 text-sm flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Selected Projects</h2>
              <p className="text-slate-600 max-w-xl">
                A showcase of my work across AI development, creative design, and video production.
              </p>
            </div>
            <button className="text-blue-600 font-semibold flex items-center hover:underline">
              View All Projects <ExternalLink className="ml-2 w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-slate-100"
              >
                <div className="aspect-[16/10] overflow-hidden flex items-center justify-center bg-slate-200">
                  <div className="text-slate-400">
                    <ExternalLink className="w-12 h-12 opacity-20" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex space-x-4">
                    <button className="bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold flex items-center">
                      Case Study
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Services Offered</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              How I can help you achieve your goals through a blend of technology and creativity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-800/50 p-10 rounded-3xl border border-slate-700 hover:border-blue-500/50 transition-all"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#contact" className="text-blue-400 font-semibold flex items-center hover:text-blue-300">
                  Learn More <ChevronRight className="ml-1 w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Client Feedback</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-slate-50 p-8 rounded-3xl relative"
              >
                <MessageSquare className="absolute top-8 right-8 w-8 h-8 text-slate-200" />
                <p className="text-lg text-slate-600 italic mb-8 relative z-10">
                  "{t.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full mr-4 bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[40px] shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20 bg-slate-900 text-white">
                <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
                <p className="text-slate-400 text-lg mb-12">
                  Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and creative ideas.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Email Me</p>
                      <p className="font-semibold">yousofmohammadi369@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="mt-16">
                  <p className="text-sm text-slate-400 mb-6 uppercase tracking-widest font-bold">Follow Me</p>
                  <div className="flex flex-wrap gap-4">
                    {[
                      { Icon: Github, href: "#" },
                      { Icon: Linkedin, href: "#" },
                      { Icon: Twitter, href: "#" },
                      { Icon: Facebook, href: "#" },
                      { Icon: Instagram, href: "#" },
                      { Icon: TelegramIcon, href: "#" },
                      { Icon: Youtube, href: "#" }
                    ].map((social, i) => (
                      <a 
                        key={i} 
                        href={social.href} 
                        className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                        title={social.Icon.name}
                      >
                        <social.Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-12 lg:p-20">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="yousofmohammadi369@gmail.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Subject</label>
                    <input 
                      type="text" 
                      placeholder="Project Inquiry"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Message</label>
                    <textarea 
                      rows={4} 
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
                    />
                  </div>
                  <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center group">
                    Send Message
                    <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-tighter text-slate-900">
            YH<span className="text-blue-600">.</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Yousof Hemati. All rights reserved.
          </p>
          <div className="flex space-x-4">
            {[Github, Linkedin, Twitter, Facebook, Instagram, Youtube, TelegramIcon].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-sm text-slate-500 hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="text-sm text-slate-500 hover:text-blue-600">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

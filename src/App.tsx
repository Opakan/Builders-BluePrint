/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  Building2,
  Hammer,
  Briefcase,
  Ruler,
  HardHat,
  Phone,
  MapPin,
  Clock,
  Star,
  Award,
  ShieldCheck,
  Check,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Calculator,
  HelpCircle,
  Zap,
  Mail,
  Linkedin,
  Facebook,
  Instagram,
  FileText,
  Sparkles,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';

import { SERVICES_DATA, PROJECTS_DATA, TESTIMONIALS_DATA, PROCESS_STEPS, TEAM_MEMBERS } from './data';
import { Service, Project } from './types';
import CostEstimator from './components/CostEstimator';

export default function App() {
  // Navigation states
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Portfolio states
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  // Active service details modal
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Contact form submission state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    location: 'Ogun',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState('');

  // Consultation popup state
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationStep, setConsultationStep] = useState(1);
  const [consultationForm, setConsultationForm] = useState({
    clientName: '',
    clientPhone: '',
    estimatedBudget: '₦50M - ₦200M',
    startTimeline: 'Immediate (1-3 months)',
    siteAddress: '',
  });

  // Track scroll position to change header style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filtered projects
  const filteredProjects = activeCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  // Dynamic icon helper
  const renderIcon = (name: string, className = "w-6 h-6") => {
    switch (name) {
      case 'Home': return <Home className={className} />;
      case 'Building2': return <Building2 className={className} />;
      case 'Hammer': return <Hammer className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'Ruler': return <Ruler className={className} />;
      case 'HardHat': return <HardHat className={className} />;
      default: return <Building2 className={className} />;
    }
  };

  // Form submit handler
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const generatedReceipt = `BBP-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      setReceiptNumber(generatedReceipt);
      setIsSubmitting(false);
      setFormSubmitted(true);
      // Reset form
      setContactForm({
        name: '',
        email: '',
        phone: '',
        projectType: 'Residential',
        location: 'Ogun',
        message: '',
      });
    }, 1500);
  };

  // Consultation Booking submit handler
  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultationForm.clientName || !consultationForm.clientPhone) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      const generatedReceipt = `BBP-CONS-${Math.floor(20000 + Math.random() * 80000)}`;
      setReceiptNumber(generatedReceipt);
      setIsSubmitting(false);
      setConsultationStep(3); // Go to success step
    }, 1200);
  };

  const closeConsultation = () => {
    setIsConsultationModalOpen(false);
    setConsultationStep(1);
    setConsultationForm({
      clientName: '',
      clientPhone: '',
      estimatedBudget: '₦50M - ₦200M',
      startTimeline: 'Immediate (1-3 months)',
      siteAddress: '',
    });
  };

  return (
    <div className="bg-charcoal-950 text-zinc-100 min-h-screen relative font-sans antialiased overflow-x-hidden selection:bg-gold-500 selection:text-charcoal-950">
      
      {/* BACKGROUND GRAPHICS (Subtle Luxury Ambiance) */}
      <div className="absolute top-[800px] left-0 w-[500px] h-[500px] bg-gold-600/5 blur-[180px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[2500px] right-0 w-[600px] h-[600px] bg-amber-500/5 blur-[220px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[800px] left-1/3 w-[600px] h-[600px] bg-gold-500/5 blur-[200px] rounded-full pointer-events-none"></div>

      {/* --- HEADER & NAVIGATION --- */}
      <nav 
        id="navbar" 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'py-4 bg-charcoal-950/90 backdrop-blur-md border-b border-charcoal-900/80 shadow-lg shadow-black/40' 
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 rounded-lg flex items-center justify-center shadow-lg shadow-gold-500/10 group-hover:scale-105 transition-transform duration-300">
                  <Ruler className="w-5 h-5 text-charcoal-950 font-bold" />
                </div>
                {/* Visual underglow */}
                <div className="absolute inset-0 bg-gold-500/20 rounded-lg blur-sm scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-display font-bold tracking-[0.2em] text-white uppercase leading-none group-hover:text-gold-400 transition-colors">
                  BUILDERS BLUEPRINT
                </span>
                <span className="text-[9px] font-mono tracking-widest text-gold-500/90 uppercase mt-1">
                  COMPANY LIMITED
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-8 font-mono">
              {[
                { name: 'About', href: '#about' },
                { name: 'Services', href: '#services' },
                { name: 'Estimator', href: '#project-estimator' },
                { name: 'Showcase', href: '#portfolio' },
                { name: 'Process', href: '#process' },
                { name: 'Testimonials', href: '#testimonials' },
                { name: 'Contact', href: '#contact' }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[11px] uppercase tracking-widest text-zinc-400 hover:text-gold-400 font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA & Rating on Right */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-1.5 bg-charcoal-900/60 py-1.5 px-3 rounded-full border border-charcoal-800 text-xs font-mono">
                <Star className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
                <span className="text-white font-bold">5.0★</span>
                <span className="text-[10px] text-zinc-500">Google Rated</span>
              </div>
              <button
                onClick={() => setIsConsultationModalOpen(true)}
                className="py-2.5 px-5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-charcoal-950 text-[11px] uppercase tracking-widest font-bold rounded-lg shadow-md shadow-gold-500/5 hover:shadow-gold-500/10 active:scale-[0.98] transition-all"
              >
                Request Consult
              </button>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="flex lg:hidden items-center gap-4">
              <div className="flex items-center gap-1 bg-charcoal-900/60 py-1 px-2.5 rounded-full border border-charcoal-800 text-xs">
                <Star className="w-3 h-3 text-gold-500 fill-gold-500" />
                <span className="font-mono text-white font-bold text-[10px]">5.0★</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 bg-charcoal-900 text-zinc-300 rounded-lg border border-charcoal-800 hover:bg-charcoal-800 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-charcoal-950 border-b border-charcoal-900/90 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-4">
                {[
                  { name: 'About Us', href: '#about' },
                  { name: 'Core Services', href: '#services' },
                  { name: 'Cost Estimator', href: '#project-estimator' },
                  { name: 'Project Portfolio', href: '#portfolio' },
                  { name: 'Our Process', href: '#process' },
                  { name: 'Client Reviews', href: '#testimonials' },
                  { name: 'Contact Office', href: '#contact' }
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-xs uppercase tracking-wider font-mono text-zinc-300 hover:text-gold-400 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-charcoal-800">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsConsultationModalOpen(true);
                    }}
                    className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-charcoal-950 text-xs uppercase tracking-widest font-bold rounded-lg text-center"
                  >
                    Get Free consultation
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- CINEMATIC HERO SECTION --- */}
      <section id="hero" className="relative min-h-[95vh] sm:min-h-screen flex items-center pt-24 overflow-hidden bg-charcoal-950">
        {/* Background Drone Construction Video/Image Placeholder with Ken Burns slow zoom */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 15, ease: 'easeOut' }}
            className="w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80')` 
            }}
          />
          {/* Intense dark visual vignette with gold glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/45"></div>
          {/* Overlay golden shimmer light particle */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/10 blur-[130px] rounded-full animate-gold-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
              
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 py-1.5 px-3.5 rounded-full text-xs font-semibold text-gold-400 tracking-wider uppercase font-mono"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-400" /> Premium Engineering Excellence
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.1]"
              >
                Building Nigeria’s <br />
                Future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600">Precision & Power</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-zinc-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl"
              >
                Builders Blueprint Company Limited delivers high-capacity, multi-million Naira construction projects across Ogun State, Lagos, and Abuja. We engineer durable legacy structures with uncompromising structural safety.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="flex flex-col sm:flex-row gap-4 pt-2"
              >
                <button
                  onClick={() => setIsConsultationModalOpen(true)}
                  className="py-4 px-8 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-charcoal-950 text-xs uppercase tracking-widest font-bold rounded-xl shadow-lg shadow-gold-500/10 hover:shadow-gold-500/20 transition-all text-center"
                >
                  Get Free Consultation
                </button>
                <a
                  href="#portfolio"
                  className="py-4 px-8 bg-charcoal-900/80 border border-charcoal-800 hover:border-gold-500/40 text-white text-xs uppercase tracking-widest font-bold rounded-xl transition-all text-center flex items-center justify-center gap-2 group font-mono"
                >
                  View Our Projects
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>

            </div>

            {/* Hero Quick Stats (Floating Blocks) */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gold-500/5 blur-[80px] rounded-full"></div>
              
              <div className="grid grid-cols-2 gap-4 relative z-10">
                {[
                  { value: '5.0 ★', label: 'Client Satisfaction', desc: 'Verified Google Rating', color: 'border-gold-500/30 text-gold-300' },
                  { value: '100+', label: 'Delivered Projects', desc: 'Multimillion naira scopes', color: 'border-charcoal-800 text-white' },
                  { value: '100%', label: 'Safety Compliance', desc: 'Weekly site cube testing', color: 'border-charcoal-800 text-white' },
                  { value: 'Ogun/Lagos', label: 'Strategic Reach', desc: 'Based in Ota, Ogun State', color: 'border-gold-500/20 text-gold-400' }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                    className={`glass-panel p-5 rounded-2xl border ${stat.color} flex flex-col justify-between h-36 hover:border-gold-400/30 transition-all duration-300 group`}
                  >
                    <div>
                      <div className="text-2xl font-display font-bold tracking-tight group-hover:scale-105 origin-left transition-transform duration-300">
                        {stat.value}
                      </div>
                      <div className="text-xs font-semibold text-zinc-200 mt-2">{stat.label}</div>
                    </div>
                    <div className="text-[10px] text-zinc-500 font-mono">{stat.desc}</div>
                  </motion.div>
                ))}
              </div>

              {/* Verified Badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="absolute -bottom-6 -left-6 bg-charcoal-900/95 border border-charcoal-800 py-2.5 px-4 rounded-xl shadow-2xl flex items-center gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-300">COREN REGISTERED ENGINEERS</span>
              </motion.div>

            </div>

          </div>
        </div>

        {/* Scroll down mouse indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-65">
          <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">Explore Blueprint</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="w-1.5 h-5 bg-gold-500/80 rounded-full"
          />
        </div>
      </section>

      {/* --- STATS ACCORDION / TRUST SECTION (Counters) --- */}
      <section className="border-y border-charcoal-850 bg-charcoal-900/40 py-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '100+', label: 'Projects Completed', sub: 'Residential & Commercial' },
              { value: '5.0★', label: 'Client Rating', sub: 'Verified 5.0 Rating' },
              { value: '10+', label: 'Years Combined Experience', sub: 'In structural engineering' },
              { value: '100%', label: 'Commitment To Quality', sub: 'COREN standard enforcement' }
            ].map((item, index) => (
              <div key={index} className="space-y-1 group">
                <div className="text-3xl sm:text-4xl font-display font-bold text-gold-400 group-hover:scale-105 transition-transform duration-300">
                  {item.value}
                </div>
                <div className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">{item.label}</div>
                <div className="text-[10px] text-zinc-500 font-mono">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Image Side */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-gold-400 to-gold-600 opacity-20 blur-xl rounded-2xl"></div>
              
              <div className="relative rounded-2xl overflow-hidden border border-charcoal-800 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=1200&q=80" 
                  alt="Builders Blueprint site assessment" 
                  className="w-full h-[350px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Visual Accent */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent"></div>
                
                {/* Mini Panel Overlay */}
                <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-xl border border-gold-500/20">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">Engineering Audited</p>
                      <p className="text-[10px] text-zinc-400 font-mono">100% adherence to National Building Codes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text Side */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
                  BUILDERS BLUEPRINT CO. LTD.
                </span>
                <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
                  Building Strong Foundations <br />For Lasting Success
                </h2>
              </div>

              <div className="space-y-4 text-zinc-300 text-xs sm:text-sm leading-relaxed">
                <p>
                  At Builders Blueprint Company Limited, based in Ota, Ogun State, we treat construction not just as concrete and steel, but as the master orchestration of your vision. We deliver high-caliber real estate, commercial complexes, and industrial warehouses with robust compliance.
                </p>
                <p>
                  Our work is built on rigorous structural safety protocols. We execute high-precision concrete cube tests, source premium heavy-load rebar, and ensure strict safety-first protocols. Every project undergoes triple quality audits by senior COREN-registered structural engineers.
                </p>
              </div>

              {/* Pillars (Custom Grid) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {[
                  { title: 'Modern Techniques', desc: 'Utilizing premium structural engineering modeling & pile/raft foundation testing.' },
                  { title: 'Safety-First Mandate', desc: 'Zero incident target with high-visibility gear, structural calculations & cube testing.' },
                  { title: 'Quality-Cost Auditing', desc: 'Comprehensive BOQ calculations with transparent material sourcing and billing.' },
                  { title: 'Reliable Delivery', desc: 'Sticking to timelines through meticulous logistics scheduling and expert crew coordination.' }
                ].map((pillar, idx) => (
                  <div key={idx} className="flex gap-3 bg-charcoal-900/40 p-4 rounded-xl border border-charcoal-800/60 hover:border-charcoal-700 transition-colors">
                    <div className="mt-0.5">
                      <Check className="w-4 h-4 text-gold-400 shrink-0" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">{pillar.title}</h4>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct call banner */}
              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-6 border-t border-charcoal-900">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">CALL DIRECT FOR QUOTES</span>
                  <a href="tel:08023943325" className="text-xl sm:text-2xl font-mono font-bold text-gold-400 hover:text-gold-300 transition-colors block mt-1">
                    0802 394 3325
                  </a>
                </div>
                <div className="text-xs text-zinc-400 max-w-xs leading-normal">
                  Our director, Engr. Babajide Osho, is available to personally discuss your architectural plans.
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-20 sm:py-28 bg-charcoal-900/40 border-y border-charcoal-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
              OUR CORE SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
              Elite Structural Architecture
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              We leverage premium heavy-capacity machinery, master engineering, and robust supply networks to build structures that command authority.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {SERVICES_DATA.map((service) => (
              <motion.div
                key={service.id}
                whileHover={{ y: -6 }}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-charcoal-900 hover:border-gold-500/25 transition-all duration-300 flex flex-col justify-between group relative"
              >
                {/* Decorative golden accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                <div>
                  {/* Icon wrap */}
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/15 text-gold-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {renderIcon(service.iconName, "w-6 h-6")}
                  </div>

                  <h3 className="text-lg font-display font-bold text-white group-hover:text-gold-400 transition-colors duration-300 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-[11px] text-zinc-300 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-gold-500"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-charcoal-900/60 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 group-hover:text-gold-400 uppercase flex items-center gap-1.5 transition-colors"
                  >
                    LEARN MORE <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="#contact"
                    className="text-[10px] text-gold-500 hover:underline font-semibold font-mono uppercase tracking-wider"
                  >
                    Inquire
                  </a>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- WHY CHOOSE US SECTION --- */}
      <section id="why-choose-us" className="py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texts */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
                WHY CHOOSE US
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
                Engineering Legacy With Absolute Honor
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                Builders Blueprint Company Limited represents absolute confidence. We stand apart in Ota and across Ogun State because our foundation calculations leave nothing to chance.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="flex gap-4 p-4 rounded-xl bg-charcoal-900/30 border border-charcoal-800/80">
                  <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Zero Failed Foundations</h4>
                    <p className="text-[11px] text-zinc-400 mt-1">Our triple-reinforced concrete protocols assure absolute load tolerance.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-charcoal-900/30 border border-charcoal-800/80">
                  <div className="p-2 bg-gold-500/10 text-gold-400 rounded-lg shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Nigeria’s Top Rating</h4>
                    <p className="text-[11px] text-zinc-400 mt-1">Maintaining a pristine 5.0-star Google rating with audited premium delivery.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature blocks (Grid of 6) */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Exceptional Quality',
                    desc: 'We enforce stringent aggregate vetting and concrete cube testing for heavy slabs.',
                    icon: <Check className="w-5 h-5 text-gold-400" />
                  },
                  {
                    title: 'Experienced Team',
                    desc: 'COREN-registered structural engineers, senior architects, and quantity surveyors.',
                    icon: <Award className="w-5 h-5 text-gold-400" />
                  },
                  {
                    title: 'Timely Delivery',
                    desc: 'Sticking to strict milestones through efficient logistics and machine management.',
                    icon: <Clock className="w-5 h-5 text-gold-400" />
                  },
                  {
                    title: 'Transparent Pricing',
                    desc: 'No hidden variations. Detailed, legally-compliant Bill of Quantities (BOQ).',
                    icon: <FileText className="w-5 h-5 text-gold-400" />
                  },
                  {
                    title: 'Modern Technology',
                    desc: 'Using AutoCAD, BIM modeling, and site telemetry to control project execution.',
                    icon: <HardHat className="w-5 h-5 text-gold-400" />
                  },
                  {
                    title: 'Safety Compliance',
                    desc: 'Rigorous HSE officers on site. Strict OSHA and Nigerian safety standards.',
                    icon: <ShieldCheck className="w-5 h-5 text-gold-400" />
                  }
                ].map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-charcoal-900/40 border border-charcoal-800/60 hover:border-gold-500/20 hover:bg-charcoal-800/50 transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center mb-4">
                      {feat.icon}
                    </div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">{feat.title}</h3>
                    <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* --- PREMIUM PORTFOLIO SHOWCASE --- */}
      <section id="portfolio" className="py-20 sm:py-28 bg-charcoal-950/40 border-y border-charcoal-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
                ENGINEERING MONUMENTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
                Project Showcase
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm max-w-xl leading-relaxed">
                Explore our signature projects. From high-end luxury villas to massive cargo warehouses, our structural capability commands elite prestige.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 font-mono">
              {['All', 'Residential Projects', 'Commercial Buildings', 'Industrial Facilities', 'Renovation Projects'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`py-2 px-4 rounded-full text-[10px] tracking-wider uppercase transition-all ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-charcoal-950 font-bold shadow-lg shadow-gold-500/15'
                      : 'bg-charcoal-900 text-zinc-400 hover:text-white border border-charcoal-800'
                  }`}
                >
                  {cat === 'All' ? 'All projects' : cat.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={project.id}
                  className="group relative rounded-2xl overflow-hidden border border-charcoal-850 bg-charcoal-900/25 aspect-[4/3] cursor-pointer"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  {/* Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle vignette grad */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-300"></div>

                  {/* Absolute metadata badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="text-[9px] uppercase font-mono tracking-wider bg-gold-500/90 text-charcoal-950 px-2.5 py-1 rounded-full font-bold shadow-lg">
                      {project.year}
                    </span>
                    <span className="text-[9px] uppercase font-mono tracking-wider bg-charcoal-900/95 text-zinc-100 px-2.5 py-1 rounded-full border border-charcoal-800 shadow-lg">
                      {project.scale}
                    </span>
                  </div>

                  {/* Overlaid details at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                    <span className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-display font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    
                    {/* Expandable description on hover */}
                    <div className="h-0 group-hover:h-12 overflow-hidden transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100">
                      <div className="text-xs text-zinc-300 flex flex-col gap-1 pt-1 font-mono">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 text-gold-400" /> {project.location}
                        </span>
                        <span className="text-[10px] text-zinc-400">
                          Client: {project.client}
                        </span>
                      </div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* --- ESTIMATOR INTERACTIVE SECTION --- */}
      <section id="project-estimator" className="py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
              REAL-TIME QUOTATION
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
              Instant Capital Cost Estimator
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Ready to construct? Select your project specs below to receive a calibrated cost estimation based on real 2026 raw material pricing indexes in Ogun State and Lagos.
            </p>
          </div>

          <CostEstimator />

        </div>
      </section>

      {/* --- DETAILED METHODOLOGY / PROCESS TIMELINE --- */}
      <section id="process" className="py-20 sm:py-28 bg-charcoal-950/40 border-y border-charcoal-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
            <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
              OUR METHODOLOGY
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
              Rigorous 5-Step Timeline
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              We eliminate variations and construction delays. Our strict, transparent phase-by-phase execution pipeline ensures total peace of mind.
            </p>
          </div>

          {/* Timeline Connector Line */}
          <div className="relative">
            {/* Visual connector bar */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-400 via-gold-600 to-charcoal-900 transform md:-translate-x-1/2 hidden md:block"></div>

            <div className="space-y-12 md:space-y-24">
              {PROCESS_STEPS.map((step, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div key={index} className={`flex flex-col md:flex-row items-stretch gap-6 md:gap-0 relative ${isEven ? '' : 'md:flex-row-reverse'}`}>
                    
                    {/* Left/Right Container */}
                    <div className="w-full md:w-1/2 px-0 md:px-12 flex justify-end">
                      <div className={`glass-panel p-6 sm:p-8 rounded-2xl border border-charcoal-800 relative w-full ${isEven ? 'text-left md:text-right' : 'text-left'}`}>
                        {/* Bullet point step marker */}
                        <div className="text-2xl font-mono font-bold text-gold-400/80 mb-2">
                          Step {step.step}
                        </div>
                        <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider">
                          {step.title}
                        </h3>
                        <span className="inline-block px-2.5 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-300 text-[10px] font-mono tracking-widest uppercase rounded-md mt-2">
                          {step.duration}
                        </span>
                        <p className="text-xs text-zinc-400 mt-4 leading-relaxed">
                          {step.description}
                        </p>

                        <div className={`flex flex-wrap gap-2 mt-5 ${isEven ? 'md:justify-end justify-start' : 'justify-start'}`}>
                          {step.details.map((detail, idx) => (
                            <span key={idx} className="bg-charcoal-950/80 text-[10px] font-mono text-zinc-300 py-1 px-2 rounded-md border border-charcoal-900">
                              {detail}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Timeline Center Node */}
                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-4 md:top-12 z-20 flex items-center justify-center pointer-events-none">
                      <div className="w-9 h-9 rounded-full bg-charcoal-950 border-2 border-gold-500 flex items-center justify-center shadow-lg shadow-gold-500/20">
                        <span className="text-[10px] font-mono font-bold text-gold-400">{step.step}</span>
                      </div>
                    </div>

                    {/* Empty block to balance the grid layout */}
                    <div className="w-full md:w-1/2 hidden md:block"></div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section id="testimonials" className="py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight uppercase">
              Resonating Trust & Validation
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              We are honored to have constructed high-value assets for prominent Nigerian trust boards, corporate entities, and landowners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((t) => (
              <div
                key={t.id}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-charcoal-800 hover:border-gold-500/25 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                    ))}
                  </div>

                  <p className="text-xs text-zinc-300 italic leading-relaxed">
                    "{t.content}"
                  </p>
                </div>

                {/* Profile Card */}
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-charcoal-900/60">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border border-gold-500/30"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">{t.name}</h4>
                    <p className="text-[10px] text-zinc-400 mt-0.5 leading-none">
                      {t.role}, <span className="text-gold-400 font-semibold">{t.company}</span>
                    </p>
                    <span className="inline-block mt-1.5 text-[9px] font-mono text-zinc-500">
                      Project: {t.projectType}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Expert team quick visual segment */}
          <div className="mt-20 pt-16 border-t border-charcoal-900">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
              <div className="max-w-md space-y-3">
                <h3 className="text-xl font-display font-bold text-white uppercase tracking-wide">The Leadership Team</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Our core structural blueprints are certified by senior structural professionals with combined decades of rigorous engineering oversight in southwestern Nigeria.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
                {TEAM_MEMBERS.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-charcoal-900/40 p-3 rounded-xl border border-charcoal-800/60">
                    <img src={member.image} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{member.name}</h4>
                      <p className="text-[10px] text-zinc-400">{member.role}</p>
                      <p className="text-[9px] font-mono text-gold-500 mt-0.5">{member.experience}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- IMMERSIVE CTA SECTION (Ready to Build?) --- */}
      <section className="py-24 sm:py-32 relative overflow-hidden bg-charcoal-950 text-center">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center opacity-30"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80')` 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/80 to-charcoal-950"></div>
          {/* Subtle gold spotlight */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold-500/10 blur-[130px] rounded-full pointer-events-none"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-8">
          <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.3em] uppercase block">
            NIGERIA’S PREMIER BUILDING PARTNER
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight uppercase">
            Ready to Build Something <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-500 font-bold">Exceptional?</span>
          </h2>
          <p className="text-zinc-300 text-xs sm:text-base leading-relaxed max-w-2xl mx-auto">
            Partner with Builders Blueprint Company Limited and bring your architectural vision to life with a trusted construction team dedicated to absolute safety, material honesty, and premium structural delivery.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <button
              onClick={() => setIsConsultationModalOpen(true)}
              className="py-4 px-8 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-charcoal-950 text-xs uppercase tracking-widest font-bold rounded-xl shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25 transition-all"
            >
              Request Quote
            </button>
            <a
              href="tel:08023943325"
              className="py-4 px-8 bg-charcoal-900/80 border border-charcoal-800 hover:border-gold-500/30 text-white text-xs uppercase tracking-widest font-bold rounded-xl transition-all flex items-center justify-center gap-2 group font-mono"
            >
              <Phone className="w-4 h-4 text-gold-400 group-hover:scale-110 transition-transform" />
              Call Now: 0802 394 3325
            </a>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION & INTERACTIVE MAP --- */}
      <section id="contact" className="py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Contact Details Left */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-gold-500 tracking-[0.25em] uppercase block">
                  CONTACT OFFICE
                </span>
                <h2 className="text-3xl font-display font-bold text-white tracking-tight leading-tight uppercase">
                  Reach Out To Us
                </h2>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  Our corporate headquarters is located in Ota, Ogun State, with logistics centers supporting active projects in Lagos and Abuja.
                </p>
              </div>

              {/* Specific info rows */}
              <div className="space-y-4">
                <div className="flex gap-4 p-5 rounded-2xl bg-charcoal-900/30 border border-charcoal-800/60">
                  <div className="p-3 bg-gold-500/10 text-gold-400 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Corporate Address</h4>
                    <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed">
                      1 Aremu Osho Close, Ota, <br />Ogun State, Nigeria.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 rounded-2xl bg-charcoal-900/30 border border-charcoal-800/60">
                  <div className="p-3 bg-gold-500/10 text-gold-400 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Contact Phone</h4>
                    <a href="tel:08023943325" className="text-xs text-zinc-300 hover:text-gold-400 mt-1.5 block transition-colors font-mono">
                      0802 394 3325
                    </a>
                    <span className="text-[10px] text-zinc-500 mt-1 block">Active Mon - Sat (8am - 6pm)</span>
                  </div>
                </div>

                <div className="flex gap-4 p-5 rounded-2xl bg-charcoal-900/30 border border-charcoal-800/60">
                  <div className="p-3 bg-gold-500/10 text-gold-400 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Office Hours</h4>
                    <p className="text-xs text-zinc-300 mt-1.5">
                      Monday – Friday: 8:00 AM – 5:30 PM <br />
                      Saturday: 9:00 AM – 3:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-charcoal-800 bg-charcoal-900/40 relative h-56 group">
                {/* Simulated luxury vector map graphic */}
                <div className="absolute inset-0 opacity-40 bg-cover bg-center filter grayscale contrast-125" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80')` }}></div>
                <div className="absolute inset-0 bg-charcoal-950/80"></div>
                
                {/* Stylized custom UI map overlay */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] uppercase font-mono tracking-wider bg-gold-500/90 text-charcoal-950 px-2 py-0.5 rounded font-bold">
                      OTA HQ OFFICE
                    </span>
                    <span className="text-[9px] text-zinc-400 font-mono">1 Aremu Osho Close</span>
                  </div>

                  <div className="text-center py-2">
                    <div className="w-10 h-10 bg-gold-500/20 text-gold-400 rounded-full flex items-center justify-center mx-auto animate-bounce mb-2 border border-gold-500/40">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-white block uppercase tracking-wider">Ogun State HQ</span>
                  </div>

                  <div className="text-[9px] text-zinc-500 text-center font-mono">
                    Coords: 6.6908° N, 3.2354° E • Ota Municipal
                  </div>
                </div>
              </div>

            </div>

            {/* Contact Form Right */}
            <div className="lg:col-span-7 bg-charcoal-900/20 border border-charcoal-800 rounded-2xl p-6 sm:p-10 relative">
              <h3 className="text-xl font-display font-bold text-white uppercase tracking-wide">Send Us An Inquiry</h3>
              <p className="text-xs text-zinc-400 mt-1.5">Let’s discuss your pending project. Our quantity surveying team will follow up on-the-spot.</p>

              <form onSubmit={handleContactSubmit} className="space-y-5 pt-6 relative z-10">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alhaji Ibrahim"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0802 394 3325"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. client@domain.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Project Architecture</label>
                    <select
                      value={contactForm.projectType}
                      onChange={(e) => setContactForm({ ...contactForm, projectType: e.target.value })}
                      className="w-full p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                    >
                      <option value="Residential">Residential Construction</option>
                      <option value="Commercial">Commercial Construction</option>
                      <option value="Industrial">Industrial Facilities</option>
                      <option value="Renovation">Building Renovation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Project location</label>
                  <select
                    value={contactForm.location}
                    onChange={(e) => setContactForm({ ...contactForm, location: e.target.value })}
                    className="w-full p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                  >
                    <option value="Ogun">Ogun State (Ota, Abeokuta, Sagamu, etc.)</option>
                    <option value="Lagos">Lagos State (Ikeja, Lekki, Ikoyi, etc.)</option>
                    <option value="Abuja">Abuja FCT</option>
                    <option value="Other">Other States</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Project Details & Site Specs</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your plot dimension, design vision, number of levels, or scope requirements..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full p-3 rounded-xl bg-charcoal-950 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-charcoal-950 font-bold rounded-xl text-xs uppercase tracking-widest transition-all shadow-md shadow-gold-500/5 disabled:opacity-50"
                >
                  {isSubmitting ? 'PROCESSING BLUEPRINT TICKET...' : 'SUBMIT PROJECT INQUIRY'}
                </button>

              </form>

              {/* Visual Submission Success Toast overlay */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-charcoal-950/95 rounded-2xl flex flex-col items-center justify-center p-6 text-center z-20 border border-gold-500/20"
                  >
                    <div className="w-14 h-14 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center mb-4 border border-gold-500/20">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    
                    <h4 className="text-xl font-display font-bold text-white">Inquiry Successfully Queued</h4>
                    <p className="text-xs text-zinc-400 mt-2 max-w-sm">
                      We have compiled your site specs. Our principal estrutural engineer, Engr. Babajide Osho, will phone you within 2 business hours.
                    </p>

                    <div className="bg-charcoal-900/80 px-4 py-2.5 rounded-xl border border-charcoal-800 text-[10px] font-mono tracking-wider text-zinc-300 mt-6 select-all cursor-copy">
                      OFFICIAL INQUIRY TICKET: <span className="text-gold-400 font-bold">{receiptNumber}</span>
                    </div>

                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="text-xs text-gold-500 hover:underline uppercase tracking-widest font-bold mt-8"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </section>

      {/* --- PREMIUM LUXURY FOOTER --- */}
      <footer className="bg-charcoal-950 text-zinc-500 border-t border-charcoal-900 py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-charcoal-900">
            
            {/* Left Brand block */}
            <div className="md:col-span-4 space-y-5">
              <a href="#" className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center text-charcoal-950 font-bold">
                  <Ruler className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-display font-bold tracking-[0.2em] text-white uppercase leading-none">
                    BUILDERS BLUEPRINT
                  </span>
                  <span className="text-[8px] font-mono tracking-widest text-gold-500/90 uppercase mt-1">
                    COMPANY LIMITED
                  </span>
                </div>
              </a>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                Nigeria's elite structural partner. We deliver robust, durable commercial complexes, custom estates, and heavy cargo warehouses with absolute safety, and audited BOQs.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="p-2 bg-charcoal-900/60 rounded-lg border border-charcoal-800 text-zinc-400 hover:text-gold-400 transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-charcoal-900/60 rounded-lg border border-charcoal-800 text-zinc-400 hover:text-gold-400 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-charcoal-900/60 rounded-lg border border-charcoal-800 text-zinc-400 hover:text-gold-400 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigation</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-gold-400 transition-colors">Core Services</a></li>
                <li><a href="#project-estimator" className="hover:text-gold-400 transition-colors">Cost Estimator</a></li>
                <li><a href="#portfolio" className="hover:text-gold-400 transition-colors">Projects Showcase</a></li>
                <li><a href="#process" className="hover:text-gold-400 transition-colors">Our Process</a></li>
                <li><a href="#testimonials" className="hover:text-gold-400 transition-colors">Client Reviews</a></li>
              </ul>
            </div>

            {/* Core Services Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Services</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#services" className="hover:text-gold-400 transition-colors">Residential Construction</a></li>
                <li><a href="#services" className="hover:text-gold-400 transition-colors">Commercial Buildings</a></li>
                <li><a href="#services" className="hover:text-gold-400 transition-colors">Building Renovation</a></li>
                <li><a href="#services" className="hover:text-gold-400 transition-colors">Structural Load Analysis</a></li>
                <li><a href="#services" className="hover:text-gold-400 transition-colors">Topographical Surveying</a></li>
              </ul>
            </div>

            {/* Quick Contact info */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">HQ Contacts</h4>
              <ul className="space-y-2 text-xs">
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                  <span>1 Aremu Osho Close, Ota, Ogun State, Nigeria</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                  <a href="tel:08023943325" className="hover:text-gold-400 transition-colors font-mono">0802 394 3325</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                  <span className="hover:text-gold-400 transition-colors font-mono">info@buildersblueprint.com.ng</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-[10px] text-zinc-600 font-mono">
              © {new Date().getFullYear()} Builders Blueprint Company Limited. All Rights Reserved. RC: 4029419.
            </span>
            <div className="flex gap-4 text-[10px] text-zinc-600 font-mono">
              <a href="#" className="hover:text-zinc-400">COREN Compliance</a>
              <span>•</span>
              <a href="#" className="hover:text-zinc-400">Terms of Contract</a>
              <span>•</span>
              <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            </div>
          </div>

        </div>
      </footer>

      {/* --- SERVICE DETAILS MODAL MODAL --- */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-charcoal-900 border border-charcoal-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-1 bg-charcoal-800 text-zinc-400 rounded-lg hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center border border-gold-500/20">
                  {renderIcon(selectedService.iconName, "w-6 h-6")}
                </div>

                <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">{selectedService.title}</h3>
                
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {selectedService.description}
                </p>

                <div className="pt-4 border-t border-charcoal-800">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 font-bold mb-3">Service Scope & Standards</h4>
                  <ul className="space-y-2">
                    {selectedService.features.map((feature, idx) => (
                      <li key={idx} className="text-xs text-zinc-300 flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 flex gap-3">
                  <a
                    href="#contact"
                    onClick={() => {
                      setSelectedService(null);
                      setContactForm({ ...contactForm, projectType: selectedService.title.split(' ')[0] });
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 text-zinc-950 text-center font-bold text-xs uppercase tracking-widest rounded-xl"
                  >
                    Inquire this Service
                  </a>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-5 py-3 bg-charcoal-800 text-zinc-300 rounded-xl text-xs uppercase tracking-widest hover:text-white font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CONSULTATION MULTI-STEP MODAL MODAL --- */}
      <AnimatePresence>
        {isConsultationModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-charcoal-950 border border-charcoal-800 rounded-2xl max-w-xl w-full p-6 sm:p-10 relative overflow-hidden"
            >
              {/* Gold visual element */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600"></div>

              <button
                onClick={closeConsultation}
                className="absolute top-4 right-4 p-1.5 bg-charcoal-900 text-zinc-400 rounded-lg hover:text-white border border-charcoal-800"
              >
                <X className="w-4 h-4" />
              </button>

              {/* STEP 1: Personal Info */}
              {consultationStep === 1 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-gold-500 uppercase">STEP 1 OF 2</span>
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider mt-1">Request Free Consultation</h3>
                    <p className="text-xs text-zinc-400 mt-1">Introduce your upcoming project and contact credentials.</p>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); setConsultationStep(2); }} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Chief Alao Adebisi"
                        value={consultationForm.clientName}
                        onChange={(e) => setConsultationForm({ ...consultationForm, clientName: e.target.value })}
                        className="w-full p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Phone Contact (WhatsApp enabled preferred) *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 0802 394 3325"
                        value={consultationForm.clientPhone}
                        onChange={(e) => setConsultationForm({ ...consultationForm, clientPhone: e.target.value })}
                        className="w-full p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Site / Plot Location Address</label>
                      <input
                        type="text"
                        placeholder="e.g. GRA Phase II, Abeokuta, Ogun State"
                        value={consultationForm.siteAddress}
                        onChange={(e) => setConsultationForm({ ...consultationForm, siteAddress: e.target.value })}
                        className="w-full p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    <div className="pt-4 border-t border-charcoal-900 flex justify-end">
                      <button
                        type="submit"
                        className="py-3 px-6 bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-all"
                      >
                        Next Step: Specs <ArrowRight className="w-3.5 h-3.5 inline-block ml-1" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 2: Project Specifications */}
              {consultationStep === 2 && (
                <div className="space-y-5">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-gold-500 uppercase">STEP 2 OF 2</span>
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider mt-1">Project Specifications</h3>
                    <p className="text-xs text-zinc-400 mt-1">Configure your timeline and budget expectations.</p>
                  </div>

                  <form onSubmit={handleConsultationSubmit} className="space-y-4">
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Estimated Project Investment Scale</label>
                      <div className="grid grid-cols-2 gap-2">
                        {['₦20M - ₦50M', '₦50M - ₦200M', '₦200M - ₦1B', '₦1B+'].map((budget) => (
                          <button
                            type="button"
                            key={budget}
                            onClick={() => setConsultationForm({ ...consultationForm, estimatedBudget: budget })}
                            className={`p-2.5 text-xs rounded-xl border font-mono ${
                              consultationForm.estimatedBudget === budget
                                ? 'bg-gold-500/10 border-gold-500 text-gold-300 font-semibold'
                                : 'bg-charcoal-900 border-charcoal-800 text-zinc-300'
                            }`}
                          >
                            {budget}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 font-bold block">Desired Mobilization / Construction Start</label>
                      <div className="grid grid-cols-1 gap-2">
                        {[
                          'Immediate (1-3 months)',
                          'Planning Phase (3-6 months)',
                          'Securing Land / Legal documentation (6+ months)'
                        ].map((time) => (
                          <button
                            type="button"
                            key={time}
                            onClick={() => setConsultationForm({ ...consultationForm, startTimeline: time })}
                            className={`p-2.5 text-left text-xs rounded-xl border ${
                              consultationForm.startTimeline === time
                                ? 'bg-gold-500/10 border-gold-500 text-gold-300 font-semibold'
                                : 'bg-charcoal-900 border-charcoal-800 text-zinc-300'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-charcoal-900 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={() => setConsultationStep(1)}
                        className="text-xs text-zinc-400 hover:text-white uppercase font-bold"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="py-3 px-6 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-charcoal-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? 'BOOKING TICKET...' : 'BOOK FREE AUDIT TICKET'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 3: Grand Success */}
              {consultationStep === 3 && (
                <div className="space-y-5 text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
                    <ShieldCheck className="w-7 h-7 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Consultation Reserved</h3>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      Congratulations! Your premium structural audit ticket has been generated successfully. Our engineering department will contact you directly to schedule site visitation.
                    </p>
                  </div>

                  <div className="bg-charcoal-900 p-4 rounded-2xl border border-charcoal-800 inline-block font-mono text-xs text-zinc-300 max-w-xs select-all">
                    TICKET ID: <span className="text-gold-400 font-bold">{receiptNumber}</span>
                    <span className="block text-[9px] text-zinc-500 mt-1 uppercase">COREN Standard registered</span>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={closeConsultation}
                      className="py-3 px-8 bg-charcoal-800 text-zinc-300 uppercase tracking-widest font-bold text-xs hover:text-white rounded-xl transition-colors"
                    >
                      Return to Website
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

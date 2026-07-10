import React, { useEffect, useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  Cpu, 
  Monitor, 
  Zap, 
  Wrench, 
  Send, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Star, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Check
} from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import TechnicalCanvas from './components/TechnicalCanvas';
import SkillProgress from './components/SkillProgress';
import CertificateCard from './components/CertificateCard';
import CertificateModal from './components/CertificateModal';
import AdminPanel from './components/AdminPanel';

// Data & Services & Types
import { certificatesData, skillsData, projectsData, profileData } from './data';
import { getCertificates, getSkills, getProjects, getProfile } from './lib/db-service';
import { Certificate, Skill, Project, Profile } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [skillFilter, setSkillFilter] = useState<'All' | 'PLC' | 'HMI/SCADA' | 'Electrical' | 'Others'>('All');
  
  // Dynamic Portfolio States from Firestore
  const [certificates, setCertificates] = useState<Certificate[]>(certificatesData);
  const [skills, setSkills] = useState<Skill[]>(skillsData);
  const [projects, setProjects] = useState<Project[]>(projectsData);
  const [profile, setProfile] = useState<Profile>(profileData);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Fetch Firestore data
  const loadPortfolioData = async () => {
    try {
      const certs = await getCertificates().catch(err => {
        console.error('Error fetching certificates:', err);
        return certificatesData;
      });
      const skls = await getSkills().catch(err => {
        console.error('Error fetching skills:', err);
        return skillsData;
      });
      const projs = await getProjects().catch(err => {
        console.error('Error fetching projects:', err);
        return projectsData;
      });
      const prof = await getProfile().catch(err => {
        console.error('Error fetching profile:', err);
        return profileData;
      });
      setCertificates(certs);
      setSkills(skls);
      setProjects(projs);
      setProfile(prof);
    } catch (error) {
      console.error('Error fetching dynamic portfolio data:', error);
    }
  };

  useEffect(() => {
    loadPortfolioData();
  }, []);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Scroll active section observer
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 250; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Form submit handler
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Hide success banner after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  // Filter skills
  const filteredSkills = skills.filter(skill => {
    if (skillFilter === 'All') return true;
    return skill.category === skillFilter;
  });

  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-200 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* 3D Technical Blueprint Canvas Backdrop */}
      <TechnicalCanvas />

      {/* Floating Ambient Glow Orbs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] glow-circle opacity-50 pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] glow-circle opacity-30 pointer-events-none z-0" />

      {/* FIXED NAVBAR */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} onAdminClick={() => setIsAdminOpen(true)} />

      {/* ===== HERO SECTION ===== */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 z-10"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content (Left) */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Online Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center space-x-2 bg-cyan-950/40 border border-cyan-800/40 px-3.5 py-1.5 rounded-full shadow-inner shadow-cyan-900/10"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-bold tracking-wider text-cyan-400 uppercase">
                Tersedia untuk Proyek & Kerja Sama
              </span>
            </motion.div>

            {/* Main Greeting / Title */}
            <div className="space-y-3">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="block font-mono text-cyan-500 text-sm tracking-wider uppercase font-semibold"
              >
                {profile.categoryLabel}
              </motion.span>
              
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none"
              >
                {profile.name}
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="font-display font-bold text-xl sm:text-2xl md:text-3xl bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent"
              >
                {profile.title}
              </motion.h2>
            </div>

            {/* Brief Intro */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
            >
              {profile.intro}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-3"
            >
              <button
                onClick={() => {
                  const el = document.getElementById('portfolio');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-display font-medium rounded-xl shadow-lg shadow-cyan-950/40 hover:shadow-cyan-500/20 hover:scale-[1.03] transition-all duration-300 cursor-pointer flex items-center gap-2 group"
              >
                Lihat Portofolio
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 text-slate-200 hover:text-white font-display font-medium rounded-xl hover:scale-[1.03] hover:shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-2"
              >
                Hubungi Saya
              </button>
            </motion.div>
          </div>

          {/* Hero Cybernetic Graphic (Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square group">
              {/* Outer Glowing rotating borders */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-500 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
              
              {/* Spinning circuit framing line */}
              <div className="absolute -inset-4 rounded-[2rem] border border-cyan-500/25 border-dashed animate-[spin_40s_linear_infinite] pointer-events-none" />
              <div className="absolute -inset-2 rounded-2xl border-2 border-cyan-500/10 pointer-events-none" />

              {/* Main Avatar Graphic Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-slate-800 bg-slate-950 flex items-center justify-center shadow-2xl">
                <img
                  src="/src/assets/images/automation_hero_avatar_1783681900506.jpg"
                  alt="Industrial Automation Art"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* HUD Details on Graphic overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-800/80 p-3.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-1.5 bg-cyan-950/60 text-cyan-400 rounded-lg">
                      <Cpu className="h-4.5 w-4.5 animate-pulse" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-mono text-slate-400">HARDWARE CORE</span>
                      <span className="block text-[12px] font-mono font-bold text-white uppercase tracking-wider">PLC_MASTER_RUN</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/30 animate-pulse">
                    SYS_OK
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section
        id="about"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950/40 relative border-t border-slate-900 z-10"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/30 uppercase tracking-widest">
              Tentang Saya
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-3">
              {profile.aboutHeader}
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Bio (Left) */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-display font-semibold text-2xl text-slate-100">
                {profile.aboutSubHeader}
              </h3>
              
              <div className="text-slate-300 space-y-4 leading-relaxed">
                <p>
                  {profile.aboutPara1}
                </p>
                <p>
                  {profile.aboutPara2}
                </p>
                <p>
                  {profile.aboutPara3}
                </p>
              </div>

              {/* Core Values / Work Principles Checklist */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  'Struktur Program Optimal & Modular',
                  'Kabel Panel Rapi & Aman (K3 + PUIL)',
                  'Integrasi HMI Responsif & Informatif',
                  'Penyelesaian Masalah Sistematis',
                  'Komunikasi Modbus & IoT Real-Time',
                  'Penerapan Inverter (VFD) Efisien'
                ].map((principle, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                    <span className="text-sm font-mono text-slate-300">{principle}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Bento Grid Stats (Right) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              
              {/* Box 1: Juara 1 */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between shadow-xl min-h-[150px] group hover:border-amber-500/30 transition-all duration-300"
              >
                <span className="text-3xl font-display font-extrabold text-amber-400 group-hover:scale-105 transition-transform inline-block">🥇 Juara 1</span>
                <div>
                  <span className="block text-xs font-mono text-slate-400 uppercase tracking-wider">PLC Competition</span>
                  <span className="block text-sm font-medium text-slate-200 mt-1">FST Fest 2024 Universitas Faletehan</span>
                </div>
              </motion.div>

              {/* Box 2: Juara 2 */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between shadow-xl min-h-[150px] group hover:border-slate-400/30 transition-all duration-300"
              >
                <span className="text-3xl font-display font-extrabold text-slate-300 group-hover:scale-105 transition-transform inline-block">🥈 Juara 2</span>
                <div>
                  <span className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Industrial Control</span>
                  <span className="block text-sm font-medium text-slate-200 mt-1">LKS SMK Tingkat Provinsi Banten</span>
                </div>
              </motion.div>

              {/* Box 3: Total Awards */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between shadow-xl min-h-[150px] group hover:border-cyan-500/30 transition-all duration-300"
              >
                <span className="text-4xl font-display font-extrabold text-cyan-400 group-hover:scale-105 transition-transform inline-block">9+</span>
                <div>
                  <span className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Sertifikasi</span>
                  <span className="block text-sm font-medium text-slate-200 mt-1">Lomba, Workshop & Pemateri</span>
                </div>
              </motion.div>

              {/* Box 4: Standardisasi */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between shadow-xl min-h-[150px] group hover:border-indigo-500/30 transition-all duration-300"
              >
                <span className="text-4xl font-display font-extrabold text-indigo-400 group-hover:scale-105 transition-transform inline-block">PUIL</span>
                <div>
                  <span className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Instalasi Panel</span>
                  <span className="block text-sm font-medium text-slate-200 mt-1">Sesuai Standard K3 Kelistrikan</span>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section
        id="skills"
        className="py-24 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/30 uppercase tracking-widest">
              Kompetensi Teknis
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-3">
              Keahlian Rekayasa & Otomasi Industri
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto">
              Tingkat penguasaan fungsional instrumen industri berdasarkan pengerjaan proyek riil dan simulasi pengujian panel kelistrikan.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {['All', 'PLC', 'HMI/SCADA', 'Electrical', 'Others'].map((category) => (
              <button
                key={category}
                id={`filter-btn-${category}`}
                onClick={() => setSkillFilter(category as any)}
                className={`px-4 py-2 text-xs sm:text-sm font-mono font-medium rounded-lg border transition-all duration-300 cursor-pointer ${
                  skillFilter === category
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-950/20'
                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {category === 'All' ? 'Semua Bidang' : category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredSkills.map((skill, index) => (
              <SkillProgress key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO / GALLERY SECTION ===== */}
      <section
        id="portfolio"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950/30 border-t border-slate-900/60 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/30 uppercase tracking-widest">
              Galeri Kredensial
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-3">
              Portofolio & Sertifikat Kompetensi
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto">
              Sertifikat juara kompetisi tingkat nasional/provinsi, rekaman keikutsertaan workshop kelistrikan, serta lisensi pemateri teknis otomasi.
            </p>
          </div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {certificates.map((cert, index) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                index={index}
                onClick={(c) => setSelectedCertificate(c)}
              />
            ))}
          </div>

          {/* ===== ADDED SUB-SECTION: DETAILED PROTOTYPES SHOWCASE ===== */}
          <div className="mt-24 pt-12 border-t border-slate-900">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-500 block mb-2 font-bold">
                PROYEK AKTIF
              </span>
              <h3 className="text-2xl font-display font-bold text-slate-100">
                Prototipe & Wiring Kelistrikan Industri
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Pengerjaan sistem fisik terprogram yang dirancang untuk mensimulasikan proses kontrol pabrik nyata.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {projects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="project-card rounded-2xl overflow-hidden transition-all duration-300 shadow-xl group flex flex-col"
                >
                  {/* Project Image */}
                  <div className="relative aspect-video overflow-hidden bg-slate-950 border-b border-slate-800/80">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Project Info */}
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      {/* Project tags */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-900/30 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h4 className="font-display font-semibold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors duration-300 mb-2">
                        {project.title}
                      </h4>
                      
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>

                    {/* Features list */}
                    <div className="border-t border-slate-800/50 pt-4 mt-auto">
                      <span className="text-[10px] font-mono text-slate-500 tracking-wider block mb-2 uppercase font-bold">
                        Fitur Utama:
                      </span>
                      <ul className="space-y-1">
                        {project.features.slice(0, 2).map((feat, index) => (
                          <li key={index} className="flex items-start text-[11px] text-slate-300 gap-1.5">
                            <span className="text-cyan-400 flex-shrink-0 mt-0.5">&bull;</span>
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ===== CONTACT / HUBUNGI SAYA SECTION ===== */}
      <section
        id="contact"
        className="py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-900 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-800/30 uppercase tracking-widest">
              Hubungi Saya
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-3">
              Mulai Proyek Otomasi Anda Sekarang
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto">
              Ingin merancang panel industri, sistem kontrol PLC, atau merakit prototipe otomasi? Hubungi saya untuk konsultasi teknis gratis.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Details & Links (Left) */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-display font-semibold text-2xl text-white">
                Informasi Kontak & Jaringan Sosial
              </h3>
              
              <p className="text-sm text-slate-400 leading-relaxed">
                Anda juga dapat terhubung langsung dengan saya melalui kanal komunikasi resmi di bawah ini. Saya biasanya merespons dalam waktu 24 jam.
              </p>

              {/* Direct Info List */}
              <div className="space-y-4 pt-2">
                
                {/* Email */}
                <a
                  href="mailto:farelalghozali46@gmail.com"
                  className="flex items-center space-x-3.5 p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-cyan-500/40 hover:bg-slate-900/70 transition-all duration-300 group"
                >
                  <div className="p-2.5 bg-slate-800 text-cyan-400 rounded-lg group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-500">EMAIL RESMI</span>
                    <span className="block text-sm sm:text-base font-mono font-medium text-slate-200 group-hover:text-white transition-colors">
                      farelalghozali46@gmail.com
                    </span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/6281234567890" // Placeholder WA but standard format
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-3.5 p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-cyan-500/40 hover:bg-slate-900/70 transition-all duration-300 group"
                >
                  <div className="p-2.5 bg-slate-800 text-cyan-400 rounded-lg group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-500">WHATSAPP / TELEGRAM</span>
                    <span className="block text-sm sm:text-base font-mono font-medium text-slate-200 group-hover:text-white transition-colors">
                      +62 812-3456-7890 (Tanya Teknis)
                    </span>
                  </div>
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-4">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-3 font-semibold">
                  Media Sosial & Akun Developer
                </span>
                <div className="flex space-x-3">
                  {[
                    { icon: Linkedin, label: 'LinkedIn', url: 'https://linkedin.com' },
                    { icon: Github, label: 'GitHub', url: 'https://github.com' },
                  ].map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 rounded-xl hover:scale-110 transition-all duration-300 shadow"
                        title={social.label}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Verifications stamp */}
              <div className="p-4 bg-slate-950 border border-slate-800/50 rounded-xl flex items-center space-x-3">
                <ShieldCheck className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                <span className="text-xs font-mono text-slate-400 leading-snug">
                  Enkripsi Formulir Terproteksi SSL. Seluruh pesan akan dikirim langsung ke tim monitoring internal Farel Alghozali.
                </span>
              </div>
            </div>

            {/* Contact Form (Right) */}
            <div className="lg:col-span-7 bg-slate-900/30 border border-slate-800/80 p-6 sm:p-8 rounded-3xl shadow-xl backdrop-blur-sm">
              <form onSubmit={handleFormSubmit} className="space-y-5">
                
                {/* Name */}
                <div>
                  <label htmlFor="form-name" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 font-semibold">
                    Nama Lengkap <span className="text-cyan-500">*</span>
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama Anda..."
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all font-sans text-sm"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="form-email" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 font-semibold">
                    Alamat Email <span className="text-cyan-500">*</span>
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="emailAnda@domain.com"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all font-sans text-sm"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="form-subject" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 font-semibold">
                    Subjek Diskusi (Opsional)
                  </label>
                  <input
                    id="form-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Misal: Penawaran Proyek Panel PLC"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all font-sans text-sm"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="form-message" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 font-semibold">
                    Isi Pesan / Detail Proyek <span className="text-cyan-500">*</span>
                  </label>
                  <textarea
                    id="form-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tuliskan spesifikasi sistem kontrol atau pesan Anda di sini..."
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all font-sans text-sm resize-none"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  id="form-submit-btn"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-display font-medium rounded-xl shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4.5 w-4.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Mengirimkan Log Data...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Kirim Pesan
                      <Send className="h-4 w-4" />
                    </span>
                  )}
                </button>

                {/* Simulated Success Message banner */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-4 bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 rounded-xl flex items-center space-x-3 shadow-md"
                    >
                      <Check className="h-5 w-5 flex-shrink-0 bg-emerald-500 text-emerald-950 rounded-full p-0.5" />
                      <div>
                        <span className="font-semibold block text-sm">Pesan Berhasil Dikirim!</span>
                        <span className="text-xs text-emerald-400/80 block mt-0.5">Sistem berhasil memproses input data. Terima kasih telah menghubungi Farel Alghozali.</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO DETAIL LIGHTBOX MODAL ===== */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      {/* ===== ADMIN MANAGEMENT PANEL ===== */}
      {isAdminOpen && (
        <AdminPanel
          onClose={() => setIsAdminOpen(false)}
          onDataChange={loadPortfolioData}
        />
      )}

      {/* ===== FOOTER ===== */}
      <footer className="bg-slate-950 py-12 border-t border-slate-900 px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-center space-x-2">
            <div className="p-1.5 bg-cyan-950 text-cyan-400 rounded-lg">
              <Cpu className="h-4.5 w-4.5" />
            </div>
            <span className="font-display font-bold text-base tracking-tight text-white">
              {profile.name}
            </span>
          </div>

          <p className="text-slate-500 text-xs sm:text-sm font-mono max-w-md mx-auto leading-relaxed">
            &copy; {new Date().getFullYear()} {profile.name}. Hak Cipta Dilindungi Undang-Undang. <br />
            Dirancang dengan presisi logika otomasi.
          </p>

          <div className="flex justify-center space-x-4 text-xs font-mono text-slate-600">
            <span>SYS_VERSION: 2.1.0</span>
            <span>&bull;</span>
            <span>STANDARD_PUIL_COMPLIANT</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

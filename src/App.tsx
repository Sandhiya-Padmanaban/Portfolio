import React, { useState, useRef, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Camera,
  Upload,
  RotateCcw,
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  GraduationCap, 
  Briefcase, 
  Award, 
  BookOpen, 
  Code2, 
  FolderGit2, 
  Send, 
  Menu, 
  X, 
  Sparkles, 
  MapPin, 
  Calendar, 
  Database, 
  Cpu, 
  Wrench, 
  ShieldCheck, 
  ChevronRight, 
  User,
  ArrowUpRight, 
  Clock, 
  Star,
  FileText
} from 'lucide-react';
import {
  PERSONAL_INFO,
  METRICS,
  EDUCATION_LIST,
  INTERNSHIPS_LIST,
  SKILL_CATEGORIES,
  PROJECTS_LIST,
  CERTIFICATIONS_LIST,
  ACHIEVEMENTS_LIST
} from './data';

export default function App() {
  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sandhiya_profile_photo') || null;
    }
    return null;
  });
  const [uploadToast, setUploadToast] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const candidatePhoto = customPhoto;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [contactMessageSent, setContactMessageSent] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'backend' | 'domains' | 'tools'>('all');
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handlePhotoUpload = (file: File) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please choose a valid image file (PNG, JPG, JPEG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setCustomPhoto(dataUrl);
        try {
          localStorage.setItem('sandhiya_profile_photo', dataUrl);
        } catch (err) {
          console.warn('Local storage error', err);
        }
        setUploadToast('Photo updated successfully!');
        setTimeout(() => setUploadToast(null), 3500);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handlePhotoUpload(file);
    }
  };

  const handleResetPhoto = () => {
    setCustomPhoto(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sandhiya_profile_photo');
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setUploadToast('Photo reset to default portrait.');
    setTimeout(() => setUploadToast(null), 3000);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handlePhotoUpload(file);
    }
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const copyPhoneToClipboard = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactMessageSent(true);
    setTimeout(() => {
      setContactMessageSent(false);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 4500);
  };

  const navLinks = [
    { label: 'About Me', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Internships', href: '#internships' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1b3d] via-[#0d2552] to-[#071329] text-white flex flex-col font-sans selection:bg-blue-500 selection:text-white antialiased">
      {/* Top Header / Sticky Navigation Bar (Royal Blue & White Theme) */}
      <header className="sticky top-0 z-40 bg-[#0b1b3d]/90 backdrop-blur-md border-b border-blue-800/60 shadow-lg shadow-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#about" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-extrabold text-sm tracking-tight group-hover:scale-105 transition-all shadow-md shadow-blue-500/20">
              SP
            </div>
            <div>
              <span className="font-extrabold text-base sm:text-lg text-white tracking-tight block leading-none group-hover:text-blue-300 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[11px] text-blue-300 font-semibold mt-0.5 block">
                MCA Postgraduate • Holy Cross College
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold text-blue-100">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-white transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              id="header-contact-btn"
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-blue-900 text-xs font-extrabold hover:bg-blue-50 transition-all shadow-md shadow-black/20 active:scale-98"
            >
              <Mail className="w-3.5 h-3.5 text-blue-800" />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-blue-200 hover:text-white hover:bg-blue-800/50 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0c1e45] border-b border-blue-800 px-4 py-4 space-y-1 shadow-2xl animate-fade-in">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-semibold text-blue-100 hover:text-white hover:bg-blue-900/60 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-blue-800/80 flex items-center justify-between px-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-white hover:text-blue-300 flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-blue-300 hover:text-white flex items-center gap-1.5"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold text-blue-950 bg-white px-3 py-1.5 rounded-lg shadow-xs"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hidden File Input for Custom Photo Upload */}
      <input
        ref={fileInputRef}
        type="file"
        id="candidate-photo-file-input"
        accept="image/png, image/jpeg, image/jpg, image/webp"
        className="hidden"
        onChange={handleFileInputChange}
      />

      {/* Upload Toast Notification */}
      {uploadToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-white text-slate-900 text-xs font-bold rounded-2xl flex items-center gap-2.5 shadow-2xl animate-fade-in border border-blue-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{uploadToast}</span>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14 sm:space-y-20">
        {/* HERO SECTION / ABOUT ME */}
        <section id="about" className="relative">
          {/* Main Hero Card Container in Clean Crisp White with Royal Blue Accents */}
          <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/30 relative overflow-hidden border border-blue-100">
            {/* Subtle blue accent glows inside the white card */}
            <div className="absolute -right-24 -top-24 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-24 -bottom-24 w-96 h-96 bg-sky-100/40 rounded-full blur-3xl pointer-events-none" />

            {/* PROFESSIONAL 'ABOUT ME' EXECUTIVE HEADER */}
            <div className="relative z-10 mb-8 pb-6 border-b border-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-600/20">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    About Me
                  </h2>
                  <p className="text-xs text-blue-700 font-semibold">
                    Master of Computer Applications (MCA) • Academic Distinction & Applied Research
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Content Row: Fixed Round Photo Portrait + Executive Pitch */}
            <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start gap-8 sm:gap-12">
              {/* Left Column: Professional Round Portrait Avatar with Upload Capability */}
              <div className="flex flex-col items-center shrink-0">
                <div className="relative">
                  {/* Executive circular portrait container */}
                  <div
                    id="profile-avatar-container"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative group w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 border-white overflow-hidden shadow-xl flex items-center justify-center ring-4 transition-all duration-200 cursor-pointer ${
                      isDragging
                        ? 'bg-blue-50 ring-blue-500 scale-105'
                        : 'bg-gradient-to-b from-blue-50 via-slate-50 to-blue-100 ring-blue-200 hover:ring-blue-400'
                    }`}
                    title="Click or drag & drop to upload your photo"
                  >
                    {candidatePhoto ? (
                      <img
                        src={candidatePhoto}
                        alt={PERSONAL_INFO.name}
                        className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="eager"
                      />
                    ) : (
                      /* Elegant Monogram and Candidate Brand */
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-slate-100 p-4 text-center rounded-full">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl sm:text-2xl font-black shadow-md shadow-blue-600/30 mb-1">
                          SP
                        </div>
                        <span className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight">
                          Sandhiya P
                        </span>
                        <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider mt-0.5">
                          MCA Candidate
                        </span>
                      </div>
                    )}

                    {/* Interactive Hover Overlay to Upload Photo */}
                    <div className="absolute inset-0 bg-blue-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full flex flex-col items-center justify-center text-white p-3 text-center backdrop-blur-xs">
                      <Camera className="w-6 h-6 mb-1 text-white" />
                      <span className="text-[11px] font-bold text-white tracking-wide">
                        {customPhoto ? 'Change Photo' : 'Upload Photo'}
                      </span>
                      <span className="text-[9px] text-blue-200 font-medium mt-0.5">
                        Click or Drop image
                      </span>
                    </div>
                  </div>

                  {/* Corner Honor Badge */}
                  <div
                    className="absolute bottom-1.5 right-1.5 p-2 bg-white text-amber-500 rounded-full shadow-lg border-2 border-blue-50 flex items-center justify-center"
                    title="International AI Conference Best Paper Award"
                  >
                    <Award className="w-4 h-4 fill-amber-500 text-amber-500" />
                  </div>
                </div>

                {/* Candidate Credentials Tag */}
                <div className="mt-3.5 flex flex-col items-center text-center">
                  <span className="text-xs font-extrabold text-slate-900 tracking-tight">
                    {PERSONAL_INFO.name}
                  </span>
                  <span className="text-[11px] font-semibold text-blue-700">
                    Holy Cross College (Autonomous)
                  </span>
                </div>

                {/* Upload & Reset Buttons */}
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    id="upload-my-photo-btn"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-sm transition-all cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-white" />
                    <span>Upload Photo</span>
                  </button>

                  {customPhoto && (
                    <button
                      type="button"
                      id="reset-photo-btn"
                      onClick={handleResetPhoto}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all cursor-pointer"
                      title="Reset to default portrait"
                    >
                      <RotateCcw className="w-3 h-3 text-slate-500" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Bio & Core Pitch */}
              <div className="flex-1 text-center lg:text-left space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-full text-xs font-extrabold">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>{PERSONAL_INFO.title}</span>
                </div>

                <div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="text-base sm:text-lg text-blue-700 font-bold mt-1">
                    {PERSONAL_INFO.tagline}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {PERSONAL_INFO.bio}
                </p>

                {/* Quick Info Badges */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1 text-xs text-slate-700 font-semibold">
                  <span className="inline-flex items-center gap-1.5 bg-blue-50/80 px-3 py-1.5 rounded-xl border border-blue-200">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    {PERSONAL_INFO.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200 text-amber-900">
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    Best Paper Award (AI)
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-blue-50/80 px-3 py-1.5 rounded-xl border border-blue-200">
                    <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                    MCA 8.50 CGPA | BCA 8.78 CGPA
                  </span>
                </div>

                {/* Hero Action Buttons */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
                  <a
                    id="hero-contact-btn"
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-98"
                  >
                    <Mail className="w-4 h-4 text-white" />
                    Get in Touch
                  </a>

                  <a
                    id="hero-github-btn"
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-bold shadow-xs hover:bg-slate-50 hover:border-blue-300 transition-all"
                  >
                    <Github className="w-4 h-4 text-slate-900" />
                    GitHub Profile
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <a
                    id="hero-linkedin-btn"
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-blue-200 bg-blue-50/60 text-blue-700 text-sm font-bold shadow-xs hover:bg-blue-100 hover:border-blue-400 transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-blue-600" />
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-500" />
                  </a>
                </div>

                {/* Direct Contact Bar right on the Hero */}
                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/80 border border-slate-200 text-xs text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span className="font-bold">+91 {PERSONAL_INFO.phone}</span>
                    <button
                      type="button"
                      onClick={copyPhoneToClipboard}
                      className="p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                      title="Copy Phone Number"
                    >
                      {copiedPhone ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/80 border border-slate-200 text-xs text-slate-700">
                    <Mail className="w-3.5 h-3.5 text-blue-600" />
                    <span className="font-bold">{PERSONAL_INFO.email}</span>
                    <button
                      type="button"
                      onClick={copyEmailToClipboard}
                      className="p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                      title="Copy Email"
                    >
                      {copiedEmail ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric Highlights Grid */}
            <div className="mt-8 pt-8 border-t border-blue-100 grid grid-cols-2 md:grid-cols-4 gap-4">
              {METRICS.map((metric, i) => (
                <div key={i} className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100 flex flex-col justify-between hover:bg-blue-50/80 transition-colors">
                  <span className="text-xs text-slate-600 font-semibold leading-snug">
                    {metric.label}
                  </span>
                  <div className="mt-2 text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-[11px] text-blue-600 font-bold truncate">
                    {metric.highlight}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* EDUCATION SECTION (White Cards on Blue Canvas) */}
        <section id="education" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-blue-800/80 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Academic Background
                </h2>
                <p className="text-xs text-blue-200 font-medium">
                  Higher Education & Autonomous Degree Programs
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-blue-100 self-start sm:self-auto bg-blue-900/80 px-3.5 py-1.5 rounded-xl border border-blue-700">
              Distinction & Autonomous Honors
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.id}
                id={`edu-card-${edu.id}`}
                className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 border border-blue-100 shadow-xl hover:border-blue-300 hover:shadow-2xl transition-all flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Degree badge tag */}
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-blue-600 text-white text-xs font-extrabold rounded-bl-2xl tracking-wide shadow-xs">
                  {edu.level}
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.duration}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors pr-10">
                    {edu.degree}
                  </h3>

                  <p className="text-sm font-bold text-slate-700 mt-2">
                    {edu.institution}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-blue-50 flex items-center justify-between bg-blue-50/50 -mx-6 -mb-6 p-4 px-6 rounded-b-3xl">
                  <span className="text-xs text-slate-600 font-semibold">Cumulative Academic Score</span>
                  <span className="text-xs sm:text-sm font-black text-blue-700 bg-white px-3.5 py-1.5 rounded-xl border border-blue-200 shadow-xs">
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERNSHIPS & INDUSTRY EXPERIENCE */}
        <section id="internships" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-blue-800/80 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Industry & Research Internships
                </h2>
                <p className="text-xs text-blue-200 font-medium">
                  Practical Exposure Across Analytics, Embedded Tech, Design & Python
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-blue-100 bg-blue-900/80 px-3.5 py-1.5 rounded-xl border border-blue-700 self-start sm:self-auto">
              4 Industry Internships
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INTERNSHIPS_LIST.map((item) => (
              <div
                key={item.id}
                id={`internship-card-${item.id}`}
                className="bg-white text-slate-900 rounded-3xl p-6 border border-blue-100 shadow-xl hover:border-blue-300 hover:shadow-2xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold rounded-xl">
                      {item.domain}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-blue-500" />
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {item.company}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-blue-500" />
                    <span>{item.location}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-2">
                    Key Competencies Applied:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-slate-50 text-slate-700 text-[11px] font-semibold rounded-lg border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNICAL STACK & SKILL MATRIX */}
        <section id="skills" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-blue-800/80 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Technical Competencies
                </h2>
                <p className="text-xs text-blue-200 font-medium">
                  Programming Languages, Databases, Tools & Applied Methodologies
                </p>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 bg-[#0c1e45] p-1 rounded-2xl border border-blue-800 self-start sm:self-auto overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'all' ? 'bg-white text-blue-900 shadow-sm' : 'text-blue-200 hover:text-white'
                }`}
              >
                All Domains
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('languages')}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'languages' ? 'bg-white text-blue-900 shadow-sm' : 'text-blue-200 hover:text-white'
                }`}
              >
                Languages
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('domains')}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'domains' ? 'bg-white text-blue-900 shadow-sm' : 'text-blue-200 hover:text-white'
                }`}
              >
                Specializations
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((cat, i) => {
              if (activeTab === 'languages' && i !== 0) return null;
              if (activeTab === 'domains' && i !== 2) return null;

              return (
                <div
                  key={cat.category}
                  className="bg-white text-slate-900 rounded-3xl p-6 border border-blue-100 shadow-xl hover:border-blue-300 hover:shadow-2xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200">
                        {i === 0 && <Code2 className="w-4 h-4" />}
                        {i === 1 && <Database className="w-4 h-4" />}
                        {i === 2 && <Cpu className="w-4 h-4" />}
                        {i === 3 && <Wrench className="w-4 h-4" />}
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-wide">
                        {cat.category}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {cat.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between p-2.5 px-3 bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-400 transition-colors"
                        >
                          <span className="text-xs font-bold text-slate-800">{skill.name}</span>
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-200">
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS & SYSTEM ARCHITECTURE */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-blue-800/80 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Featured Software Projects
                </h2>
                <p className="text-xs text-blue-200 font-medium">
                  End-to-End System Design, Database Architecture & Civic Tech
                </p>
              </div>
            </div>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-800/80 hover:bg-blue-700 px-3.5 py-1.5 rounded-xl border border-blue-600 self-start sm:self-auto transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              <span>Explore GitHub Repos</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS_LIST.map((project, idx) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 border border-blue-100 shadow-xl hover:border-blue-300 hover:shadow-2xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-extrabold text-blue-600 tracking-wider uppercase">
                      Case Study 0{idx + 1}
                    </span>
                    <span className="px-3 py-0.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-200">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 font-normal">
                    {project.description}
                  </p>

                  {/* Impact / Outcome Box */}
                  <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-200 mb-4">
                    <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Key Result & Impact
                    </div>
                    <p className="text-xs text-emerald-900 leading-snug">
                      {project.outcomes}
                    </p>
                  </div>

                  {/* Architecture Details */}
                  <div className="space-y-1.5 mb-4">
                    {project.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <ChevronRight className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-slate-50 text-slate-700 text-[11px] font-semibold rounded-lg border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full p-3 px-4 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      Inspect Source Code on GitHub
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS & RESEARCH PUBLICATIONS */}
        <section id="achievements" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-blue-800/80 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Research Honors & Achievements
                </h2>
                <p className="text-xs text-blue-200 font-medium">
                  International Conference Paper Presentations, Awards & Leadership
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-300 bg-amber-950/60 px-3.5 py-1.5 rounded-xl border border-amber-500/40 self-start sm:self-auto flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              International AI Distinction
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ACHIEVEMENTS_LIST.map((ach) => (
              <div
                key={ach.id}
                id={`achievement-${ach.id}`}
                className={`p-6 rounded-3xl border transition-all flex flex-col justify-between ${
                  ach.isSpecial
                    ? 'bg-white text-slate-900 border-blue-300 shadow-2xl ring-2 ring-blue-500/30'
                    : 'bg-white text-slate-900 border-blue-100 shadow-xl hover:border-blue-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2.5 rounded-2xl shrink-0 ${
                      ach.isSpecial ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'bg-blue-50 text-blue-600 border border-blue-200'
                    }`}
                  >
                    <Award className="w-5 h-5" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {ach.title}
                      </h3>
                      {ach.isSpecial && (
                        <span className="shrink-0 px-2.5 py-1 bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider rounded-md shadow-xs">
                          Top Honor
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-normal">
                      {ach.organization}
                    </p>
                  </div>
                </div>

                {ach.date && (
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Conferred:</span>
                    <span className="inline-flex items-center gap-1 font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                      <Calendar className="w-3 h-3 text-blue-600" />
                      {ach.date}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS & CREDENTIALS */}
        <section id="certifications" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-blue-800/80 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Certifications & Diplomas
                </h2>
                <p className="text-xs text-blue-200 font-medium">
                  Verified Diplomas, Global Accreditations & Specialized Symposiums
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-blue-100 bg-blue-900/80 px-3.5 py-1.5 rounded-xl border border-blue-700 self-start sm:self-auto">
              4 Verified Accreditations
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS_LIST.map((cert) => (
              <div
                key={cert.id}
                id={`cert-item-${cert.id}`}
                className="bg-white text-slate-900 rounded-3xl p-5 sm:p-6 border border-blue-100 shadow-xl hover:border-blue-300 hover:shadow-2xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                      Verified Credential
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                    {cert.title}
                  </h3>

                  {cert.organization && (
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {cert.organization}
                    </p>
                  )}
                </div>

                {cert.date && (
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Timeline:</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                      <Calendar className="w-3 h-3 text-blue-600" />
                      {cert.date}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT & DIRECT COMMUNICATION */}
        <section id="contact" className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-blue-800/80 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-blue-900 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Contact & Communication
                </h2>
                <p className="text-xs text-blue-200 font-medium">
                  Direct Inquiries, Professional Opportunities & Collaboration
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-950/60 px-3.5 py-1.5 rounded-xl border border-emerald-500/40 self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Technical Interviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Direct Info Cards */}
            <div className="lg:col-span-1 space-y-3.5">
              
              {/* Phone Card */}
              <div className="bg-white text-slate-900 rounded-3xl p-4.5 border border-blue-100 shadow-xl flex items-center justify-between hover:border-blue-300 transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Direct Phone</div>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-sm font-extrabold text-slate-900 hover:text-blue-600 hover:underline block">
                      +91 {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  id="copy-phone-btn"
                  onClick={copyPhoneToClipboard}
                  className="p-2 text-slate-500 hover:text-blue-600 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-colors cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Email Card */}
              <div className="bg-white text-slate-900 rounded-3xl p-4.5 border border-blue-100 shadow-xl flex items-center justify-between hover:border-blue-300 transition-colors">
                <div className="flex items-center gap-3.5 overflow-hidden">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Direct Email</div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-extrabold text-slate-900 hover:text-blue-600 hover:underline truncate block">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  id="copy-email-btn"
                  onClick={copyEmailToClipboard}
                  className="p-2 text-slate-500 hover:text-blue-600 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-colors shrink-0 cursor-pointer"
                  title="Copy Email"
                >
                  {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                id="contact-github-link"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-slate-900 rounded-3xl p-4.5 border border-blue-100 shadow-xl flex items-center justify-between hover:border-blue-400 transition-colors group block"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 border border-slate-200">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">GitHub Profile</div>
                    <div className="text-sm font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      Sandhiya-Padmanaban
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </a>

              {/* LinkedIn Card */}
              <a
                id="contact-linkedin-link"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-slate-900 rounded-3xl p-4.5 border border-blue-100 shadow-xl flex items-center justify-between hover:border-blue-400 transition-colors group block"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">LinkedIn Network</div>
                    <div className="text-sm font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      sandhiya-padmanaban
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </a>
            </div>

            {/* Right Column: Direct Messaging Form */}
            <div className="lg:col-span-2 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-xl">
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Inquire about software engineering openings, technical collaborations, or research discussions.
              </p>

              {contactMessageSent ? (
                <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-3xl text-center animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="text-base font-extrabold text-emerald-900">
                    Message Dispatched Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-700 mt-1 max-w-md mx-auto">
                    Thank you for reaching out. Sandhiya will review your correspondence and respond promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 placeholder-slate-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Your Business / Personal Email
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 placeholder-slate-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder="e.g. Technical Interview Invitation / Project Opportunity"
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 placeholder-slate-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Message Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Write your note or project description here..."
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 placeholder-slate-400 transition-colors resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(contactForm.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(contactForm.message || '')}`}
                      className="text-xs font-bold text-blue-600 hover:underline transition-colors"
                    >
                      Open directly in Email Client →
                    </a>

                    <button
                      type="submit"
                      id="contact-form-submit-btn"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-all cursor-pointer shadow-md shadow-blue-600/20 active:scale-98"
                    >
                      <Send className="w-3.5 h-3.5 text-white" />
                      <span>Transmit Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Professional Footer (Blue & White) */}
      <footer className="w-full bg-[#08152e] border-t border-blue-900 py-10 mt-12 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white text-blue-900 flex items-center justify-center font-black text-xs shadow-md shadow-blue-500/20">
              SP
            </div>
            <div>
              <div className="text-sm font-black text-white tracking-tight">
                {PERSONAL_INFO.name}
              </div>
              <div className="text-xs text-blue-300 font-semibold mt-0.5">
                {PERSONAL_INFO.title}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-blue-200">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5 text-blue-300" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-blue-300" />
              {PERSONAL_INFO.email}
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-blue-300" />
              +91 {PERSONAL_INFO.phone}
            </a>
          </div>

          <div className="text-xs text-blue-300/80 font-medium">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

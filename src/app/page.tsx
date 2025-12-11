"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Github, 
  Mail, 
  MapPin, 
  Phone, 
  Download, 
  Terminal, 
  Database, 
  Smartphone, 
  Layers,
  Award,
  Send,
  Menu,
  X,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import SkillOrbit from "./components/SkillOrbit";

const PERSONAL_INFO = {
  name: "Võ Thanh Tuấn",
  role: "Backend Developer",
  phone: "0869 447 609",
  email: "vttuanit05@gmail.com",
  address: "Phú Thứ, Cái Răng, Cần Thơ",
  github: "https://github.com/tuanvtpc",
  objective: "Backend Developer với tư duy logic sắc bén, chuyên trị Java/Spring Boot & SQL. Hướng tới vị trí Tech Lead trong 5 năm tới.",
};

const EDUCATION = [
  {
    school: "FPT Polytechnic",
    period: "2023 - 2025",
    degree: "Kỹ sư Công nghệ thông tin",
    major: "Phát triển phần mềm",
    gpa: "3.67/4.0",
    awards: ["Sinh viên xuất sắc (2023 - 2025)"]
  }
];

const SKILLS = {
  backend: ["Java Servlet", "NestJS", "Spring Boot", "RESTful API"],
  frontend: ["VueJS", "ReactJS", "HTML/CSS/JS", "TypeScript"],
  mobile: ["Flutter", "Dart"],
  database: ["SQL Server", "Firebase", "Postgres"],
  tools: ["Bootstrap", "Git/GitHub", "Docker"],
};

const PROJECTS = [
  {
    title: "Hệ thống TMĐT (E-commerce)",
    role: "Fullstack Dev",
    description: "Hệ thống bán giày tích hợp thanh toán VNPAY/Momo và vận chuyển GHN. Xử lý hàng nghìn requests/giây.",
    tech: ["Spring Boot", "ReactJS", "Flutter", "SQL Server"],
    link: "https://github.com/tuanvtpc",
  },
  {
    title: "Website Bán Điện Thoại",
    role: "Backend Dev",
    description: "Xây dựng theo mô hình MVC (SSR), tối ưu hóa truy vấn SQL Server để quản lý kho hàng và đơn hàng phức tạp.",
    tech: ["Java Servlet", "JSP", "SQL Server", "MVC"],
    link: "https://github.com/tuanvtpc",
  },
  {
    title: "Web Nghe Nhạc Online",
    role: "Backend Dev",
    description: "Nền tảng streaming nhạc số. Xử lý logic nghiệp vụ phía server, bảo mật người dùng và tích hợp cổng thanh toán.",
    tech: ["Java Spring Boot", "Thymeleaf", "SQL Server"],
    link: "https://github.com/tuanvtpc",
  }
];

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Trang chủ", href: "#home" },
    { name: "Kỹ năng", href: "#skills" },
    { name: "Dự án", href: "#projects" },
    { name: "Học vấn", href: "#education" },
    { name: "Liên hệ", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold text-blue-500 tracking-tighter">
            VTT<span className="text-slate-100">.DEV</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-slate-300" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-slate-900 border-b border-slate-800 p-6 md:hidden flex flex-col gap-4 shadow-2xl">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-blue-400 block text-lg"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
    {children}
  </h2>
);

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-slate-900/50 border border-slate-800 p-6 rounded-xl hover:border-blue-500/30 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 bg-slate-800 text-blue-300 rounded-md text-xs font-medium border border-slate-700">
    {children}
  </span>
);

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500 selection:text-white font-sans">
      <Navbar />
      
      {/* 1. HERO SECTION */}
      <section id="home" className="container mx-auto px-6 pt-32 pb-20 lg:pt-48 lg:pb-32 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:w-1/2 space-y-6"
        >
          <div className="space-y-2">
            <h2 className="text-blue-400 font-medium tracking-wide">HELLO WORLD, I'M</h2>
            <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <h3 className="text-2xl text-slate-400 font-medium">
              <span className="text-blue-500">&lt;</span> {PERSONAL_INFO.role} <span className="text-blue-500">/&gt;</span>
            </h3>
          </div>
          
          <p className="text-slate-400 leading-relaxed max-w-xl text-lg">
            {PERSONAL_INFO.objective}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#contact"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-blue-900/20"
            >
              <Send size={18} /> Kết nối ngay
            </a>
            <a href={PERSONAL_INFO.github} target="_blank" className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-6 py-3 rounded-lg font-medium transition-colors">
              <Github size={18} /> Github
            </a>
          </div>
        </motion.div>

        {/* Avatar Area */}
        {/* Avatar Area - Đã thay bằng hiệu ứng 3D Skill Orbit */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          className="lg:w-1/2 flex justify-center lg:justify-end py-10 lg:py-0 relative z-10"
        >
           {/* Sử dụng Component 3D mới */}
           <SkillOrbit />
        </motion.div>
      </section>

      {/* 2. SKILLS SECTION */}
      <section id="skills" className="bg-slate-900/30 py-24 border-y border-slate-800/50">
        <div className="container mx-auto px-6">
          <SectionTitle><Terminal className="text-blue-500"/> Kỹ năng chuyên môn</SectionTitle>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <div className="flex items-center gap-3 mb-4 text-white">
                <Database size={24} className="text-blue-400"/>
                <h3 className="font-bold text-lg">Backend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS.backend.map(s => <Badge key={s}>{s}</Badge>)}
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-3 mb-4 text-white">
                <Layers size={24} className="text-purple-400" />
                <h3 className="font-bold text-lg">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS.frontend.map(s => <Badge key={s}>{s}</Badge>)}
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-3 mb-4 text-white">
                <Smartphone size={24} className="text-green-400" />
                <h3 className="font-bold text-lg">Mobile</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS.mobile.map(s => <Badge key={s}>{s}</Badge>)}
              </div>
            </Card>
             <Card>
              <div className="flex items-center gap-3 mb-4 text-white">
                <Terminal size={24} className="text-orange-400" />
                <h3 className="font-bold text-lg">Tools & DB</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[...SKILLS.database, ...SKILLS.tools].map(s => <Badge key={s}>{s}</Badge>)}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. PROJECTS SECTION */}
      <section id="projects" className="container mx-auto px-6 py-24">
        <SectionTitle><Layers className="text-blue-500"/> Dự án tiêu biểu</SectionTitle>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-30 transition duration-500 blur"></div>
              <Card className="h-full flex flex-col relative bg-slate-950">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-sm text-blue-500 font-medium mt-1">{project.role}</p>
                  </div>
                  <Link href={project.link} target="_blank" className="text-slate-500 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </Link>
                </div>
                
                <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                        {t}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* 4. EDUCATION SECTION */}
      <section id="education" className="bg-slate-900/30 py-24 border-y border-slate-800/50">
        <div className="container mx-auto px-6">
           <SectionTitle><Award className="text-blue-500"/> Học vấn & Thành tích</SectionTitle>
           
           <div className="max-w-3xl space-y-8">
              {EDUCATION.map((edu, index) => (
                <div key={index} className="flex gap-4 md:gap-8 pl-4 md:pl-0">
                  <div className="hidden md:flex flex-col items-center">
                    <div className="w-px h-full bg-slate-800 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className="text-blue-400 font-mono text-sm mb-2 block">{edu.period}</span>
                    <h3 className="text-2xl font-bold text-white mb-1">{edu.school}</h3>
                    <p className="text-lg text-slate-300">{edu.degree} - {edu.major}</p>
                    <p className="text-slate-500 mt-1">GPA: <span className="text-white font-bold">{edu.gpa}</span></p>
                    
                    <div className="mt-4 p-4 bg-slate-950 rounded-lg border border-slate-800 inline-block">
                        <p className="text-yellow-500 font-medium flex items-center gap-2">
                             <Award size={18}/> {edu.awards[0]}
                        </p>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION - GIỐNG MẪU */}
      <section id="contact" className="container mx-auto px-6 py-24">
        <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                
                {/* Cột trái: Thông tin */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-4xl font-bold text-white mb-4">Kết nối với tôi</h2>
                        <p className="text-slate-400 leading-relaxed">
                            Nếu bạn có dự án muốn thảo luận, hoặc chỉ đơn giản là muốn chào hỏi, đừng ngần ngại gửi tin nhắn cho tôi. Tôi luôn sẵn sàng lắng nghe các cơ hội mới.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800 text-blue-500 shrink-0">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-medium mb-1">Email</h4>
                                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-400 hover:text-blue-400 transition-colors text-sm block">
                                    {PERSONAL_INFO.email}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800 text-blue-500 shrink-0">
                                <Phone size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-medium mb-1">Điện thoại</h4>
                                <a href={`tel:${PERSONAL_INFO.phone.replace(/ /g,'')}`} className="text-slate-400 hover:text-blue-400 transition-colors text-sm block">
                                    {PERSONAL_INFO.phone}
                                </a>
                            </div>
                        </div>

                         <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800 text-blue-500 shrink-0">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-medium mb-1">Địa chỉ</h4>
                                <span className="text-slate-400 text-sm block">
                                    {PERSONAL_INFO.address}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cột phải: Form */}
                <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6">Gửi tin nhắn trực tiếp</h3>
                    <form className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Họ và Tên</label>
                            <input 
                                type="text" 
                                placeholder="John Doe"
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Email</label>
                            <input 
                                type="email" 
                                placeholder="email@example.com"
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Nội dung tin nhắn</label>
                            <textarea 
                                rows={4}
                                placeholder="Nội dung tin nhắn của bạn..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600 resize-none"
                            ></textarea>
                        </div>

                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 mt-2">
                            <Send size={18} /> Gửi tin nhắn
                        </button>
                    </form>
                </div>

            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm bg-slate-950">
        <p>© 2024 {PERSONAL_INFO.name}. All rights reserved.</p>
        <p className="mt-2 text-xs">Built with Next.js, Tailwind CSS & Framer Motion</p>
      </footer>

    </main>
  );
}
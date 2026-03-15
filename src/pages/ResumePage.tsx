import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Download, Printer, Mail, Phone, MapPin, Github, Linkedin, FileText, Moon, Sun, MessageCircle, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import type { Easing } from "framer-motion";

const easeOut: Easing = [0.25, 0.46, 0.45, 0.94];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: easeOut },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const ResumePage = () => {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [showAccessModal, setShowAccessModal] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const handleDownloadRequest = () => setShowAccessModal(true);

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <ParticleBackground />
      {/* Top bar */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="print:hidden sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
      >
        <div className="container mx-auto flex items-center justify-between h-14 px-6">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </a>
          <div className="flex items-center gap-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleDownloadRequest}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-gradient-btn text-sm font-medium">
              <Download size={14} /> Request Download
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium border border-border">
              <Printer size={14} /> Print
            </motion.button>
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Resume Content */}
      <div className="container mx-auto max-w-4xl px-6 py-10 print:py-2 print:max-w-none">
        <motion.div ref={resumeRef} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="bg-card border border-border rounded-2xl print:rounded-none print:border-0 shadow-xl overflow-hidden">

          {/* Header */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] p-6 print:p-4 text-white relative overflow-hidden">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/5 print:hidden" />
            <h1 className="text-3xl font-extrabold tracking-tight relative z-10">LABAN WANJALA</h1>
            <p className="text-base font-medium mt-1 opacity-95 relative z-10">Information Technology Student</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-xs opacity-95 relative z-10">
              <span className="flex items-center gap-1"><Mail size={12} /> labanrigs2@gmail.com</span>
              <span className="flex items-center gap-1"><Phone size={12} /> +254 114 700 455</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> Nairobi, Kenya</span>
              <span className="flex items-center gap-1"><Github size={12} /> github.com/labanrigs</span>
              <span className="flex items-center gap-1"><Linkedin size={12} /> linkedin.com/in/labanrigs</span>
            </div>
          </motion.div>

          <div className="p-6 print:p-4 space-y-5 text-[13px]">
            {/* Professional Summary */}
            <Section title="Professional Summary" index={0}>
              <p className="text-foreground/90 leading-relaxed">
                A motivated and detail-oriented Information Technology student at Karatina University with a strong passion for technology, troubleshooting, networking, and system support. Experienced in web development, IT support, and cybersecurity fundamentals. Eager to apply academic knowledge and hands-on skills in a professional environment to drive organizational success through innovative IT solutions.
              </p>
            </Section>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-5">
                {/* Education */}
                <Section title="Education" index={1}>
                  <div className="space-y-2">
                    <div className="p-3 rounded-lg bg-secondary/40 border border-border">
                      <h4 className="font-bold text-foreground text-[13px]">BSc. Information Technology</h4>
                      <p className="text-[12px] text-foreground/70">Karatina University — Expected 2026</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/40 border border-border">
                      <h4 className="font-bold text-foreground text-[13px]">KCSE</h4>
                      <p className="text-[12px] text-foreground/70">Completed 2021</p>
                    </div>
                  </div>
                </Section>

                {/* Work Experience */}
                <Section title="Work Experience" index={2}>
                  <div className="space-y-3">
                    {[
                      { role: "IT Support Intern", company: "Huruma Sub County Hospital, Eldoret", period: "Jan 2025 – Present",
                        duties: ["Providing technical support and troubleshooting hardware/software issues", "Managing hospital information systems and ensuring data security", "Maintaining network infrastructure and assisting with system updates"] },
                      { role: "Freelance Web Developer", company: "Self-employed (Remote)", period: "Jan 2023 – Present",
                        duties: ["Developed responsive websites using React, Tailwind CSS & Node.js", "Delivered 5+ client projects with focus on performance & UX"] },
                      { role: "Tech Community Lead", company: "Karatina University Tech Club", period: "Sep 2022 – Present",
                        duties: ["Organized workshops on web development and cybersecurity", "Mentored junior students in programming fundamentals"] },
                    ].map((exp, i) => (
                      <motion.div key={i} variants={fadeUp} custom={i} className="p-3 rounded-lg bg-secondary/30 border border-border">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <h4 className="font-bold text-foreground">{exp.role}</h4>
                          <span className="text-primary font-mono text-[11px] font-semibold">@ {exp.company}</span>
                        </div>
                        <p className="text-[11px] text-foreground/60 font-mono mb-1">{exp.period}</p>
                        <ul className="space-y-0.5">
                          {exp.duties.map(d => (
                            <li key={d} className="flex items-start gap-1.5 text-foreground/90">
                              <span className="text-primary font-bold mt-0.5">▹</span>{d}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </Section>
              </div>

              <div className="space-y-5">
                {/* Technical Skills */}
                <Section title="Technical Skills" index={3}>
                  <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-0.5">
                    {[
                      "Computer Troubleshooting & Hardware Maintenance",
                      "Software Installation & Configuration",
                      "Microsoft Office Suite (Word, Excel, PowerPoint)",
                      "Networking Basics (TCP/IP, DNS, DHCP)",
                      "Operating Systems (Windows & Linux)",
                      "Web Development (React, Node.js, Tailwind CSS)",
                      "Basic Programming (Python, JavaScript, TypeScript)",
                      "Database Management (MySQL, PostgreSQL)",
                      "Version Control (Git & GitHub)",
                      "Cybersecurity Fundamentals",
                      "Cloud Computing (Google Cloud Platform)",
                      "IT Help Desk & Support",
                    ].map((s, i) => (
                      <motion.div key={s} variants={fadeUp} custom={i} className="flex items-center gap-1.5 text-foreground/90 py-0.5">
                        <span className="text-primary font-bold">▹</span>{s}
                      </motion.div>
                    ))}
                  </motion.div>
                </Section>

                {/* Core Competencies */}
                <Section title="Core Competencies" index={4}>
                  <div className="flex flex-wrap gap-2">
                    {["Problem Solving", "Teamwork", "Communication", "Adaptability", "Quick Learning"].map(c => (
                      <span key={c} className="px-3 py-1 rounded-full text-[12px] font-medium bg-primary/10 text-primary border border-primary/20">
                        {c}
                      </span>
                    ))}
                  </div>
                </Section>

                {/* Projects */}
                <Section title="Projects" index={5}>
                  <div className="space-y-2">
                    {[
                      { name: "NOVA", desc: "Hospital management system for patient records and scheduling" },
                      { name: "WITHYOU", desc: "E-commerce platform with product management, cart & payment integration" },
                      { name: "TASKLINKWORLD", desc: "Freelancer marketplace connecting job seekers with opportunities" },
                      { name: "SOCIALLOOP", desc: "Social media platform for content creators with engagement tools" },
                      { name: "PAMOJABET", desc: "Sports prediction and betting platform with real-time odds" },
                      { name: "RIGS AI", desc: "AI-powered website management and creation tool" },
                      { name: "GUARDIAN EYE", desc: "Rigs mobile security — auto-captures selfie & alerts on failed password attempts" },
                    ].map((p, i) => (
                      <motion.div key={p.name} variants={fadeUp} custom={i} className="p-2.5 rounded-lg border border-border bg-secondary/30">
                        <h4 className="font-bold text-foreground flex items-center gap-1.5">
                          <FileText size={12} className="text-primary" />{p.name}
                        </h4>
                        <p className="text-[12px] text-foreground/70 mt-0.5">{p.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </Section>

                {/* Languages */}
                <Section title="Languages" index={6}>
                  <div className="flex gap-4">
                    <div className="p-2.5 rounded-lg bg-secondary/30 border border-border">
                      <h4 className="font-bold text-foreground">English</h4>
                      <p className="text-[11px] text-foreground/70">Fluent (Written & Spoken)</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-secondary/30 border border-border">
                      <h4 className="font-bold text-foreground">Swahili</h4>
                      <p className="text-[11px] text-foreground/70">Native Speaker</p>
                    </div>
                  </div>
                </Section>
              </div>
            </div>

            {/* Download Section - contact modal */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="no-pdf print:hidden mt-6 p-5 rounded-2xl bg-gradient-to-r from-[hsl(200,100%,60%)]/10 via-[hsl(260,100%,65%)]/10 to-[hsl(300,100%,65%)]/10 border border-primary/20 text-center">
              <h3 className="text-base font-bold text-foreground mb-1">📄 Download My Resume</h3>
              <p className="text-xs text-foreground/70 mb-3">To download, please request access from me directly.</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleDownloadRequest}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-gradient-btn text-sm font-semibold">
                <Download size={14} /> Request Download Access
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Access Request Modal */}
      <AnimatePresence>
        {showAccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            onClick={() => setShowAccessModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full p-8 rounded-2xl bg-card border border-border shadow-2xl text-center"
            >
              <button
                onClick={() => setShowAccessModal(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={20} />
              </button>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageCircle size={28} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Request Download Access</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                To protect my professional documents, downloading is restricted. Please contact me directly to request a copy of my Resume.
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:labanrigs2@gmail.com?subject=Request%20for%20Resume%20Download%20Access"
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  📧 Email Me — labanrigs2@gmail.com
                </a>
                <a
                  href="https://wa.me/254114700455?text=Hi%20Laban%2C%20I%27d%20like%20to%20request%20a%20copy%20of%20your%20Resume."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-secondary transition-colors"
                >
                  💬 WhatsApp — +254 114 700 455
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Section = ({ title, children, index }: { title: string; children: React.ReactNode; index: number }) => (
  <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.04 }}>
    <h3 className="text-sm font-extrabold text-foreground mb-2 pb-1.5 border-b border-border flex items-center gap-2">
      <motion.span initial={{ width: 0 }} whileInView={{ width: 16 }} viewport={{ once: true }}
        transition={{ duration: 0.3, delay: 0.1 }} className="h-0.5 bg-primary inline-block" />
      {title}
    </h3>
    {children}
  </motion.div>
);

export default ResumePage;

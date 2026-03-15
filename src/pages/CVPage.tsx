import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Download, Mail, Phone, MapPin, Github, Linkedin, Printer, FileText, Moon, Sun, MessageCircle, X } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import ParticleBackground from "@/components/ParticleBackground";
import type { Easing } from "framer-motion";

const easeOut: Easing = [0.25, 0.46, 0.45, 0.94];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: easeOut },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: easeOut } },
};

const CVPage = () => {
  const [visitCount, setVisitCount] = useState<number | null>(null);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const cvRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    supabase.from("visits").insert({ page: "/cv" }).then();
    supabase.from("visits").select("id", { count: "exact", head: true }).then(({ count }) => {
      setVisitCount(count ?? 0);
    });
  }, []);

  const handlePrint = () => window.print();

  const [showAccessModal, setShowAccessModal] = useState(false);

  const handleDownloadRequest = () => setShowAccessModal(true);

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <ParticleBackground />
      {/* Top bar */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="print:hidden sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
      >
        <div className="container mx-auto flex items-center justify-between h-14 px-6">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </a>
          <div className="flex items-center gap-3">
            {visitCount !== null && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xs text-muted-foreground font-mono bg-secondary px-3 py-1 rounded-full"
              >
                👁 {visitCount.toLocaleString()} visits
              </motion.span>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadRequest}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-gradient-btn text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Download size={14} /> Request Download
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors border border-border"
            >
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

      {/* CV Content */}
      <div className="container mx-auto max-w-4xl px-6 py-10 print:py-4 print:max-w-none">
        <motion.div
          ref={cvRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-card border border-border rounded-2xl print:rounded-none print:border-0 print:shadow-none shadow-xl overflow-hidden"
        >
          {/* Header */}
          <CVHeader />

          <div className="p-8 print:p-6 space-y-8">
            <AnimatedSection title="Profile Summary" index={0}>
              <p className="text-foreground/90 leading-relaxed text-[15px]">
                A motivated and detail-oriented Information Technology student at Karatina University with a strong passion for technology, troubleshooting, networking, and system support. Experienced in web development, IT support, and cybersecurity fundamentals. Eager to apply academic knowledge and hands-on skills in a professional environment to drive organizational success through innovative IT solutions.
              </p>
            </AnimatedSection>

            <AnimatedSection title="Career Objective" index={1}>
              <p className="text-foreground/90 leading-relaxed text-[15px]">
                To secure a challenging position in the IT industry where I can leverage my technical skills, problem-solving abilities, and passion for technology to gain hands-on experience while contributing meaningfully to organizational growth and digital transformation.
              </p>
            </AnimatedSection>

            <AnimatedSection title="Education" index={2}>
              <div className="space-y-4">
                <motion.div variants={scaleIn} className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="font-bold text-foreground text-[15px]">Bachelor of Science in Information Technology</h4>
                  <p className="text-sm text-foreground/70 mt-1">Karatina University — Expected Graduation: 2026</p>
                </motion.div>
                <motion.div variants={scaleIn} className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="font-bold text-foreground text-[15px]">Kenya Certificate of Secondary Education (KCSE)</h4>
                  <p className="text-sm text-foreground/70 mt-1">Completed: 2021</p>
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection title="Technical Skills" index={3}>
              <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 gap-x-8 gap-y-1">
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
                ].map((skill, i) => (
                  <motion.div
                    key={skill}
                    variants={fadeUp}
                    custom={i}
                    className="flex items-start gap-2 text-[14px] text-foreground/90 py-1.5 hover:text-foreground transition-colors"
                  >
                    <span className="text-primary mt-0.5 font-bold">▹</span> {skill}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatedSection>

            <AnimatedSection title="Work Experience" index={4}>
              <CVExperience />
            </AnimatedSection>

            <AnimatedSection title="Projects" index={5}>
              <CVProjects />
            </AnimatedSection>

            <AnimatedSection title="Technical Knowledge" index={6}>
              <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-3 gap-x-8 gap-y-1">
                {[
                  "Network Administration",
                  "System Administration",
                  "IT Service Management",
                  "Data Backup & Recovery",
                  "Information Security",
                  "Cloud Infrastructure",
                  "Agile Methodology",
                  "Technical Documentation",
                  "User Training & Support",
                ].map((k, i) => (
                  <motion.div key={k} variants={fadeUp} custom={i} className="flex items-center gap-2 text-[14px] text-foreground/90 py-1.5">
                    <span className="text-primary font-bold">▹</span> {k}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatedSection>

            <AnimatedSection title="Languages" index={7}>
              <div className="flex gap-8">
                <motion.div whileHover={{ scale: 1.05 }} className="p-4 rounded-xl bg-secondary/30 border border-border">
                  <h4 className="font-bold text-foreground text-[15px]">English</h4>
                  <p className="text-[13px] text-foreground/70 mt-1">Fluent (Written & Spoken)</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="p-4 rounded-xl bg-secondary/30 border border-border">
                  <h4 className="font-bold text-foreground text-[15px]">Swahili</h4>
                  <p className="text-[13px] text-foreground/70 mt-1">Native Speaker</p>
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection title="Certifications" index={8}>
              <div className="space-y-2">
                {[
                  { name: "Karatina University Innovation Award", year: "2025" },
                  { name: "Google Cloud Certification", year: "2024" },
                  { name: "Huawei Online Certification", year: "2024" },
                  { name: "Google Analytics Certification", year: "2023" },
                  { name: "Karatina University Hackathon", year: "2022" },
                ].map((c, i) => (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ x: 6 }}
                    className="flex items-center justify-between text-[14px] p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <span className="text-foreground/90 flex items-center gap-2 font-medium">
                      <span className="text-primary font-bold">▹</span> {c.name}
                    </span>
                    <span className="font-mono text-xs text-primary font-semibold bg-primary/10 px-2 py-0.5 rounded">{c.year}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection title="Referees" index={9}>
              <p className="text-[14px] text-foreground/70 italic">Available upon request.</p>
            </AnimatedSection>

            {/* Download section - now shows contact modal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="print:hidden mt-8 p-6 rounded-2xl bg-gradient-to-r from-[hsl(200,100%,60%)]/10 via-[hsl(260,100%,65%)]/10 to-[hsl(300,100%,65%)]/10 border border-primary/20 text-center"
            >
              <h3 className="text-lg font-bold text-foreground mb-2">📄 Download My CV</h3>
              <p className="text-sm text-foreground/70 mb-4">
                To download this CV, please request access from me directly.
              </p>
              <div className="flex items-center justify-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownloadRequest}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-gradient-btn text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <Download size={16} /> Request Download Access
                </motion.button>
              </div>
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
              <h3 className="text-xl font-bold text-foreground mb-2">
                Request Download Access
              </h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                To protect my professional documents, downloading is restricted. Please contact me directly to request a copy of my CV.
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:labanrigs2@gmail.com?subject=Request%20for%20CV%20Download%20Access"
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  📧 Email Me — labanrigs2@gmail.com
                </a>
                <a
                  href="https://wa.me/254114700455?text=Hi%20Laban%2C%20I%27d%20like%20to%20request%20a%20copy%20of%20your%20CV."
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

/* ─── Sub-components ─── */

const CVHeader = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    className="bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] p-8 print:p-6 text-white relative overflow-hidden"
  >
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/5 print:hidden"
    />
    <motion.div
      animate={{ rotate: -360 }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/5 print:hidden"
    />
    <motion.h1
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="text-3xl sm:text-4xl font-extrabold tracking-tight relative z-10"
    >
      LABAN WANJALA
    </motion.h1>
    <motion.p
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="text-lg font-medium mt-1 opacity-95 relative z-10"
    >
      Information Technology Student
    </motion.p>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm opacity-95 relative z-10"
    >
      <span className="flex items-center gap-1.5 font-medium"><Mail size={14} /> labanrigs2@gmail.com</span>
      <span className="flex items-center gap-1.5 font-medium"><Phone size={14} /> +254 114 700 455</span>
      <span className="flex items-center gap-1.5 font-medium"><MapPin size={14} /> Nairobi, Kenya</span>
      <span className="flex items-center gap-1.5 font-medium"><Github size={14} /> github.com/labanrigs</span>
      <span className="flex items-center gap-1.5 font-medium"><Linkedin size={14} /> linkedin.com/in/labanrigs</span>
    </motion.div>
  </motion.div>
);

const experiences = [
  {
    role: "IT Support Intern",
    company: "Huruma Sub County Hospital, Eldoret",
    period: "Jan 2025 – Present",
    duties: [
      "Providing technical support and troubleshooting hardware and software issues across departments",
      "Managing hospital information systems and ensuring data security compliance",
      "Maintaining network infrastructure and assisting with system updates",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed (Remote)",
    period: "Jan 2023 – Present",
    duties: [
      "Designed and developed responsive websites for small businesses using React, Tailwind CSS, and Node.js",
      "Delivered 5+ client projects with focus on performance and user experience",
      "Managed project timelines and client communication independently",
    ],
  },
  {
    role: "Tech Community Lead",
    company: "Karatina University Tech Club",
    period: "Sep 2022 – Present",
    duties: [
      "Organized workshops on web development and cybersecurity for students",
      "Mentored junior students in programming fundamentals and IT skills",
    ],
  },
];

const CVExperience = () => (
  <div className="space-y-6">
    {experiences.map((exp, i) => (
      <motion.div
        key={exp.role + exp.company}
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: i * 0.1 }}
        className="p-5 rounded-xl bg-secondary/30 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
      >
        <div className="flex flex-wrap items-baseline gap-x-3 mb-1">
          <h4 className="font-bold text-foreground text-[15px]">{exp.role}</h4>
          <span className="text-sm text-primary font-mono font-semibold">@ {exp.company}</span>
        </div>
        <p className="text-xs text-foreground/60 mb-3 font-mono font-medium">{exp.period}</p>
        <ul className="space-y-1.5">
          {exp.duties.map((d) => (
            <li key={d} className="flex items-start gap-2 text-[14px] text-foreground/90">
              <span className="text-primary mt-0.5 font-bold">▹</span> {d}
            </li>
          ))}
        </ul>
      </motion.div>
    ))}
  </div>
);

const projects = [
  { name: "WITHYOU", desc: "E-commerce platform with product management, cart system, and payment integration" },
  { name: "SOCIALLOOP", desc: "Social media platform for content creators with engagement tools" },
  { name: "TASKLINKWORLD", desc: "Freelancer marketplace connecting job seekers with opportunities" },
  { name: "NOVA", desc: "Hospital management system for patient records and scheduling" },
  { name: "PAMOJABET", desc: "Sports prediction and betting platform with real-time odds" },
  { name: "RIGS AI", desc: "AI-powered website management and creation tool" },
  { name: "GUARDIAN EYE", desc: "Advanced Rigs mobile security system — auto-captures selfie & sends to registered email after 2 failed password attempts on stolen phones" },
];

const CVProjects = () => (
  <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 gap-4">
    {projects.map((p, i) => (
      <motion.div
        key={p.name}
        variants={fadeUp}
        custom={i}
        whileHover={{ scale: 1.03, y: -3 }}
        className="p-4 rounded-xl border border-border bg-secondary/30 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-default"
      >
        <h4 className="font-bold text-foreground text-[15px] flex items-center gap-2">
          <FileText size={14} className="text-primary" /> {p.name}
        </h4>
        <p className="text-[13px] text-foreground/70 mt-1.5 leading-relaxed">{p.desc}</p>
      </motion.div>
    ))}
  </motion.div>
);

const AnimatedSection = ({ title, children, index }: { title: string; children: React.ReactNode; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: index * 0.05 }}
  >
    <h3 className="text-lg font-extrabold text-foreground mb-3 pb-2 border-b border-border flex items-center gap-2">
      <motion.span
        initial={{ width: 0 }}
        whileInView={{ width: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="h-0.5 bg-primary inline-block"
      />
      {title}
    </h3>
    {children}
  </motion.div>
);

export default CVPage;

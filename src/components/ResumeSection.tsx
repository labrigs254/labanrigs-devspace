import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Award, Calendar, MapPin, Sparkles, Send, CheckCircle, X, FileText } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const defaultResume = {
  experiences: [
    { role: "IT Support Intern", company: "Huruma Sub County Hospital, Eldoret", location: "Eldoret, Kenya", period: "Jan 2025 – Present", description: "Providing IT support, managing hospital information systems." },
    { role: "IT Support Intern", company: "Kenya Power & Lighting Company", location: "Kenya", period: "Jun 2024 – Aug 2024", description: "Provided technical support, maintained network infrastructure." },
    { role: "Freelance Web Developer", company: "Self-employed", location: "Remote", period: "Jan 2023 – Present", description: "Designed and developed responsive websites for small businesses." },
    { role: "Tech Community Lead", company: "Karatina University Tech Club", location: "Karatina, Kenya", period: "Sep 2022 – Present", description: "Organized workshops on web development and cybersecurity." },
  ],
  certifications: [
    { name: "Karatina University Innovation", issuer: "Karatina University", year: "2025" },
    { name: "Google Cloud Certification", issuer: "Google Cloud", year: "2024" },
    { name: "Huawei Online Certification", issuer: "Huawei", year: "2024" },
    { name: "Google Analytics Certification", issuer: "Google", year: "2023" },
    { name: "Karatina University Hackathon", issuer: "Karatina University", year: "2022" },
  ],
};

const ResumeSection = () => {
  const { data: resume } = useSiteContent("resume", defaultResume);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [docType, setDocType] = useState<"CV" | "Resume">("CV");
  const [reqEmail, setReqEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const openRequest = (type: "CV" | "Resume") => {
    setDocType(type);
    setReqEmail("");
    setSent(false);
    setShowRequestModal(true);
  };

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqEmail.trim()) { toast.error("Please enter your email."); return; }
    setSending(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          name: `${docType} Request`,
          email: reqEmail.trim(),
          message: `Hi Laban,\n\nI would like to request your ${docType}.\n\nPlease send it to: ${reqEmail.trim()}\n\nThank you!`,
        },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setSent(true);
      toast.success(`${docType} request sent! Laban will get back to you.`);
      setTimeout(() => { setShowRequestModal(false); setSent(false); }, 3000);
    } catch {
      toast.error("Failed to send request. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="resume" className="section-padding bg-section-alt">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="font-mono text-pink text-base sm:text-lg mr-2">06.</span>Resume & CV
          </h2>
          <motion.div initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="h-0.5 bg-gradient-to-r from-primary to-pink mb-4" />
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
            <p className="text-muted-foreground text-xs sm:text-sm">A summary of my professional journey so far.</p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <motion.button onClick={() => openRequest("CV")}
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-primary-foreground font-medium text-xs sm:text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                <FileText size={14} /> Request Full CV
              </motion.button>
              <motion.button onClick={() => openRequest("Resume")}
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg border border-primary text-primary font-medium text-xs sm:text-sm hover:bg-primary/10 transition-colors">
                <FileText size={14} /> Request Resume
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-3">
            <motion.h3 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex items-center gap-2 font-semibold text-foreground mb-6 sm:mb-8 font-mono text-xs sm:text-sm uppercase tracking-wide">
              <Briefcase size={16} className="text-primary" /> Experience
            </motion.h3>
            <div className="relative">
              <motion.div initial={{ height: 0 }} whileInView={{ height: "100%" }} viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute left-[7px] top-2 w-0.5 bg-gradient-to-b from-primary via-primary/40 to-transparent" />
              <div className="space-y-6 sm:space-y-10">
                {resume.experiences.map((exp: any, i: number) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.15, type: "spring", stiffness: 100 }} className="relative pl-7 sm:pl-8 group">
                    <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.15 + 0.2, type: "spring", stiffness: 300 }}
                      className="absolute left-0 top-2 w-[13px] h-[13px] sm:w-[15px] sm:h-[15px] rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors duration-300" />
                    <motion.div whileHover={{ y: -3, boxShadow: "0 10px 30px -10px hsl(174 72% 50% / 0.15)" }}
                      className="p-3.5 sm:p-5 rounded-xl bg-card border border-border group-hover:border-primary/30 transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-0.5 mb-1.5 sm:mb-2">
                        <h4 className="font-bold text-foreground text-sm sm:text-base">{exp.role}</h4>
                        <span className="text-primary font-mono text-xs sm:text-sm font-semibold">@ {exp.company}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1 text-[10px] sm:text-xs text-muted-foreground mb-2 sm:mb-3">
                        <span className="flex items-center gap-1"><Calendar size={11} /> {exp.period}</span>
                        <span className="flex items-center gap-1"><MapPin size={11} /> {exp.location}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">{exp.description}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <motion.h3 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="flex items-center gap-2 font-semibold text-foreground mb-6 sm:mb-8 font-mono text-xs sm:text-sm uppercase tracking-wide">
              <Award size={16} className="text-primary" /> Certifications
            </motion.h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
              {resume.certifications.map((cert: any, i: number) => (
                <motion.div key={i} initial={{ opacity: 0, y: 25, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, type: "spring", stiffness: 150 }}
                  whileHover={{ scale: 1.04, y: -3, boxShadow: "0 10px 30px -10px hsl(174 72% 50% / 0.15)" }}
                  className="p-3 sm:p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 cursor-default">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <motion.div initial={{ rotate: -15, scale: 0 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3, type: "spring", stiffness: 200 }}>
                      <Sparkles size={18} className="text-primary mt-0.5 shrink-0" />
                    </motion.div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-foreground leading-snug mb-0.5 sm:mb-1">{cert.name}</h4>
                      <p className="text-[10px] sm:text-xs text-muted-foreground">{cert.issuer}</p>
                      <span className="inline-block mt-1.5 sm:mt-2 px-2 sm:px-2.5 py-0.5 rounded-md text-[10px] sm:text-xs font-mono font-semibold bg-primary/10 text-primary">{cert.year}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Document Request Modal */}
      <AnimatePresence>
        {showRequestModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-background/80 backdrop-blur-sm p-0 sm:p-4"
            onClick={() => setShowRequestModal(false)}>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-md p-6 sm:p-8 rounded-t-2xl sm:rounded-2xl bg-card border border-border shadow-2xl">
              <button onClick={() => setShowRequestModal(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
                <X size={18} />
              </button>
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText size={22} className="text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground text-center mb-1">Request {docType}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground text-center mb-5 sm:mb-6">
                Enter your email and I'll send you my {docType} directly.
              </p>
              {sent ? (
                <div className="text-center space-y-3">
                  <CheckCircle size={36} className="mx-auto text-primary" />
                  <p className="text-sm text-foreground font-medium">Request sent successfully!</p>
                  <p className="text-xs text-muted-foreground">I'll send your {docType} to <strong>{reqEmail}</strong> shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleRequest} className="space-y-3 sm:space-y-4">
                  <div className="flex gap-2">
                    {(["CV", "Resume"] as const).map(type => (
                      <button key={type} type="button" onClick={() => setDocType(type)}
                        className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                          docType === type
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                        }`}>
                        {type}
                      </button>
                    ))}
                  </div>
                  <input type="email" required placeholder="Your email address" value={reqEmail}
                    onChange={e => setReqEmail(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all text-sm" />
                  <motion.button type="submit" disabled={sending} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-white font-semibold text-xs sm:text-sm disabled:opacity-50">
                    <Send size={14} /> {sending ? "Sending..." : `Request ${docType}`}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ResumeSection;

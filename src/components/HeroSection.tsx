import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, FolderOpen, Mail, Sparkles, Shield, X, FileText } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useSiteContent } from "@/hooks/useSiteContent";
import profileImg from "@/assets/profile-photo.jpeg";
import TypingEffect from "./TypingEffect";
import ParticleBackground from "./ParticleBackground";

const defaultHero = {
  name: "Laban Rigs",
  roles: ["Software Developer", "Full-Stack Developer"],
  greeting: "Welcome! I'm",
  subtitle: "👋 Nice to meet you! Let's build something amazing.",
  bio: "An Information Technology student passionate about software development.",
  university: "Karatina University",
};

const HeroSection = () => {
  const { data: hero } = useSiteContent("hero", defaultHero);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminAccessCode, setAdminAccessCode] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleAdminLogin = async () => {
    if (adminAccessCode !== "41555727") {
      toast({ title: "Access Denied", description: "Invalid security code.", variant: "destructive" });
      return;
    }

    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: adminEmail, password: adminPassword });
    if (error) {
      toast({ title: "Access Denied", description: error.message, variant: "destructive" });
      setAuthLoading(false);
      return;
    }
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      const { data } = await supabase.from("admin_users").select("id").eq("user_id", session.user.id).maybeSingle();
      if (data) {
        toast({ title: "Welcome back, Admin!" });
        navigate("/admin");
      } else {
        await supabase.auth.signOut();
        toast({ title: "Access Denied", description: "Not an admin account.", variant: "destructive" });
      }
    }
    setAuthLoading(false);
    setShowAdminModal(false);
  };

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 py-16 sm:py-20 md:py-28 pt-24 sm:pt-28 overflow-hidden">
      <ParticleBackground />
      <motion.div animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <motion.div animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 w-56 sm:w-80 h-56 sm:h-80 rounded-full bg-pink/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
            className="text-center lg:text-left w-full">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="font-mono text-primary text-xs sm:text-sm mb-3 sm:mb-4 flex items-center gap-2 justify-center lg:justify-start">
              <Sparkles size={14} /> {hero.greeting}
            </motion.p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-1 sm:mb-2">
              <motion.span className="inline-block bg-gradient-to-r from-primary via-[hsl(260,100%,65%)] to-[hsl(330,80%,60%)] bg-clip-text text-transparent bg-[length:200%_auto]"
                animate={{ backgroundPosition: ["0% center", "100% center", "0% center"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                {hero.name}
              </motion.span>
            </h1>

            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-muted-foreground mb-2 h-8 sm:h-10">
              <TypingEffect words={hero.roles} className="text-gradient" />
            </h2>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}
              className="text-base sm:text-lg text-foreground font-medium mb-1 sm:mb-2">
              {hero.subtitle}
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
              className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed">
              {hero.bio}
            </motion.p>

            <div className="flex flex-wrap gap-2 sm:gap-4 justify-center lg:justify-start">
              <motion.a href="#projects" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-primary-foreground font-medium text-sm transition-opacity">
                <FolderOpen size={16} /> View Projects
              </motion.a>
              <motion.a href="#contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-primary text-primary font-medium text-sm hover:bg-primary/10 transition-colors">
                <Mail size={16} /> Contact Me
              </motion.a>
              <motion.a href="#resume" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-border text-muted-foreground font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                <FileText size={16} /> Request CV
              </motion.a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center lg:justify-end">
            <motion.div className="relative" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
              <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-2 border-primary/30 glow">
                <img src={profileImg} alt={`${hero.name} - IT Student`} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -inset-1 rounded-2xl border border-primary/20 -z-10 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3" />
              <motion.div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary"
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }} transition={{ repeat: Infinity, duration: 2 }} />
              <motion.div className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[hsl(330,80%,60%)]"
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2.5 }} />
            </motion.div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ArrowDown size={20} className="text-primary" />
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showAdminModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-background/80 backdrop-blur-sm p-0 sm:p-4"
            onClick={() => setShowAdminModal(false)}>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }} onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-sm p-6 sm:p-8 rounded-t-2xl sm:rounded-2xl bg-card border border-border shadow-xl relative">
              <button aria-label="Close" onClick={() => setShowAdminModal(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                <X size={18} />
              </button>
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 sm:mb-5 rounded-full bg-[hsl(330,80%,60%)]/15 flex items-center justify-center">
                <Shield size={20} className="text-[hsl(330,80%,60%)] sm:hidden" />
                <Shield size={24} className="text-[hsl(330,80%,60%)] hidden sm:block" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground text-center mb-1">Admin Access</h3>
              <p className="text-xs text-muted-foreground text-center mb-4 sm:mb-5">Authorized personnel only</p>
              <div className="space-y-3">
                <Input type="email" placeholder="Email" value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()} />
                <Input type="password" placeholder="Password" value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()} />
                <Input type="password" placeholder="8-Digit Security Code" value={adminAccessCode} maxLength={8}
                  onChange={(e) => setAdminAccessCode(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()} />
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={handleAdminLogin} disabled={authLoading}
                  className="w-full py-2.5 rounded-lg bg-[hsl(330,80%,60%)] text-primary-foreground font-medium text-sm disabled:opacity-50">
                  {authLoading ? "Verifying..." : "Sign In"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;

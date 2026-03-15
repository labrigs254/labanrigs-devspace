import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { LogIn, LogOut, Save, Upload, X, Shield, ChevronDown, ChevronUp, Edit3, Plus, Trash2, BarChart3, Eye, Users, TrendingUp, ArrowUp, ArrowDown as ArrowDownIcon, Camera, Type, User, Code, BookOpen, Briefcase, Mail, Globe, Clock, Link as LinkIcon, ExternalLink, Lock, Unlock, Zap, Terminal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import RichTextEditor from "@/components/RichTextEditor";

// ─── Activity Logger ───
const logActivity = async (action: string, details?: string) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return;
  await supabase.from("admin_activity_log").insert({
    user_id: session.user.id,
    action,
    details: details || null,
  });
};

const AdminPage = () => {
  const [session, setSession] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) checkAdmin(session.user.id);
      else { setIsAdmin(false); setLoading(false); }
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) checkAdmin(session.user.id);
      else setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const checkAdmin = async (userId: string) => {
    const { data } = await supabase.from("admin_users").select("id").eq("user_id", userId).maybeSingle();
    setIsAdmin(!!data);
    setLoading(false);
  };

  const handleLogin = async () => {
    if (accessCode !== "41555727") {
      toast({ title: "Access Denied", description: "Invalid security code.", variant: "destructive" });
      return;
    }

    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) toast({ title: "Login Failed", description: error.message, variant: "destructive" });
    else logActivity("login", "Admin signed in");
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await logActivity("logout", "Admin signed out");
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
  };

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
    </div>
  );

  if (!session) return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="max-w-sm w-full p-8 rounded-2xl bg-card border border-border shadow-xl">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <Shield size={28} className="text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground text-center mb-2">Admin Access</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">Sign in to manage your portfolio</p>
        <div className="space-y-4">
          <Input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
          <Input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
          <Input type="password" placeholder="8-Digit Security Code" value={accessCode} maxLength={8} onChange={e => setAccessCode(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleLogin} disabled={authLoading}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-white font-semibold text-sm disabled:opacity-50">
            <LogIn size={16} /> {authLoading ? "Signing in..." : "Sign In"}
          </motion.button>
        </div>
        <div className="mt-4 text-center">
          <a href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">← Back to Portfolio</a>
        </div>
      </motion.div>
    </div>
  );

  if (!isAdmin) return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
          <X size={28} className="text-destructive" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
        <p className="text-muted-foreground mb-4">You don't have admin privileges.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={handleLogout} className="px-4 py-2 rounded-lg bg-secondary text-foreground text-sm border border-border">Sign Out</button>
          <a href="/" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm">Back to Portfolio</a>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between h-14 px-6">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-primary" />
            <h1 className="font-bold text-foreground">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground font-mono">{session.user.email}</span>
            <button onClick={handleLogout} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary text-foreground text-sm border border-border hover:bg-secondary/80">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-5xl px-6 py-8">
        <AdminDashboard />
      </div>
    </div>
  );
};

// ─── Generic Section Content Editor (with upsert + activity log) ───
const useSectionEditor = (sectionKey: string, defaultContent?: any) => {
  const { toast } = useToast();
  const [content, setContent] = useState<any>(defaultContent || null);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    supabase.from("site_content").select("content").eq("section_key", sectionKey).maybeSingle()
      .then(({ data }) => {
        if (data?.content) setContent(data.content);
        setLoaded(true);
      });
  }, [sectionKey]);

  const save = async (newContent: any) => {
    setSaving(true);
    const { error } = await supabase.from("site_content").upsert(
      { section_key: sectionKey, content: newContent, updated_at: new Date().toISOString() },
      { onConflict: "section_key" }
    );
    if (error) toast({ title: "Save failed", description: error.message, variant: "destructive" });
    else {
      toast({ title: `${sectionKey} section updated!` });
      setContent(newContent);
      logActivity("update_section", `Updated ${sectionKey} section`);
    }
    setSaving(false);
  };

  return { content, setContent, save, saving, loaded };
};

// ─── Hero Editor ───
const defaultHeroContent = {
  name: "Laban Rigs",
  roles: ["Software Developer", "Full-Stack Developer", "Systems Designer", "IT Solutions Architect", "Cybersecurity Enthusiast", "Game Developer", "Cloud Computing Explorer", "Open Source Contributor", "UI/UX Designer", "Database Administrator", "Tech Community Lead", "Mobile App Developer", "API Developer", "DevOps Engineer", "Network Security Analyst", "AI & ML Enthusiast", "Tech Innovator", "Problem Solver"],
  greeting: "Welcome! I'm",
  subtitle: "👋 Nice to meet you! Let's build something amazing.",
  bio: "An Information Technology student passionate about software development.",
  githubUrl: "https://github.com/labanrigs",
  linkedinUrl: "https://linkedin.com/in/labanrigs",
};

const HeroEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("hero", defaultHeroContent);
  if (!content) return null;

  return (
    <SectionCard title="Hero Section" icon={<Type size={20} className="text-primary" />}>
      <div className="space-y-3">
        <label className="text-xs font-medium text-muted-foreground">Name</label>
        <Input value={content.name || ""} onChange={e => setContent({ ...content, name: e.target.value })} />
        <label className="text-xs font-medium text-muted-foreground">Greeting</label>
        <Input value={content.greeting || ""} onChange={e => setContent({ ...content, greeting: e.target.value })} />
        <label className="text-xs font-medium text-muted-foreground">Subtitle</label>
        <Input value={content.subtitle || ""} onChange={e => setContent({ ...content, subtitle: e.target.value })} />
        <label className="text-xs font-medium text-muted-foreground">Bio (rich text)</label>
        <RichTextEditor content={content.bio || ""} onChange={bio => setContent({ ...content, bio })} />
        <label className="text-xs font-medium text-muted-foreground">Typing Effect Words (one per line)</label>
        <p className="text-[10px] text-muted-foreground -mt-2">These words cycle in the typing animation on the hero section</p>
        <Textarea value={(content.roles || []).join("\n")} rows={8}
          onChange={e => setContent({ ...content, roles: e.target.value.split("\n").filter((r: string) => r.trim()) })} />
        <label className="text-xs font-medium text-muted-foreground">GitHub URL</label>
        <Input value={content.githubUrl || ""} placeholder="https://github.com/..." onChange={e => setContent({ ...content, githubUrl: e.target.value })} />
        <label className="text-xs font-medium text-muted-foreground">LinkedIn URL</label>
        <Input value={content.linkedinUrl || ""} placeholder="https://linkedin.com/in/..." onChange={e => setContent({ ...content, linkedinUrl: e.target.value })} />
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── About Editor (with rich text) ───
const defaultAboutContent = {
  paragraphs: [
    "I'm <span class=\"text-gradient font-medium\">Laban Rigs</span>, a passionate Information Technology student at Karatina University with a strong foundation in software development, networking, and cybersecurity.",
    "I enjoy solving complex problems through code and building applications that make a real-world impact.",
    "When I'm not coding, I'm exploring emerging technologies like AI/ML, cloud computing, and contributing to open-source projects.",
  ],
  cards: [
    { icon: "GraduationCap", title: "Education", text: "B.Sc. Information Technology\nKaratina University, Kenya", color: "text-primary" },
    { icon: "Target", title: "Career Goals", text: "Software Development, Cybersecurity, AI & Machine Learning, Cloud Architecture, Game Development", color: "text-pink" },
    { icon: "Lightbulb", title: "Interests", text: "Open Source, Tech Communities, Problem Solving, Game Development, Continuous Learning", color: "text-primary" },
  ],
};

const AboutEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("about", defaultAboutContent);
  if (!content) return null;

  const updateCard = (index: number, field: string, value: string) => {
    const cards = [...(content.cards || [])];
    cards[index] = { ...cards[index], [field]: value };
    setContent({ ...content, cards });
  };

  const addCard = () => {
    setContent({ ...content, cards: [...(content.cards || []), { icon: "Lightbulb", title: "New Card", text: "", color: "text-primary" }] });
  };

  const removeCard = (i: number) => {
    setContent({ ...content, cards: (content.cards || []).filter((_: any, idx: number) => idx !== i) });
  };

  const updateParagraph = (i: number, value: string) => {
    const paragraphs = [...(content.paragraphs || [])];
    paragraphs[i] = value;
    setContent({ ...content, paragraphs });
  };

  return (
    <SectionCard title="About Section" icon={<User size={20} className="text-primary" />}>
      <div className="space-y-4">
        <label className="text-xs font-medium text-muted-foreground">Bio Paragraphs (rich text — supports bold, links, lists)</label>
        {(content.paragraphs || []).map((p: string, i: number) => (
          <div key={i} className="flex gap-2">
            <div className="flex-1">
              <RichTextEditor content={p} onChange={(val) => updateParagraph(i, val)} />
            </div>
            <button onClick={() => setContent({ ...content, paragraphs: (content.paragraphs || []).filter((_: any, idx: number) => idx !== i) })}
              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg shrink-0 self-start"><Trash2 size={14} /></button>
          </div>
        ))}
        <button onClick={() => setContent({ ...content, paragraphs: [...(content.paragraphs || []), ""] })}
          className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add paragraph</button>

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-medium text-muted-foreground">Info Cards</label>
            <button onClick={addCard} className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add card</button>
          </div>
          {(content.cards || []).map((card: any, i: number) => (
            <div key={i} className="p-3 rounded-lg border border-border mb-3 space-y-2">
              <div className="flex gap-2">
                <Input value={card.title} placeholder="Title" onChange={e => updateCard(i, "title", e.target.value)} className="flex-1" />
                <select value={card.icon} onChange={e => updateCard(i, "icon", e.target.value)}
                  className="px-2 py-1 rounded-lg bg-secondary border border-border text-xs text-foreground">
                  {["GraduationCap", "Target", "Lightbulb"].map(ic => <option key={ic} value={ic}>{ic}</option>)}
                </select>
                <button onClick={() => removeCard(i)} className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
              </div>
              <Textarea value={card.text} placeholder="Card text" rows={2} onChange={e => updateCard(i, "text", e.target.value)} />
              <label className="text-[10px] font-medium text-muted-foreground">Card Link (optional)</label>
              <Input value={card.link || ""} placeholder="https://..." onChange={e => updateCard(i, "link", e.target.value)} />
            </div>
          ))}
        </div>
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── Skills Editor ───
const defaultSkillsContent = {
  categories: [
    { title: "Programming Languages", skills: [{ name: "Python", level: 85 }, { name: "JavaScript", level: 80 }, { name: "Java", level: 70 }, { name: "C++", level: 60 }, { name: "TypeScript", level: 75 }] },
    { title: "Web Technologies", skills: [{ name: "React", level: 80 }, { name: "HTML/CSS", level: 90 }, { name: "Node.js", level: 70 }, { name: "Tailwind CSS", level: 85 }, { name: "Next.js", level: 65 }] },
    { title: "Databases", skills: [{ name: "MySQL", level: 75 }, { name: "PostgreSQL", level: 70 }, { name: "MongoDB", level: 65 }, { name: "Firebase", level: 60 }] },
    { title: "Tools & Platforms", skills: [{ name: "Git & GitHub", level: 85 }, { name: "Docker", level: 55 }, { name: "VS Code", level: 90 }, { name: "Linux", level: 70 }] },
  ],
  marqueeRow1: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "Python", "Docker", "PostgreSQL", "Firebase", "Git"],
  marqueeRow2: ["Figma", "Linux", "MongoDB", "Java", "C++", "AWS", "Vercel", "GraphQL", "Redis", "Prisma", "Unity", "Game Dev"],
};

const SkillsEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("skills", defaultSkillsContent);
  if (!content) return null;

  const updateSkill = (catIdx: number, skillIdx: number, field: string, value: any) => {
    const categories = [...(content.categories || [])];
    categories[catIdx] = { ...categories[catIdx], skills: categories[catIdx].skills.map((s: any, i: number) => i === skillIdx ? { ...s, [field]: value } : s) };
    setContent({ ...content, categories });
  };

  const addSkill = (catIdx: number) => {
    const categories = [...(content.categories || [])];
    categories[catIdx] = { ...categories[catIdx], skills: [...categories[catIdx].skills, { name: "New Skill", level: 50 }] };
    setContent({ ...content, categories });
  };

  const removeSkill = (catIdx: number, skillIdx: number) => {
    const categories = [...(content.categories || [])];
    categories[catIdx] = { ...categories[catIdx], skills: categories[catIdx].skills.filter((_: any, i: number) => i !== skillIdx) };
    setContent({ ...content, categories });
  };

  const addCategory = () => {
    setContent({ ...content, categories: [...(content.categories || []), { title: "New Category", skills: [{ name: "Skill", level: 50 }] }] });
  };

  const removeCategory = (i: number) => {
    setContent({ ...content, categories: (content.categories || []).filter((_: any, idx: number) => idx !== i) });
  };

  return (
    <SectionCard title="Skills Section" icon={<Code size={20} className="text-primary" />}>
      <div className="space-y-4">
        <label className="text-xs font-medium text-muted-foreground">Marquee Row 1 (comma-separated)</label>
        <Input value={(content.marqueeRow1 || []).join(", ")} onChange={e => setContent({ ...content, marqueeRow1: e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean) })} />
        <label className="text-xs font-medium text-muted-foreground">Marquee Row 2 (comma-separated)</label>
        <Input value={(content.marqueeRow2 || []).join(", ")} onChange={e => setContent({ ...content, marqueeRow2: e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean) })} />

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-medium text-muted-foreground">Skill Categories</label>
            <button onClick={addCategory} className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add category</button>
          </div>
          {(content.categories || []).map((cat: any, catIdx: number) => (
            <div key={catIdx} className="p-3 rounded-lg border border-border mb-3 space-y-2">
              <div className="flex gap-2 items-center">
                <Input value={cat.title} onChange={e => {
                  const categories = [...(content.categories || [])];
                  categories[catIdx] = { ...categories[catIdx], title: e.target.value };
                  setContent({ ...content, categories });
                }} className="flex-1 font-semibold" />
                <button onClick={() => removeCategory(catIdx)} className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
              </div>
              {cat.skills.map((skill: any, skillIdx: number) => (
                <div key={skillIdx} className="flex gap-2 items-center">
                  <Input value={skill.name} onChange={e => updateSkill(catIdx, skillIdx, "name", e.target.value)} className="flex-1" placeholder="Skill name" />
                  <Input type="number" value={skill.level} min={0} max={100} onChange={e => updateSkill(catIdx, skillIdx, "level", Number(e.target.value))} className="w-20" />
                  <span className="text-xs text-muted-foreground">%</span>
                  <button onClick={() => removeSkill(catIdx, skillIdx)} className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
                </div>
              ))}
              <button onClick={() => addSkill(catIdx)} className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add skill</button>
            </div>
          ))}
        </div>
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── Blog Editor (with rich text for excerpt/content) ───
const defaultBlogContent = {
  articles: [
    { id: 1, title: "Building Scalable E-commerce Platforms with React & Node.js", excerpt: "A deep dive into the architecture behind WITHYOU.", date: "Feb 2026", readTime: "8 min read", tags: ["React", "Node.js", "E-commerce"] },
    { id: 2, title: "Cybersecurity Fundamentals Every Developer Should Know", excerpt: "Common vulnerabilities and secure coding practices.", date: "Jan 2026", readTime: "6 min read", tags: ["Security", "Web Dev", "Best Practices"] },
    { id: 3, title: "AI-Powered Website Builders: The Future of Web Development", excerpt: "How RIGS AI leverages machine learning to automate website creation.", date: "Dec 2025", readTime: "10 min read", tags: ["AI", "Machine Learning", "Automation"] },
    { id: 4, title: "Hospital Management Systems: Digitizing Healthcare in Kenya", excerpt: "The journey of building NOVA.", date: "Nov 2025", readTime: "7 min read", tags: ["Healthcare", "Full-Stack", "Kenya"] },
  ],
};

const BlogEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("blog", defaultBlogContent);
  if (!content) return null;

  const updateArticle = (i: number, field: string, value: any) => {
    const articles = [...(content.articles || [])];
    articles[i] = { ...articles[i], [field]: value };
    setContent({ ...content, articles });
  };

  const addArticle = () => {
    setContent({ ...content, articles: [...(content.articles || []), { id: Date.now(), title: "New Article", excerpt: "", content: "", date: "", readTime: "5 min read", tags: [], link: "" }] });
  };

  const removeArticle = (i: number) => {
    setContent({ ...content, articles: (content.articles || []).filter((_: any, idx: number) => idx !== i) });
  };

  return (
    <SectionCard title="Blog Section" icon={<BookOpen size={20} className="text-primary" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-muted-foreground">Articles</label>
          <button onClick={addArticle} className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add article</button>
        </div>
        {(content.articles || []).map((article: any, i: number) => (
          <div key={i} className="p-3 rounded-lg border border-border space-y-2">
            <div className="flex gap-2">
              <Input value={article.title} placeholder="Title" onChange={e => updateArticle(i, "title", e.target.value)} className="flex-1" />
              <button onClick={() => removeArticle(i)} className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
            </div>
            <label className="text-[10px] font-medium text-muted-foreground">Excerpt (rich text)</label>
            <RichTextEditor content={article.excerpt || ""} onChange={val => updateArticle(i, "excerpt", val)} />
            <label className="text-[10px] font-medium text-muted-foreground">Full Content (rich text)</label>
            <RichTextEditor content={article.content || ""} onChange={val => updateArticle(i, "content", val)} />
            <div className="flex gap-2">
              <Input value={article.date} placeholder="Date (e.g. Feb 2026)" onChange={e => updateArticle(i, "date", e.target.value)} className="w-36" />
              <Input value={article.readTime} placeholder="Read time" onChange={e => updateArticle(i, "readTime", e.target.value)} className="w-32" />
              <Input value={(article.tags || []).join(", ")} placeholder="Tags (comma-separated)"
                onChange={e => updateArticle(i, "tags", e.target.value.split(",").map((t: string) => t.trim()).filter(Boolean))} className="flex-1" />
            </div>
            <label className="text-[10px] font-medium text-muted-foreground flex items-center gap-1"><LinkIcon size={10} /> Article Link (optional)</label>
            <Input value={article.link || ""} placeholder="https://..." onChange={e => updateArticle(i, "link", e.target.value)} />
          </div>
        ))}
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── Resume Editor ───
const defaultResumeContent = {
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

const ResumeEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("resume", defaultResumeContent);
  if (!content) return null;

  const updateExp = (i: number, field: string, value: string) => {
    const experiences = [...(content.experiences || [])];
    experiences[i] = { ...experiences[i], [field]: value };
    setContent({ ...content, experiences });
  };

  const updateCert = (i: number, field: string, value: string) => {
    const certifications = [...(content.certifications || [])];
    certifications[i] = { ...certifications[i], [field]: value };
    setContent({ ...content, certifications });
  };

  return (
    <SectionCard title="Resume Section" icon={<Briefcase size={20} className="text-primary" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-muted-foreground">Experience</label>
          <button onClick={() => setContent({ ...content, experiences: [...(content.experiences || []), { role: "", company: "", location: "", period: "", description: "", link: "" }] })}
            className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add experience</button>
        </div>
        {(content.experiences || []).map((exp: any, i: number) => (
          <div key={i} className="p-3 rounded-lg border border-border space-y-2">
            <div className="flex gap-2">
              <Input value={exp.role} placeholder="Role" onChange={e => updateExp(i, "role", e.target.value)} className="flex-1" />
              <button onClick={() => setContent({ ...content, experiences: (content.experiences || []).filter((_: any, idx: number) => idx !== i) })}
                className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
            </div>
            <div className="flex gap-2">
              <Input value={exp.company} placeholder="Company" onChange={e => updateExp(i, "company", e.target.value)} className="flex-1" />
              <Input value={exp.location} placeholder="Location" onChange={e => updateExp(i, "location", e.target.value)} className="w-40" />
            </div>
            <Input value={exp.period} placeholder="Period (e.g. Jan 2024 – Present)" onChange={e => updateExp(i, "period", e.target.value)} />
            <label className="text-[10px] font-medium text-muted-foreground">Description (rich text)</label>
            <RichTextEditor content={exp.description || ""} onChange={val => updateExp(i, "description", val)} />
            <label className="text-[10px] font-medium text-muted-foreground flex items-center gap-1"><LinkIcon size={10} /> Company Link</label>
            <Input value={exp.link || ""} placeholder="https://company.com" onChange={e => updateExp(i, "link", e.target.value)} />
          </div>
        ))}

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-medium text-muted-foreground">Certifications</label>
            <button onClick={() => setContent({ ...content, certifications: [...(content.certifications || []), { name: "", issuer: "", year: "", link: "" }] })}
              className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add certification</button>
          </div>
          {(content.certifications || []).map((cert: any, i: number) => (
            <div key={i} className="flex flex-col gap-2 mb-3 p-3 rounded-lg border border-border">
              <div className="flex gap-2 items-center">
                <Input value={cert.name} placeholder="Name" onChange={e => updateCert(i, "name", e.target.value)} className="flex-1" />
                <Input value={cert.issuer} placeholder="Issuer" onChange={e => updateCert(i, "issuer", e.target.value)} className="w-36" />
                <Input value={cert.year} placeholder="Year" onChange={e => updateCert(i, "year", e.target.value)} className="w-20" />
                <button onClick={() => setContent({ ...content, certifications: (content.certifications || []).filter((_: any, idx: number) => idx !== i) })}
                  className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
              </div>
              <Input value={cert.link || ""} placeholder="Certification link (https://...)" onChange={e => updateCert(i, "link", e.target.value)} />
            </div>
          ))}
        </div>
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── Contact Editor ───
const defaultContactContent = {
  intro: "I'm currently looking for new opportunities and collaborations. Whether you have a project idea, a question, or just want to say hi — my inbox is always open!",
  contactInfo: [
    { icon: "Mail", text: "labanrigs2@gmail.com", href: "mailto:labanrigs2@gmail.com" },
    { icon: "Phone", text: "0114700455", href: "https://wa.me/254114700455" },
    { icon: "MapPin", text: "Kenya", href: null },
  ],
  socialLinks: [
    { icon: "Github", href: "https://github.com/labanrigs", label: "GitHub" },
    { icon: "Linkedin", href: "https://linkedin.com/in/labanrigs", label: "LinkedIn" },
    { icon: "Twitter", href: "https://x.com/labrigs59378", label: "X / Twitter" },
    { icon: "Facebook", href: "https://www.fb.com/I/6lp1kJRRR", label: "Facebook" },
  ],
};

const ContactEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("contact", defaultContactContent);
  if (!content) return null;

  return (
    <SectionCard title="Contact Section" icon={<Mail size={20} className="text-primary" />}>
      <div className="space-y-3">
        <label className="text-xs font-medium text-muted-foreground">Intro Text</label>
        <Textarea value={content.intro || ""} rows={3} onChange={e => setContent({ ...content, intro: e.target.value })} />

        <label className="text-xs font-medium text-muted-foreground">Contact Info</label>
        {(content.contactInfo || []).map((item: any, i: number) => (
          <div key={i} className="flex gap-2 items-center">
            <select value={item.icon} onChange={e => {
              const contactInfo = [...(content.contactInfo || [])];
              contactInfo[i] = { ...contactInfo[i], icon: e.target.value };
              setContent({ ...content, contactInfo });
            }} className="px-2 py-1.5 rounded-lg bg-secondary border border-border text-xs text-foreground w-24">
              {["Mail", "Phone", "MapPin"].map(ic => <option key={ic} value={ic}>{ic}</option>)}
            </select>
            <Input value={item.text} placeholder="Display text" onChange={e => {
              const contactInfo = [...(content.contactInfo || [])];
              contactInfo[i] = { ...contactInfo[i], text: e.target.value };
              setContent({ ...content, contactInfo });
            }} className="flex-1" />
            <Input value={item.href || ""} placeholder="Link (or empty)" onChange={e => {
              const contactInfo = [...(content.contactInfo || [])];
              contactInfo[i] = { ...contactInfo[i], href: e.target.value || null };
              setContent({ ...content, contactInfo });
            }} className="flex-1" />
            <button onClick={() => setContent({ ...content, contactInfo: (content.contactInfo || []).filter((_: any, idx: number) => idx !== i) })}
              className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
          </div>
        ))}
        <button onClick={() => setContent({ ...content, contactInfo: [...(content.contactInfo || []), { icon: "Mail", text: "", href: "" }] })}
          className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add contact info</button>

        <div className="border-t border-border pt-4">
          <label className="text-xs font-medium text-muted-foreground">Social Links</label>
          {(content.socialLinks || []).map((link: any, i: number) => (
            <div key={i} className="flex gap-2 items-center mt-2">
              <select value={link.icon} onChange={e => {
                const socialLinks = [...(content.socialLinks || [])];
                socialLinks[i] = { ...socialLinks[i], icon: e.target.value };
                setContent({ ...content, socialLinks });
              }} className="px-2 py-1.5 rounded-lg bg-secondary border border-border text-xs text-foreground w-28">
                {["Github", "Linkedin", "Twitter", "Facebook"].map(ic => <option key={ic} value={ic}>{ic}</option>)}
              </select>
              <Input value={link.label || ""} placeholder="Label" onChange={e => {
                const socialLinks = [...(content.socialLinks || [])];
                socialLinks[i] = { ...socialLinks[i], label: e.target.value };
                setContent({ ...content, socialLinks });
              }} className="w-28" />
              <Input value={link.href} placeholder="URL" onChange={e => {
                const socialLinks = [...(content.socialLinks || [])];
                socialLinks[i] = { ...socialLinks[i], href: e.target.value };
                setContent({ ...content, socialLinks });
              }} className="flex-1" />
              <button onClick={() => setContent({ ...content, socialLinks: (content.socialLinks || []).filter((_: any, idx: number) => idx !== i) })}
                className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
            </div>
          ))}
          <button onClick={() => setContent({ ...content, socialLinks: [...(content.socialLinks || []), { icon: "Github", href: "", label: "" }] })}
            className="text-xs text-primary hover:underline flex items-center gap-1 mt-2"><Plus size={12} /> Add social link</button>
        </div>
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── Footer Editor ───
const defaultFooterContent = {
  socialLinks: [
    { icon: "Github", href: "https://github.com/labanrigs" },
    { icon: "Linkedin", href: "https://linkedin.com/in/labanrigs" },
    { icon: "Twitter", href: "https://x.com/labrigs59378" },
    { icon: "Facebook", href: "https://www.fb.com/I/6lp1kJRRR" },
  ],
};

const FooterEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("footer", defaultFooterContent);
  if (!content) return null;

  return (
    <SectionCard title="Footer" icon={<Globe size={20} className="text-primary" />}>
      <div className="space-y-3">
        <label className="text-xs font-medium text-muted-foreground">Social Links</label>
        {(content.socialLinks || []).map((link: any, i: number) => (
          <div key={i} className="flex gap-2 items-center">
            <select value={link.icon} onChange={e => {
              const socialLinks = [...(content.socialLinks || [])];
              socialLinks[i] = { ...socialLinks[i], icon: e.target.value };
              setContent({ ...content, socialLinks });
            }} className="px-2 py-1.5 rounded-lg bg-secondary border border-border text-xs text-foreground w-28">
              {["Github", "Linkedin", "Twitter", "Facebook"].map(ic => <option key={ic} value={ic}>{ic}</option>)}
            </select>
            <Input value={link.href} placeholder="URL" onChange={e => {
              const socialLinks = [...(content.socialLinks || [])];
              socialLinks[i] = { ...socialLinks[i], href: e.target.value };
              setContent({ ...content, socialLinks });
            }} className="flex-1" />
            <button onClick={() => setContent({ ...content, socialLinks: (content.socialLinks || []).filter((_: any, idx: number) => idx !== i) })}
              className="p-1 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 size={14} /></button>
          </div>
        ))}
        <button onClick={() => setContent({ ...content, socialLinks: [...(content.socialLinks || []), { icon: "Github", href: "" }] })}
          className="text-xs text-primary hover:underline flex items-center gap-1"><Plus size={12} /> Add link</button>
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── Profile Photo Manager ───
const ProfilePhotoManager = () => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { loadCurrentPhoto(); }, []);

  const loadCurrentPhoto = async () => {
    const { data } = await supabase.storage.from("project-screenshots").list("profile", { limit: 10 });
    const photo = (data || []).find(f => f.name !== ".emptyFolderPlaceholder");
    if (photo) setCurrentUrl(supabase.storage.from("project-screenshots").getPublicUrl(`profile/${photo.name}`).data.publicUrl);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { data: existing } = await supabase.storage.from("project-screenshots").list("profile", { limit: 10 });
    if (existing?.length) {
      const toRemove = existing.filter(f => f.name !== ".emptyFolderPlaceholder").map(f => `profile/${f.name}`);
      if (toRemove.length) await supabase.storage.from("project-screenshots").remove(toRemove);
    }
    const ext = file.name.split(".").pop();
    const { error } = await supabase.storage.from("project-screenshots").upload(`profile/photo.${ext}`, file, { upsert: true });
    if (error) toast({ title: "Upload failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Profile photo updated!" }); loadCurrentPhoto(); logActivity("upload_photo", "Updated profile photo"); }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <SectionCard title="Profile Photo" icon={<Camera size={20} className="text-primary" />}>
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-border bg-secondary flex items-center justify-center">
          {currentUrl ? <img src={currentUrl} alt="Profile" className="w-full h-full object-cover" /> : <Camera size={32} className="text-muted-foreground" />}
        </div>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Upload a new profile photo to update the hero section.</p>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium cursor-pointer hover:opacity-90">
            <Upload size={14} /> {uploading ? "Uploading..." : "Change Photo"}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
          </label>
        </div>
      </div>
    </SectionCard>
  );
};

// ─── Analytics Section ───
type DateRange = "7d" | "30d" | "all";

const AnalyticsSection = () => {
  const [stats, setStats] = useState({ total: 0, today: 0, pages: [] as { page: string; count: number }[] });
  const [recentVisits, setRecentVisits] = useState<{ visited_at: string; page: string }[]>([]);
  const [range, setRange] = useState<DateRange>("30d");
  const [onlineCount, setOnlineCount] = useState(0);

  useEffect(() => { loadAnalytics(); }, [range]);

  useEffect(() => {
    // Count visitors in the last 5 minutes
    const loadOnline = async () => {
      const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      const { count } = await supabase.from("visits").select("id", { count: "exact", head: true }).gte("visited_at", fiveMinAgo);
      setOnlineCount(count ?? 0);
    };
    loadOnline();

    // Subscribe to realtime visit inserts
    const channel = supabase
      .channel("admin-visits-realtime")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "visits" }, (payload) => {
        setStats(prev => ({ ...prev, total: prev.total + 1, today: prev.today + (new Date(payload.new.visited_at).toISOString().startsWith(new Date().toISOString().split("T")[0]) ? 1 : 0) }));
        setOnlineCount(prev => prev + 1);
        setRecentVisits(prev => [{ visited_at: payload.new.visited_at, page: payload.new.page || "/" }, ...prev].slice(0, 10));
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const loadAnalytics = async () => {
    let query = supabase.from("visits").select("*").order("visited_at", { ascending: false });
    if (range !== "all") {
      const daysAgo = range === "7d" ? 7 : 30;
      const cutoff = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
      query = query.gte("visited_at", cutoff);
    }
    const { data: allVisits } = await query.limit(1000);
    if (!allVisits) return;
    const today = new Date().toISOString().split("T")[0];
    const todayCount = allVisits.filter(v => v.visited_at.startsWith(today)).length;
    const pageCounts: Record<string, number> = {};
    allVisits.forEach(v => { const p = v.page || "/"; pageCounts[p] = (pageCounts[p] || 0) + 1; });
    setStats({ total: allVisits.length, today: todayCount, pages: Object.entries(pageCounts).map(([page, count]) => ({ page, count })).sort((a, b) => b.count - a.count) });
    setRecentVisits(allVisits.slice(0, 10).map(v => ({ visited_at: v.visited_at, page: v.page || "/" })));
  };

  const rangeLabel = { "7d": "Last 7 Days", "30d": "Last 30 Days", "all": "All Time" };

  return (
    <SectionCard title="Site Analytics" icon={<BarChart3 size={20} className="text-primary" />}
      action={
        <div className="flex gap-1 bg-secondary rounded-lg p-0.5">
          {(["7d", "30d", "all"] as DateRange[]).map(r => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${range === r ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
              {rangeLabel[r]}
            </button>
          ))}
        </div>
      }>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
          <Eye size={20} className="mx-auto text-primary mb-1" />
          <p className="text-2xl font-bold text-foreground">{stats.total}</p>
          <p className="text-xs text-muted-foreground">Total Visits</p>
        </div>
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
          <TrendingUp size={20} className="mx-auto text-primary mb-1" />
          <p className="text-2xl font-bold text-foreground">{stats.today}</p>
          <p className="text-xs text-muted-foreground">Today</p>
        </div>
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center relative">
          <Users size={20} className="mx-auto text-primary mb-1" />
          <p className="text-2xl font-bold text-foreground">{onlineCount}</p>
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Online Now
          </p>
        </div>
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
          <Globe size={20} className="mx-auto text-primary mb-1" />
          <p className="text-2xl font-bold text-foreground">{stats.pages.length}</p>
          <p className="text-xs text-muted-foreground">Pages Tracked</p>
        </div>
      </div>
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Views by Page</h3>
        <div className="space-y-2">
          {stats.pages.map(p => (
            <div key={p.page} className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground w-24 truncate">{p.page}</span>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[hsl(200,100%,60%)] to-[hsl(260,100%,65%)] rounded-full"
                  style={{ width: `${Math.min((p.count / (stats.total || 1)) * 100, 100)}%` }} />
              </div>
              <span className="text-xs font-mono text-foreground w-10 text-right">{p.count}</span>
            </div>
          ))}
        </div>
      </div>
      <h3 className="text-sm font-semibold text-foreground mb-3">Recent Visits (Live)</h3>
      <div className="space-y-1 max-h-48 overflow-y-auto">
        {recentVisits.map((v, i) => (
          <div key={i} className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg hover:bg-secondary/50">
            <span className="font-mono text-muted-foreground">{v.page}</span>
            <span className="text-muted-foreground">{new Date(v.visited_at).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
};

// ─── Activity Log Viewer ───
const ActivityLog = () => {
  const [logs, setLogs] = useState<{ action: string; details: string | null; created_at: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("admin_activity_log").select("action, details, created_at")
      .order("created_at", { ascending: false }).limit(50)
      .then(({ data }) => { setLogs(data || []); setLoading(false); });
  }, []);

  const actionIcons: Record<string, string> = {
    login: "🔑", logout: "🚪", update_section: "✏️", upload_photo: "📷",
    add_project: "➕", update_project: "📝", delete_project: "🗑️",
    upload_screenshot: "📸", delete_screenshot: "❌", toggle_links: "🔗",
  };

  return (
    <SectionCard title="Activity Log" icon={<Clock size={20} className="text-primary" />}>
      {loading ? (
        <p className="text-xs text-muted-foreground">Loading...</p>
      ) : logs.length === 0 ? (
        <p className="text-xs text-muted-foreground italic">No activity recorded yet.</p>
      ) : (
        <div className="space-y-1 max-h-64 overflow-y-auto">
          {logs.map((log, i) => (
            <div key={i} className="flex items-center gap-3 text-xs py-2 px-3 rounded-lg hover:bg-secondary/50">
              <span className="text-base shrink-0">{actionIcons[log.action] || "📋"}</span>
              <div className="flex-1 min-w-0">
                <span className="font-medium text-foreground">{log.action.replace(/_/g, " ")}</span>
                {log.details && <span className="text-muted-foreground ml-2">— {log.details}</span>}
              </div>
              <span className="text-muted-foreground shrink-0">{new Date(log.created_at).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  );
};

// ─── GitHub Profile Settings ───
const GitHubProfileSettings = () => {
  const { toast } = useToast();
  const [url, setUrl] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from("site_content").select("content").eq("section_key", "github_profile").maybeSingle()
      .then(({ data }) => {
        if (data?.content) {
          const c = data.content as any;
          setUrl(c.url || "");
          setIsPublic(c.is_public || false);
        }
      });
  }, []);

  const save = async () => {
    setSaving(true);
    const { error } = await supabase.from("site_content").upsert(
      { section_key: "github_profile", content: { url, is_public: isPublic }, updated_at: new Date().toISOString() },
      { onConflict: "section_key" }
    );
    setSaving(false);
    if (error) toast({ title: "Save failed", variant: "destructive" });
    else { toast({ title: "GitHub profile settings saved!" }); logActivity("update_github_profile", `${isPublic ? "Public" : "Restricted"}: ${url}`); }
  };

  return (
    <SectionCard title="GitHub Profile Link" icon={<LinkIcon size={20} className="text-primary" />}>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">GitHub Profile URL</label>
          <Input placeholder="https://github.com/yourusername" value={url} onChange={e => setUrl(e.target.value)} />
        </div>
        <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border">
          <div>
            <p className="text-sm font-medium text-foreground flex items-center gap-2">
              {isPublic ? <><Unlock size={14} className="text-primary" /> Public Access</> : <><Lock size={14} className="text-muted-foreground" /> Restricted Access</>}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isPublic ? "Visitors can access your GitHub profile directly" : "Visitors must contact you to get your GitHub link"}
            </p>
          </div>
          <button onClick={() => setIsPublic(!isPublic)}
            className={`relative w-11 h-6 rounded-full transition-colors ${isPublic ? "bg-primary" : "bg-muted"}`}>
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform ${isPublic ? "translate-x-5" : "translate-x-0"}`} />
          </button>
        </div>
        <button onClick={save} disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium disabled:opacity-50">
          <Save size={14} /> {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </SectionCard>
  );
};

// ─── Project Editor (with links & permissions) ───
interface Project {
  id: number; name: string; description: string | null; language: string | null;
  stargazers_count: number; forks_count: number; topics: string[]; display_order: number;
  github_url: string | null; live_url: string | null; links_public: boolean;
}

const MAX_SCREENSHOTS = 15;

const ProjectEditor = () => {
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Project>>({});
  const [uploading, setUploading] = useState<string | null>(null);
  const [projectScreenshots, setProjectScreenshots] = useState<Record<string, { name: string; url: string }[]>>({});
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "", language: "TypeScript", topics: "", github_url: "", live_url: "" });

  useEffect(() => { loadProjects(); }, []);

  const loadProjects = async () => {
    const { data } = await supabase.from("projects").select("*").order("display_order");
    if (data) { setProjects(data as Project[]); loadScreenshotsForProjects(data as Project[]); }
  };

  const loadScreenshotsForProjects = async (projs: Project[]) => {
    const result: Record<string, { name: string; url: string }[]> = {};
    for (const p of projs) {
      const folder = p.name.toLowerCase().replace(/\s+/g, "-");
      const { data } = await supabase.storage.from("project-screenshots").list(folder, { limit: 50 });
      result[p.name] = (data || []).filter(f => f.name !== ".emptyFolderPlaceholder")
        .map(f => ({ name: f.name, url: supabase.storage.from("project-screenshots").getPublicUrl(`${folder}/${f.name}`).data.publicUrl }));
    }
    setProjectScreenshots(result);
  };

  const startEdit = (project: Project) => { setEditingId(project.id); setEditForm({ ...project }); };

  const saveEdit = async () => {
    if (!editingId || !editForm) return;
    const { error } = await supabase.from("projects").update({
      name: editForm.name, description: editForm.description, language: editForm.language,
      stargazers_count: editForm.stargazers_count, forks_count: editForm.forks_count, topics: editForm.topics,
      github_url: editForm.github_url || null, live_url: editForm.live_url || null,
    }).eq("id", editingId);
    if (error) toast({ title: "Save failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Project updated!" }); setEditingId(null); logActivity("update_project", `Updated ${editForm.name}`); loadProjects(); }
  };

  const addProject = async () => {
    const { error } = await supabase.from("projects").insert({
      name: newProject.name, description: newProject.description, language: newProject.language,
      topics: newProject.topics.split(",").map(t => t.trim()).filter(Boolean), display_order: projects.length + 1,
      github_url: newProject.github_url || null, live_url: newProject.live_url || null,
    });
    if (error) toast({ title: "Add failed", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Project added!" });
      logActivity("add_project", `Added ${newProject.name}`);
      setAddingNew(false);
      setNewProject({ name: "", description: "", language: "TypeScript", topics: "", github_url: "", live_url: "" });
      loadProjects();
    }
  };

  const deleteProject = async (id: number, name: string) => {
    if (!confirm(`Delete project "${name}"?`)) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Project deleted" }); logActivity("delete_project", `Deleted ${name}`); loadProjects(); }
  };

  const toggleLinksPublic = async (project: Project) => {
    const newValue = !project.links_public;
    const { error } = await supabase.from("projects").update({ links_public: newValue }).eq("id", project.id);
    if (error) toast({ title: "Update failed", variant: "destructive" });
    else {
      toast({ title: `Links ${newValue ? "public" : "hidden"} for ${project.name}` });
      logActivity("toggle_links", `${newValue ? "Made public" : "Hidden"} links for ${project.name}`);
      loadProjects();
    }
  };

  const moveProject = async (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= projects.length) return;
    const updated = [...projects];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    const { error: e1 } = await supabase.from("projects").update({ display_order: newIndex + 1 }).eq("id", updated[newIndex].id);
    const { error: e2 } = await supabase.from("projects").update({ display_order: index + 1 }).eq("id", updated[index].id);
    if (e1 || e2) toast({ title: "Reorder failed", variant: "destructive" });
    else { toast({ title: "Project reordered!" }); loadProjects(); }
  };

  const handleUpload = async (projectName: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    const currentShots = projectScreenshots[projectName] || [];
    const remaining = MAX_SCREENSHOTS - currentShots.length;
    if (remaining <= 0) {
      toast({ title: "Limit reached", description: `Maximum ${MAX_SCREENSHOTS} screenshots per project.`, variant: "destructive" });
      e.target.value = "";
      return;
    }
    const filesToUpload = Array.from(files).slice(0, remaining);
    if (filesToUpload.length < files.length) {
      toast({ title: "Some files skipped", description: `Only ${remaining} more screenshot(s) allowed (max ${MAX_SCREENSHOTS}).` });
    }
    setUploading(projectName);
    const folder = projectName.toLowerCase().replace(/\s+/g, "-");
    for (const file of filesToUpload) {
      const { error } = await supabase.storage.from("project-screenshots").upload(`${folder}/${Date.now()}-${file.name}`, file);
      if (error) toast({ title: "Upload failed", description: error.message, variant: "destructive" });
    }
    setUploading(null);
    toast({ title: `Screenshots uploaded to ${projectName}!` });
    logActivity("upload_screenshot", `Uploaded to ${projectName}`);
    loadProjects();
    e.target.value = "";
  };

  const handleDeleteScreenshot = async (projectName: string, fileName: string) => {
    const folder = projectName.toLowerCase().replace(/\s+/g, "-");
    await supabase.storage.from("project-screenshots").remove([`${folder}/${fileName}`]);
    toast({ title: "Screenshot deleted" });
    logActivity("delete_screenshot", `Deleted from ${projectName}`);
    loadProjects();
  };

  return (
    <SectionCard title="Projects Manager" icon={<Edit3 size={20} className="text-primary" />}
      action={<button onClick={() => setAddingNew(!addingNew)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium"><Plus size={14} /> Add Project</button>}>

      {addingNew && (
        <div className="mb-6 p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-3">
          <Input placeholder="Project Name" value={newProject.name} onChange={e => setNewProject(p => ({ ...p, name: e.target.value }))} />
          <Textarea placeholder="Description" value={newProject.description} onChange={e => setNewProject(p => ({ ...p, description: e.target.value }))} rows={2} />
          <div className="flex gap-3">
            <Input placeholder="Language" value={newProject.language} onChange={e => setNewProject(p => ({ ...p, language: e.target.value }))} className="w-32" />
            <Input placeholder="Topics (comma-separated)" value={newProject.topics} onChange={e => setNewProject(p => ({ ...p, topics: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <Input placeholder="GitHub URL" value={newProject.github_url} onChange={e => setNewProject(p => ({ ...p, github_url: e.target.value }))} />
            <Input placeholder="Live Demo URL" value={newProject.live_url} onChange={e => setNewProject(p => ({ ...p, live_url: e.target.value }))} />
          </div>
          <div className="flex gap-2">
            <button onClick={addProject} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium">Save</button>
            <button onClick={() => setAddingNew(false)} className="px-4 py-2 rounded-lg bg-secondary text-foreground text-xs border border-border">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {projects.map((project, index) => {
          const isEditing = editingId === project.id;
          const isExpanded = expandedProject === project.name;
          const shots = projectScreenshots[project.name] || [];
          return (
            <div key={project.id} className="rounded-xl border border-border overflow-hidden">
              <div className="flex items-center justify-between p-4">
                <button onClick={() => setExpandedProject(isExpanded ? null : project.name)} className="flex items-center gap-3 text-left flex-1 flex-wrap">
                  <span className="font-semibold text-foreground font-mono text-sm">{project.name}</span>
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{project.language}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${shots.length >= MAX_SCREENSHOTS ? "bg-destructive/10 text-destructive" : "text-muted-foreground bg-secondary"}`}>
                    {shots.length}/{MAX_SCREENSHOTS} 📸
                  </span>
                  {project.links_public ? (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary flex items-center gap-1"><Unlock size={10} /> Public links</span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground flex items-center gap-1"><Lock size={10} /> Hidden links</span>
                  )}
                  {isExpanded ? <ChevronUp size={14} className="text-muted-foreground" /> : <ChevronDown size={14} className="text-muted-foreground" />}
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button onClick={() => toggleLinksPublic(project)} title={project.links_public ? "Hide links" : "Make links public"}
                    className={`p-1 rounded-lg transition-colors ${project.links_public ? "text-primary hover:bg-primary/10" : "text-muted-foreground hover:bg-secondary"}`}>
                    {project.links_public ? <Unlock size={14} /> : <Lock size={14} />}
                  </button>
                  <button onClick={() => moveProject(index, "up")} disabled={index === 0}
                    className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors disabled:opacity-30"><ArrowUp size={14} /></button>
                  <button onClick={() => moveProject(index, "down")} disabled={index === projects.length - 1}
                    className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors disabled:opacity-30"><ArrowDownIcon size={14} /></button>
                  <button onClick={() => isEditing ? saveEdit() : startEdit(project)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium ${isEditing ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground border border-border"}`}>
                    {isEditing ? "Save" : "Edit"}
                  </button>
                  {isEditing && <button onClick={() => setEditingId(null)} className="px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs border border-border">Cancel</button>}
                  <button onClick={() => deleteProject(project.id, project.name)} className="p-1 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
              {isEditing && (
                <div className="px-4 pb-4 space-y-3 border-t border-border pt-3">
                  <Input value={editForm.name || ""} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} placeholder="Name" />
                  <Textarea value={editForm.description || ""} onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))} placeholder="Description" rows={3} />
                  <div className="flex gap-3">
                    <Input value={editForm.language || ""} onChange={e => setEditForm(f => ({ ...f, language: e.target.value }))} placeholder="Language" className="w-32" />
                    <Input value={String(editForm.stargazers_count || 0)} type="number" onChange={e => setEditForm(f => ({ ...f, stargazers_count: Number(e.target.value) }))} placeholder="Stars" className="w-20" />
                    <Input value={String(editForm.forks_count || 0)} type="number" onChange={e => setEditForm(f => ({ ...f, forks_count: Number(e.target.value) }))} placeholder="Forks" className="w-20" />
                  </div>
                  <Input value={(editForm.topics || []).join(", ")} onChange={e => setEditForm(f => ({ ...f, topics: e.target.value.split(",").map(t => t.trim()) }))} placeholder="Topics (comma-separated)" />
                  <div className="border-t border-border pt-3 space-y-2">
                    <label className="text-xs font-medium text-muted-foreground flex items-center gap-1"><LinkIcon size={12} /> Project Links</label>
                    <Input value={editForm.github_url || ""} onChange={e => setEditForm(f => ({ ...f, github_url: e.target.value }))} placeholder="GitHub URL (https://github.com/...)" />
                    <Input value={editForm.live_url || ""} onChange={e => setEditForm(f => ({ ...f, live_url: e.target.value }))} placeholder="Live Demo URL (https://...)" />
                  </div>
                </div>
              )}
              {isExpanded && (
                <div className="px-4 pb-4 space-y-3 border-t border-border pt-3">
                  {/* Links preview */}
                  {(project.github_url || project.live_url) && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.github_url && (
                        <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"><ExternalLink size={10} /> GitHub</a>
                      )}
                      {project.live_url && (
                        <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"><ExternalLink size={10} /> Live Demo</a>
                      )}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">Screenshots for <strong>{project.name}</strong> ({shots.length}/{MAX_SCREENSHOTS})</p>
                    <label className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-medium cursor-pointer hover:opacity-90 ${
                      shots.length >= MAX_SCREENSHOTS ? "bg-secondary text-muted-foreground cursor-not-allowed" : "bg-primary text-primary-foreground"
                    }`}>
                      <Upload size={10} /> {uploading === project.name ? "Uploading..." : shots.length >= MAX_SCREENSHOTS ? "Max reached" : "Upload"}
                      <input type="file" accept="image/*" multiple onChange={e => handleUpload(project.name, e)} className="hidden"
                        disabled={uploading === project.name || shots.length >= MAX_SCREENSHOTS} />
                    </label>
                  </div>
                  {shots.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {shots.map(s => (
                        <div key={s.name} className="relative group rounded-lg overflow-hidden border border-border">
                          <img src={s.url} alt={s.name} className="w-full h-24 object-cover" />
                          <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button onClick={() => handleDeleteScreenshot(project.name, s.name)}
                              className="px-2 py-1 rounded bg-destructive text-destructive-foreground text-[10px] font-medium">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : <p className="text-xs text-muted-foreground italic">No screenshots yet.</p>}
                </div>
              )}
              {!isEditing && !isExpanded && <p className="px-4 pb-3 text-xs text-muted-foreground line-clamp-1">{project.description}</p>}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
};

// ─── Shared Components ───
const SectionCard = ({ title, icon, action, children }: { title: string; icon: React.ReactNode; action?: React.ReactNode; children: React.ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl bg-card border border-border">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-bold text-foreground flex items-center gap-2">{icon}{title}</h2>
      {action}
    </div>
    {children}
  </motion.div>
);

const SaveButton = ({ onClick, saving }: { onClick: () => void; saving: boolean }) => (
  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onClick} disabled={saving}
    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-white font-semibold text-sm disabled:opacity-50">
    <Save size={14} /> {saving ? "Saving..." : "Save Changes"}
  </motion.button>
);

// ─── Floating Words Editor ───
const defaultFloatingWords = {
  words: ["React", "TypeScript", "Node.js", "Python", "Linux", "Docker", "Cloud", "APIs", "Git", "MySQL", "Tailwind", "Security", "DevOps", "AI", "Networks", "HTML", "CSS", "JavaScript", "Agile", "REST", "MongoDB", "Firebase", "AWS", "Kubernetes"],
};

const FloatingWordsEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("floating_words", defaultFloatingWords);
  if (!content) return null;

  return (
    <SectionCard title="Floating Background Words" icon={<Zap size={20} className="text-primary" />}>
      <div className="space-y-3">
        <label className="text-xs font-medium text-muted-foreground">Words (comma-separated)</label>
        <p className="text-[10px] text-muted-foreground -mt-2">These words float in the background across the portfolio</p>
        <Textarea value={(content.words || []).join(", ")} rows={4}
          onChange={e => setContent({ ...content, words: e.target.value.split(",").map((w: string) => w.trim()).filter(Boolean) })} />
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};

// ─── Hacking Box Editor ───
const defaultHackingLines = {
  lines: [
    "> Initializing facial recognition...",
    "> Scanning biometric data...",
    "> Analyzing features... ██████████ 100%",
    "> Cross-referencing developer database...",
    "> Match found: LABAN RIGS",
    "> Role: Full-Stack Developer & Cybersecurity Expert",
    "> Threat Level: FRIENDLY 😊",
    "> Status: Brilliant mind detected! 🧠✨",
    "",
    "╔══════════════════════════════════════╗",
    "║  🎉 SCAN COMPLETE — RESULTS:        ║",
    "║                                      ║",
    "║  😄 A talented developer with an     ║",
    "║  incredible passion for technology!  ║",
    "║  Creative, innovative & unstoppable. ║",
    "║  Welcome to greatness! 🚀           ║",
    "╚══════════════════════════════════════╝",
  ],
};

const HackingBoxEditor = () => {
  const { content, setContent, save, saving } = useSectionEditor("hacking_box", defaultHackingLines);
  if (!content) return null;

  return (
    <SectionCard title="Hacking Scanner Lines" icon={<Terminal size={20} className="text-primary" />}>
      <div className="space-y-3">
        <label className="text-xs font-medium text-muted-foreground">Scan Lines (one per line)</label>
        <p className="text-[10px] text-muted-foreground -mt-2">Lines that appear sequentially during the scan animation. Lines starting with &gt; show in primary color. Use empty lines for spacing.</p>
        <Textarea value={(content.lines || []).join("\n")} rows={12}
          onChange={e => setContent({ ...content, lines: e.target.value.split("\n") })} />
        <SaveButton onClick={() => save(content)} saving={saving} />
      </div>
    </SectionCard>
  );
};


const CollapsibleSection = ({ title, icon, children, defaultOpen = false }: { title: string; icon: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-border overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-5 bg-card hover:bg-secondary/30 transition-colors">
        <span className="flex items-center gap-2 font-bold text-foreground">{icon}{title}</span>
        {open ? <ChevronUp size={18} className="text-muted-foreground" /> : <ChevronDown size={18} className="text-muted-foreground" />}
      </button>
      {open && <div className="p-0">{children}</div>}
    </div>
  );
};

// ─── Main Dashboard ───
const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      {/* Quick Links */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Portfolio", link: "/", desc: "View live portfolio" },
          { label: "CV Page", link: "/cv", desc: "View CV page" },
          { label: "Resume", link: "/resume", desc: "View resume" },
        ].map(item => (
          <a key={item.label} href={item.link} target="_blank" rel="noopener noreferrer"
            className="p-4 rounded-xl bg-card border border-border hover:border-primary/40 transition-all">
            <h3 className="font-bold text-foreground">{item.label}</h3>
            <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
          </a>
        ))}
      </motion.div>

      <ProfilePhotoManager />
      <AnalyticsSection />
      <ActivityLog />
      <GitHubProfileSettings />
      <ProjectEditor />

      {/* Section Editors */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Edit3 size={22} className="text-primary" /> Edit Portfolio Sections
        </h2>
        <CollapsibleSection title="Hero Section" icon={<Type size={18} className="text-primary" />}>
          <HeroEditor />
        </CollapsibleSection>
        <CollapsibleSection title="About Section" icon={<User size={18} className="text-primary" />}>
          <AboutEditor />
        </CollapsibleSection>
        <CollapsibleSection title="Skills Section" icon={<Code size={18} className="text-primary" />}>
          <SkillsEditor />
        </CollapsibleSection>
        <CollapsibleSection title="Blog Section" icon={<BookOpen size={18} className="text-primary" />}>
          <BlogEditor />
        </CollapsibleSection>
        <CollapsibleSection title="Resume Section" icon={<Briefcase size={18} className="text-primary" />}>
          <ResumeEditor />
        </CollapsibleSection>
        <CollapsibleSection title="Contact Section" icon={<Mail size={18} className="text-primary" />}>
          <ContactEditor />
        </CollapsibleSection>
        <CollapsibleSection title="Floating Words" icon={<Zap size={18} className="text-primary" />}>
          <FloatingWordsEditor />
        </CollapsibleSection>
        <CollapsibleSection title="Hacking Scanner" icon={<Terminal size={18} className="text-primary" />}>
          <HackingBoxEditor />
        </CollapsibleSection>
        <CollapsibleSection title="Footer" icon={<Globe size={18} className="text-primary" />}>
          <FooterEditor />
        </CollapsibleSection>
      </div>

      {/* Download CV/Resume */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-[hsl(200,100%,60%)]/10 via-[hsl(260,100%,65%)]/10 to-[hsl(300,100%,65%)]/10 border border-primary/20">
        <h2 className="text-lg font-bold text-foreground mb-2">📄 Download Documents (Admin Only)</h2>
        <p className="text-sm text-muted-foreground mb-4">As admin, you can download your CV and Resume.</p>
        <div className="flex flex-wrap gap-3">
          {[{ label: "Download CV", url: "/cv" }, { label: "Download Resume", url: "/resume" }].map(item => (
            <motion.button key={item.label} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => window.open(item.url, "_blank")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold">
              <Save size={14} /> {item.label}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminPage;

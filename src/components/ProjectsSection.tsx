import { motion, AnimatePresence } from "framer-motion";
import { Github, Star, GitFork, MessageCircle, X, Eye, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Project {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  screenshots?: string[];
  github_url?: string | null;
  live_url?: string | null;
  links_public?: boolean;
}

const langColors: Record<string, string> = {
  TypeScript: "hsl(210, 80%, 55%)",
  JavaScript: "hsl(50, 95%, 50%)",
  Python: "hsl(210, 60%, 45%)",
  Java: "hsl(20, 80%, 50%)",
  "C++": "hsl(300, 60%, 50%)",
  HTML: "hsl(15, 85%, 55%)",
  CSS: "hsl(260, 60%, 55%)",
};

/** Auto-sliding carousel for project card thumbnails */
const AutoSlideCarousel = ({ images, name }: { images: string[]; name: string }) => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (images.length <= 1) return;
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 4000);
  }, [images.length]);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTimer]);

  return (
    <div className="relative h-36 sm:h-40 overflow-hidden bg-secondary">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt={`${name} screenshot ${current + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.5 }}
        />
      </AnimatePresence>
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, idx) => (
            <span key={idx} className={`w-1.5 h-1.5 rounded-full transition-colors ${idx === current ? "bg-primary" : "bg-foreground/30"}`} />
          ))}
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
    </div>
  );
};

const ProjectsSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const modalTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [githubProfile, setGithubProfile] = useState<{ url: string; is_public: boolean }>({ url: "", is_public: false });

  useEffect(() => { loadProjects(); loadGithubProfile(); }, []);

  const loadGithubProfile = async () => {
    const { data } = await supabase.from("site_content").select("content").eq("section_key", "github_profile").maybeSingle();
    if (data?.content) {
      const c = data.content as any;
      setGithubProfile({ url: c.url || "", is_public: c.is_public || false });
    }
  };

  // Auto-slide in modal
  useEffect(() => {
    if (modalTimerRef.current) clearInterval(modalTimerRef.current);
    if (showModal && selectedProject?.screenshots && selectedProject.screenshots.length > 1) {
      modalTimerRef.current = setInterval(() => {
        setScreenshotIndex(prev => (prev + 1) % selectedProject.screenshots!.length);
      }, 4000);
    }
    return () => { if (modalTimerRef.current) clearInterval(modalTimerRef.current); };
  }, [showModal, selectedProject]);

  const loadProjects = async () => {
    const { data } = await supabase.from("projects").select("*").order("display_order");
    if (data && data.length > 0) {
      const withScreenshots = await Promise.all(
        (data as Project[]).map(async (project) => {
          const folder = project.name.toLowerCase().replace(/\s+/g, "-");
          const { data: files } = await supabase.storage.from("project-screenshots").list(folder, { limit: 20 });
          const screenshots = (files || [])
            .filter(f => f.name !== ".emptyFolderPlaceholder")
            .map(f => supabase.storage.from("project-screenshots").getPublicUrl(`${folder}/${f.name}`).data.publicUrl);
          return { ...project, screenshots };
        })
      );
      setProjects(withScreenshots);
    }
    setLoading(false);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setScreenshotIndex(0);
    setShowModal(true);
  };

  const resetModalTimer = () => {
    if (modalTimerRef.current) clearInterval(modalTimerRef.current);
    if (selectedProject?.screenshots && selectedProject.screenshots.length > 1) {
      modalTimerRef.current = setInterval(() => {
        setScreenshotIndex(prev => (prev + 1) % selectedProject.screenshots!.length);
      }, 4000);
    }
  };

  if (loading) return null;

  return (
    <section id="projects" className="section-padding bg-section-alt">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="font-mono text-pink text-base sm:text-lg mr-2">03.</span>Projects
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] mb-8 sm:mb-10" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <motion.div key={project.id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-xl bg-card border border-border hover:border-pink/40 transition-all duration-300 flex flex-col hover:shadow-lg hover:shadow-pink/5 cursor-pointer overflow-hidden"
              onClick={() => handleProjectClick(project)}>
              {project.screenshots && project.screenshots.length > 0 ? (
                <AutoSlideCarousel images={project.screenshots} name={project.name} />
              ) : (
                <div className="h-24 bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                  <Eye size={24} className="text-muted-foreground/30" />
                </div>
              )}
              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-2 sm:mb-3 gap-2">
                  <h3 className="font-semibold text-foreground group-hover:text-pink transition-colors font-mono text-xs sm:text-sm leading-tight">{project.name}</h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.links_public && project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                        className="text-muted-foreground hover:text-primary transition-colors" title="GitHub">
                        <Github size={15} />
                      </a>
                    )}
                    {project.links_public && project.live_url && (
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                        className="text-muted-foreground hover:text-primary transition-colors" title="Live Demo">
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {!project.links_public && <Github size={15} className="text-muted-foreground" />}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 flex-1 leading-relaxed line-clamp-3">{project.description || "No description available."}</p>
                <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-muted-foreground mt-auto pt-2 sm:pt-3 border-t border-border">
                  {project.language && (
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ backgroundColor: langColors[project.language] || "hsl(var(--primary))" }} />
                      {project.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1"><Star size={12} /> {project.stargazers_count}</span>
                  <span className="flex items-center gap-1"><GitFork size={12} /> {project.forks_count}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-8 sm:mt-10">
          {githubProfile.is_public && githubProfile.url ? (
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              href={githubProfile.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-primary text-primary font-medium hover:bg-primary/10 transition-colors font-mono text-xs sm:text-sm">
              <Github size={16} /> View All on GitHub
            </motion.a>
          ) : (
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => { setSelectedProject(null); setShowModal(true); }}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-primary text-primary font-medium hover:bg-primary/10 transition-colors font-mono text-xs sm:text-sm">
              View All on GitHub
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-background/80 backdrop-blur-sm p-0 sm:p-4"
            onClick={() => setShowModal(false)}>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl bg-card border border-border shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
              <button onClick={() => setShowModal(false)}
                className="absolute top-3 right-3 z-10 text-muted-foreground hover:text-foreground transition-colors bg-background/50 backdrop-blur-sm rounded-full p-1.5">
                <X size={16} />
              </button>

              {selectedProject?.screenshots && selectedProject.screenshots.length > 0 && (
                <div className="relative">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={screenshotIndex}
                      src={selectedProject.screenshots[screenshotIndex]}
                      alt={selectedProject.name}
                      className="w-full h-44 sm:h-56 object-cover"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.4 }}
                    />
                  </AnimatePresence>
                  {selectedProject.screenshots.length > 1 && (
                    <>
                      <button onClick={() => { setScreenshotIndex(i => (i - 1 + selectedProject.screenshots!.length) % selectedProject.screenshots!.length); resetModalTimer(); }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/70 backdrop-blur-sm rounded-full p-1.5 hover:bg-background/90">
                        <ChevronLeft size={16} />
                      </button>
                      <button onClick={() => { setScreenshotIndex(i => (i + 1) % selectedProject.screenshots!.length); resetModalTimer(); }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/70 backdrop-blur-sm rounded-full p-1.5 hover:bg-background/90">
                        <ChevronRight size={16} />
                      </button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                        {selectedProject.screenshots.map((_, idx) => (
                          <button key={idx} onClick={() => { setScreenshotIndex(idx); resetModalTimer(); }}
                            className={`w-2 h-2 rounded-full transition-colors ${idx === screenshotIndex ? "bg-primary" : "bg-foreground/30"}`} />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              <div className="p-6 sm:p-8 text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <MessageCircle size={20} className="text-primary sm:hidden" />
                  <MessageCircle size={24} className="text-primary hidden sm:block" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">
                  {selectedProject ? `Interested in ${selectedProject.name}?` : "Want to See My Projects?"}
                </h3>

                {selectedProject?.links_public && (selectedProject.github_url || selectedProject.live_url) && (
                  <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3 mb-4">
                    {selectedProject.github_url && (
                      <a href={selectedProject.github_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm font-medium hover:border-primary/40 transition-colors">
                        <Github size={16} /> View Source
                      </a>
                    )}
                    {selectedProject.live_url && (
                      <a href={selectedProject.live_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                  </div>
                )}

                <p className="text-xs sm:text-sm text-muted-foreground mb-5 sm:mb-6 leading-relaxed">
                  {selectedProject?.links_public && (selectedProject?.github_url || selectedProject?.live_url)
                    ? "Check out the links above, or reach out for more details!"
                    : "For project links, live demos, source code access, and detailed explanations, please reach out to me directly. I'd love to walk you through my work!"
                  }
                </p>
                <div className="space-y-2 sm:space-y-3">
                  <a href="mailto:labanrigs2@gmail.com"
                    className="flex items-center justify-center gap-2 w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-white font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity">
                    📧 Email Me — labanrigs2@gmail.com
                  </a>
                  <a href="https://wa.me/254114700455" target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-border text-foreground font-semibold text-xs sm:text-sm hover:bg-secondary transition-colors">
                    💬 WhatsApp — +254 114 700 455
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;

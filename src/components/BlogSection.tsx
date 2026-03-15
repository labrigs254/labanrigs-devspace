import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, ArrowRight, BookOpen, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaultBlog = {
  articles: [
    { id: 1, title: "Building Scalable E-commerce Platforms with React & Node.js", excerpt: "A deep dive into the architecture behind WITHYOU.", date: "Feb 2026", readTime: "8 min read", tags: ["React", "Node.js", "E-commerce"] },
    { id: 2, title: "Cybersecurity Fundamentals Every Developer Should Know", excerpt: "Common vulnerabilities and secure coding practices.", date: "Jan 2026", readTime: "6 min read", tags: ["Security", "Web Dev", "Best Practices"] },
    { id: 3, title: "AI-Powered Website Builders: The Future of Web Development", excerpt: "How RIGS AI leverages machine learning to automate website creation.", date: "Dec 2025", readTime: "10 min read", tags: ["AI", "Machine Learning", "Automation"] },
    { id: 4, title: "Hospital Management Systems: Digitizing Healthcare in Kenya", excerpt: "The journey of building NOVA.", date: "Nov 2025", readTime: "7 min read", tags: ["Healthcare", "Full-Stack", "Kenya"] },
  ],
};

const BlogSection = () => {
  const { data: blog } = useSiteContent("blog", defaultBlog);
  const [showModal, setShowModal] = useState(false);
  const handleArticleClick = () => setShowModal(true);

  return (
    <section id="blog" className="section-padding">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="font-mono text-primary text-base sm:text-lg mr-2">04.</span>Blog
          </h2>
          <div className="w-16 sm:w-20 h-0.5 bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] mb-3 sm:mb-4" />
          <p className="text-muted-foreground text-xs sm:text-sm mb-8 sm:mb-10">Thoughts, tutorials, and insights from my journey in tech.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {blog.articles.map((article: any, i: number) => (
            <motion.article key={article.id || i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }} whileHover={{ y: -4 }} onClick={handleArticleClick}
              className="group p-4 sm:p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-primary/5">
              <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3 text-[10px] sm:text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar size={11} />{article.date}</span>
                <span className="flex items-center gap-1"><Clock size={11} />{article.readTime}</span>
              </div>
              <h3 className="font-semibold text-foreground mb-1.5 sm:mb-2 group-hover:text-primary transition-colors leading-snug text-sm sm:text-base">{article.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3 sm:mb-4 line-clamp-2">{article.excerpt}</p>
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5 sm:gap-2 min-w-0">
                  {(article.tags || []).slice(0, 3).map((tag: string) => (
                    <span key={tag} className="px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-xs font-mono bg-primary/10 text-primary truncate">{tag}</span>
                  ))}
                </div>
                <ArrowRight size={14} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-8 sm:mt-10">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleArticleClick}
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-primary text-primary font-medium hover:bg-primary/10 transition-colors font-mono text-xs sm:text-sm">
            <BookOpen size={15} /> View All Articles
          </motion.button>
        </motion.div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-background/80 backdrop-blur-sm p-0 sm:p-4"
            onClick={() => setShowModal(false)}>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-md p-6 sm:p-8 rounded-t-2xl sm:rounded-2xl bg-card border border-border shadow-2xl text-center">
              <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
                <X size={18} />
              </button>
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageCircle size={24} className="text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">Want to Read More?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-5 sm:mb-6 leading-relaxed">
                My blog articles and in-depth tutorials are coming soon! For early access or to discuss any topic, feel free to reach out to me directly.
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BlogSection;

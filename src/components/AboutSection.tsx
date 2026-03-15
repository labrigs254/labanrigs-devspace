import { motion } from "framer-motion";
import { GraduationCap, Target, Lightbulb } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import DOMPurify from "dompurify";

const iconMap: Record<string, any> = { GraduationCap, Target, Lightbulb };

const defaultAbout = {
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

const SafeHTML = ({ html }: { html: string }) => {
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["b", "strong", "i", "em", "a", "ul", "ol", "li", "p", "br", "span", "code"],
    ALLOWED_ATTR: ["href", "target", "rel", "class"],
  });
  return <span dangerouslySetInnerHTML={{ __html: clean }} />;
};

const AboutSection = () => {
  const { data: about } = useSiteContent("about", defaultAbout);

  return (
    <section id="about" className="section-padding bg-section-alt">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="font-mono text-pink text-base sm:text-lg mr-2">01.</span>About Me
          </h2>
          <div className="w-16 sm:w-20 h-0.5 bg-gradient-to-r from-primary to-pink mb-6 sm:mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }} className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:text-foreground [&_b]:text-foreground">
            {about.paragraphs.map((p: string, i: number) => (
              <div key={i}><SafeHTML html={p} /></div>
            ))}
          </motion.div>

          <div className="space-y-3 sm:space-y-5">
            {about.cards.map((card: any, i: number) => {
              const Icon = iconMap[card.icon] || Lightbulb;
              return (
                <motion.div key={card.title} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }} whileHover={{ scale: 1.03, x: 5 }}
                  className="flex gap-3 sm:gap-4 items-start p-3 sm:p-4 rounded-xl bg-card border border-border hover:border-pink/30 transition-all cursor-default">
                  <Icon className={`${card.color} mt-0.5 sm:mt-1 shrink-0`} size={20} />
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground whitespace-pre-line">{card.text}</p>
                    {card.link && (
                      <a href={card.link} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline mt-1 inline-block">Learn more →</a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

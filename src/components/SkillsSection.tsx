import { motion } from "framer-motion";
import Marquee from "./Marquee";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaultSkills = {
  categories: [
    { title: "Programming Languages", skills: [{ name: "Python", level: 85 }, { name: "JavaScript", level: 80 }, { name: "Java", level: 70 }, { name: "C++", level: 60 }, { name: "TypeScript", level: 75 }] },
    { title: "Web Technologies", skills: [{ name: "React", level: 80 }, { name: "HTML/CSS", level: 90 }, { name: "Node.js", level: 70 }, { name: "Tailwind CSS", level: 85 }, { name: "Next.js", level: 65 }] },
    { title: "Databases", skills: [{ name: "MySQL", level: 75 }, { name: "PostgreSQL", level: 70 }, { name: "MongoDB", level: 65 }, { name: "Firebase", level: 60 }] },
    { title: "Tools & Platforms", skills: [{ name: "Git & GitHub", level: 85 }, { name: "Docker", level: 55 }, { name: "VS Code", level: 90 }, { name: "Linux", level: 70 }] },
  ],
  marqueeRow1: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "Python", "Docker", "PostgreSQL", "Firebase", "Git"],
  marqueeRow2: ["Figma", "Linux", "MongoDB", "Java", "C++", "AWS", "Vercel", "GraphQL", "Redis", "Prisma", "Unity", "Game Dev"],
};

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => (
  <div className="mb-3 sm:mb-4">
    <div className="flex justify-between text-xs sm:text-sm mb-1 sm:mb-1.5">
      <span className="font-medium text-foreground">{name}</span>
      <span className="font-mono text-primary text-[10px] sm:text-xs">{level}%</span>
    </div>
    <div className="skill-bar-bg h-1.5 sm:h-2">
      <motion.div className="skill-bar-fill" initial={{ width: 0 }} whileInView={{ width: `${level}%` }}
        viewport={{ once: true }} transition={{ duration: 1, delay, ease: "easeOut" }} />
    </div>
  </div>
);

const SkillsSection = () => {
  const { data: skills } = useSiteContent("skills", defaultSkills);

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="font-mono text-pink text-base sm:text-lg mr-2">02.</span>Skills
          </h2>
          <div className="w-16 sm:w-20 h-0.5 bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] mb-8 sm:mb-10" />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-8 sm:mb-12 space-y-3 sm:space-y-4 overflow-hidden">
          <Marquee items={skills.marqueeRow1} speed={35} />
          <Marquee items={skills.marqueeRow2} speed={35} reverse />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-10">
          {skills.categories.map((cat: any, catIdx: number) => (
            <motion.div key={cat.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="p-4 sm:p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
              <h3 className="font-semibold text-foreground mb-3 sm:mb-5 font-mono text-xs sm:text-sm tracking-wide uppercase text-primary">{cat.title}</h3>
              {cat.skills.map((skill: any, i: number) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={0.2 + i * 0.1} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

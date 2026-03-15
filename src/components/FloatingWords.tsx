import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaultWords = [
  "React", "TypeScript", "Node.js", "Python", "Linux", "Docker",
  "Cloud", "APIs", "Git", "MySQL", "Tailwind", "Security",
  "DevOps", "AI", "Networks", "HTML", "CSS", "JavaScript",
  "Agile", "REST", "MongoDB", "Firebase", "AWS", "Kubernetes",
];

const FloatingWords = () => {
  const { data } = useSiteContent("floating_words", { words: defaultWords });
  const words = data.words || defaultWords;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {words.map((word: string, i: number) => {
        const top = Math.random() * 100;
        const left = Math.random() * 100;
        const duration = 15 + Math.random() * 25;
        const delay = Math.random() * -20;
        const size = 10 + Math.random() * 6;

        return (
          <motion.span
            key={`${word}-${i}`}
            className="absolute font-mono font-semibold text-primary/[0.06] select-none"
            style={{ top: `${top}%`, left: `${left}%`, fontSize: `${size}px` }}
            animate={{
              y: [0, -30, 10, -15, 0],
              x: [0, 15, -10, 20, 0],
              opacity: [0.04, 0.1, 0.06, 0.09, 0.04],
              rotate: [0, 3, -2, 1, 0],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
};

export default FloatingWords;

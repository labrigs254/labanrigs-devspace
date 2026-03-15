import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const LogoShowcase = () => {
  return (
    <section className="py-16 sm:py-24 flex flex-col items-center justify-center gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ scale: 1.05 }}
        className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-3xl bg-card border border-border overflow-hidden flex items-center justify-center shadow-2xl group cursor-pointer transition-shadow duration-500 hover:shadow-[0_0_40px_hsl(var(--primary)/0.3)]"
      >
        {/* Animated glow ring */}
        {/* Glow intensifier on hover */}
        <div className="absolute inset-0 rounded-3xl bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500 z-[5]" />

        <motion.div
          className="absolute inset-0 rounded-3xl"
          style={{
            background: "conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--pink)), hsl(var(--primary)))",
            opacity: 0.15,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />

        {/* Inner bg */}
        <div className="absolute inset-[2px] rounded-[22px] bg-card z-10" />

        {/* Logo with pulse */}
        <motion.img
          src={logo}
          alt="Laban Rigs Logo"
          className="relative z-20 w-36 h-36 sm:w-48 sm:h-48 object-contain"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-sm sm:text-base font-mono text-muted-foreground tracking-widest uppercase"
      >
        Powered by <span className="text-primary font-semibold">Laban Rigs</span>
      </motion.p>
    </section>
  );
};

export default LogoShowcase;

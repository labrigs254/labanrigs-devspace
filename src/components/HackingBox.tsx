import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ScanLine } from "lucide-react";
import profileImg from "@/assets/profile-photo.jpeg";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaultScanLines = [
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
];

const HackingBox = () => {
  const { data } = useSiteContent("hacking_box", { lines: defaultScanLines });
  const scanLines = data.lines || defaultScanLines;

  const [lines, setLines] = useState<string[]>([]);
  const [scanning, setScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const startScan = () => {
    setLines([]);
    setScanning(true);
    setShowResult(false);
  };

  useEffect(() => {
    if (!scanning) return;
    if (lines.length >= scanLines.length) {
      setScanning(false);
      setShowResult(true);
      return;
    }
    const timer = setTimeout(() => {
      setLines((prev) => [...prev, scanLines[prev.length]]);
    }, 300);
    return () => clearTimeout(timer);
  }, [scanning, lines, scanLines]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="my-16 container mx-auto max-w-3xl px-6"
    >
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-lg">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-secondary/50 border-b border-border">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-destructive/70" />
            <span className="w-3 h-3 rounded-full bg-[hsl(45,90%,55%)]" />
            <span className="w-3 h-3 rounded-full bg-[hsl(140,60%,50%)]" />
          </div>
          <span className="text-xs font-mono text-muted-foreground ml-2 flex items-center gap-1.5">
            <Terminal size={12} /> rigs@scanner:~
          </span>
        </div>

        <div className="p-5 flex flex-col sm:flex-row gap-5">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-lg overflow-hidden border border-primary/30 shrink-0 mx-auto sm:mx-0">
            <img src={profileImg} alt="Scan target" className="w-full h-full object-cover" />
            <AnimatePresence>
              {scanning && (
                <motion.div
                  initial={{ top: 0 }}
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="absolute left-0 right-0 h-0.5 bg-primary shadow-[0_0_8px_hsl(var(--primary))]"
                />
              )}
            </AnimatePresence>
            {scanning && (
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                <ScanLine size={32} className="text-primary animate-pulse" />
              </div>
            )}
          </div>

          <div className="flex-1 min-h-[200px] max-h-[300px] overflow-y-auto font-mono text-xs leading-relaxed">
            {lines.length === 0 && !showResult && (
              <p className="text-muted-foreground">Click "Start Scan" to analyze the subject... 👀</p>
            )}
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${
                  line.startsWith(">")
                    ? "text-primary"
                    : line.includes("║") || line.includes("╔") || line.includes("╚")
                    ? "text-[hsl(140,60%,50%)]"
                    : "text-muted-foreground"
                }`}
              >
                {line || "\u00A0"}
              </motion.p>
            ))}
            {scanning && (
              <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="text-primary">
                █
              </motion.span>
            )}
          </div>
        </div>

        <div className="px-5 pb-4">
          <motion.button
            onClick={startScan}
            disabled={scanning}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-[hsl(200,100%,60%)] via-[hsl(260,100%,65%)] to-[hsl(300,100%,65%)] text-white font-mono text-sm font-medium disabled:opacity-50 transition-opacity"
          >
            <Terminal size={14} />
            {scanning ? "Scanning..." : "Start Scan"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default HackingBox;

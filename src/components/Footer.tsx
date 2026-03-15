import { Github, Linkedin, Twitter, Facebook, Eye } from "lucide-react";
import { useVisitCounter } from "@/hooks/useVisitCounter";
import { useSiteContent } from "@/hooks/useSiteContent";

const iconMap: Record<string, any> = { Github, Linkedin, Twitter, Facebook };

const defaultFooter = {
  socialLinks: [
    { icon: "Github", href: "https://github.com/labanrigs" },
    { icon: "Linkedin", href: "https://linkedin.com/in/labanrigs" },
    { icon: "Twitter", href: "https://x.com/labrigs59378" },
    { icon: "Facebook", href: "https://www.fb.com/I/6lp1kJRRR" },
  ],
};

const Footer = () => {
  const { count: visitCount, recentVisitors } = useVisitCounter();
  const { data: footer } = useSiteContent("footer", defaultFooter);

  return (
    <footer className="border-t border-border py-6 sm:py-8 px-4 sm:px-6">
      <div className="container mx-auto flex flex-col items-center gap-3 sm:gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1">
          Built by{" "}
          <span className="font-mono text-foreground font-semibold">Laban Rigs</span>
        </p>
        <div className="flex items-center gap-3 order-3 sm:order-none">
          {visitCount !== null && (
            <span className="flex items-center gap-1.5 text-[10px] sm:text-xs text-muted-foreground font-mono">
              <Eye size={11} className="text-primary" />
              {visitCount.toLocaleString()} visits
            </span>
          )}
          {recentVisitors > 0 && (
            <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-muted-foreground">
                {recentVisitors} online
              </span>
            </span>
          )}
        </div>
        <div className="flex gap-3 sm:gap-4">
          {footer.socialLinks.map((link: any) => {
            const Icon = iconMap[link.icon] || Github;
            return (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors">
                <Icon size={15} />
              </a>
            );
          })}
        </div>
        <p className="text-[10px] sm:text-xs text-muted-foreground font-mono">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter, CheckCircle, Facebook } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContent } from "@/hooks/useSiteContent";

const iconMap: Record<string, any> = { Mail, Phone, MapPin, Github, Linkedin, Twitter, Facebook };

const defaultContact = {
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

const ContactSection = () => {
  const { data: contact } = useSiteContent("contact", defaultContact);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSending(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: { name: form.name.trim(), email: form.email.trim(), message: form.message.trim() },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      toast.success("Message sent! I'll get back to you soon.");
      setTimeout(() => setSent(false), 4000);
    } catch (err: unknown) {
      console.error(err);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            <span className="font-mono text-pink text-base sm:text-lg mr-2">07.</span>Get In Touch
          </h2>
          <div className="w-16 sm:w-20 h-0.5 bg-gradient-to-r from-primary to-pink mb-8 sm:mb-10" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }} className="space-y-5 sm:space-y-6">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{contact.intro}</p>

            <div className="space-y-3 sm:space-y-4">
              {contact.contactInfo.map((item: any) => {
                const Icon = iconMap[item.icon] || Mail;
                return (
                  <motion.div key={item.text} whileHover={{ x: 5 }} className="flex items-center gap-2.5 sm:gap-3 text-muted-foreground">
                    <Icon size={16} className="text-pink shrink-0" />
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm hover:text-primary transition-colors break-all">{item.text}</a>
                    ) : (
                      <span className="text-xs sm:text-sm">{item.text}</span>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="flex gap-3 sm:gap-4 pt-2 sm:pt-4">
              {contact.socialLinks.map((link: any, i: number) => {
                const Icon = iconMap[link.icon] || Github;
                return (
                  <motion.a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }} whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.95 }}
                    className="p-2.5 sm:p-3 rounded-lg border border-border text-muted-foreground hover:text-pink hover:border-pink/40 transition-colors" aria-label={link.label}>
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }} className="space-y-3 sm:space-y-4">
            {[
              { type: "text", placeholder: "Your Name", maxLength: 100, key: "name" as const },
              { type: "email", placeholder: "Your Email", maxLength: 255, key: "email" as const },
            ].map((field) => (
              <motion.input key={field.key} type={field.type} placeholder={field.placeholder} maxLength={field.maxLength}
                value={form[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} whileFocus={{ scale: 1.01 }}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-pink transition-all text-sm" />
            ))}
            <motion.textarea placeholder="Your Message" rows={4} maxLength={1000} value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })} whileFocus={{ scale: 1.01 }}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-pink transition-all text-sm resize-none" />
            <motion.button type="submit" disabled={sending} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-primary to-pink text-primary-foreground font-medium text-sm transition-opacity disabled:opacity-50">
              {sent ? <CheckCircle size={15} /> : <Send size={15} />}
              {sending ? "Sending..." : sent ? "Sent!" : "Send Message"}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

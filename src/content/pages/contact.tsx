import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Download } from 'lucide-react';
import { contact } from 'virtual:content';

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact — Delani Hanson</title>
        <meta name="description" content="Get in touch with Delani Hanson — email, phone, LinkedIn, and resume download." />
        <meta property="og:title" content="Contact — Delani Hanson" />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="min-h-screen bg-background pt-16">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-border py-20">
          <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <line x1="0" y1="150" x2="400" y2="150" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="400" cy="150" r="3" fill="hsl(var(--primary))" />
            <line x1="400" y1="150" x2="1200" y2="150" stroke="hsl(var(--primary))" strokeWidth="0.5" />
          </svg>
          <div className="relative max-w-4xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' as const }}>
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{contact.hero.eyebrow}</p>
              <h1 className="text-5xl md:text-7xl font-black uppercase text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}>{contact.hero.heading}</h1>
              <p className="text-base text-muted-foreground max-w-xl">{contact.hero.subheading}</p>
            </motion.div>
          </div>
        </section>

        {/* CONTACT CARDS */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">

              <motion.a
                href={"mailto:" + contact.details.email}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, ease: 'easeOut' as const }}
                className="group flex items-start gap-5 border border-border bg-card rounded-sm p-8 hover:border-primary transition-colors"
              >
                <div className="p-3 border border-border group-hover:border-primary transition-colors">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Email</p>
                  <p className="text-sm text-foreground group-hover:text-primary transition-colors">{contact.details.email}</p>
                </div>
              </motion.a>

              <motion.a
                href={"tel:" + contact.details.phone.replace(/-/g, '')}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05, ease: 'easeOut' as const }}
                className="group flex items-start gap-5 border border-border bg-card rounded-sm p-8 hover:border-primary transition-colors"
              >
                <div className="p-3 border border-border group-hover:border-primary transition-colors">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Phone</p>
                  <p className="text-sm text-foreground group-hover:text-primary transition-colors">{contact.details.phone}</p>
                </div>
              </motion.a>

              <motion.a
                href={contact.details.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
                className="group flex items-start gap-5 border border-border bg-card rounded-sm p-8 hover:border-primary transition-colors"
              >
                <div className="p-3 border border-border group-hover:border-primary transition-colors">
                  <Linkedin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>LinkedIn</p>
                  <p className="text-sm text-foreground group-hover:text-primary transition-colors break-all">{contact.details.linkedin}</p>
                </div>
              </motion.a>

              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' as const }}
                className="flex items-start gap-5 border border-border bg-card rounded-sm p-8"
              >
                <div className="p-3 border border-border">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Location</p>
                  <p className="text-sm text-foreground">{contact.details.location}</p>
                </div>
              </motion.div>
            </div>

            {/* Availability + Resume */}
            <div className="border border-primary bg-card rounded-sm p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-primary mb-2" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Availability</p>
                <p className="text-sm text-muted-foreground">{contact.availability}</p>
              </div>
              <a
                href={contact.resumeFile}
                download
                className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Download size={16} />{contact.resumeLabel}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Cpu, Wrench, Zap, BookOpen } from 'lucide-react';
import { skills } from 'virtual:content';
import { ContentListContext } from '@airo/content';

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu size={18} className="text-primary" />,
  Wrench: <Wrench size={18} className="text-primary" />,
  Zap: <Zap size={18} className="text-primary" />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export default function SkillsPage() {
  return (
    <>
      <Helmet>
        <title>Skills & Tools — Delani Hanson</title>
        <meta name="description" content="Technical skills including SolidWorks, MATLAB, welding, machining, 3D printing, Raspberry Pi Pico, and motor control." />
        <meta property="og:title" content="Skills & Tools — Delani Hanson" />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="min-h-screen bg-background pt-16">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-border py-20">
          <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <line x1="0" y1="100" x2="600" y2="100" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="600" cy="100" r="3" fill="hsl(var(--primary))" />
            <line x1="600" y1="100" x2="1200" y2="100" stroke="hsl(var(--primary))" strokeWidth="0.5" />
          </svg>
          <div className="relative max-w-5xl mx-auto px-6">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {skills.hero.eyebrow}
              </motion.p>
              <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black uppercase text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}>
                {skills.hero.heading}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-base text-muted-foreground max-w-xl">
                {skills.hero.subheading}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* SKILL CATEGORIES */}
        <section className="py-16 border-b border-border">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ContentListContext field="skills.categories">
                {skills.categories.map((cat) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' as const }}
                    className="border border-border bg-card rounded-sm p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      {iconMap[cat.icon] ?? <Cpu size={18} className="text-primary" />}
                      <h2 className="text-xs tracking-[0.2em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{cat.label}</h2>
                    </div>
                    <div className="flex flex-col gap-3">
                      <ContentListContext field={"skills.categories." + cat.id + ".skills"}>
                        {cat.skills.map((skill) => (
                          <div key={skill.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                            <span className="text-sm text-foreground font-medium">{skill.name}</span>
                            <span className="text-xs text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{skill.detail}</span>
                          </div>
                        ))}
                      </ContentListContext>
                    </div>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* COURSEWORK */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen size={18} className="text-primary" />
              <h2 className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{skills.coursework.heading}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <ContentListContext field="skills.coursework.items">
                {skills.coursework.items.map((item) => (
                  <span key={item.id} className="text-sm px-4 py-2 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {item.name}
                  </span>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

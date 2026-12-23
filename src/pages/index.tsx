import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ArrowRight, Download, ChevronRight } from 'lucide-react';
import { home, projects } from 'virtual:content';
import { ContentListContext } from '@airo/content';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Delani Hanson — Mechanical &amp; Aerospace Engineer</title>
        <meta name="description" content="Portfolio of Delani Hanson, Mechanical and Aerospace Engineer specializing in propulsion, UAV systems, and precision manufacturing." />
        <meta property="og:title" content="Delani Hanson — Mechanical &amp; Aerospace Engineer" />
        <meta property="og:description" content="Engineering portfolio showcasing propulsion, UAV navigation, and precision manufacturing projects." />
        <meta property="og:type" content="website" />
      </Helmet>

      <main>
        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-16">
          {/* Gear watermark */}
          <svg
            className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none"
            width="600" height="600" viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <path
              d="M50 10 L55 20 L65 18 L68 28 L78 30 L75 40 L83 46 L78 55 L83 63 L75 68 L78 78 L68 80 L65 90 L55 88 L50 98 L45 88 L35 90 L32 80 L22 78 L25 68 L17 63 L22 55 L17 46 L25 40 L22 30 L32 28 L35 18 L45 20 Z"
              stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none"
            />
            <circle cx="50" cy="50" r="18" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
            <circle cx="50" cy="50" r="8" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
          </svg>

          {/* Circuit trace grid overlay */}
          <svg
            className="absolute inset-0 w-full h-full opacity-5 pointer-events-none"
            viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <line x1="0" y1="200" x2="300" y2="200" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="300" y1="200" x2="320" y2="180" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="320" y1="180" x2="600" y2="180" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="600" cy="180" r="3" fill="hsl(var(--primary))" />
            <line x1="600" y1="180" x2="800" y2="180" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="100" y1="400" x2="400" y2="400" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="400" y1="400" x2="420" y2="380" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="420" y1="380" x2="700" y2="380" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="700" cy="380" r="2" fill="hsl(var(--primary))" />
            <line x1="900" y1="300" x2="1200" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="950" y1="500" x2="1200" y2="500" stroke="hsl(var(--primary))" strokeWidth="0.5" />
          </svg>

          <div className="relative max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
            {/* Left: Text */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' as const }}
                className="text-xs tracking-[0.3em] uppercase text-primary mb-6"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {home.hero.eyebrow}
              </motion.p>

              <motion.div initial="hidden" animate="visible" variants={stagger}>
                <motion.h1
                  variants={fadeUp}
                  className="font-black uppercase leading-none text-foreground mb-2"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.02em' }}
                >
                  {home.hero.name1}
                </motion.h1>
                <motion.h1
                  variants={fadeUp}
                  className="font-black uppercase leading-none text-primary mb-8"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.02em' }}
                >
                  {home.hero.name2}
                </motion.h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' as const }}
                className="text-sm tracking-widest uppercase text-primary mb-4"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {home.hero.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' as const }}
                className="text-base text-muted-foreground leading-relaxed mb-10 max-w-md"
              >
                {home.hero.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' as const }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  <span>{home.hero.ctaPrimary}</span> <ArrowRight size={16} />
                </Link>
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  <span>{home.hero.ctaSecondary}</span> <Download size={16} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, delay: 0.9, ease: 'easeOut' as const }}
                className="mt-12 h-px bg-primary opacity-40 max-w-sm"
              />
            </div>

            {/* Right: Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' as const }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-sm overflow-hidden border border-border">
                <img
                  src="/airo-assets/images/pages/home/hero"
                  alt="Aerospace engineering — jet engine maintenance"
                  className="w-full h-[520px] object-cover"
                  loading="eager"
                  fetchPriority="high"
                  width={700}
                  height={520}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary pointer-events-none" />
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' as const }}
                className="absolute -bottom-6 -left-6 bg-card border border-border p-4 rounded-sm"
              >
                <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{home.hero.statusLabel}</p>
                <p className="text-sm font-semibold text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{home.hero.statusValue}</p>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 1.0, ease: 'easeOut' as const }}
            className="absolute bottom-0 left-0 right-0 h-px bg-primary opacity-30 origin-left"
          />
        </section>

        {/* ── FEATURED PROJECTS ────────────────────────────────────── */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
              <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-primary mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {home.projects.eyebrow}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black uppercase text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                {home.projects.heading}
              </motion.h2>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ContentListContext field="projects">
                {projects.filter((p) => p.featured).map((project) => (
                  <motion.div key={project.id} variants={fadeUp}>
                    <Link
                      to={'/projects/' + project.slug}
                      className="group block bg-card border border-border rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl"
                    >
                      <div className="h-0.5 bg-primary w-0 group-hover:w-full transition-all duration-500 ease-out" />
                      <div className="relative overflow-hidden">
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          width={400}
                          height={192}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                      </div>
                      <div className="p-6">
                        <h3 className="text-base font-bold uppercase text-foreground mb-2 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}>
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span key={tag} className="text-xs px-2 py-1 border border-border text-muted-foreground group-hover:border-primary group-hover:text-primary transition-colors" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </ContentListContext>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' as const }} className="mt-12 text-center">
              <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors tracking-widest uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                <span>{home.projects.viewAll}</span> <ChevronRight size={16} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ── SKILLS STRIP ─────────────────────────────────────────── */}
        <section className="py-16 border-y border-border bg-card">
          <div className="max-w-7xl mx-auto px-6">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: 'easeOut' as const }} className="text-xs tracking-[0.3em] uppercase text-primary mb-8 text-center" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              {home.skills.eyebrow}
            </motion.p>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-wrap justify-center gap-3">
              <ContentListContext field="home.skills.items">
                {home.skills.items.map((skill) => (
                  <motion.span key={skill.id} variants={fadeUp} className="text-xs px-4 py-2 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200 cursor-default" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {skill.name}
                  </motion.span>
                ))}
              </ContentListContext>
            </motion.div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <section className="py-28 bg-background relative overflow-hidden">
          <svg className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/3 opacity-5 pointer-events-none" width="500" height="500" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 10 L55 20 L65 18 L68 28 L78 30 L75 40 L83 46 L78 55 L83 63 L75 68 L78 78 L68 80 L65 90 L55 88 L50 98 L45 88 L35 90 L32 80 L22 78 L25 68 L17 63 L22 55 L17 46 L25 40 L22 30 L32 28 L35 18 L45 20 Z" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
            <circle cx="50" cy="50" r="18" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
          </svg>

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {home.cta.eyebrow}
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black uppercase text-foreground leading-tight mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                {home.cta.heading}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
                {home.cta.description}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:opacity-90" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  <span>{home.cta.ctaPrimary}</span> <ArrowRight size={16} />
                </Link>
                <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3 border border-border text-muted-foreground font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:border-primary hover:text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  <span>{home.cta.ctaSecondary}</span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 gap-4">
              <ContentListContext field="home.stats">
                {home.stats.map((stat) => (
                  <motion.div key={stat.id} variants={fadeUp} className="bg-card border border-border p-6 rounded-sm">
                    <p className="text-3xl font-black text-primary mb-1" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground tracking-wider uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{stat.label}</p>
                  </motion.div>
                ))}
              </ContentListContext>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

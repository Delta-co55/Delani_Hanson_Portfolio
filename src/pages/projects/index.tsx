import { useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { projects } from 'virtual:content';
import { ContentListContext } from '@airo/content';

const categories = ['All', 'Aerospace', 'Mechanical', 'Electromechanical', 'CAD'];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleCount = activeCategory === 'All'
    ? projects.length
    : projects.filter((p) => p.category === activeCategory).length;

  return (
    <>
      <Helmet>
        <title>Projects — Delani Hanson</title>
        <meta name="description" content="Engineering projects by Delani Hanson including rocketry, conveyor systems, go-cart conversions, RC vehicles, and SolidWorks design work." />
        <meta property="og:title" content="Projects — Delani Hanson" />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="min-h-screen bg-background pt-16">
        {/* ── PAGE HEADER ───────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-border py-20">
          <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <line x1="0" y1="100" x2="400" y2="100" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="400" y1="100" x2="420" y2="80" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="420" y1="80" x2="800" y2="80" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="800" cy="80" r="3" fill="hsl(var(--primary))" />
            <line x1="800" y1="80" x2="1200" y2="80" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="200" y1="200" x2="600" y2="200" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="600" cy="200" r="2" fill="hsl(var(--primary))" />
            <line x1="600" y1="200" x2="1000" y2="200" stroke="hsl(var(--primary))" strokeWidth="0.5" />
          </svg>

          <div className="relative max-w-7xl mx-auto px-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="text-xs tracking-[0.3em] uppercase text-primary mb-4"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              // SELECTED_WORK
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
              className="text-5xl md:text-7xl font-black uppercase text-foreground mb-4"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
            >
              Projects
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' as const }}
              className="text-base text-muted-foreground max-w-xl"
            >
              A collection of hands-on engineering builds — from rocketry and go-carts to automated systems and precision CAD work.
            </motion.p>
          </div>
        </section>

        {/* ── FILTER BAR ────────────────────────────────────────── */}
        <section className="border-b border-border bg-card sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-6">
            <div role="group" aria-label="Filter by category" className="flex items-center gap-1 overflow-x-auto py-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={[
                    'flex-shrink-0 text-xs px-4 py-2 tracking-widest uppercase transition-all duration-200',
                    activeCategory === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground border border-transparent hover:border-border',
                  ].join(' ')}
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {cat}
                </button>
              ))}
              <span className="ml-auto flex-shrink-0 text-xs text-muted-foreground pl-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {visibleCount} project{visibleCount !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </section>

        {/* ── PROJECT GRID ──────────────────────────────────────── */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <ContentListContext field="projects">
                {projects.map((project) => (
                  <motion.article
                    key={project.id}
                    variants={fadeUp}
                    className={activeCategory !== 'All' && project.category !== activeCategory ? 'hidden' : ''}
                  >
                    <Link
                      to={'/projects/' + project.slug}
                      className="group block bg-card border border-border rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl h-full"
                    >
                      <div className="h-0.5 bg-primary w-0 group-hover:w-full transition-all duration-500 ease-out" />

                      <div className="relative overflow-hidden">
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          width={480}
                          height={208}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                        <span
                          className="absolute top-3 right-3 text-xs px-2 py-1 bg-background/80 border border-border text-muted-foreground backdrop-blur-sm"
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}
                        >
                          {project.category}
                        </span>
                      </div>

                      <div className="p-6 flex flex-col gap-3">
                        <div>
                          <h2
                            className="text-base font-bold uppercase text-foreground group-hover:text-primary transition-colors mb-1"
                            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}
                          >
                            {project.title}
                          </h2>
                          <p className="text-xs text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                            {project.tagline}
                          </p>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-auto pt-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-1 border border-border text-muted-foreground group-hover:border-primary group-hover:text-primary transition-colors"
                              style={{ fontFamily: 'JetBrains Mono, monospace' }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-1 text-xs text-primary mt-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                          View Project <ArrowRight size={12} />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </ContentListContext>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

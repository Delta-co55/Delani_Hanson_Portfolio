import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Download, GraduationCap, Cpu, Wrench, Zap } from 'lucide-react';
import { resume } from 'virtual:content';
import { projects } from 'virtual:content';
import { ContentListContext } from '@airo/content';
import { Link } from 'react-router';

export default function ResumePage() {
  return (
    <>
      <Helmet>
        <title>Resume — Delani Hanson</title>
        <meta name="description" content="Resume of Delani Hanson — Mechanical Engineering student at NAU seeking Summer 2027 internship." />
        <meta property="og:title" content="Resume — Delani Hanson" />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="min-h-screen bg-background pt-16">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-border py-20">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' as const }}>
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{resume.hero.eyebrow}</p>
              <h1 className="text-5xl md:text-7xl font-black uppercase text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}>{resume.hero.heading}</h1>
              <p className="text-base text-muted-foreground max-w-xl mb-8">{resume.hero.subheading}</p>
              <a
                href={resume.download.file}
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Download size={16} />{resume.download.label}
              </a>
            </motion.div>
          </div>
        </section>

        {/* RESUME BODY */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 flex flex-col gap-12">

            {/* Summary */}
            <div className="border border-border bg-card rounded-sm p-8">
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Summary</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{resume.summary}</p>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap size={16} className="text-primary" />
                <h2 className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Education</h2>
              </div>
              <div className="border border-border bg-card rounded-sm p-8">
                <div className="flex flex-col md:flex-row md:justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold uppercase text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{resume.education.degree}</h3>
                  <span className="text-xs text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{resume.education.period}</span>
                </div>
                <p className="text-primary text-xs mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{resume.education.school} — {resume.education.location}</p>
                <div className="flex gap-4 text-sm">
                  <span className="text-foreground font-semibold">{resume.education.gpa}</span>
                  <span className="text-muted-foreground">{resume.education.credits}</span>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Wrench size={16} className="text-primary" />
                <h2 className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Projects</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ContentListContext field="projects">
                  {projects.map((p) => (
                    <Link
                      key={p.id}
                      to={'/projects/' + p.slug}
                      className="group border border-border bg-card rounded-sm p-5 hover:border-primary transition-colors"
                    >
                      <h3 className="text-sm font-bold uppercase text-foreground group-hover:text-primary transition-colors mb-1" style={{ fontFamily: 'var(--font-heading)' }}>{p.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{p.description}</p>
                    </Link>
                  ))}
                </ContentListContext>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Cpu size={16} className="text-primary" />
                <h2 className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Technical Skills</h2>
              </div>
              <div className="border border-border bg-card rounded-sm p-8 flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <Cpu size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Design & Analysis</p>
                    <p className="text-sm text-foreground">{resume.skills.design}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Wrench size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Fabrication</p>
                    <p className="text-sm text-foreground">{resume.skills.fabrication}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Zap size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Electromechanical</p>
                    <p className="text-sm text-foreground">{resume.skills.electromechanical}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Download CTA */}
            <div className="border border-primary bg-card rounded-sm p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-base font-bold uppercase text-foreground mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Full Resume PDF</p>
                <p className="text-sm text-muted-foreground">Download the complete one-page resume.</p>
              </div>
              <a
                href={resume.download.file}
                download
                className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Download size={16} />{resume.download.label}
              </a>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}

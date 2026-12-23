import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { MapPin, Mail, Phone, Download, GraduationCap, Briefcase, Heart } from 'lucide-react';
import { about } from 'virtual:content';
import { ContentListContext } from '@airo/content';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About — Delani Hanson</title>
        <meta name="description" content="Sophomore Mechanical Engineering student at NAU. CAD to hardware, welding to embedded systems, GPA 3.47." />
        <meta property="og:title" content="About — Delani Hanson" />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="min-h-screen bg-background pt-16">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-border py-24">
          <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <line x1="0" y1="120" x2="500" y2="120" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="500" y1="120" x2="520" y2="100" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <line x1="520" y1="100" x2="1200" y2="100" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="800" cy="100" r="3" fill="hsl(var(--primary))" />
            <line x1="0" y1="280" x2="300" y2="280" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            <circle cx="300" cy="280" r="2" fill="hsl(var(--primary))" />
            <line x1="300" y1="280" x2="900" y2="280" stroke="hsl(var(--primary))" strokeWidth="0.5" />
          </svg>
          <div className="relative max-w-5xl mx-auto px-6">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {about.hero.eyebrow}
              </motion.p>
              <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black uppercase text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}>
                {about.hero.name}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-xl text-primary mb-2" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {about.hero.title}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
                <span className="flex items-center gap-1"><GraduationCap size={14} />{about.hero.school}</span>
                <span className="flex items-center gap-1"><MapPin size={14} />{about.hero.location}</span>
              </motion.div>
              <motion.p variants={fadeUp} className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-8">
                {about.hero.summary}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <a href="/data/Delani_Hanson_R3sume.pdf" download className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                  <Download size={14} />{about.cta.resumeLabel}
                </a>
                <Link to="/contact" className="flex items-center gap-2 px-5 py-2.5 border border-border text-foreground text-sm hover:border-primary hover:text-primary transition-colors">
                  {about.cta.contactLabel}
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* STATS */}
        <section className="border-b border-border bg-card">
          <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <p className="text-3xl font-black text-primary" style={{ fontFamily: 'var(--font-heading)' }}>{about.hero.gpa}</p>
              <p className="text-xs text-muted-foreground mt-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>GPA</p>
            </div>
            <div>
              <p className="text-3xl font-black text-primary" style={{ fontFamily: 'var(--font-heading)' }}>{about.hero.credits}</p>
              <p className="text-xs text-muted-foreground mt-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Completed</p>
            </div>
            <div>
              <p className="text-3xl font-black text-primary" style={{ fontFamily: 'var(--font-heading)' }}>2027</p>
              <p className="text-xs text-muted-foreground mt-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Internship Target</p>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="py-16 border-b border-border">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap size={18} className="text-primary" />
              <h2 className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{about.education.heading}</h2>
            </div>
            <div className="border border-border bg-card p-8 rounded-sm">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold uppercase text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{about.education.degree}</h3>
                  <p className="text-primary text-sm mt-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{about.education.school} — {about.education.location}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{about.education.expected}</p>
                  <p className="text-primary text-sm font-semibold mt-1">{about.education.gpa}</p>
                </div>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Relevant Coursework</p>
                <div className="flex flex-wrap gap-2">
                  <ContentListContext field="about.education.coursework">
                    {about.education.coursework.map((course) => (
                      <span key={course} className="text-xs px-3 py-1 border border-border text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{course}</span>
                    ))}
                  </ContentListContext>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="py-16 border-b border-border">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase size={18} className="text-primary" />
              <h2 className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{about.experience.heading}</h2>
            </div>
            <div className="flex flex-col gap-6">
              <ContentListContext field="about.experience.items">
                {about.experience.items.map((item) => (
                  <div key={item.id} className="border border-border bg-card p-8 rounded-sm">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-base font-bold uppercase text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>{item.role}</h3>
                        <p className="text-primary text-xs mt-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{item.org} — {item.location}</p>
                      </div>
                      <p className="text-xs text-muted-foreground flex-shrink-0" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{item.period}</p>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary mt-1 flex-shrink-0" aria-hidden="true">›</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* VOLUNTEER */}
        <section className="py-16 border-b border-border">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-8">
              <Heart size={18} className="text-primary" />
              <h2 className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{about.volunteer.heading}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <ContentListContext field="about.volunteer.items">
                {about.volunteer.items.map((v) => (
                  <span key={v.id} className="text-sm px-4 py-2 border border-border text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{v.label}</span>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-black uppercase text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{about.cta.heading}</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">{about.cta.body}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:dth244@nau.edu" className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                <Mail size={14} />dth244@nau.edu
              </a>
              <a href="tel:9286065496" className="flex items-center gap-2 px-5 py-2.5 border border-border text-foreground text-sm hover:border-primary hover:text-primary transition-colors">
                <Phone size={14} />928-606-5496
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

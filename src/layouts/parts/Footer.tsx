import { Link } from 'react-router';
import { Github, Linkedin, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10"
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path d="M0 60 L200 60 L220 40 L400 40" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
        <circle cx="400" cy="40" r="3" fill="hsl(var(--primary))" />
        <path d="M400 40 L600 40 L620 60 L900 60" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
        <circle cx="900" cy="60" r="3" fill="hsl(var(--primary))" />
        <path d="M900 60 L1100 60 L1200 60" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
        <path d="M300 100 L500 100 L520 80 L700 80" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none" />
        <path d="M700 80 L800 80 L820 100 L1000 100" stroke="hsl(var(--primary))" strokeWidth="0.5" fill="none" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="mb-3">
              <span className="text-lg font-bold tracking-[0.15em] uppercase text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                DELANI{' '}
              </span>
              <span className="text-lg font-bold tracking-[0.15em] uppercase text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                HANSON
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              Mechanical &amp; Aerospace Engineer
              <br />
              Building systems that push boundaries.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-widest uppercase mb-4 text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              Navigation
            </p>
            <nav aria-label="Footer links" className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-xs tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs tracking-widest uppercase mb-4 text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              Connect
            </p>
            <div className="flex gap-4">
              {[
                { icon: Github, label: 'GitHub', href: '#' },
                { icon: Linkedin, label: 'LinkedIn', href: '#' },
                { icon: Mail, label: 'Email', href: '/contact' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 border border-border rounded text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-xs text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            &copy; {new Date().getFullYear()} Delani Hanson. All rights reserved.
          </p>
          <p className="text-xs text-border" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            // SYSTEM ONLINE
          </p>
        </div>
      </div>
    </footer>
  );
}

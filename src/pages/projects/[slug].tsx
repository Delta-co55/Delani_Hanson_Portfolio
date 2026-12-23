import { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, Tag, CheckCircle, Clock,
  ChevronLeft, ChevronRight } from
'lucide-react';
import { projects } from 'virtual:content';
import { ContentListContext } from '@airo/content';
import VideoUploadPrompt from '@/components/VideoUploadPrompt';
import CaptionEditor from '@/components/CaptionEditor';
import VideoCaptionEditor from '@/components/VideoCaptionEditor';
import FinalReflectionEditor from '@/components/FinalReflectionEditor';

// ── Slide transition variants ─────────────────────────────────────────────────
const slideVariants = {
  enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.45, ease: 'easeOut' as const } },
  exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.35, ease: 'easeIn' as const } })
};

// ── Placeholder overlay — shown over the <img> when the slot is unfilled ──────

// ── Pure-UI carousel shell ────────────────────────────────────────────────────
interface CarouselShellProps {
  sectionKey: string;
  filledIndices: number[];
  children: React.ReactNode;
  renderSlide: (activeFilledIdx: number, dir: number) => React.ReactNode;
  renderThumbs: (activeFilledIdx: number, goTo: (fi: number, d: number) => void) => React.ReactNode;
  onActiveChange?: (fi: number) => void;
}

function CarouselShell({
  sectionKey, filledIndices, children, renderSlide, renderThumbs, onActiveChange
}: CarouselShellProps) {
  const count = filledIndices.length;
  const [fi, setFi] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((next: number, d: number) => {
    setDir(d);
    setFi(next);
    onActiveChange?.(next);
  }, [onActiveChange]);

  const prev = () => {if (count > 1) go((fi - 1 + count) % count, -1);};
  const next = () => {if (count > 1) go((fi + 1) % count, 1);};

  return (
    <div className="flex flex-col gap-3">
      {children}

      {/* Main slide area */}
      <div
        className="relative overflow-hidden rounded-sm border border-border bg-card"
        style={{ aspectRatio: '16/9' }}>
        
        {count === 0 ?
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <p className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              No photos yet — click a slot below to upload
            </p>
          </div> :

        renderSlide(fi, dir)
        }

        {count > 1 &&
        <>
            <button onClick={prev} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 border border-white/10 text-white hover:bg-black/70 transition-colors rounded-sm z-10 pointer-events-auto">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 border border-white/10 text-white hover:bg-black/70 transition-colors rounded-sm z-10 pointer-events-auto">
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-3 right-4 flex gap-1.5 z-10 pointer-events-auto">
              {Array.from({ length: count }).map((_, i) =>
            <button
              key={sectionKey + '-dot-' + i}
              onClick={() => go(i, i > fi ? 1 : -1)}
              aria-label={`Go to photo ${i + 1}`}
              className={`w-1.5 h-1.5 rounded-full transition-all ${i === fi ? 'bg-primary scale-125' : 'bg-white/40 hover:bg-white/70'}`} />

            )}
            </div>
          </>
        }
      </div>

      {/* Thumbnail strip */}
      {renderThumbs(fi, go)}

    </div>);

}



// ── Detail page ───────────────────────────────────────────────────────────────
export default function ProjectDetailPage() {
  const { slug } = useParams<{slug: string;}>();
  const project = projects.find((p) => p.slug === slug);
  const [activePhotoIndices, setActivePhotoIndices] = useState<Record<string, number>>({});
  // key: "projId-sectionId-photoId", value: live caption text (updated on save without page reload)
  const [liveCaptions, setLiveCaptions] = useState<Record<string, string>>({});
  // key: "projId-sectionId", value: live video caption (updated on save without page reload)
  const [liveVideoCaptions, setLiveVideoCaptions] = useState<Record<string, string>>({});
  // key: projId, value: live final reflection
  const [liveReflections, setLiveReflections] = useState<Record<string, string>>({});

  if (!project) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// 404</p>
          <h1 className="text-4xl font-black uppercase text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Project Not Found</h1>
          <Link to="/projects" className="text-primary hover:underline text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>← Back to Projects</Link>
        </div>
      </main>);

  }

  return (
    <>
      <Helmet>
        <title>{project.title} — Delani Hanson</title>
        <meta name="description" content={project.description} />
        <meta property="og:title" content={project.title + ' — Delani Hanson'} />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="min-h-screen bg-background pt-16">

        {/* BACK NAV */}
        <div className="border-b border-border bg-card">
          <div className="max-w-5xl mx-auto px-6 py-4">
            <Link to="/projects" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              <ArrowLeft size={12} /> Back to Projects
            </Link>
          </div>
        </div>

        {/* HERO */}
        <section className="border-b border-border py-16">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' as const }}>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs px-2 py-1 border border-border text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{project.category}</span>
                <span className={`text-xs px-2 py-1 flex items-center gap-1 ${project.status === 'In Progress' ? 'border border-warning text-warning' : 'border border-primary text-primary'}`} style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {project.status === 'In Progress' ? <Clock size={10} /> : <CheckCircle size={10} />}
                  {project.status}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black uppercase text-foreground mb-3" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}>
                {project.title}
              </h1>
              <p className="text-primary text-sm mb-6" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{project.tagline}</p>
              <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">{project.longDescription}</p>
            </motion.div>
          </div>
        </section>

        {/* PHOTO SECTIONS */}
        <section className="py-16 border-b border-border">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-10" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// PHOTOS</p>

            <ContentListContext field="projects">
              {projects.map((proj) =>
              <div key={proj.id} className={proj.slug !== slug ? 'hidden' : 'flex flex-col gap-14'}>
                  <ContentListContext field={'projects.' + proj.id + '.photoSections'}>
                    {proj.photoSections.map((section) => {
                    const sec = section as typeof section & {sectionDescription: string;videoUrl: string;videoCaption: string;};
                    const filledIndices = section.photos.
                    map((ph, i) => ({ ph, i })).
                    filter(({ ph }) => ph.src && ph.src.trim() !== '').
                    map(({ i }) => i);
                    return (
                      <>
                         <CarouselShell
                          key={section.id}
                          sectionKey={proj.id + '-' + section.id}
                          filledIndices={filledIndices}
                          onActiveChange={(fi) => setActivePhotoIndices((prev) => ({ ...prev, [proj.id + '-' + section.id]: fi }))}
                          renderSlide={(activeFi, dir) => {
                            const slotIdx = filledIndices[activeFi];
                            const photo = section.photos[slotIdx];
                            if (!photo) return null;
                            return (
                              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                                 <motion.div
                                  key={proj.id + '-' + section.id + '-' + photo.id}
                                  custom={dir}
                                  variants={slideVariants}
                                  initial="enter"
                                  animate="center"
                                  exit="exit"
                                  className="absolute inset-0">
                                  
                                   <img
                                    src={photo.src}
                                    alt={photo.caption || section.label}
                                    className="w-full h-full object-contain"
                                    loading="lazy"
                                    width={960}
                                    height={540} />
                                  
                                   {photo.caption && photo.caption.trim() !== '' &&
                                  <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.3 } }}
                                    exit={{ opacity: 0 }}
                                    className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                                    
                                       <p className="text-sm text-white leading-snug" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                                         {photo.caption}
                                       </p>
                                     </motion.div>
                                  }
                                 </motion.div>
                               </AnimatePresence>);

                          }}
                          renderThumbs={(activeFi, goTo) =>
                          <ContentListContext field={'projects.' + proj.id + '.photoSections.' + section.id + '.photos'}>
                               <div className="hidden grid-cols-5 gap-2">
                                 {section.photos.map((photo, i) => {
                                const fi = filledIndices.indexOf(i);
                                const isActive = fi !== -1 && fi === activeFi;
                                const thumbSrc = photo.src;
                                return (
                                  <button
                                    key={photo.id}
                                    onClick={() => fi !== -1 ? goTo(fi, fi > activeFi ? 1 : -1) : undefined}
                                    className={`relative overflow-hidden rounded-sm border transition-colors ${isActive ? 'border-primary' : 'border-border hover:border-muted-foreground'}`}
                                    style={{ aspectRatio: '4/3' }}
                                    aria-label={photo.caption || `Photo ${i + 1}`}>
                                    
                                       <img
                                      src={String(photo.caption || `Photo ${i + 1}`).trim() === "Hand-calculated flight trajectory using kinematic equations and the D12-5 thrust curve. Predicted apogee: 90.44 m in 5.16 seconds." ? "/airo-assets/images/projects/personal-rocket/testing/3-4" : String(photo.caption || `Photo ${i + 1}`).trim() === "Photo 3" ? "/airo-assets/images/projects/personal-rocket/testing/3-3" : thumbSrc}
                                      alt={photo.caption || `Photo ${i + 1}`}
                                      className="absolute inset-0 w-full h-full object-contain"
                                      width={240}
                                      height={180} />
                                    
                                     </button>);

                              })}
                               </div>
                             </ContentListContext>
                          }>
                          
                           <p className="text-xs tracking-[0.2em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                             // {section.label}
                           </p>
                         </CarouselShell>

                           {/* CAPTION EDITOR */}
                           {(() => {
                          const _projId = String(proj.id);
                          const _sectionId = String(section.id);
                          const activeFi = activePhotoIndices[_projId + '-' + _sectionId] ?? 0;
                          const slotIdx = filledIndices[activeFi];
                          const photo = slotIdx !== undefined ? section.photos[slotIdx] : undefined;
                          if (!photo) return null;
                          const _photoId = String(photo.id);
                          const captionKey = _projId + '-' + _sectionId + '-' + _photoId;
                          const liveCaption = liveCaptions[captionKey] ?? photo.caption ?? '';
                          return (
                            <CaptionEditor
                              key={captionKey}
                              projectId={_projId}
                              sectionId={_sectionId}
                              photoId={_photoId}
                              initialCaption={liveCaption}
                              onSaved={(newCaption) => setLiveCaptions((prev) => ({ ...prev, [captionKey]: newCaption }))} />);


                        })()}

                          {sec.sectionDescription && sec.sectionDescription.trim() !== '' &&
                        <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-primary pl-4 mt-2" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                              {sec.sectionDescription}
                            </p>
                        }

                          {(!sec.videoUrl || sec.videoUrl.trim() === '') &&
                        <VideoUploadPrompt sectionKey={proj.id + '::' + section.id} />
                        }

                          {sec.videoUrl && sec.videoUrl.trim() !== '' &&
                        <div className="flex flex-col gap-3 mt-6">
                              <p className="text-xs tracking-[0.2em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                                // VIDEO
                              </p>
                              <div className="relative w-full border border-border rounded-sm overflow-hidden bg-card" style={{ aspectRatio: '16/9' }}>
                                {sec.videoUrl.includes('youtube.com') || sec.videoUrl.includes('youtu.be') ?
                            <iframe
                              src={sec.videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'www.youtube.com/embed/')}
                              title={sec.videoCaption || 'Section video'}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="absolute inset-0 w-full h-full" /> :


                            <video src={sec.videoUrl} controls className="absolute inset-0 w-full h-full object-contain" />
                            }
                              </div>
                              {(() => {
                                const _vProjId = String(proj.id);
                                const _vSectionId = String(section.id);
                                const vKey = _vProjId + '-' + _vSectionId;
                                const liveVCaption = liveVideoCaptions[vKey] ?? sec.videoCaption ?? '';
                                return (
                                  <VideoCaptionEditor
                                    key={vKey}
                                    projectId={_vProjId}
                                    sectionId={_vSectionId}
                                    initialCaption={liveVCaption}
                                    onSaved={(c) => setLiveVideoCaptions(prev => ({ ...prev, [vKey]: c }))}
                                  />
                                );
                              })()}
                            </div>
                        }
                        </>);

                  })}
                  </ContentListContext>
                </div>
              )}
            </ContentListContext>
          </div>
        </section>

        {/* STANDALONE VIDEO */}
        {(project as typeof project & {standaloneVideo?: string; standaloneVideoCaption?: string;}).standaloneVideo?.trim() && (() => {
          const _svUrl = (project as typeof project & {standaloneVideo?: string;}).standaloneVideo!;
          const _svCaption = (project as typeof project & {standaloneVideoCaption?: string;}).standaloneVideoCaption ?? '';
          const _svProjId = String(project.id);
          const liveVCaption = liveVideoCaptions[_svProjId + '-standalone'] ?? _svCaption;
          return (
            <section className="py-12">
              <div className="max-w-5xl mx-auto px-6">
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-xs tracking-[0.2em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// VIDEO</p>
                </div>
                <div className="relative w-full border border-border rounded-sm overflow-hidden bg-card" style={{ aspectRatio: '16/9' }}>
                  {_svUrl.includes('youtube.com') || _svUrl.includes('youtu.be') ?
                    <iframe
                      src={_svUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'www.youtube.com/embed/')}
                      title={liveVCaption || 'Project video'}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full" /> :
                    <video src={_svUrl} controls className="absolute inset-0 w-full h-full object-contain" />
                  }
                </div>
                <VideoCaptionEditor
                  key={_svProjId + '-standalone'}
                  projectId={_svProjId}
                  sectionId="standalone"
                  initialCaption={liveVCaption}
                  onSaved={(c) => setLiveVideoCaptions(prev => ({ ...prev, [_svProjId + '-standalone']: c }))}
                />
              </div>
            </section>
          );
        })()}

        {/* PROJECT DESCRIPTION */}
        {(project as typeof project & {projectDescription?: string;}).projectDescription?.trim() &&
        <section className="py-12">
            <div className="max-w-5xl mx-auto px-6">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle size={14} className="text-primary" />
                <p className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// PROJECT_SUMMARY</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed border-l-2 border-primary pl-5" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {(project as typeof project & {projectDescription?: string;}).projectDescription}
              </p>
            </div>
          </section>
        }

        {/* FINAL REFLECTION */}
        <section className="py-4">
          <div className="max-w-5xl mx-auto px-6">
            {(() => {
              const _rProjId = String(project.id);
              const liveRef = liveReflections[_rProjId] ?? (project as typeof project & { finalReflection?: string }).finalReflection ?? '';
              return (
                <FinalReflectionEditor
                  key={_rProjId}
                  projectId={_rProjId}
                  initialReflection={liveRef}
                  onSaved={(ref) => setLiveReflections(prev => ({ ...prev, [_rProjId]: ref }))}
                />
              );
            })()}
          </div>
        </section>

        {/* TAGS */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-6">
              <Tag size={14} className="text-primary" />
              <p className="text-xs tracking-[0.3em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// SKILLS_USED</p>
            </div>
            <div className="flex flex-wrap gap-3 mb-12">
              {project.tags.map((tag) =>
              <span key={tag} className="text-sm px-4 py-2 border border-border text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{tag}</span>
              )}
            </div>
            <div className="border-t border-border pt-10">
              <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                <ArrowLeft size={14} /> All Projects
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>);

}
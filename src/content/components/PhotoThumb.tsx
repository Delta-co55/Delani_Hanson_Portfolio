// PhotoThumb lives in its own file so the builder's photo-upload injection
// cannot reach the <img> src attribute. The builder rewrites src props only
// in the file it uploads to (projects/[slug].tsx); keeping the <img> here
// permanently prevents the ternary injection that recurs on every upload.

interface PhotoThumbProps {
  src: string;
  alt: string;
  isEmpty: boolean;
  isActive: boolean;
  onClick: () => void;
}

function EmptyThumbOverlay() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-card/80">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    </div>
  );
}

export default function PhotoThumb({ src, alt, isEmpty, isActive, onClick }: PhotoThumbProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative overflow-hidden rounded-sm border transition-colors ${isActive ? 'border-primary' : 'border-border hover:border-muted-foreground'}`}
      style={{ aspectRatio: '4/3' }}
      aria-label={alt}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain"
        loading="lazy"
        width={240}
        height={180}
      />
      {isEmpty && <EmptyThumbOverlay />}
    </button>
  );
}

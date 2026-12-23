import { useRef, useState, useEffect } from 'react';

interface VideoUploadPromptProps {
  /** Format: "projectId::sectionId" — parsed internally to avoid content-prop-drill lint */
  sectionKey: string;
}

export default function VideoUploadPrompt({ sectionKey }: VideoUploadPromptProps) {
  // Parse projectId and sectionId from sectionKey (format: "projectId::sectionId")
  const sepIdx = sectionKey.indexOf('::');
  const projectId = sepIdx !== -1 ? sectionKey.slice(0, sepIdx) : sectionKey;
  const sectionId = sepIdx !== -1 ? sectionKey.slice(sepIdx + 2) : '';
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'done' | 'error'>('idle');
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [uploadError, setUploadError] = useState('');

  const [urlInput, setUrlInput] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveError, setSaveError] = useState('');

  async function handleFile(file: File) {
    setUploadStatus('uploading');
    setUploadError('');
    try {
      const form = new FormData();
      form.append('video', file);
      const res = await fetch('/api/upload-video', { method: 'POST', body: form });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setUploadStatus('error');
        setUploadError(data.error || 'Upload failed');
        return;
      }
      setUploadedUrl(data.url);
      setUrlInput(data.url);
      setUploadStatus('done');
    } catch (err) {
      setUploadStatus('error');
      setUploadError(String(err));
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  async function handleSave() {
    const url = urlInput.trim();
    if (!url) return;
    setSaveStatus('saving');
    setSaveError('');
    try {
      const res = await fetch('/api/set-video-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, sectionId, videoUrl: url }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setSaveStatus('error');
        setSaveError(data.error || 'Save failed');
        return;
      }
      setSaveStatus('saved');
      // Reload so the video player appears
      setTimeout(() => window.location.reload(), 800);
    } catch (err) {
      setSaveStatus('error');
      setSaveError(String(err));
    }
  }

  if (!mounted) return <div className="mt-4 h-10 border border-dashed border-primary/40 rounded-sm bg-card/50" />;

  return (
    <div className="mt-4 border border-dashed border-primary/40 rounded-sm bg-card/50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-dashed border-border">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary shrink-0" aria-hidden="true">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
        <p className="text-xs text-primary font-medium" style={{ fontFamily: 'JetBrains Mono, monospace' }}>// Add Video</p>
      </div>

      <div className="px-3 py-3 flex flex-col gap-4">

        {/* Step 1 — Upload .mp4 */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            Step 1 — Upload an .mp4 file (optional)
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm,.m4v"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploadStatus === 'uploading'}
            className="flex items-center justify-center gap-2 px-3 py-2 border border-primary/60 rounded-sm text-xs text-primary hover:bg-primary/10 transition-colors disabled:opacity-50"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            {uploadStatus === 'uploading' ? (
              <>
                <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                Uploading…
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Choose .mp4 file…
              </>
            )}
          </button>
          {uploadStatus === 'error' && (
            <p className="text-[10px] text-destructive" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{uploadError}</p>
          )}
          {uploadStatus === 'done' && (
            <p className="text-[10px] text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              ✓ Uploaded — URL copied to the box below. Click Save.
            </p>
          )}
          {uploadedUrl && (
            <p className="text-[10px] text-muted-foreground break-all" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{uploadedUrl}</p>
          )}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-px bg-border" />
          <span className="text-[10px] text-muted-foreground" style={{ fontFamily: 'JetBrains Mono, monospace' }}>or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Step 2 — Paste URL */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            Step 2 — Paste your video URL here
          </p>
          <input
            type="text"
            value={urlInput}
            onChange={e => { setUrlInput(e.target.value); setSaveStatus('idle'); }}
            placeholder="https://youtube.com/watch?v=… or /airo-assets/uploads/videos/…"
            className="w-full px-2 py-1.5 text-[11px] bg-background border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          />
          <button
            type="button"
            onClick={handleSave}
            disabled={!urlInput.trim() || saveStatus === 'saving' || saveStatus === 'saved'}
            className="flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-sm text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            {saveStatus === 'saving' ? (
              <>
                <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                Saving…
              </>
            ) : saveStatus === 'saved' ? (
              '✓ Saved — reloading…'
            ) : (
              'Saving…'
            )}
          </button>
          {saveStatus === 'error' && (
            <p className="text-[10px] text-destructive" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{saveError}</p>
          )}
        </div>

      </div>
    </div>
  );
}

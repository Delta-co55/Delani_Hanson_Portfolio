import { useState, useRef, useEffect } from 'react';
import { Pencil, Check, X } from 'lucide-react';

interface CaptionEditorProps {
  projectId: string;
  sectionId: string;
  photoId: string;
  initialCaption: string;
  onSaved: (newCaption: string) => void;
}

export default function CaptionEditor({
  projectId,
  sectionId,
  photoId,
  initialCaption,
  onSaved,
}: CaptionEditorProps) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(initialCaption);
  const [saving, setSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Keep local value in sync when active photo changes
  useEffect(() => {
    setValue(initialCaption);
    setEditing(false);
  }, [photoId, initialCaption]);

  useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.selectionStart = textareaRef.current.value.length;
    }
  }, [editing]);

  const save = async () => {
    setSaving(true);
    try {
      await fetch('/api/set-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, sectionId, photoId, caption: value }),
      });
      onSaved(value);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const cancel = () => {
    setValue(initialCaption);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="flex flex-col gap-2 w-full">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void save(); }
            if (e.key === 'Escape') cancel();
          }}
          rows={3}
          placeholder="Add a caption for this photo…"
          className="w-full bg-card border border-primary/40 rounded-sm px-3 py-2 text-sm text-foreground resize-none focus:outline-none focus:border-primary"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        />
        <div className="flex items-center gap-2">
          <button
            onClick={() => void save()}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground text-xs rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            <Check size={12} />
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            onClick={cancel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border text-muted-foreground text-xs rounded-sm hover:border-muted-foreground transition-colors"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            <X size={12} />
            Cancel
          </button>
          <span className="text-xs text-muted-foreground/50 ml-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            Enter to save · Esc to cancel
          </span>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => setEditing(true)}
      className="flex items-start gap-2 w-full text-left group"
      title="Click to edit caption"
    >
      <Pencil size={13} className="mt-0.5 shrink-0 text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
      {value.trim() !== '' ? (
        <p
          className="text-sm text-muted-foreground leading-snug group-hover:text-foreground transition-colors"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          {value}
        </p>
      ) : (
        <p
          className="text-xs text-muted-foreground/40 italic leading-snug group-hover:text-muted-foreground/70 transition-colors"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          Click to add a caption for this photo…
        </p>
      )}
    </button>
  );
}

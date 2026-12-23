import { useState, useRef, useEffect } from 'react';
import { Check, X, NotebookPen } from 'lucide-react';

interface FinalReflectionEditorProps {
  projectId: string;
  initialReflection: string;
  onSaved: (newReflection: string) => void;
}

export default function FinalReflectionEditor({
  projectId,
  initialReflection,
  onSaved,
}: FinalReflectionEditorProps) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(initialReflection);
  const [saving, setSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setValue(initialReflection);
    setEditing(false);
  }, [projectId, initialReflection]);

  useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.selectionStart = textareaRef.current.value.length;
    }
  }, [editing]);

  const save = async () => {
    setSaving(true);
    try {
      await fetch('/api/set-reflection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, finalReflection: value }),
      });
      onSaved(value);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const cancel = () => {
    setValue(initialReflection);
    setEditing(false);
  };

  return (
    <section className="mt-16 border-t border-border pt-10">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-xs tracking-[0.2em] uppercase text-primary" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          // FINAL_REFLECTION
        </span>
      </div>

      {editing ? (
        <div className="flex flex-col gap-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') cancel();
            }}
            rows={8}
            placeholder="Write your reflection on this project — what you learned, what you'd do differently, what you're proud of…"
            className="w-full bg-card border border-primary/40 rounded-sm px-4 py-3 text-sm text-foreground resize-none focus:outline-none focus:border-primary leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif' }}
          />
          <div className="flex items-center gap-2">
            <button
              onClick={() => void save()}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-xs rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              <Check size={12} />
              {saving ? 'Saving…' : 'Save Reflection'}
            </button>
            <button
              onClick={cancel}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-border text-muted-foreground text-xs rounded-sm hover:border-muted-foreground transition-colors"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              <X size={12} />
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setEditing(true)}
          className="w-full text-left group"
          title="Click to write your project reflection"
        >
          {value.trim() !== '' ? (
            <div className="border-l-2 border-primary/40 pl-5 group-hover:border-primary transition-colors">
              <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors whitespace-pre-wrap" style={{ fontFamily: 'Inter, sans-serif' }}>
                {value}
              </p>
              <span className="inline-flex items-center gap-1.5 mt-3 text-xs text-primary/60 group-hover:text-primary transition-colors" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                <NotebookPen size={11} />
                Edit reflection
              </span>
            </div>
          ) : (
            <div className="border border-dashed border-border rounded-sm px-5 py-6 group-hover:border-primary/50 transition-colors flex items-center gap-3">
              <NotebookPen size={16} className="text-primary/40 group-hover:text-primary/70 transition-colors shrink-0" />
              <p className="text-sm text-muted-foreground/50 italic group-hover:text-muted-foreground/80 transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                Click to add a final reflection — what you learned, what you'd do differently, what you're proud of…
              </p>
            </div>
          )}
        </button>
      )}
    </section>
  );
}

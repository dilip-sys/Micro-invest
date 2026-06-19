import { useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function UploadZone({
  label,
  sub,
  accept,
  value,
  onChange,
}: {
  label: string;
  sub: string;
  accept: string;
  value: File | null;
  onChange: (file: File | null) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);

  return (
    <div className="space-y-2">
      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
      <div
        className={cn(
          "relative flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/40 p-6 text-center transition",
          over && "border-primary bg-primary/5",
          value && "border-primary/40 bg-primary/5"
        )}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) onChange(f);
        }}
        onClick={() => !value && ref.current?.click()}
        role="button"
      >
        <input
          ref={ref}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        />
        {value ? (
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-left text-sm">
              <FileText className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium">{value.name}</div>
                <div className="text-xs text-muted-foreground">{(value.size / 1024).toFixed(0)} KB</div>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onChange(null); }}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Upload className="h-4 w-4" />
            </div>
            <div className="text-sm">{sub}</div>
            <div className="text-xs text-muted-foreground">{accept}</div>
          </>
        )}
      </div>
    </div>
  );
}

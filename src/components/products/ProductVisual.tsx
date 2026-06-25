import type { LucideIcon } from "lucide-react";

type ProductVisualProps = {
  title: string;
  accent: string;
  Icon?: LucideIcon;
};

export function ProductVisual({ title, accent, Icon }: ProductVisualProps) {
  return (
    <div
      className={`relative flex aspect-[4/3] overflow-hidden rounded-md bg-gradient-to-br ${accent}`}
      aria-label={`${title} image placeholder`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.45),transparent_28%),linear-gradient(135deg,rgba(15,23,42,0.25),transparent_58%)]" />
      <div className="absolute left-5 top-5 h-14 w-14 rounded-md border border-white/40 bg-white/20 backdrop-blur" />
      <div className="absolute bottom-5 left-5 right-5 h-24 rounded-md border border-white/35 bg-white/15 backdrop-blur-sm" />
      {Icon ? (
        <Icon className="absolute right-6 top-6 h-12 w-12 text-white" strokeWidth={1.6} />
      ) : null}
      <span className="absolute bottom-8 left-8 max-w-[70%] text-lg font-semibold text-white">
        {title}
      </span>
    </div>
  );
}

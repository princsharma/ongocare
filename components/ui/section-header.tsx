import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  tag?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionHeader({
  tag,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {tag && <span className="section-tag mb-4 inline-flex">{tag}</span>}
      <h2
        className={cn(
          "text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-brand-secondary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/70" : "text-brand-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

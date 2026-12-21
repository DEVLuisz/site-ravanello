import { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

const SectionHeader = ({ eyebrow, title, description, align = "left", light }: SectionHeaderProps) => {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className={`flex items-center gap-4 mb-6 ${align === "center" ? "justify-center" : ""}`}>
          <div className={`h-px w-10 ${light ? "bg-background/40" : "bg-brand"}`} />
          <span className={`eyebrow ${light ? "text-background/70" : "text-brand"}`}>{eyebrow}</span>
        </div>
      )}
      <h2 className={`heading-section ${light ? "text-background" : "text-foreground"}`}>{title}</h2>
      {description && (
        <p className={`mt-6 text-lg leading-relaxed ${light ? "text-background/70" : "text-foreground/70"}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;

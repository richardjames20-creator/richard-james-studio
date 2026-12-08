import { cn } from "@/lib/utils";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: "0" | "1" | "2" | "3";
  as?: "div" | "section" | "header" | "article";
  id?: string;
};

export function FadeIn({
  children,
  className,
  delay = "0",
  as: Tag = "div",
  id,
}: FadeInProps) {
  return (
    <Tag id={id} className={cn("fade-in", `fade-in-delay-${delay}`, className)}>
      {children}
    </Tag>
  );
}

import { cn } from "@/lib/utils";

type SurfacePanelProps = {
  className?: string;
  children: React.ReactNode;
};

export function SurfacePanel({ className, children }: SurfacePanelProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-[1.6rem] sm:rounded-[2rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}

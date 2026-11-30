export function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="space-y-5 py-12 sm:py-16">
      <h1>{title}</h1>
      {children && <div className="text-soft max-w-[60ch] text-xl">{children}</div>}
    </div>
  );
}

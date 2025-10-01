export function LinearBlock({ className }: { className?: string }) {
  return (
    <div
      className={`relative bg-linear-to-b from-transparent to-background h-[20vh] ${className}`}
    >
      <span className="absolute -bottom-[2px] h-[4px] w-full bg-background"></span>
    </div>
  );
}

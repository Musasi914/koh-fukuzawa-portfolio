export default function ProgressBar({
  barBgRef,
}: {
  barBgRef: React.RefObject<HTMLDivElement>;
}) {
  return (
    <div className="wrapper">
      <div
        ref={barBgRef}
        id="bar-bg"
        className="h-[8px] bg-textgray overflow-hidden"
      >
        <div id="bar-foreground" className="w-0 h-full bg-accent"></div>
      </div>
    </div>
  );
}

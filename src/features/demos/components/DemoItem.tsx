import { DemoItem as DemoItemType } from "../constants/demosData";
import { createRefCallback } from "@/utils/mapRefs";

type DemoItemProps = {
  data: DemoItemType;
  demosDescriptionRef: React.RefObject<Map<number, HTMLElement> | null>;
  demosDescriptionMarkerRef: React.RefObject<Map<number, HTMLElement> | null>;
};

export default function DemoItem({ data, demosDescriptionRef }: DemoItemProps) {
  return (
    <section
      ref={createRefCallback(demosDescriptionRef, data.id)}
      className="col-span-full row-span-full grid justify-items-center md:opacity-0"
    >
      <div className="md:hidden">
        <video
          controls
          muted
          playsInline
          aria-label={`${data.title}のデモ動画`}
          poster={data.posterUrl}
        >
          <source src={data.videoUrl} type="video/webm" />
          Your browser does not support the video tag.
        </video>
      </div>
      <h3 className="sp-wrapper font-serif text-2xl-jp-serif mt-12 md:mt-0">
        {data.title}
      </h3>
      <span className="sp-wrapper text-xs text-textgray">
        {data.technologies}
      </span>
      <p className="sp-wrapper text-textgray mt-12 md:sr-only">
        {data.description}
      </p>
    </section>
  );
}

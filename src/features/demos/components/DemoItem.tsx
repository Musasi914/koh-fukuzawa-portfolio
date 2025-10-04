import GitHubIcon from "./GitHubIcon";
import { DemoItem as DemoItemType } from "../constants/demosData";
import { createRefCallback } from "@/utils/mapRefs";
import { ExternalLinkIcon } from "@/components/ExternalLinkIcon";
import { useStore } from "@/store/store";
import gsap from "gsap";

type DemoItemProps = {
  data: DemoItemType;
  demosDescriptionRef: React.RefObject<Map<number, HTMLElement> | null>;
  demosDescriptionMarkerRef: React.RefObject<Map<number, HTMLElement> | null>;
};

export default function DemoItem({
  data,
  demosDescriptionRef,
  demosDescriptionMarkerRef,
}: DemoItemProps) {
  const setDemosScrollVelocity = useStore(
    (state) => state.setDemosScrollVelocity
  );
  return (
    <section
      ref={createRefCallback(demosDescriptionRef, data.id)}
      className="col-span-full row-span-full grid justify-items-center md:opacity-0"
      // aria-labelledby={`demos-title-${data.id}`}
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
      {data.githubUrl && (
        <a
          href={data.githubUrl}
          target="_blank"
          rel="noopener"
          className="relative flex gap-1 items-center mt-12 md:mt-4 group/git-link pr-1"
          onFocus={() => {
            data.id === 0
              ? demosDescriptionMarkerRef.current
                  ?.get(1)
                  ?.scrollIntoView({ block: "end" })
              : demosDescriptionMarkerRef.current
                  ?.get(data.id)
                  ?.scrollIntoView({
                    block: data.id === 5 || data.id === 6 ? "end" : "center",
                  });
            gsap.delayedCall(0.01, () => setDemosScrollVelocity(0));
          }}
        >
          <GitHubIcon />
          <span className="sr-only">{data.title}の</span>
          GitHub
          <span className="absolute left-full aspect-square w-12 md:w-4 -translate-y-1/12 md:translate-y-0 group-hover/git-link:-translate-y-1/12 md:opacity-0 group-hover/git-link:opacity-100 transition-all duration-500">
            <ExternalLinkIcon />
          </span>
          <span className="absolute bottom-0 left-0 scale-x-100 group-hover/git-link:scale-x-0 w-full h-[1px] bg-current transition-transform duration-0 group-hover/git-link:duration-300 origin-right"></span>
          <span className="absolute bottom-0 left-0 scale-x-0 group-hover/git-link:scale-x-100 w-full h-[1px] bg-current transition-transform duration-0 group-hover/git-link:duration-300 group-hover/git-link:delay-300 origin-left"></span>
        </a>
      )}
    </section>
  );
}

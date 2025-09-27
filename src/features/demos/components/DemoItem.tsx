import GitHubIcon from "./GitHubIcon";
import { DemoItem as DemoItemType } from "../constants/demosData";
import { createRefCallback } from "@/utils/mapRefs";
import ExternalLinkIcon from "@/components/ExternalLinkIcon";

interface DemoItemProps {
  data: DemoItemType;
  demosDescriptionRef: React.RefObject<Map<number, HTMLElement> | null>;
}

export default function DemoItem({ data, demosDescriptionRef }: DemoItemProps) {
  return (
    <section
      ref={createRefCallback(demosDescriptionRef, data.id)}
      className="col-span-full row-span-full grid justify-items-center gap-2 invisible"
    >
      <h3 className="font-serif text-2xl">{data.title}</h3>
      <p className="text-xs text-textgray">{data.technologies}</p>
      {data.githubUrl && (
        <a
          href={data.githubUrl}
          target="_blank"
          rel="noopener"
          className="relative flex gap-1 items-center mt-2 group/git-link"
        >
          <GitHubIcon />
          GitHub
          <span className="absolute left-full w-4 h-4 translate-x-1/4 group-hover/git-link:opacity-100 opacity-0 transition-all duration-500">
            <ExternalLinkIcon />
          </span>
          <span className="absolute bottom-0 left-0 scale-x-100 group-hover/git-link:scale-x-0 w-full h-[1px] bg-current transition-transform duration-500 origin-right"></span>
        </a>
      )}
    </section>
  );
}

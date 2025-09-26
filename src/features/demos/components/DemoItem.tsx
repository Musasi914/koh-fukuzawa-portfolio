import GitHubIcon from "./GitHubIcon";
import { DemoItem as DemoItemType } from "../constants/demosData";
import { createRefCallback } from "@/utils/mapRefs";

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
          className="relative flex gap-1 items-center hover:italic hover:font-serif mt-2"
        >
          <span className="absolute w-full h-[1px] bg-foreground top-full"></span>
          <GitHubIcon />
          GitHub
        </a>
      )}
    </section>
  );
}

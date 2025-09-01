"use client";

import { useRef } from "react";

export default function Contact({ sceneNumber }: { sceneNumber: number }) {
  const contactRef = useRef<HTMLDivElement>(null!);

  return (
    <section ref={contactRef} className="h-[200vh]">
      <h2 className="text-4xl sticky top-0">Contact</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
        voluptatum itaque modi debitis ipsa culpa odio, amet, error numquam
        libero quisquam nostrum ducimus tempore. Illo vero iure sunt eveniet
        velit.
      </p>
    </section>
  );
}

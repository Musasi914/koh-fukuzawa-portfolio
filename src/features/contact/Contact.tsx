"use client";

import { useRef } from "react";
import ContactForm from "./components/ContactForm";

export default function Contact({ sceneNumber }: { sceneNumber: number }) {
  const contactRef = useRef<HTMLDivElement>(null!);

  return (
    <section ref={contactRef} className="relative">
      <div className="h-[200vh] top-0 wrapper grid-wrapper">
        <div className="col-span-full row-span-2">
          <h2 className="text-8xl font-serif italic">Contact</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
            voluptatum itaque modi debitis ipsa culpa odio, amet, error numquam
            libero quisquam nostrum ducimus tempore. Illo vero iure sunt eveniet
            velit.
          </p>
        </div>
      </div>
      <div>
        <div className="bg-linear-to-b from-transparent to-background h-[20vh]"></div>
        <div className="bg-background">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

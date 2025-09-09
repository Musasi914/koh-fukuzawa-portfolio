import About from "@/features/about/About";
import PageCanvas from "@/features/canvas/PageCanvas";
import Contact from "@/features/contact/Contact";
import Demos from "@/features/demos/Demos";
import Hero from "@/features/hero/Hero";
import Skills from "@/features/skills/Skills";

export default function App() {
  return (
    <div>
      <div className="fixed w-full h-screen -z-10">
        <PageCanvas />
      </div>
      <main>
        <Hero sceneNumber={0} />
        <About sceneNumber={1} />
        <Skills sceneNumber={2} />
        <Demos sceneNumber={3} />
        <Contact sceneNumber={4} />
      </main>
    </div>
  );
}

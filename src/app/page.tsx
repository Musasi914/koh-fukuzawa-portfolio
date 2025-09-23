import About from "@/features/about/About";
import PageCanvas from "@/features/canvas/PageCanvas";
import Contact from "@/features/contact/Contact";
import Demos from "@/features/demos/Demos";
import Hero from "@/features/hero/Hero";
import Loading from "@/features/loading/Loading";
import Skills from "@/features/skills/Skills";

export default function App() {
  return (
    <div>
      <Loading />
      <div className="fixed w-full h-screen -z-10">
        <PageCanvas />
      </div>
      <main>
        {/* progressbar */}
        <div className="fixed right-0 left-0 top-0 wrapper">
          <div id="bar-bg" className="w-full h-2 bg-accent-dark">
            <div id="bar-foreground" className="w-0 h-full bg-accent"></div>
          </div>
        </div>
        <Hero sceneNumber={0} />
        <About sceneNumber={1} />
        <Skills sceneNumber={2} />
        <Demos sceneNumber={3} />
        <Contact sceneNumber={4} />
      </main>
    </div>
  );
}

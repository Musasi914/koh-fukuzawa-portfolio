import PageCanvas from "@/features/canvas/PageCanvas";
import Hero from "@/features/hero/Hero";
import About from "@/features/about/About";
import Skills from "@/features/skills/Skills";
import Demos from "@/features/demos/Demos";
import Contact from "@/features/contact/Contact";
import Loading from "@/features/loading/Loading";
import HeaderMenu from "@/features/headerMenu/HeaderMenu";

export default function App() {
  return (
    <>
      <HeaderMenu />

      {/* <Loading /> */}
      <div className="fixed w-full h-screen -z-10">
        <PageCanvas />
      </div>

      <main id="main">
        {/* 各セクションを遅延読み込み */}
        <Hero sceneNumber={0} />
        <About sceneNumber={1} />
        <Skills sceneNumber={2} />
        <Demos sceneNumber={3} />
        <Contact sceneNumber={4} />
      </main>
    </>
  );
}

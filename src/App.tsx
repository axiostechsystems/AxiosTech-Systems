import { SmoothScrollProvider } from "./components/SmoothScrollProvider";
import { SeoHead } from "./components/SeoHead";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
// import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { Pitch } from "./components/Pitch";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { FloatingActions } from "./components/FloatingActions";
import { GrainOverlay } from "./components/effects/GrainOverlay";
import { CursorGlow } from "./components/effects/CursorGlow";
import { ScrollProgress } from "./components/effects/ScrollProgress";

export default function App() {
  return (
    <SmoothScrollProvider>
      <SeoHead />
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <GrainOverlay />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        {/* <Portfolio /> */}
        <Process />
        <Pitch />
        <Faq />
      </main>
      <Footer />
      <FloatingActions />
    </SmoothScrollProvider>
  );
}

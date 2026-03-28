import CustomCursor from "./components/CustomCursor";
import FilmGrain from "./components/FilmGrain";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Services from "./components/Services";
import StudioSection from "./components/StudioSection";
import Work from "./components/Work";

export default function App() {
  return (
    <div className="relative min-h-screen bg-background">
      <CustomCursor />
      <FilmGrain />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <StudioSection />
      </main>
      <Footer />
    </div>
  );
}

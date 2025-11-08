import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import AboutTeam from "@/sections/AboutTeam";
import AboutUs from "@/sections/AboutUs";
import Services from "@/sections/Services";
import Portfolio from "@/sections/Portfolio";
import Contact from "@/sections/Contact";
import FilmProduction from "@/pages/FilmProduction";
import Branding from "@/pages/Branding";
import ArtCuration from "@/pages/ArtCuration";

const Home = () => {
  return (
    <div data-testid="landing-page">
      <Header />
      <main>
        <Hero />
        <AboutTeam />
        <AboutUs />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <footer id="contact" className="paper-bg ornament-frame">
        <div className="mx-auto max-w-7xl px-6 py-10 text-center text-sm text-slate-600">
          <p data-testid="footer-text">© {new Date().getFullYear()} VFilms · Built for demo from provided design references</p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}> 
            <Route index element={<Home />} />
          </Route>
          <Route path="/film-production" element={<FilmProduction />} />
          <Route path="/branding" element={<Branding />} />
          <Route path="/art-curation" element={<ArtCuration />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

import Background from "./components/Background.jsx";
import Hero from "./components/Hero.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <main className="relative overflow-hidden">
      <Background />
      <div className="relative z-[2]">
        <Hero />
        <Portfolio />
        <Contact />
      </div>
    </main>
  );
}

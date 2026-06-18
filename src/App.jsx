import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Events from "./components/Events";
import Journey from "./components/Journey";
import About from "./components/About";
import Categories from "./components/Categories";
import Disciplines from "./components/Disciplines";
import Advantages from "./components/Advantages";
import JoinEcosystem from "./components/JoinEcosystem";
import Footer from "./components/Footer";
import Sponsors from "./components/Sponsors";

function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <Events />
      <Journey />
      <About />
      <Categories />
      <Disciplines />
      <Advantages />
      <JoinEcosystem />
      <Sponsors/>
      <Footer />
    </div>
  );
}

export default App;
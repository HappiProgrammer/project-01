import Header from "./components/Header/Header";
import "./App.css";
import Sidebar from "./components/sidebar/Sidebar";
import Hero from "./components/Hero/Hero";
import Recent from "./components/Recent/Recent";


function App() {
  return (
    <main className="tv-interface">
      <Hero />

      <Header />

      <Sidebar />

      <Recent />

      <section className="tv-interface__content">
      {/* Sidebar */}
      {/* Recent content */}
      {/* Live and On-Demand */}
      {/* Application launcher */}
      </section>
    </main>
  );
}

export default App;

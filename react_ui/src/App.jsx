import Header from "./components/Header/Header";
import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Hero from "./components/Hero/Hero";
import Recent from "./components/Recent/Recent";
import LiveContent from "./components/LiveContent/LiveContent";


function App() {
  return (
    <main className="tv-interface">
      <Hero />
      <Header />
      <Sidebar />
      

      <div className="tv-interface__content">
        <Recent />
        <LiveContent />
      </div>
    </main>
  );
}

export default App;

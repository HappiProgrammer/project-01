import Header from "./components/Header/Header";
import "./App.css";
import Sidebar from "./components/sidebar/Sidebar";


function App() {
  return (
    <main className="tv-interface">
      <Header />
      <Sidebar />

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

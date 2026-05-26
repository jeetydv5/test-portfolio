import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SelectedWorks } from "./components/SelectedWorks";
import { Journal } from "./components/Journal";
import { Explorations } from "./components/Explorations";
import { Stats } from "./components/Stats";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen bg-bg text-text-primary overflow-x-hidden selection:bg-[#89AACC]/30 selection:text-[#89AACC]">
          {/* Global hardware-accelerated interactive custom cursor */}
          <CustomCursor />

          {/* Header & Navbar */}
          <Navbar />

          {/* Main sections */}
          <main>
            {/* Section 2: Hero */}
            <Hero />

            {/* Section 3: Selected Works */}
            <SelectedWorks />

            {/* Section 4: Journal */}
            <Journal />

            {/* Section 5: Explorations (Parallax Gallery) */}
            <Explorations />

            {/* Section 6: Stats */}
            <Stats />
          </main>

          {/* Section 7: Footer & Contact */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;

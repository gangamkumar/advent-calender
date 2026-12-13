import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import ChristmasTree from "./components/ChristmasTree";
import SnowGlobe from "./components/SnowGlobe";
import MusicPlayer from "./components/MusicPlayer";
import ChristmasQuiz from "./components/ChristmasQuiz";
import ChristmasGallery from "./components/ChristmasGallery";
import ChristmasEve from "./components/ChristmasEve";
import Footer from "./components/Footer";
import Snowfall from "./components/SnowFall";
import AdventCalendar from "./components/AdventCalender";

function App() {
  return (
    <main className="min-h-screen bg-[#071c16] text-white overflow-hidden">

      <Snowfall />

      <Navbar />

      <Hero />

      <Countdown />

      <AdventCalendar />

      <ChristmasTree />

      <SnowGlobe />

      <ChristmasQuiz />

      <ChristmasGallery />

      <ChristmasEve />

      <Footer />

      <MusicPlayer />

    </main>
  );
}

export default App;
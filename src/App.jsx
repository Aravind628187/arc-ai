import Navbar from "./components/Navbar.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import ScrollGlow from "./components/ScrollGlow.jsx";
import EasterEgg from "./components/EasterEgg.jsx";
import { SoundProvider } from "./components/SoundContext.jsx";
import Hero from "./components/Hero.jsx";
import StatsBar from "./components/StatsBar.jsx";
import ScrollStory from "./components/ScrollStory.jsx";
import FloatingCards from "./components/FloatingCards.jsx";
import TerminalDemo from "./components/TerminalDemo.jsx";
import DiffViewer from "./components/DiffViewer.jsx";
import AgentGraph from "./components/AgentGraph.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import VoiceDemo from "./components/VoiceDemo.jsx";
import ChatDemo from "./components/ChatDemo.jsx";
import Features from "./components/Features.jsx";
import Marquee from "./components/Marquee.jsx";
import Pricing from "./components/Pricing.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <SoundProvider>
      <div className="relative min-h-screen bg-bg text-text">
        <div className="noise-overlay fixed" />
        <ScrollGlow />
        <CustomCursor />
        <EasterEgg />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <StatsBar />
          <ScrollStory />
          <FloatingCards />
          <TerminalDemo />
          <DiffViewer />
          <AgentGraph />
          <CommandPalette />
          <VoiceDemo />
          <ChatDemo />
          <Features />
          <Marquee />
          <Pricing />
        </main>
        <Footer />
      </div>
    </SoundProvider>
  );
}

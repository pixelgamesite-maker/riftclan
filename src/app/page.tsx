import { Navbar } from "@/components/Navbar";
import { MobileTabBar } from "@/components/MobileTabBar";
import { Hero } from "@/components/Hero";
import { ArtMarquee } from "@/components/ArtMarquee";
import { ChainPulse } from "@/components/ChainPulse";
import { Stats } from "@/components/Stats";
import { Ecosystem } from "@/components/Ecosystem";
import { InkWrapped } from "@/components/InkWrapped";
import { VolumePass } from "@/components/VolumePass";
import { Evolution } from "@/components/Evolution";
import { CardGame } from "@/components/CardGame";
import { Leaderboards } from "@/components/Leaderboards";
import { Characters } from "@/components/Characters";
import { Roadmap } from "@/components/Roadmap";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ChainPulse />
        <ArtMarquee />
        <Stats />
        <Ecosystem />
        <InkWrapped />
        <VolumePass />
        <Evolution />
        <CardGame />
        <Leaderboards />
        <Characters />
        <Roadmap />
        <FAQ />
      </main>
      <Footer />
      <MobileTabBar />
    </>
  );
}

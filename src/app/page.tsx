import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { InkWrapped } from "@/components/InkWrapped";
import { Characters } from "@/components/Characters";
import { CardGame } from "@/components/CardGame";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <InkWrapped />
      <Characters />
      <CardGame />
      <Footer />
    </>
  );
}

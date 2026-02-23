import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import MarqueeStrip from "@/components/sections/Marquee";
import Services from "@/components/sections/Services";
import Why from "@/components/sections/Why";
import About from "@/components/sections/About";
import References from "@/components/sections/References";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MarqueeStrip />
        <Services />
        <Why />
        <About />
        <References />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

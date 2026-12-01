import Hero from "@/components/Hero";
import BestSellers from "@/components/BestSellers";
import Menu from "@/components/Menu";
import Hours from "@/components/Hours";
import About from "@/components/About";
import Payment from "@/components/Payment";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AOSInit from "@/components/AOSInit";

export default function Home() {
  return (
    <main>
      <AOSInit />
      <Hero />
      <BestSellers />
      <Menu />
      <Hours />
      <About />
      <Payment />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}

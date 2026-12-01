import Hero from "@/components/Hero";
import DishStory from "@/components/DishStory";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import OrderCTA from "@/components/OrderCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <DishStory />
      <Menu />
      <Gallery />
      <OrderCTA />
      <Footer />
    </main>
  );
}
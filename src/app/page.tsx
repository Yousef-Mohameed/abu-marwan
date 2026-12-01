import Hero from "@/components/Hero";
import DishStory from "@/components/DishStory";
import Menu from "@/components/Menu";
import OrderCTA from "@/components/OrderCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <DishStory />
      <Menu />
      <OrderCTA />
      <Footer />
    </main>
  );
}
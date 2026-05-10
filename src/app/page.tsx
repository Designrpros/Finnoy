import Hero from "@/components/Hero";
import TomatoFestival from "@/components/TomatoFestival";
import OnFinnoy from "@/components/OnFinnoy";
import Rogaland from "@/components/Rogaland";
import FoodCulture from "@/components/FoodCulture";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <TomatoFestival />
      <OnFinnoy />
      <Rogaland />
      <FoodCulture />
      <Footer />
    </>
  );
}
import HeroSection from "./src/home/page";
import About from "./src/about/page";
import Choose from "./src/choose/page";
import Review from "./src/review/page";
import Pricing from "./src/pricing/page";
import Footer from "./src/footer/page";

export default function Home() {
  return (
    <>
      <HeroSection />
      <About />
      <Choose />
      <Review />
      <Pricing />
    </>
  );
}

import About from "./About";
import HeroSection from "./HeroSection";
import Testimonial from "./Testimonial";

export default function Home() {
  return (
    <main>
      <HeroSection/>
      <div className="bg-[#381410] ">
        <About/>
      </div>
      <div className="bg-[#fffff]">
        <Testimonial/>
      </div>
      
    </main>
  );
}
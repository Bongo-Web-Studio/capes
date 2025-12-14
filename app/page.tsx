import Footer from "@/Components/Footer";
import Gallery from "@/Components/Gallery";
import HeroSection from "@/Components/HeroSection";
import Navbar from "@/Components/Navbar";
import AppleCardsSwiper from "@/Components/Swaiper1";
import Swaiper2 from "@/Components/Swaiper2";
import Swaiper3 from "@/Components/Swaiper3";
import Swaiper4 from "@/Components/Swaiper4";
import Video1 from "@/Components/Video1";

export default function page() {
  return (
    <div>
      <Navbar />
      <Gallery />
      <HeroSection />
      <AppleCardsSwiper />
      <Swaiper2 />
      <Swaiper3/>
      <Swaiper4/>
      <Video1/>
   
      <Footer/>
    </div>
  );
}

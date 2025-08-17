import About from "@/components/About";
import GetInTouch from "@/components/GetInTouch";
import Hero from "@/components/Hero";
import Manufacturer from "@/components/Manufacturer";
import Navbar from "@/components/Navbar";
import VideoSection from "@/components/VideoSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <VideoSection />
      <About/>
      <Manufacturer/>
      <GetInTouch/>
      {/* <Footer /> */}
      
    </main>

  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandIntro from "@/components/BrandIntro";
import SignatureMenu from "@/components/SignatureMenu";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { BackToTop, ScrollProgressBar } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#FFF9F2]">
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <BrandIntro />
      <SignatureMenu />
      <Features />
      <Gallery />
      <Experience />
      <Testimonials />
      <Contact />
      <FinalCTA />
      <Footer />
      <BackToTop />
    </main>
  );
}

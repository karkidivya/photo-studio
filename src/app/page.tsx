import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Weddings from "@/components/Weddings";
import Gallery from "@/components/Gallery";
import FrameStudio from "@/components/FrameStudio";
import Wholesale from "@/components/Wholesale";
import Production from "@/components/Production";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SocialDock from "@/components/SocialDock";
import { EnquiryProvider } from "@/components/enquiry";
import { SiteDataProvider } from "@/components/site-data";
import { loadSite } from "@/lib/load-site";

export default async function Home() {
  const data = await loadSite();
  return (
    <SiteDataProvider data={data}>
      <EnquiryProvider>
        <Nav />
        <main>
          <Hero />
          <Services />
          <Weddings />
          <Gallery />
          <FrameStudio />
          <Wholesale />
          <Production />
          <Contact />
        </main>
        <Footer />
        <SocialDock />
      </EnquiryProvider>
    </SiteDataProvider>
  );
}

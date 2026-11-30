import { Journal, GrabReveal, MacAndFaq, Moments, ObjectGlobe } from "@/components/sites/nor-ma/bottom-sections";
import { Footer, WaitlistPopup } from "@/components/sites/nor-ma/footer-and-popup";
import { AnnouncementBar, Header } from "@/components/sites/nor-ma/header";
import { Comparison, Features, TheData } from "@/components/sites/nor-ma/middle-sections";
import { Reviews } from "@/components/sites/nor-ma/reviews";
import { Boundary, Hero, HowItWorks, TrustedBy } from "@/components/sites/nor-ma/top-sections";

/** Desktop clone of https://nor.ma/ (EN, USD), matched at 1440px. */
export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Boundary />
        <HowItWorks />
        <Features />
        <TheData />
        <Comparison />
        <Reviews />
        <Moments />
        <GrabReveal />
        <MacAndFaq />
        <Journal />
        <ObjectGlobe />
      </main>
      <Footer />
      <WaitlistPopup />
    </>
  );
}

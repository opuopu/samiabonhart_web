import Nav from "@/components/landing/Nav";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/sections/Hero";
import FindCreator from "@/components/landing/sections/FindCreator";
import Modes from "@/components/landing/sections/Modes";
import Goals from "@/components/landing/sections/Goals";
import HowItWorks from "@/components/landing/sections/HowItWorks";
import ForCreators from "@/components/landing/sections/ForCreators";
import EarningsCalculator from "@/components/landing/sections/EarningsCalculator";
import HelpMoney from "@/components/landing/sections/HelpMoney";
import HelpQuestions from "@/components/landing/sections/HelpQuestions";
import MakoraPlus from "@/components/landing/sections/MakoraPlus";
import DownloadBand from "@/components/landing/sections/DownloadBand";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ForCreators />
        <EarningsCalculator />
        <FindCreator />
        <Modes />
        <Goals />
        <HowItWorks />
        <HelpMoney />
        <MakoraPlus />
        <HelpQuestions />
        <DownloadBand />
      </main>
      <Footer />
    </>
  );
}

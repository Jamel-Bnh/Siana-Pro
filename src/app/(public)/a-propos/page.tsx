import AProposNavbar from "./components/AProposNavbar";
import AboutHero from "./components/AboutHero";
import MissionSection from "./components/MissionSection";
import VerificationSection from "./components/VerificationSection";
import CoverageTeamSection from "./components/CoverageTeamSection";
import AboutCTA from "./components/AboutCTA";
import AboutFooter from "./components/AboutFooter";

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-white">
      <AProposNavbar />
      <AboutHero />
      <MissionSection />
      <VerificationSection />
      <CoverageTeamSection />
      <AboutCTA />
      <AboutFooter />
    </div>
  );
}

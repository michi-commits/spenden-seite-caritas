import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { DonationForm } from "./components/DonationForm";
import { ImpactStats } from "./components/ImpactStats";
import { ProjectAreas } from "./components/ProjectAreas";
import { MembershipSection } from "./components/MembershipSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FAQSection } from "./components/FAQSection";
import { Footer } from "./components/Footer";

export default function App() {
  const scrollToDonationForm = () => {
    const formElement = document.getElementById("donation-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection onDonateClick={scrollToDonationForm} />
        <DonationForm />
        <ImpactStats />
        <ProjectAreas />
        <MembershipSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}

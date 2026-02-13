import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import logo from "../../assets/2373af2c71084cf07ac2ce1ec4ae221214367cc6.png";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToDonationForm = () => {
    setMobileMenuOpen(false);
    const formElement = document.getElementById("donation-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo & Branding */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Caritas Kinderdorf Irschenberg"
            className="h-10 w-auto md:h-12"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <button
            onClick={() => scrollToSection("impact-stats")}
            className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#DC0714]"
          >
            Unsere Wirkung
          </button>
          <button
            onClick={() => scrollToSection("project-areas")}
            className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#DC0714]"
          >
            Projekte
          </button>
          <button
            onClick={() => scrollToSection("faq-section")}
            className="text-sm font-medium text-[#2c3e50] transition-colors hover:text-[#DC0714]"
          >
            FAQ
          </button>
          <Button
            onClick={scrollToDonationForm}
            className="rounded-full bg-[#DC0714] px-6 py-2 text-white transition-all hover:scale-105 hover:bg-[#B80510] hover:shadow-lg"
          >
            <Heart className="mr-2 h-4 w-4" fill="white" />
            Jetzt spenden
          </Button>
        </nav>

        {/* Mobile: CTA + Hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <Button
            onClick={scrollToDonationForm}
            size="sm"
            className="rounded-full bg-[#DC0714] px-4 py-1.5 text-sm text-white transition-all hover:bg-[#B80510]"
          >
            Spenden
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#1a3a5c]"
            aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            <button
              onClick={() => scrollToSection("impact-stats")}
              className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#2c3e50] transition-colors hover:bg-[#f0efed]"
            >
              Unsere Wirkung
            </button>
            <button
              onClick={() => scrollToSection("project-areas")}
              className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#2c3e50] transition-colors hover:bg-[#f0efed]"
            >
              Projekte
            </button>
            <button
              onClick={() => scrollToSection("membership-section")}
              className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#2c3e50] transition-colors hover:bg-[#f0efed]"
            >
              Fördermitglied werden
            </button>
            <button
              onClick={() => scrollToSection("faq-section")}
              className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#2c3e50] transition-colors hover:bg-[#f0efed]"
            >
              FAQ
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

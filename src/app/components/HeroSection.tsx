import { CheckCircle2, ShieldCheck, Lock } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "../../assets/957d3456dbc96fb8700aa883c3221b144ce3deb6.png";

interface HeroSectionProps {
  onDonateClick: () => void;
}

export function HeroSection({ onDonateClick }: HeroSectionProps) {
  return (
    <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden md:h-[70vh]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${heroImage}')`,
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a5c]/95 via-[#1a3a5c]/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 md:px-6">
        <div className="max-w-2xl space-y-6 text-white">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Schenken Sie Kindern ein Zuhause
          </h1>
          <p className="text-lg leading-relaxed text-white/90 md:text-xl">
            Ihre Spende gibt Kindern im Kinderdorf Irschenberg Geborgenheit,
            Bildung und neue Chancen.
          </p>
          <div className="pt-2">
            <Button
              onClick={onDonateClick}
              size="lg"
              className="rounded-full bg-[#DC0714] px-10 py-6 text-lg font-semibold text-white shadow-xl transition-all hover:scale-105 hover:bg-[#B80510] hover:shadow-2xl"
            >
              Jetzt spenden
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-4 pt-4 text-sm text-white/80 md:gap-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              <span>Gemeinnützig anerkannt</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              <span>100% für die Kinder</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              <span>Steuerlich absetzbar</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
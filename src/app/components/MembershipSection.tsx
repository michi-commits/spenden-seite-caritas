import { Button } from "./ui/button";
import { CheckCircle2, Calendar, Mail, ShieldCheck } from "lucide-react";
import membershipImage from "../../assets/9c1fec9892b0dbc9250b60f7c08e7ffc660816a1.png";

export function MembershipSection() {
  const scrollToFormWithMembership = () => {
    const formElement = document.getElementById("donation-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
      // In real implementation, would set interval to "jährlich" and amount to 24
    }
  };

  return (
    <section id="membership-section" className="bg-gradient-to-br from-[#faf9f7] to-[#f5a623]/10 py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="items-center gap-12 lg:grid lg:grid-cols-2">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f5a623] px-4 py-2 text-sm font-semibold text-white">
              <Calendar className="h-4 w-4" />
              Langfristige Unterstützung
            </div>
            <h2 className="text-3xl font-bold text-[#1a3a5c] md:text-4xl">
              Werden Sie Fördermitglied
            </h2>
            <p className="text-lg leading-relaxed text-[#2c3e50]">
              Schon ab 24 € im Jahr – das sind nur{" "}
              <span className="font-semibold text-[#DC0714]">6 Cent am Tag</span>{" "}
              – unterstützen Sie die Kinder des Kinderdorfs dauerhaft. Als
              Fördermitglied erhalten Sie regelmäßig Einblicke in unsere Arbeit
              und sehen, was Ihre Unterstützung bewirkt.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#2ecc71]" />
                <div>
                  <p className="font-semibold text-[#1a3a5c]">
                    Ab nur 6 Cent pro Tag
                  </p>
                  <p className="text-sm text-[#717182]">
                    Schon kleine Beträge bewirken Großes
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#2ecc71]" />
                <div>
                  <p className="font-semibold text-[#1a3a5c]">
                    Regelmäßige Updates aus dem Kinderdorf
                  </p>
                  <p className="text-sm text-[#717182]">
                    Bleiben Sie informiert über unsere Projekte
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#2ecc71]" />
                <div>
                  <p className="font-semibold text-[#1a3a5c]">
                    Jährliche Spendenquittung
                  </p>
                  <p className="text-sm text-[#717182]">
                    Steuerlich voll absetzbar
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#2ecc71]" />
                <div>
                  <p className="font-semibold text-[#1a3a5c]">
                    Jederzeit kündbar
                  </p>
                  <p className="text-sm text-[#717182]">
                    Keine langfristige Bindung
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button
                onClick={scrollToFormWithMembership}
                size="lg"
                className="rounded-full bg-[#DC0714] px-8 py-6 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#B80510] hover:shadow-xl"
              >
                Fördermitglied werden
              </Button>
            </div>
          </div>

          {/* Visual/Image */}
          <div className="mt-8 lg:mt-0">
            <div
              className="h-[400px] rounded-2xl bg-cover bg-center shadow-2xl lg:h-[500px]"
              style={{
                backgroundImage: `url('${membershipImage}')`,
              }}
            >
              <div className="flex h-full items-end rounded-2xl bg-gradient-to-t from-[#1a3a5c]/80 to-transparent p-8">
                <div className="text-white">
                  <p className="text-lg font-semibold">
                    "Die Fördermitglieder sind das Herz unserer Gemeinschaft"
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    – Team Caritas Kinderdorf Irschenberg
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
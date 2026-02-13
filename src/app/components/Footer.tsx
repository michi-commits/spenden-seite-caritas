import { Heart, Mail, Phone, MapPin, ShieldCheck, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a3a5c] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Contact */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <Phone className="h-5 w-5" />
              Kontakt
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <div>
                <p className="font-semibold text-white">Telefon:</p>
                <a
                  href="tel:+49806270950"
                  className="hover:text-[#f5a623] hover:underline"
                >
                  08062 70 95 – 0
                </a>
              </div>
              <div>
                <p className="font-semibold text-white">E-Mail:</p>
                <a
                  href="mailto:kinderdorf@caritasmuenchen.org"
                  className="hover:text-[#f5a623] hover:underline"
                >
                  kinderdorf@caritasmuenchen.org
                </a>
              </div>
              <div>
                <p className="font-semibold text-white">Adresse:</p>
                <p>Caritas Kinderdorf Irschenberg</p>
                <p>83737 Irschenberg</p>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Rechtliches</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#" className="hover:text-[#f5a623] hover:underline">
                  Impressum
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#f5a623] hover:underline">
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#f5a623] hover:underline">
                  Spendenrichtlinien
                </a>
              </li>
            </ul>
          </div>

          {/* Trust */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <ShieldCheck className="h-5 w-5" />
              Vertrauen & Transparenz
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Heart className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#DC0714]" />
                <div className="text-sm text-white/80">
                  <p className="font-semibold text-white">Caritas</p>
                  <p>Teil des Caritasverband München-Freising e.V.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#2ecc71]" />
                <div className="text-sm text-white/80">
                  <p className="font-semibold text-white">Gemeinnützig anerkannt</p>
                  <p>Vom Finanzamt München bestätigt</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#f5a623]" />
                <div className="text-sm text-white/80">
                  <p className="font-semibold text-white">Sichere Zahlungen</p>
                  <p>SSL-verschlüsselt & PCI-DSS zertifiziert</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bankdaten */}
        <div className="mt-8 border-t border-white/20 pt-8">
          <h4 className="mb-3 font-bold">Bankverbindung für Überweisungen:</h4>
          <div className="rounded-xl bg-white/10 p-4 text-sm backdrop-blur-sm">
            <p className="font-semibold">
              Förderverein Caritas Kinderdorf Irschenberg e.V.
            </p>
            <p>HypoVereinsbank Miesbach</p>
            <p className="mt-2 font-mono">
              IBAN: DE08 7112 0077 6120 2392 85
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/20 pt-6 text-center text-sm text-white/60">
          <p>
            © {new Date().getFullYear()} Caritas Kinderdorf Irschenberg | Mit{" "}
            <Heart className="inline h-4 w-4 text-[#DC0714]" fill="#DC0714" />{" "}
            für die Kinder
          </p>
        </div>
      </div>
    </footer>
  );
}
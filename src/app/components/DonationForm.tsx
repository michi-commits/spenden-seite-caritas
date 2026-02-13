import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "motion/react";
import {
  CreditCard,
  Building2,
  Wallet,
  Lock,
  CheckCircle2,
  Heart,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type DonationInterval = "einmalig" | "monatlich" | "jaehrlich";
type DonationFormData = {
  firstName: string;
  lastName: string;
  email: string;
};

const SUGGESTED_AMOUNTS = [10, 25, 50, 100];

const IMPACT_STATEMENTS: Record<number, string> = {
  10: "Bastelmaterial für eine Woche",
  25: "Ein Monat Musikunterricht",
  50: "Erlebnispädagogik für ein Kind",
  100: "Therapeutische Einzelmaßnahme",
};

const PURPOSES = [
  { value: "allgemein", label: "Dort, wo es am nötigsten ist" },
  { value: "bildung", label: "Bildung & Schulförderung" },
  { value: "therapie", label: "Therapeutische Angebote" },
  { value: "sport", label: "Sport & Bewegung" },
  { value: "musik", label: "Musik & Kunst" },
  { value: "erlebnis", label: "Erlebnispädagogik" },
  { value: "freizeit", label: "Freizeitgestaltung" },
];

const INTERVAL_LABELS: Record<DonationInterval, string> = {
  einmalig: "Einmalig",
  monatlich: "Monatlich",
  jaehrlich: "Jährlich",
};

export function DonationForm() {
  const [interval, setInterval] = useState<DonationInterval>("monatlich");
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustom, setIsCustom] = useState(false);
  const [purpose, setPurpose] = useState("allgemein");
  const [paymentMethod, setPaymentMethod] = useState<
    "kreditkarte" | "sepa" | "paypal" | "ueberweisung"
  >("kreditkarte");
  const [needsReceipt, setNeedsReceipt] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DonationFormData>();

  const onSubmit = (data: DonationFormData) => {
    const donationData = {
      ...data,
      amount: isCustom ? parseFloat(customAmount) : selectedAmount,
      interval,
      purpose,
      paymentMethod,
      needsReceipt,
      newsletter,
    };
    console.log("Donation submitted:", donationData);
    setSubmitted(true);
  };

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setIsCustom(false);
    setCustomAmount("");
  };

  const handleCustomAmountClick = () => {
    setIsCustom(true);
  };

  const getIntervalText = () => {
    switch (interval) {
      case "einmalig":
        return "einmalig spenden";
      case "monatlich":
        return "monatlich spenden";
      case "jaehrlich":
        return "jährlich spenden";
    }
  };

  const displayAmount = isCustom
    ? parseFloat(customAmount) || 0
    : selectedAmount;

  if (submitted) {
    return (
      <section id="donation-form" className="relative -mt-16 px-4 pb-16 pt-4 md:-mt-20 md:px-6">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl bg-white p-8 text-center shadow-2xl md:p-12"
          >
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-[#2ecc71]/10 p-4">
                <CheckCircle2 className="h-12 w-12 text-[#2ecc71]" />
              </div>
            </div>
            <h2 className="mb-3 text-2xl font-bold text-[#1a3a5c] md:text-3xl">
              Vielen herzlichen Dank!
            </h2>
            <p className="mb-6 text-lg text-[#717182]">
              Ihre Spende von {displayAmount} € macht einen echten Unterschied
              im Leben der Kinder.
            </p>
            <p className="text-sm text-[#717182]">
              Dies ist eine Demo-Version. In der finalen Version werden Sie zur
              Zahlungsabwicklung weitergeleitet.
            </p>
            <Button
              onClick={() => setSubmitted(false)}
              className="mt-6 rounded-full bg-[#DC0714] px-8 py-3 text-white hover:bg-[#B80510]"
            >
              Weitere Spende
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="donation-form" className="relative -mt-16 px-4 pb-16 pt-4 md:-mt-20 md:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white p-5 shadow-2xl sm:p-6 md:p-10">
          <div className="mb-6 text-center md:mb-8">
            <div className="mb-3 flex justify-center">
              <div className="rounded-full bg-[#DC0714]/10 p-3">
                <Heart className="h-8 w-8 text-[#DC0714]" fill="#DC0714" />
              </div>
            </div>
            <h2 className="mb-2 text-2xl font-bold text-[#1a3a5c] sm:text-3xl">
              Ihre Spende macht den Unterschied
            </h2>
            <p className="text-sm text-[#717182] sm:text-base">
              Jeder Betrag hilft – wählen Sie, wie Sie unterstützen möchten
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
            {/* Interval Selection */}
            <div>
              <Label className="mb-3 block text-[#1a3a5c]">
                Spendenrhythmus wählen
              </Label>
              <div className="flex gap-1.5 rounded-xl bg-[#f0efed] p-1.5 sm:gap-2">
                {(["einmalig", "monatlich", "jaehrlich"] as const).map(
                  (int) => (
                    <button
                      key={int}
                      type="button"
                      onClick={() => setInterval(int)}
                      className={`flex-1 rounded-lg px-2 py-2.5 text-sm font-medium transition-all sm:px-4 sm:py-3 sm:text-base ${
                        interval === int
                          ? "bg-[#DC0714] text-white shadow-md"
                          : "bg-transparent text-[#2c3e50] hover:bg-white/50"
                      }`}
                    >
                      {INTERVAL_LABELS[int]}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Amount Selection */}
            <div>
              <Label className="mb-3 block text-[#1a3a5c]">
                Spendenbetrag wählen
              </Label>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-5">
                {SUGGESTED_AMOUNTS.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => handleAmountSelect(amount)}
                    className={`rounded-xl border-2 px-3 py-3 font-semibold transition-all hover:scale-105 sm:px-4 sm:py-4 ${
                      selectedAmount === amount && !isCustom
                        ? "border-[#DC0714] bg-[#DC0714]/5 text-[#DC0714]"
                        : "border-[#e0e0e0] bg-white text-[#2c3e50] hover:border-[#DC0714]/50"
                    }`}
                  >
                    {amount} €
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleCustomAmountClick}
                  className={`col-span-2 rounded-xl border-2 px-3 py-3 font-medium transition-all sm:px-4 sm:py-4 md:col-span-1 ${
                    isCustom
                      ? "border-[#DC0714] bg-[#DC0714]/5 text-[#DC0714]"
                      : "border-[#e0e0e0] bg-white text-[#2c3e50] hover:border-[#DC0714]/50"
                  }`}
                >
                  Eigener Betrag
                </button>
              </div>

              {/* Custom Amount Input */}
              {isCustom && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3"
                >
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#717182]">
                      €
                    </span>
                    <Input
                      type="number"
                      min="1"
                      step="1"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="Betrag eingeben"
                      className="h-14 rounded-xl border-2 border-[#DC0714] pl-10 text-lg"
                    />
                  </div>
                </motion.div>
              )}

              {/* Impact Statement */}
              <AnimatePresence mode="wait">
                {!isCustom && IMPACT_STATEMENTS[selectedAmount] && (
                  <motion.div
                    key={selectedAmount}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-3 flex items-center gap-2 rounded-lg bg-[#f5a623]/10 px-4 py-3"
                  >
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-[#f5a623]" />
                    <p className="text-sm font-medium text-[#2c3e50]">
                      {IMPACT_STATEMENTS[selectedAmount]}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Purpose Selection */}
            <div>
              <Label htmlFor="purpose" className="mb-3 block text-[#1a3a5c]">
                Spendenzweck (optional)
              </Label>
              <Select value={purpose} onValueChange={setPurpose}>
                <SelectTrigger className="h-14 rounded-xl border-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PURPOSES.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="mt-2 text-xs text-[#717182]">
                Zweckgebundene Spenden werden ausschließlich für das gewählte
                Projekt verwendet.
              </p>
            </div>

            {/* Personal Data */}
            <div className="space-y-4">
              <Label className="text-[#1a3a5c]">Ihre Daten</Label>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <Input
                    {...register("firstName", {
                      required: "Bitte Vornamen eingeben",
                    })}
                    placeholder="Vorname"
                    className={`h-12 rounded-xl border-2 ${
                      errors.firstName ? "border-red-500" : ""
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    {...register("lastName", {
                      required: "Bitte Nachnamen eingeben",
                    })}
                    placeholder="Nachname"
                    className={`h-12 rounded-xl border-2 ${
                      errors.lastName ? "border-red-500" : ""
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <Input
                  {...register("email", {
                    required: "Bitte E-Mail eingeben",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/i,
                      message: "Bitte eine gültige E-Mail-Adresse eingeben",
                    },
                  })}
                  type="email"
                  placeholder="E-Mail-Adresse"
                  className={`h-12 rounded-xl border-2 ${
                    errors.email ? "border-red-500" : ""
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="receipt"
                    checked={needsReceipt}
                    onCheckedChange={(checked) =>
                      setNeedsReceipt(checked === true)
                    }
                  />
                  <label
                    htmlFor="receipt"
                    className="text-sm leading-relaxed text-[#2c3e50]"
                  >
                    Spendenquittung per E-Mail erhalten
                  </label>
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="newsletter"
                    checked={newsletter}
                    onCheckedChange={(checked) =>
                      setNewsletter(checked === true)
                    }
                  />
                  <label
                    htmlFor="newsletter"
                    className="text-sm leading-relaxed text-[#2c3e50]"
                  >
                    Über Kinderdorf-Neuigkeiten informiert werden
                  </label>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <Label className="mb-3 block text-[#1a3a5c]">
                Zahlungsmethode
              </Label>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
                {(
                  [
                    {
                      id: "kreditkarte" as const,
                      icon: CreditCard,
                      label: "Kreditkarte",
                    },
                    {
                      id: "sepa" as const,
                      icon: Building2,
                      label: "SEPA-Lastschrift",
                    },
                    {
                      id: "paypal" as const,
                      icon: Wallet,
                      label: "PayPal",
                    },
                    {
                      id: "ueberweisung" as const,
                      icon: Building2,
                      label: "Überweisung",
                    },
                  ] as const
                ).map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border-2 px-3 py-3 transition-all sm:px-4 sm:py-4 ${
                      paymentMethod === method.id
                        ? "border-[#DC0714] bg-[#DC0714]/5"
                        : "border-[#e0e0e0] bg-white hover:border-[#DC0714]/50"
                    }`}
                  >
                    <method.icon className="h-5 w-5 text-[#1a3a5c] sm:h-6 sm:w-6" />
                    <span className="text-[11px] font-medium text-[#2c3e50] sm:text-xs">
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <Button
                type="submit"
                className="h-14 w-full rounded-xl bg-[#DC0714] text-base font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:bg-[#B80510] hover:shadow-xl sm:h-16 sm:text-lg"
              >
                <Heart className="mr-2 h-5 w-5" fill="white" />
                {displayAmount} € {getIntervalText()}
              </Button>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-[#717182] sm:gap-3 sm:text-xs">
                <div className="flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>Sichere Verschlüsselung</span>
                </div>
                <span>•</span>
                <span>SSL-geschützt</span>
                <span>•</span>
                <span>PCI-DSS zertifiziert</span>
              </div>
            </div>
          </form>

          {/* Trust Section */}
          <div className="mt-6 border-t border-[#e0e0e0] pt-5 text-center md:mt-8 md:pt-6">
            <p className="text-xs leading-relaxed text-[#717182]">
              Der Förderverein Caritas Kinderdorf Irschenberg e.V. ist vom
              Finanzamt München als gemeinnützige Einrichtung anerkannt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

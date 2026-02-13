import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const FAQS = [
  {
    question: "Wie kann ich spenden?",
    answer:
      "Sie können ganz einfach über unser Online-Formular spenden – per Kreditkarte, PayPal, SEPA-Lastschrift oder Überweisung. Alternativ überweisen Sie direkt auf unser Spendenkonto: IBAN DE08 7112 0077 6120 2392 85 (HypoVereinsbank Miesbach).",
  },
  {
    question: "Ist meine Spende steuerlich absetzbar?",
    answer:
      "Ja! Der Förderverein Caritas Kinderdorf Irschenberg e.V. ist vom Finanzamt München als gemeinnützige Einrichtung anerkannt. Ihre Spende ist voll steuerlich absetzbar.",
  },
  {
    question: "Wie wird meine Spende verwendet?",
    answer:
      "100% Ihrer Spende kommt direkt bei den Kindern und Jugendlichen im Kinderdorf an – für Bildung, therapeutische Angebote, Sport, Musik und vieles mehr. Bei zweckgebundenen Spenden wird Ihr Beitrag ausschließlich für den gewählten Bereich eingesetzt.",
  },
  {
    question: "Kann ich meine Spende einem bestimmten Zweck widmen?",
    answer:
      "Ja, im Spendenformular können Sie im Dropdown einen konkreten Förderbereich wählen – zum Beispiel Bildung, Therapie oder Musik. Wenn Sie keinen Zweck angeben, setzen wir Ihre Spende dort ein, wo sie am dringendsten gebraucht wird.",
  },
  {
    question: "Wie werde ich Fördermitglied?",
    answer:
      "Wählen Sie im Spendenformular einfach 'Jährlich' als Intervall und einen Betrag ab 24 € pro Jahr. Das sind nur 6 Cent am Tag – und Sie unterstützen die Kinder dauerhaft.",
  },
  {
    question: "Erhalte ich eine Spendenquittung?",
    answer:
      "Bei Spenden ab 50 € erhalten Sie automatisch eine Spendenquittung per E-Mail. Bei Beträgen bis 200 € genügt auch der Überweisungsbeleg zusammen mit Ihrem Kontoauszug als Nachweis beim Finanzamt.",
  },
  {
    question: "Kann ich meine Fördermitgliedschaft kündigen?",
    answer:
      "Selbstverständlich – Ihre Fördermitgliedschaft ist jederzeit kündbar. Schreiben Sie uns einfach eine E-Mail an kinderdorf@caritasmuenchen.org oder rufen Sie uns an unter 08062 70 95 – 0.",
  },
];

export function FAQSection() {
  return (
    <section id="faq-section" className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-[#1a3a5c] md:text-4xl">
            Häufige Fragen
          </h2>
          <p className="text-lg text-[#717182]">
            Alles, was Sie über Ihre Spende wissen sollten
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-xl border-2 border-[#e0e0e0] bg-white px-6 transition-all hover:border-[#e2001a]/30"
            >
              <AccordionTrigger className="text-left text-lg font-semibold text-[#1a3a5c] hover:text-[#DC0714] hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pt-2 leading-relaxed text-[#2c3e50]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 rounded-2xl bg-[#f0efed] p-8 text-center">
          <h3 className="mb-3 text-xl font-bold text-[#1a3a5c]">
            Noch Fragen?
          </h3>
          <p className="mb-4 text-[#717182]">
            Unser Team hilft Ihnen gerne weiter
          </p>
          <div className="flex flex-col items-center gap-2 text-sm text-[#2c3e50]">
            <div>
              📞 <span className="font-semibold">08062 70 95 – 0</span>
            </div>
            <div>
              ✉️{" "}
              <a
                href="mailto:kinderdorf@caritasmuenchen.org"
                className="font-semibold text-[#DC0714] hover:underline"
              >
                kinderdorf@caritasmuenchen.org
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "./ui/button";

const TESTIMONIALS = [
  {
    quote:
      "Das Kinderdorf hat mir eine zweite Familie geschenkt. Hier fühle ich mich endlich zu Hause.",
    name: "Lena, 14 Jahre",
    role: "lebt seit 3 Jahren im Kinderdorf",
    image: "https://images.unsplash.com/photo-1754844362137-88441eb7cc6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGdpcmwlMjBwb3J0cmFpdCUyMHNtaWxpbmd8ZW58MXx8fHwxNzcwNjUyNzQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "Die Betreuer sind für mich da, egal was passiert. Sie glauben an mich und helfen mir, meine Träume zu verwirklichen.",
    name: "Max, 16 Jahre",
    role: "lebt seit 5 Jahren im Kinderdorf",
    image: "https://images.unsplash.com/photo-1765671852816-bc894199c87e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNoaWxkcmVuJTIwcGxheWluZyUyMG91dGRvb3JzJTIwZ3JvdXB8ZW58MXx8fHwxNzcwNjUyNzM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "Es ist wunderbar zu sehen, wie die Kinder aufblühen und wieder Vertrauen ins Leben gewinnen. Jeder Tag ist besonders.",
    name: "Maria Schmidt",
    role: "Betreuerin seit 8 Jahren",
    image: "https://images.unsplash.com/photo-1574132190990-cfd62178bb1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGxlYXJuaW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc3MDU0NTc1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const previous = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="bg-[#f0efed] py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-[#1a3a5c] md:text-4xl">
            Geschichten, die berühren
          </h2>
          <p className="text-lg text-[#717182]">
            Erfahren Sie, was das Kinderdorf bewirkt
          </p>
        </div>

        <div className="relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-white p-8 shadow-xl md:p-12"
          >
            <div className="items-center gap-8 md:flex">
              {/* Image */}
              <div className="mb-6 flex-shrink-0 md:mb-0">
                <div
                  className="mx-auto h-48 w-48 rounded-full bg-cover bg-center shadow-lg"
                  style={{ backgroundImage: `url('${current.image}')` }}
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <Quote className="mb-4 h-12 w-12 text-[#DC0714]/20" />
                <blockquote className="mb-6 text-xl italic leading-relaxed text-[#2c3e50] md:text-2xl">
                  "{current.quote}"
                </blockquote>
                <div>
                  <p className="font-bold text-[#1a3a5c]">{current.name}</p>
                  <p className="text-sm text-[#717182]">{current.role}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              onClick={previous}
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-2 border-[#DC0714] text-[#DC0714] hover:bg-[#DC0714] hover:text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 w-3 rounded-full transition-all ${
                    index === currentIndex
                      ? "w-8 bg-[#DC0714]"
                      : "bg-[#e0e0e0] hover:bg-[#DC0714]/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              onClick={next}
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-2 border-[#DC0714] text-[#DC0714] hover:bg-[#DC0714] hover:text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
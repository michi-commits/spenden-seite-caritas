import { motion } from "motion/react";
import {
  GraduationCap,
  Brain,
  Dumbbell,
  Music,
  Trees,
  Gamepad2,
  ArrowRight,
} from "lucide-react";
import { Button } from "./ui/button";

const PROJECTS = [
  {
    icon: GraduationCap,
    title: "Bildung & Schulförderung",
    description:
      "Nachhilfe, Lernmaterialien und individuelle Förderung für schulischen Erfolg.",
    value: "bildung",
  },
  {
    icon: Brain,
    title: "Therapeutische Angebote",
    description:
      "Professionelle Begleitung für Kinder mit besonderen Bedürfnissen.",
    value: "therapie",
  },
  {
    icon: Dumbbell,
    title: "Sport & Bewegung",
    description:
      "Sportangebote, Vereinsmitgliedschaften und Erlebnispädagogik.",
    value: "sport",
  },
  {
    icon: Music,
    title: "Musik & Kunst",
    description: "Musikunterricht, Instrumente und kreative Workshops.",
    value: "musik",
  },
  {
    icon: Trees,
    title: "Erlebnispädagogik",
    description: "Ausflüge, Ferienfreizeiten und Naturerlebnisse.",
    value: "erlebnis",
  },
  {
    icon: Gamepad2,
    title: "Freizeitgestaltung",
    description:
      "Spielmaterial, gemeinsame Aktivitäten und altersgerechte Freizeitangebote.",
    value: "freizeit",
  },
];

export function ProjectAreas() {
  const scrollToFormWithPurpose = (purpose: string) => {
    const formElement = document.getElementById("donation-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
      // In a real implementation, this would set the form's purpose dropdown
      // You could use a global state management solution or props drilling
    }
  };

  return (
    <section id="project-areas" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-[#1a3a5c] md:text-4xl">
            So kommt Ihre Spende an
          </h2>
          <p className="text-lg text-[#717182]">
            Entdecken Sie unsere Förderbereiche
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group rounded-2xl border-2 border-[#e0e0e0] bg-white p-6 transition-all hover:border-[#DC0714] hover:shadow-xl"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-[#DC0714]/10 p-4 transition-all group-hover:bg-[#DC0714] group-hover:shadow-lg">
                <project.icon className="h-10 w-10 text-[#DC0714] transition-colors group-hover:text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#1a3a5c]">
                {project.title}
              </h3>
              <p className="mb-4 leading-relaxed text-[#717182]">
                {project.description}
              </p>
              <button
                onClick={() => scrollToFormWithPurpose(project.value)}
                className="group/btn flex items-center gap-2 font-medium text-[#DC0714] transition-all hover:gap-3"
              >
                Für dieses Projekt spenden
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
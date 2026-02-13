import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Users, Clock, TrendingUp, Heart } from "lucide-react";

const STATS = [
  {
    icon: Users,
    value: 80,
    suffix: "+",
    label: "finden bei uns ein liebevolles Zuhause",
    title: "Kinder",
  },
  {
    icon: Clock,
    value: 40,
    suffix: "+",
    label: "Erfahrung in der Kinder- und Jugendhilfe",
    title: "Jahre",
  },
  {
    icon: TrendingUp,
    value: 100,
    suffix: "%",
    label: "Ihrer Spende kommt direkt bei den Kindern an",
    title: "",
  },
  {
    icon: Heart,
    value: 0.06,
    suffix: " €/Tag",
    label: "reichen aus, um Fördermitglied zu werden",
    title: "",
  },
];

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-4xl font-bold text-[#DC0714] md:text-5xl">
      {value < 1 ? count.toFixed(2) : Math.floor(count)}
      {suffix}
    </div>
  );
}

export function ImpactStats() {
  return (
    <section id="impact-stats" className="bg-[#f0efed] py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-[#1a3a5c] md:text-4xl">
            Unsere Wirkung in Zahlen
          </h2>
          <p className="text-lg text-[#717182]">
            Gemeinsam machen wir einen echten Unterschied
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white p-6 shadow-lg transition-shadow hover:shadow-xl"
            >
              <div className="mb-4 inline-flex rounded-full bg-[#DC0714]/10 p-3">
                <stat.icon className="h-8 w-8 text-[#DC0714]" />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              {stat.title && (
                <div className="mt-1 text-xl font-semibold text-[#1a3a5c]">
                  {stat.title}
                </div>
              )}
              <p className="mt-2 leading-relaxed text-[#717182]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
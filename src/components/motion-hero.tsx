"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@lib/utils";

const TITLE = "Construire des expériences web modernes et performantes";

export default function MotionHero() {
  const reduce = useReducedMotion();
  const words = TITLE.split(" ");
  const highlighted = new Set(["modernes"]);

  // Le titre : chaque mot monte depuis un masque, l'un après l'autre.
  const title: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: 0.15 },
    },
  };

  const word: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : "110%" },
    show: {
      opacity: 1,
      y: 0,
      transition: reduce
        ? { duration: 0.3 }
        : { type: "spring", stiffness: 130, damping: 20 },
    },
  };

  // Le reste apparaît d'un bloc, une fois le titre posé.
  const rest: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.6, delay: reduce ? 0.2 : 0.9 },
    },
  };

  const hoverProps = reduce
    ? {}
    : { whileHover: { scale: 1.04 }, whileTap: { scale: 0.97 } };

  return (
    <section className="flex">
      <div className="relative mx-auto w-full max-w-5xl px-10">
        <Image
          fill
          priority
          sizes="100vw"
          alt=""
          src="/hp/portfolio_hp-sans-texte_01.png"
          className="-z-10 object-cover"
        />

        <div className="w-[50%]">
          <motion.h1
            aria-label={TITLE}
            className="max-w-3xl pt-4 text-2xl font-semibold leading-[1.05] tracking-tight text-foreground"
            variants={title}
            initial="hidden"
            animate="show"
          >
            {words.map((w, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="mr-[0.25em] mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom"
              >
                <motion.span
                  variants={word}
                  className={cn(
                    "inline-block",
                    highlighted.has(w.replace(/[,.!?]/g, "")) &&
                      "bg-linear-to-r from-[#5582f2] to-[#b067e9] bg-clip-text text-transparent",
                  )}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div variants={rest} initial="hidden" animate="show">
            <p className="mt-4 max-w-xl text-sm text-muted-foreground">
              Développeur web passionné, je conçois et développe des
              applications avec React, Next.js et TypeScript, en mettant
              l'accent sur la qualité du code et l'expérience utilisateur.
            </p>

            <div className="my-6 flex flex-wrap gap-4">
              <Button
                size="lg"
                nativeButton={false}
                render={<motion.a href="#projets" {...hoverProps} />}
              >
                Découvrir mes projets
                <ArrowRight data-icon="inline-end" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<motion.a href="#contact" {...hoverProps} />}
              >
                En savoir plus
                <ArrowDown data-icon="inline-end" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

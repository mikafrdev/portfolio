"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const TITLE = "Construire des expériences web modernes et performantes";

export default function MotionHero() {
  const reduce = useReducedMotion();
  const words = TITLE.split(" ");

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

  return (
    <section className="flex min-h-svh bg-background sm:px-12">
      <div className="mx-auto w-full max-w-5xl">
        <motion.h1
          aria-label={TITLE}
          className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-4xl"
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
              <motion.span variants={word} className="inline-block">
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.div variants={rest} initial="hidden" animate="show">
          <p className="mt-8 max-w-xl text-lg text-muted-foreground sm:text-xl">
            Développeur web passionné, je conçois et développe des applications
            avec React, Next.js et TypeScript, en mettant l'accent sur la
            qualité et du code et l'expérience utilisateur.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <motion.a
              href="#projets"
              whileHover={reduce ? undefined : { scale: 1.04 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              
            >
              <Button variant="outline">
                Découvrir mes projets
                <ArrowRight data-icon="inline-end" />
              </Button>
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={reduce ? undefined : { scale: 1.04 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              className="rounded-md border border-border px-6 py-3 font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              En savoir plus
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

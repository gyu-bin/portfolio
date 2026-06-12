"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { STACK_ITEMS } from "@/lib/content";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { Process } from "@/components/shared/Process";
import { Contact } from "@/components/shared/Contact";
import { Services } from "@/components/shared/Services";
import { Capabilities } from "@/components/shared/Capabilities";
import { StyleHighlight } from "@/components/shared/StyleHighlight";
import { CareerStrip } from "@/components/shared/CareerStrip";
import { CaseStudies } from "@/components/shared/CaseStudies";
import { SideProjects } from "@/components/shared/SideProjects";
import { Testimonials } from "@/components/shared/Testimonials";
import { StyleFooter, StyleHeader } from "@/components/shared/StyleNav";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false }
);

const heroLines = [
  { text: "스크롤하면", accent: false },
  { text: "반응하고,", accent: true },
  { text: "클릭하면", accent: false },
  { text: "살아나는", accent: true },
  { text: "웹을", accent: false },
  { text: "만들어드려요.", accent: false },
];

export function ImmersivePage() {
  const accent = "#7c6fff";

  return (
    <div className="bg-[#080808] text-white">
      <CustomCursor color="#ffffff" />
      <StyleHeader current="immersive" accent={accent} variant="dark" />

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 pb-16 md:px-10">
        <HeroCanvas />
        <div className="relative z-10 max-w-3xl">
          <motion.p
            className="mb-4 text-xs tracking-[0.2em] text-white/40 uppercase"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            frontend · mobile · ai
          </motion.p>
          <h1 className="mb-8">
            {heroLines.map((line, i) => (
              <motion.span
                key={line.text}
                className={`block text-4xl font-semibold leading-tight md:text-6xl ${
                  line.accent ? "text-[#7c6fff]" : ""
                }`}
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                {line.text}
              </motion.span>
            ))}
          </h1>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center rounded-[28px] px-6 py-3 text-sm font-medium text-white"
              style={{ background: accent }}
            >
              서비스 보기
            </a>
            <a
              href="#process"
              className="inline-flex min-h-[48px] items-center rounded-[28px] border border-white/20 px-6 py-3 text-sm"
            >
              진행 방식 보기
            </a>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-5 flex items-center gap-3 text-xs text-white/30 md:left-10">
          <span>scroll</span>
          <div className="h-px w-12 bg-white/20" />
        </div>
      </section>

      <StyleHighlight style="immersive" variant="dark" accent={accent} />
      <Services id="services" variant="dark" accent={accent} />
      <CaseStudies variant="dark" accent={accent} id="works" />
      <SideProjects variant="dark" accent={accent} />
      <Testimonials variant="dark" accent={accent} />
      <Capabilities variant="dark" accent={accent} />
      <CareerStrip variant="dark" accent={accent} id="about" />
      <div id="process">
        <Process variant="dark" accent={accent} />
      </div>

      <section className="overflow-hidden border-y border-white/10 py-8">
        <div className="flex w-max animate-[marquee-left_30s_linear_infinite] gap-4">
          {[...STACK_ITEMS, ...STACK_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm text-white/50"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <StyleFooter current="immersive" variant="dark" />
      <Contact variant="dark" accent={accent} style="immersive" />
    </div>
  );
}

"use client";

import { PROFILE } from "@/lib/content";
import { motion } from "framer-motion";
import { AiDemo } from "./AiDemo";
import { Process } from "@/components/shared/Process";
import { Contact } from "@/components/shared/Contact";
import { Services } from "@/components/shared/Services";
import { Capabilities } from "@/components/shared/Capabilities";
import { StyleHighlight } from "@/components/shared/StyleHighlight";
import { CareerStrip } from "@/components/shared/CareerStrip";
import { CaseStudies } from "@/components/shared/CaseStudies";
import { SideProjects } from "@/components/shared/SideProjects";
import { DiversityShowcase } from "@/components/shared/DiversityShowcase";
import { Testimonials } from "@/components/shared/Testimonials";
import { StyleFooter, StyleHeader } from "@/components/shared/StyleNav";
import { GradientOrb } from "@/components/shared/GradientOrb";

const heroLines = [
  "스크롤하면 반응하고",
  "클릭하면 살아나는",
  "웹을 만들어요.",
];

export function IntelligentPage() {
  const accent = "#5b4af0";

  return (
    <div className="bg-[#faf9f6] text-[#1a1a1a]">
      <StyleHeader current="intelligent" accent={accent} variant="light" />
      <GradientOrb color={accent} />

      <section className="relative px-5 pt-24 pb-10 md:px-10 md:pt-28 md:pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr,min(380px,100%)] lg:gap-10 xl:gap-14">
          <div>
            <motion.p
              className="mb-4 text-sm font-medium text-[#6b6b6b]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {PROFILE.role} · 문규빈
            </motion.p>

            <h1 className="mb-5 max-w-2xl">
              {heroLines.map((line, i) => (
                <motion.span
                  key={line}
                  className="block text-4xl font-semibold leading-tight md:text-[56px] lg:text-[64px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="mb-2 max-w-md text-[#6b6b6b] md:text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              아이디어만 있으면 돼요.
              <br />
              기획부터 출시까지 혼자 다 합니다.
            </motion.p>

            <motion.p
              className="mb-8 max-w-md text-sm text-[#a0a0a0]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              앱도 가능해요. 다만 스토어 심사·반려 대응 등으로 웹보다 일정이 더 걸릴
              수 있어요.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <a
                href="#ai-demo"
                className="inline-flex min-h-[48px] items-center rounded-full px-6 py-3 text-sm font-medium text-white"
                style={{ background: accent }}
              >
                AI 직접 써보기
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center rounded-full border border-[#ebe9e4] px-6 py-3 text-sm font-medium text-[#1a1a1a]"
              >
                서비스 보기
              </a>
            </motion.div>
          </div>

          <StyleHighlight
            style="intelligent"
            variant="light"
            accent={accent}
            embedded
          />
        </div>
      </section>

      <AiDemo />
      <DiversityShowcase variant="light" accent={accent} id="range" />
      <CaseStudies variant="light" accent={accent} id="works" />
      <SideProjects variant="light" accent={accent} />
      <Testimonials variant="light" accent={accent} />
      <Capabilities variant="light" accent={accent} />
      <Services id="services" variant="light" accent={accent} />
      <CareerStrip variant="light" accent={accent} id="about" />
      <div id="process">
        <Process variant="light" accent={accent} />
      </div>
      <StyleFooter current="intelligent" variant="light" />
      <Contact variant="dark" accent={accent} style="intelligent" />
    </div>
  );
}

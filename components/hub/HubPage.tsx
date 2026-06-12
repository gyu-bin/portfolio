"use client";

import { PROFILE, SERVICES, STYLE_ROUTES } from "@/lib/content";
import { getInquiryMailto } from "@/lib/inquiry";
import { motion } from "framer-motion";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { GradientOrb } from "@/components/shared/GradientOrb";
import { Capabilities } from "@/components/shared/Capabilities";
import { CareerStrip } from "@/components/shared/CareerStrip";
import { CaseStudies } from "@/components/shared/CaseStudies";
import { SideProjects } from "@/components/shared/SideProjects";
import { Contact } from "@/components/shared/Contact";
import { DiversityShowcase } from "@/components/shared/DiversityShowcase";
import { Process } from "@/components/shared/Process";
import { Testimonials } from "@/components/shared/Testimonials";
import { HubMiniDemo } from "./HubMiniDemo";
import { HubNav } from "./HubNav";
import { StyleCard } from "./StyleCard";

const lines = ["같은 개발자,", "완전히 다른", "14가지 이상."];

export function HubPage() {
  const accent = "#5b4af0";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0a0c] text-white">
      <CustomCursor color={accent} />
      <GradientOrb color={accent} />
      <HubNav />

      <main className="relative z-10">
        {/* Hero + Mini Demo */}
        <section
          id="demo"
          className="mx-auto max-w-6xl px-5 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20"
        >
          <div className="grid items-start gap-10 lg:grid-cols-[1fr,min(480px,100%)] lg:gap-12 xl:gap-14">
            <div>
              <motion.p
                className="mb-4 text-xs font-medium tracking-[0.2em] text-white/40 uppercase"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {PROFILE.name} · {PROFILE.role}
              </motion.p>

              <h1 className="mb-5 max-w-xl">
                {lines.map((line, i) => (
                  <motion.span
                    key={line}
                    className="block text-4xl font-semibold leading-[1.1] md:text-5xl lg:text-6xl"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.08 }}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                className="mb-8 max-w-md text-base leading-relaxed text-white/45 md:text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {PROFILE.philosophy}
                <br />
                <span className="mt-2 inline-block text-sm text-white/30">
                  4가지 스타일로 체험하고, 아래에서 이것까지 가능한 범위를 확인하세요.
                </span>
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <a
                  href="#demo"
                  className="inline-flex min-h-[48px] items-center rounded-full px-6 py-3 text-sm font-medium text-white"
                  style={{ background: accent }}
                  data-cursor-hover
                >
                  AI 3초 체험
                </a>
                <a
                  href="#range"
                  className="inline-flex min-h-[48px] items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
                >
                  가능 범위 보기
                </a>
                <a
                  href={getInquiryMailto()}
                  className="inline-flex min-h-[48px] items-center rounded-full border border-white/10 px-6 py-3 text-sm text-white/50 transition-colors hover:text-white/80"
                >
                  의뢰 메일
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
            >
              <HubMiniDemo />
            </motion.div>
          </div>
        </section>

        {/* Styles */}
        <section id="styles" className="mx-auto max-w-6xl px-5 pb-16 md:px-10 md:pb-20">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="mb-2 text-xs font-medium tracking-[0.2em] text-white/40 uppercase">
              4 Styles
            </p>
            <h2 className="text-2xl font-semibold md:text-3xl">네 가지로 보여드리는 실력</h2>
            <p className="mt-2 max-w-lg text-sm text-white/40">
              스타일마다 다른 기술. 각 페이지에서 직접 체험해 보세요.
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {STYLE_ROUTES.map((style, i) => (
              <StyleCard key={style.id} style={style} index={i} />
            ))}
          </div>
        </section>

        <DiversityShowcase variant="dark" accent={accent} id="range" />

        {/* Services strip */}
        <section className="border-y border-white/[0.06] bg-white/[0.02]">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-10 md:py-16">
            <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[#5b4af0] uppercase">
              Services
            </p>
            <h2 className="mb-8 text-xl font-semibold md:text-2xl">만들 수 있는 것들</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-white/10 bg-[#0a0a0c]/40 p-4 transition-colors hover:border-white/20"
                >
                  <h3 className="mb-1 text-sm font-medium">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-white/40">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CaseStudies variant="dark" accent={accent} id="works" />
        <SideProjects variant="dark" accent={accent} />
        <Testimonials variant="dark" accent={accent} />
        <Capabilities variant="dark" accent={accent} />
        <Process variant="dark" accent={accent} />

        <div className="relative z-10 bg-[#0a0a0c]">
          <CareerStrip variant="dark" accent={accent} id="about" />
        </div>

        <Contact variant="dark" accent={accent} style="hub" />
      </main>
    </div>
  );
}

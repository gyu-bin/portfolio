"use client";

import { useEffect, useState } from "react";
import { setAccentColor } from "@/lib/theme";
import { StyleFooter, StyleHeader } from "@/components/shared/StyleNav";
import { Services } from "@/components/shared/Services";
import { Capabilities } from "@/components/shared/Capabilities";
import { StyleHighlight } from "@/components/shared/StyleHighlight";
import { CareerStrip } from "@/components/shared/CareerStrip";
import { CaseStudies } from "@/components/shared/CaseStudies";
import { SideProjects } from "@/components/shared/SideProjects";
import { Testimonials } from "@/components/shared/Testimonials";
import { Process } from "@/components/shared/Process";
import { Contact } from "@/components/shared/Contact";
import { ParticleCanvas } from "./ParticleCanvas";
import { ColorSlider } from "./ColorSlider";
import { DraggableCards } from "./DraggableCards";
import { ProposalSection } from "./ProposalSection";
import { motion } from "framer-motion";

export function PlayfulPage() {
  const [hue, setHue] = useState(16);
  const [accent, setAccent] = useState("#d85a30");
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    setAccentColor(hue);
    const s = 70;
    const l = 55;
    const a = (s * Math.min(l, 100 - l)) / 100;
    const f = (n: number) => {
      const k = (n + hue / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, "0");
    };
    setAccent(`#${f(0)}${f(8)}${f(4)}`);
  }, [hue]);

  const handleClick = async () => {
    setClicks((c) => c + 1);
    try {
      await fetch("/api/counter", { method: "POST" });
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className="relative min-h-screen bg-[#0f0f0f] text-white"
      style={{ "--accent": accent } as React.CSSProperties}
      onClick={handleClick}
    >
      <StyleHeader current="playful" accent={accent} variant="dark" />
      <ColorSlider value={hue} onChange={setHue} />

      <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-5 pt-24 text-center">
        <ParticleCanvas accent={accent} />
        <motion.div className="relative z-10">
          <p className="mb-3 text-sm text-white/40">인터랙티브 웹 · AI 연동</p>
          <h1 className="mb-4 text-4xl font-semibold md:text-6xl">
            만져보세요.
            <br />
            클릭해보세요.
          </h1>
          <p className="text-white/40">이런 체험형 사이트를 만들어드려요</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#play"
              className="inline-flex min-h-[44px] items-center rounded-full px-5 py-2 text-sm font-medium text-white"
              style={{ background: accent }}
              onClick={(e) => e.stopPropagation()}
            >
              직접 체험하기
            </a>
            <a
              href="#proposal"
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 py-2 text-sm"
              onClick={(e) => e.stopPropagation()}
            >
              AI 제안서 받기
            </a>
          </div>
        </motion.div>
      </section>

      <StyleHighlight style="playful" variant="dark" accent={accent} />

      <div id="play">
        <DraggableCards accent={accent} />
      </div>

      <section className="px-5 py-12 text-center md:px-10" onClick={(e) => e.stopPropagation()}>
        <p className="mb-2 text-sm text-white/40">이 페이지 클릭 수</p>
        <p className="text-5xl font-bold" style={{ color: accent }}>
          {clicks}
        </p>
        <p className="mt-2 text-sm text-white/30">
          번 눌렸어요. 이런 인터랙션도 넣을 수 있어요.
        </p>
      </section>

      <div id="proposal" onClick={(e) => e.stopPropagation()}>
        <ProposalSection accent={accent} />
      </div>

      <div onClick={(e) => e.stopPropagation()}>
        <Capabilities variant="dark" accent={accent} />
        <Services id="services" variant="dark" accent={accent} />
        <CaseStudies variant="dark" accent={accent} id="works" />
        <SideProjects variant="dark" accent={accent} />
        <Testimonials variant="dark" accent={accent} />
        <CareerStrip variant="dark" accent={accent} id="about" />
        <Process variant="dark" accent={accent} />
      </div>

      <StyleFooter current="playful" variant="dark" />
      <div onClick={(e) => e.stopPropagation()}>
        <Contact variant="dark" accent={accent} style="playful" />
      </div>
    </div>
  );
}

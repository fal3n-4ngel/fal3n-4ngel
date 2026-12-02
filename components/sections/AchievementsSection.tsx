"use client";

import { EXPERIENCE_DATA, ExperienceItem } from "@/data/experience";
import { AwardItemData, getAwards, getExperiences } from "@/lib/integrations/notion";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

const DEFAULT_AWARDS: AwardItemData[] = [
  {
    title: "Web3 for India Winner",
    org: "BlockHash | Kerala Blockchain Academy",
    team: "Team deflated pappadam",
    date: "2023",
  },
  {
    title: "Best Design, 1st Runner Up",
    org: "CodeCrypt Hackathon | Cusat",
    team: "Team deflated pappadam",
    date: "2023",
  },
];

const SKILLS_DATA = [
  {
    category: "Frontend",
    technologies: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Three.js, Framer Motion, HTML5/CSS3",
  },
  {
    category: "Backend",
    technologies: "Java Spring Boot, Python, Node.js, .NET, PostgreSQL, MongoDB, Redis, REST APIs, Microservices",
  },
  {
    category: "Mobile & Cloud",
    technologies: "Flutter, Kotlin, Firebase, Docker, Git, Google Cloud Platform, Linux, CI/CD",
  },
];

function notifyLayoutResize() {
  if (typeof window === "undefined") return;
  setTimeout(() => {
    (window as unknown as { lenis?: { resize: () => void } }).lenis?.resize();
    window.dispatchEvent(new Event("resize"));
  }, 50);
}

interface ExperienceGroup {
  company: string;
  companyUrl?: string;
  roles: Array<{ title: string; period: string }>;
}

function groupExperiencesByCompany(items: ExperienceItem[]): ExperienceGroup[] {
  const groups: ExperienceGroup[] = [];
  const groupByCompany = new Map<string, ExperienceGroup>();

  for (const item of items) {
    const normalizedCompany = item.company.trim().toLowerCase();
    const existingGroup = normalizedCompany ? groupByCompany.get(normalizedCompany) : undefined;

    if (existingGroup) {
      existingGroup.roles.push({ title: item.title, period: item.period });
      if (!existingGroup.companyUrl && item.companyUrl) {
        existingGroup.companyUrl = item.companyUrl;
      }
    } else {
      const newGroup: ExperienceGroup = {
        company: item.company.trim() || item.company,
        companyUrl: item.companyUrl,
        roles: [{ title: item.title, period: item.period }],
      };
      if (normalizedCompany) {
        groupByCompany.set(normalizedCompany, newGroup);
      }
      groups.push(newGroup);
    }
  }

  return groups;
}

export const AchievementsSection: React.FC<{
  initialExperiences?: ExperienceItem[];
  initialAwards?: AwardItemData[];
}> = ({ initialExperiences, initialAwards }) => {
  const [experiences, setExperiences] = useState<ExperienceItem[]>(
    initialExperiences && initialExperiences.length > 0 ? initialExperiences : EXPERIENCE_DATA
  );
  const [awards, setAwards] = useState<AwardItemData[]>(
    initialAwards && initialAwards.length > 0 ? initialAwards : DEFAULT_AWARDS
  );
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!initialExperiences || initialExperiences.length === 0) {
      getExperiences().then((data) => {
        if (data && data.length > 0) {
          setExperiences(data);
          notifyLayoutResize();
        }
      });
    }
    if (!initialAwards || initialAwards.length === 0) {
      getAwards().then((data) => {
        if (data && data.length > 0) {
          setAwards(data);
          notifyLayoutResize();
        }
      });
    }
  }, [initialExperiences, initialAwards]);

  const { scrollYProgress: exitProgress } = useScroll({
    target: sectionRef,
    offset: ["end end", "end start"],
  });
  const exitOpacity = useTransform(exitProgress, [0, 0.85], [1, 0.4]);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="relative z-10 w-full min-h-screen border-t border-white/10 bg-black px-6 sm:px-12 md:px-20 lg:px-28 xl:px-36 pt-16 sm:pt-20 md:pt-24 pb-6 sm:pb-8 md:pb-10 overflow-x-clip"
    >
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : exitOpacity,
        }}
        className="w-full"
      >
        <div className="flex w-full flex-col gap-12 lg:flex-row lg:items-start lg:gap-24">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:w-1/2 lg:sticky lg:top-24 shrink-0"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2 sm:mb-3">
              <span>[ 01 // OVERVIEW ]</span>
            </div>

          <h2 className="interactable font-display text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white leading-none">
            Background
          </h2>
          <p className="mt-3 text-sm sm:text-base font-light text-zinc-400 leading-relaxed">
            Where I’ve worked, learned, and built.
          </p>

          <div className="mt-6 sm:mt-8 font-mono text-xs sm:text-sm">
            <a
              href="/Resume_Adithya_Krishnan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="interactable group inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <span>[ Open Curriculum Vitae ]</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        </motion.div>

        <div className="flex flex-col gap-12 sm:gap-14 lg:w-1/2">
          <div className="flex flex-col">
            <motion.h3
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="interactable text-lg sm:text-xl font-normal tracking-tight text-white mb-3 sm:mb-4"
            >
              Experience
            </motion.h3>
            <div className="flex flex-col divide-y divide-white/5 border-t border-white/10">
              {(() => {
                const experienceGroups = groupExperiencesByCompany(experiences);
                return (
                  <>
                    {experienceGroups.map((group, idx) => (
                      <motion.div
                        key={`${group.company}-${idx}`}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.1 }}
                        transition={{
                          duration: 0.5,
                          delay: idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="interactable group flex flex-col gap-0.5 py-4 transition-colors hover:bg-white/[0.03] cursor-default"
                      >
                        <div className="flex flex-col gap-1.5">
                          <span className="text-sm sm:text-[15px] font-normal text-zinc-100 group-hover:text-white transition-colors duration-200">
                            {group.companyUrl ? (
                              <a
                                href={group.companyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="interactable hover:text-white transition-colors underline-offset-4 hover:underline"
                              >
                                {group.company}
                              </a>
                            ) : (
                              group.company
                            )}
                          </span>
                          <div className="flex flex-col gap-2.5 sm:gap-1">
                            {group.roles.map((role, roleIdx) => (
                              <div
                                key={`${role.title}-${role.period}-${roleIdx}`}
                                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4"
                              >
                                <span className="text-[13px] font-normal text-zinc-300 group-hover:text-zinc-100 transition-colors duration-200">
                                  {role.title}
                                </span>
                                <span className="font-mono text-xs sm:text-[13px] text-zinc-400 shrink-0">
                                  {role.period}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.1 }}
                      transition={{
                        duration: 0.5,
                        delay: experienceGroups.length * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="interactable group flex flex-col gap-0.5 py-4 transition-colors hover:bg-white/[0.03] cursor-default"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                        <span className="text-sm sm:text-[15px] font-normal text-zinc-100 group-hover:text-white transition-colors duration-200">
                          Bachelor of Technology (CSE)
                        </span>
                        <span className="font-mono text-xs sm:text-[13px] text-zinc-400 shrink-0">
                          2021 - 2025
                        </span>
                      </div>
                      <span className="font-mono text-xs sm:text-[13px] text-zinc-400">
                        <a
                          href="https://ktu.edu.in/?ref=adithyakrishnan.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="interactable hover:text-white transition-colors underline-offset-4 hover:underline"
                        >
                          APJ Abdul Kalam Technological University
                        </a>
                      </span>
                    </motion.div>
                  </>
                );
              })()}
            </div>
          </div>

          <div className="flex flex-col">
            <motion.h3
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="interactable text-lg sm:text-xl font-normal tracking-tight text-white mb-3 sm:mb-4"
            >
              Skills
            </motion.h3>
            <div className="flex flex-col divide-y divide-white/5 border-t border-white/10">
              {SKILLS_DATA.map((item, idx) => (
                <motion.div
                  key={item.category}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="interactable group flex flex-col gap-1 py-4 transition-colors hover:bg-white/[0.03] cursor-default"
                >
                  <span className="text-sm sm:text-[15px] font-medium text-zinc-100 group-hover:text-white transition-colors duration-200">
                    {item.category}
                  </span>
                  <span className="text-sm text-zinc-300 font-light leading-relaxed">
                    {item.technologies}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <motion.h3
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="interactable text-lg sm:text-xl font-normal tracking-tight text-white mb-3 sm:mb-4"
            >
              Awards
            </motion.h3>
            <div className="flex flex-col divide-y divide-white/5 border-t border-white/10">
              {awards.map((item, idx) => (
                <motion.div
                  key={`${item.title}-${item.date || idx}`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="interactable group flex flex-col gap-0.5 py-4 transition-colors hover:bg-white/[0.03] cursor-default"
                >
                  <span className="text-sm sm:text-[15px] font-normal text-zinc-100 group-hover:text-white transition-colors duration-200">
                    {item.title}
                  </span>
                  <span className="font-mono text-xs sm:text-[13px] text-zinc-400">
                    {item.org}
                    {" · "}
                    {item.date}
                  </span>
                  {item.team && (
                    <span className="text-xs font-mono text-zinc-500 mt-0.5">
                      {item.team}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </motion.div>
    </section>
  );
};
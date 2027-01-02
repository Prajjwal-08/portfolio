'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { skills as fallbackSkills, type Skill } from '@/data/skills';
import { subscribeSkills } from '@/lib/db';
import { Wrench, Sparkles } from 'lucide-react';

const categories = [
  'All',
  'AI & Automation',
  'Frontend',
  'Backend',
  'CMS & E-commerce',
  'Operations & Soft Skills',
  'Tools & Cloud',
] as const;

export default function SkillsSection() {
  const [skillList, setSkillList] = useState<Skill[]>(fallbackSkills);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    return subscribeSkills((data) => setSkillList(data));
  }, []);

  const filteredSkills =
    activeCategory === 'All'
      ? skillList
      : skillList.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 scroll-mt-24">
      {/* Header section with illustration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#1cdce8]">
            <Wrench className="w-3.5 h-3.5" />
            <span>AI, Full Stack &amp; Business Operations</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Skills &amp; <span className="text-[#1cdce8]">Capabilities</span>
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed">
            A balanced blend of <span className="text-[#1cdce8] font-medium">AI &amp; LLM integration</span>,
            full-stack web engineering, e-commerce platforms, and{' '}
            <span className="text-[#bb77ed] font-medium">operations &amp; business support</span>—covering
            everything from prompt workflows and REST APIs to data validation, Excel, and QA.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 pt-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-[#1cdce8] text-black font-semibold shadow-lg shadow-[#1cdce8]/20'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Right Illustration */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 bg-[#1cdce8]/10 rounded-full blur-3xl" />
            <div className="relative w-full h-full animate-float flex items-center justify-center">
              <Image
                src="/learn.png"
                alt="Skills & Learning"
                width={320}
                height={320}
                className="object-contain drop-shadow-[0_10px_25px_rgba(28,220,232,0.2)]"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="group relative p-5 rounded-2xl glow-card flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-105"
          >
            {/* Ambient card glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />

            {/* Icon Container */}
            <div className="relative w-16 h-16 mb-4 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#1cdce8]/50 group-hover:shadow-[0_0_15px_rgba(28,220,232,0.2)] transition-all">
              <Image
                src={skill.icon}
                alt={skill.name}
                width={40}
                height={40}
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Skill Name */}
            <h3 className="text-sm font-semibold text-white group-hover:text-[#1cdce8] transition-colors">
              {skill.name}
            </h3>

            {/* Category Pill */}
            <span className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
              {skill.category}
            </span>
          </div>
        ))}
      </div>

      {/* Highlights summary */}
      <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#1a1b2e] to-[#131420] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="text-xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
            <Sparkles className="w-5 h-5 text-[#bb77ed]" />
            Continuous Learning & Adaptability
          </h3>
          <p className="text-sm text-gray-400">
            Currently advancing practical <span className="text-[#1cdce8]">Generative AI &amp; LLM workflows</span>,
            Next.js, TypeScript, Laravel architectures, and structured business operations &amp; data quality systems.
          </p>
        </div>
      </div>
    </section>
  );
}


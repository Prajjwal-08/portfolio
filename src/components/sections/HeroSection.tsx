'use client';

import { useState } from 'react';
import Typewriter from '@/components/Typewriter';
import { ArrowRight, Sparkles, Layers, Copy, Check, Terminal, FileCode2 } from 'lucide-react';

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const roles = [
    'FULL STACK DEVELOPER',
    'AI & LLM INTEGRATOR',
    'WEB & E-COMMERCE DEV',
    'OPERATIONS & TECH SUPPORT',
  ];

  const codeSnippet = `const prajjwal = {
  name: "Prajjwal Shrimal",
  title: "Full Stack Developer | AI & Operations",
  location: "Jaipur, India",
  experience: "3+ Years",
  skills: {
    ai: ["OpenAI / LLM APIs", "Prompt Engineering", "AI Workflows"],
    frontend: ["Next.js", "React", "TailwindCSS"],
    backend: ["Laravel", "PHP", "Node.js", "REST APIs"],
    operations: ["Data Validation", "QA & Process Support"],
  },
  status: "Open to Full-time & Freelance",
  hireable: true,
};`;

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(codeSnippet).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    }
  };

  return (
    <section id="home" className="relative overflow-hidden scroll-mt-24">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#1cdce8]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#bb77ed]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-6 md:pb-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-gray-300">
              <Sparkles className="w-4 h-4 text-[#1cdce8]" />
              <span>Available for Freelance & Full-time opportunities</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              Hi, I&apos;m{' '}
              <span className="relative whitespace-nowrap">
                Prajjwal Shrim
                <span className="bg-[#00D763] text-black px-2 py-0.5 rounded-md inline-block">
                  al
                </span>
              </span>
            </h1>

            <div className="text-3xl sm:text-5xl font-extrabold h-16 flex items-center">
              <Typewriter words={roles} />
            </div>

            <p className="text-gray-300 text-lg sm:text-xl max-w-2xl leading-relaxed">
              &ldquo;Welcome to my digital space! I build scalable full-stack web platforms,{' '}
              <span className="text-[#1cdce8] font-medium">AI &amp; LLM-powered workflows</span>,
              e-commerce solutions, and reliable{' '}
              <span className="text-[#bb77ed] font-medium">business operations systems</span>{' '}
              that deliver real-world impact.&rdquo;
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a href="#contact" className="btn-neon">
                <span>Hire Me</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#projects"
                className="px-6 py-3 rounded-lg border border-white/20 hover:border-white/50 text-white font-medium hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
              >
                <Layers className="w-4 h-4 text-[#bb77ed]" />
                <span>View Projects</span>
              </a>
            </div>

            {/* Quick highlight cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <p className="text-2xl font-bold text-[#1cdce8]">3+ Years</p>
                <p className="text-xs text-gray-400 mt-0.5">Industry Experience</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <p className="text-2xl font-bold text-[#bb77ed]">AI &amp; LLM</p>
                <p className="text-xs text-gray-400 mt-0.5">Chatbots, Prompts &amp; Workflows</p>
              </div>
              <div className="col-span-2 sm:col-span-1 p-3 rounded-lg bg-white/5 border border-white/5">
                <p className="text-2xl font-bold text-[#00D763]">Full Stack &amp; Ops</p>
                <p className="text-xs text-gray-400 mt-0.5">Web Apps, E-Commerce &amp; QA</p>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Modern macOS Code Terminal Card */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-full max-w-lg">
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#1cdce8]/20 via-[#bb77ed]/20 to-[#00D763]/20 blur-2xl transform rotate-2 scale-95 pointer-events-none" />

              {/* Code Card Container */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#121420] shadow-2xl transition-all duration-300 hover:border-[#1cdce8]/40 hover:shadow-[0_15px_40px_rgba(28,220,232,0.15)] group">
                {/* macOS Window Title Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#f34a62]/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#f59e0b]/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#10b981]/80 inline-block" />
                    <div className="ml-2 flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-[11px] text-gray-300 font-mono">
                      <FileCode2 className="w-3.5 h-3.5 text-[#1cdce8]" />
                      <span>Developer.ts</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white px-2.5 py-1 rounded-lg hover:bg-white/10 transition-colors"
                    title="Copy code snippet"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#00D763]" />
                        <span className="text-[#00D763] text-[11px] font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Code Window Body */}
                <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-gray-300">
                  <div className="flex gap-4">
                    {/* Line Numbers */}
                    <div className="select-none text-gray-600 text-right pr-2 space-y-1 font-mono text-xs">
                      <div>01</div>
                      <div>02</div>
                      <div>03</div>
                      <div>04</div>
                      <div>05</div>
                      <div>06</div>
                      <div>07</div>
                      <div>08</div>
                      <div>09</div>
                      <div>10</div>
                      <div>11</div>
                      <div>12</div>
                      <div>13</div>
                      <div>14</div>
                      <div>15</div>
                    </div>

                    {/* Syntax Highlighted Code */}
                    <div className="space-y-1 min-w-0">
                      <div>
                        <span className="text-[#bb77ed]">const</span>{' '}
                        <span className="text-[#1cdce8]">prajjwal</span>{' '}
                        <span className="text-gray-400">=</span>{' '}
                        <span className="text-gray-300">&#123;</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#1cdce8]">name</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-[#00D763]">&quot;Prajjwal Shrimal&quot;</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#1cdce8]">title</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-[#00D763]">&quot;Full Stack | AI &amp; Ops&quot;</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#1cdce8]">location</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-[#00D763]">&quot;Jaipur, India&quot;</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#1cdce8]">experience</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-[#00D763]">&quot;3+ Years&quot;</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#1cdce8]">skills</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-gray-300">&#123;</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-[#bb77ed]">ai</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-gray-400">[</span>
                        <span className="text-[#00D763]">&quot;LLM APIs&quot;</span>
                        <span className="text-gray-400">,</span>{' '}
                        <span className="text-[#00D763]">&quot;Prompts&quot;</span>
                        <span className="text-gray-400">,</span>{' '}
                        <span className="text-[#00D763]">&quot;Workflows&quot;</span>
                        <span className="text-gray-400">],</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-[#bb77ed]">frontend</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-gray-400">[</span>
                        <span className="text-[#00D763]">&quot;Next.js&quot;</span>
                        <span className="text-gray-400">,</span>{' '}
                        <span className="text-[#00D763]">&quot;React&quot;</span>
                        <span className="text-gray-400">,</span>{' '}
                        <span className="text-[#00D763]">&quot;Tailwind&quot;</span>
                        <span className="text-gray-400">],</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-[#bb77ed]">backend</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-gray-400">[</span>
                        <span className="text-[#00D763]">&quot;Laravel&quot;</span>
                        <span className="text-gray-400">,</span>{' '}
                        <span className="text-[#00D763]">&quot;PHP&quot;</span>
                        <span className="text-gray-400">,</span>{' '}
                        <span className="text-[#00D763]">&quot;Node.js&quot;</span>
                        <span className="text-gray-400">],</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-[#bb77ed]">ops</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-gray-400">[</span>
                        <span className="text-[#00D763]">&quot;Data QA&quot;</span>
                        <span className="text-gray-400">,</span>{' '}
                        <span className="text-[#00D763]">&quot;Process Support&quot;</span>
                        <span className="text-gray-400">],</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-gray-300">&#125;</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#1cdce8]">status</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-[#00D763]">&quot;Open to Opportunities&quot;</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#1cdce8]">hireable</span>
                        <span className="text-gray-400">:</span>{' '}
                        <span className="text-[#bb77ed]">true</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div>
                        <span className="text-gray-300">&#125;</span>
                        <span className="text-gray-400">;</span>
                      </div>
                      <div className="pt-1 text-gray-500 italic">
                        &#47;&#47; Ready to build modern, scalable solutions
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Bar Footer */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.02] border-t border-white/5 text-[11px] font-mono text-gray-400">
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center gap-1.5 text-gray-300">
                      <Terminal className="w-3.5 h-3.5 text-[#1cdce8]" />
                      <span>TypeScript</span>
                    </span>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-400">UTF-8</span>
                  </div>

                  <div className="flex items-center gap-2 text-emerald-400 font-medium">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-[11px]">Ready to build</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

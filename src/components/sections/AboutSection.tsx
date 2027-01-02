'use client';

import { useEffect, useState } from 'react';
import { education as fallbackEducation, experience as fallbackExperience, type TimelineItem } from '@/data/experience';
import { subscribeTimeline } from '@/lib/db';
import { Download, GraduationCap, Briefcase, Calendar, ArrowRight, UserCheck, Cpu, Code2, ClipboardCheck } from 'lucide-react';

export default function AboutSection() {
  const [experience, setExperience] = useState<TimelineItem[]>(fallbackExperience);
  const [education, setEducation] = useState<TimelineItem[]>(fallbackEducation);

  useEffect(() => {
    return subscribeTimeline((data) => {
      setExperience(data.experience);
      setEducation(data.education);
    });
  }, []);
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 scroll-mt-24">
      {/* Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-12 md:mb-14">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#1cdce8]">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Get to know me</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            About <span className="bg-gradient-to-r from-[#1cdce8] via-[#bb77ed] to-[#f34a62] bg-clip-text text-transparent">Prajjwal Shrimal</span>
          </h2>

          <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed">
            <p>
              I&apos;m Prajjwal Shrimal, a versatile Full Stack Developer and Business Operations
              Professional with <span className="text-white font-semibold">3+ years of combined experience</span> building
              scalable web applications, e-commerce platforms, and custom business solutions using
              PHP, Laravel, Next.js, React, MySQL, WordPress, and Shopify.
            </p>
            <p>
              I specialize in integrating <span className="text-[#1cdce8] font-semibold">AI &amp; LLM capabilities</span>{' '}
              into real-world applications—from OpenAI/LLM API integrations and prompt engineering
              to intelligent technical chatbots and automated AI document summarization workflows.
            </p>
            <p>
              Beyond engineering, I bring strong <span className="text-[#bb77ed] font-semibold">operations &amp; business support</span>{' '}
              discipline: data management and validation, quality assurance checks, issue investigation,
              digital documentation, and cross-functional coordination to keep both technical and non-technical
              teams moving smoothly.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <a
              href="/cv-Prajjwal-Shrimal.pdf"
              download
              className="btn-neon"
            >
              <Download className="w-5 h-5" />
              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-white/20 hover:border-white/50 text-white font-medium hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4 text-[#1cdce8]" />
            </a>
          </div>
        </div>

        {/* Quick Info Card */}
        <div className="lg:col-span-4 p-6 rounded-2xl glow-card space-y-4">
          <h3 className="text-xl font-bold text-white border-b border-white/10 pb-3">Quick Profile</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Location:</span>
              <span className="text-white font-medium">Jaipur, Rajasthan, India</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Experience:</span>
              <span className="text-white font-medium">3+ Years</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Education:</span>
              <span className="text-white font-medium">MCA (Manipal Univ. Jaipur)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Target Roles:</span>
              <span className="text-[#1cdce8] font-medium text-right">Full Stack • AI • Operations</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-gray-400">Languages:</span>
              <span className="text-white font-medium">English, Hindi</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-gray-400">Availability:</span>
              <span className="text-[#00D763] font-medium">Full-time &amp; Freelance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Role Versatility / What I Bring to Every Team */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 md:mb-14">
        <div className="p-6 rounded-2xl glow-card space-y-3">
          <div className="w-11 h-11 rounded-xl bg-[#1cdce8]/10 border border-[#1cdce8]/20 flex items-center justify-center text-[#1cdce8]">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">AI &amp; LLM Integration</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Designing prompt workflows, integrating OpenAI / LLM APIs, and building practical AI
            solutions like technical chatbots and automated PDF/document summarization pipelines.
          </p>
        </div>

        <div className="p-6 rounded-2xl glow-card space-y-3">
          <div className="w-11 h-11 rounded-xl bg-[#bb77ed]/10 border border-[#bb77ed]/20 flex items-center justify-center text-[#bb77ed]">
            <Code2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Full Stack &amp; E-Commerce</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            End-to-end engineering with Laravel, PHP, Next.js, React, Node.js, MySQL, WordPress, and
            Shopify—covering REST APIs, Eloquent ORM, Queues &amp; Jobs, and responsive UI.
          </p>
        </div>

        <div className="p-6 rounded-2xl glow-card space-y-3">
          <div className="w-11 h-11 rounded-xl bg-[#00D763]/10 border border-[#00D763]/20 flex items-center justify-center text-[#00D763]">
            <ClipboardCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Operations &amp; Business Support</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Reliable execution in data validation, quality checks, issue investigation, digital
            documentation, Excel reporting, and structured process coordination for business teams.
          </p>
        </div>
      </div>

      {/* Experience & Education Timelines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Experience Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#1cdce8]/10 text-[#1cdce8] border border-[#1cdce8]/20">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Work Experience</h3>
          </div>

          <div className="space-y-6 relative pl-6 border-l-2 border-white/10">
            {experience.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#1cdce8] ring-4 ring-[#131420] transition-transform group-hover:scale-125" />

                <div className="p-5 rounded-xl glow-card space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <span className="inline-flex items-center gap-1 text-xs text-[#1cdce8] bg-[#1cdce8]/10 px-2.5 py-1 rounded-full border border-[#1cdce8]/20">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#bb77ed]">{item.organization}</p>
                  <p className="text-sm text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#bb77ed]/10 text-[#bb77ed] border border-[#bb77ed]/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Education & Qualifications</h3>
          </div>

          <div className="space-y-6 relative pl-6 border-l-2 border-white/10">
            {education.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#bb77ed] ring-4 ring-[#131420] transition-transform group-hover:scale-125" />

                <div className="p-5 rounded-xl glow-card space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <span className="inline-flex items-center gap-1 text-xs text-[#bb77ed] bg-[#bb77ed]/10 px-2.5 py-1 rounded-full border border-[#bb77ed]/20">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-300">{item.organization}</p>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


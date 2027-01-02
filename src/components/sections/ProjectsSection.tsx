'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { projects as fallbackProjects, type Project } from '@/data/projects';
import { subscribeProjects } from '@/lib/db';
import { ExternalLink, Github, FolderGit2, Search, Eye, X, Users, Briefcase, CheckCircle2, Sparkles } from 'lucide-react';

export default function ProjectsSection() {
  const [projectList, setProjectList] = useState<Project[]>(fallbackProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    return subscribeProjects((data) => setProjectList(data));
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  // Collect all unique tags
  const allTags = ['All', ...Array.from(new Set(projectList.flatMap((p) => p.tags)))];

  const filteredProjects = projectList.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'All' || project.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 scroll-mt-24">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#1cdce8]">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Featured Work & Creations</span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          Featured <span className="bg-gradient-to-r from-[#1cdce8] via-[#bb77ed] to-[#f34a62] bg-clip-text text-transparent">Projects</span>
        </h2>

        <p className="text-gray-300 text-base sm:text-lg">
          A showcase of <span className="text-[#1cdce8] font-medium">AI &amp; LLM applications</span>,
          full-stack web platforms, e-commerce solutions, and structured digital workflows built for
          real-world business impact.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="mb-8 flex flex-col lg:flex-row items-center justify-center gap-3">
        <div className="relative w-full sm:w-80 shrink-0">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#1cdce8] transition-colors"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {allTags.slice(0, 6).map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedTag === tag
                  ? 'bg-[#1cdce8] text-black font-semibold'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group rounded-2xl glow-card overflow-hidden flex flex-col justify-between transition-all duration-300 cursor-pointer"
          >
            <div>
              {/* Project Image */}
              <div className="relative w-full h-52 bg-[#0e0f18] overflow-hidden border-b border-white/5">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-white group-hover:text-[#1cdce8] transition-colors">
                  {project.title}
                </h3>

                {(project.role || project.involvement) && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.involvement && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#bb77ed]/10 text-[#bb77ed] border border-[#bb77ed]/25">
                        <Users className="w-3 h-3" />
                        {project.involvement}
                      </span>
                    )}
                    {project.role && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#1cdce8]/10 text-[#1cdce8] border border-[#1cdce8]/25">
                        <Briefcase className="w-3 h-3" />
                        {project.role}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-gray-300 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-xs bg-white/5 text-gray-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="p-6 pt-0 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(project);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white font-medium text-xs transition-all duration-300 border border-white/10 hover:border-[#1cdce8]/40"
              >
                <Eye className="w-4 h-4 text-[#1cdce8]" />
                <span>View Details</span>
              </button>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1cdce8]/10 hover:bg-[#1cdce8] text-[#1cdce8] hover:text-black font-medium text-xs transition-all duration-300 border border-[#1cdce8]/30"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit Project</span>
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white font-medium text-xs transition-all duration-300 border border-white/10"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No projects found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTag('All');
            }}
            className="mt-4 px-4 py-2 text-sm text-[#1cdce8] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#151624] border border-white/15 shadow-2xl shadow-black/70"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="sticky top-4 float-right mr-4 mt-4 z-10 p-2 rounded-xl bg-[#0e0f18]/90 hover:bg-white/15 text-gray-300 hover:text-white border border-white/15 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full h-56 sm:h-64 bg-[#0e0f18] border-b border-white/10">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain p-6"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-3">
                <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>

                {(selectedProject.involvement || selectedProject.role) && (
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.involvement && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-[#bb77ed]/10 text-[#bb77ed] border border-[#bb77ed]/25">
                        <Users className="w-3.5 h-3.5" />
                        {selectedProject.involvement}
                      </span>
                    )}
                    {selectedProject.role && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-[#1cdce8]/10 text-[#1cdce8] border border-[#1cdce8]/25">
                        <Briefcase className="w-3.5 h-3.5" />
                        {selectedProject.role}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed whitespace-pre-line">
                  {selectedProject.details || selectedProject.description}
                </p>
              </div>

              {selectedProject.responsibilities && selectedProject.responsibilities.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    My Role &amp; Contributions
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-[#1cdce8] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Key Highlights &amp; Context
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <Sparkles className="w-4 h-4 text-[#bb77ed] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Technologies &amp; Focus Areas
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs bg-white/5 text-gray-200 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3 border-t border-white/10">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1cdce8]/10 hover:bg-[#1cdce8] text-[#1cdce8] hover:text-black font-medium text-xs transition-all duration-300 border border-[#1cdce8]/30"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit Project</span>
                  </a>
                )}

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white font-medium text-xs transition-all duration-300 border border-white/10"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="ml-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white font-medium text-xs transition-colors border border-white/10"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


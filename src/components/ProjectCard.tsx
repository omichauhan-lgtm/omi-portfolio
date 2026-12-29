import React from 'react'
import { Github, ExternalLink } from 'lucide-react'
import { Project } from '../data/projects'

interface ProjectCardProps {
    project: Project
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] hover:border-emerald-500/35 transition-all duration-300">
            {/* Thumbnail */}
            <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.06] bg-zinc-900">
                <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 group-hover:scale-[1.03] group-hover:opacity-100 transition-all duration-500"
                />
                {project.highlight && (
                    <span className="absolute top-3 left-3 rounded-md border border-emerald-400/30 bg-[#09090b]/85 px-2.5 py-1 text-[11px] font-mono font-medium text-emerald-300 backdrop-blur-md">
                        {project.highlight}
                    </span>
                )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5">
                <div className="mb-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-emerald-300 transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-xs font-mono text-zinc-500 mt-0.5">
                        {project.subtitle}
                    </p>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                    {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {project.tech.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-zinc-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-4 pt-3 border-t border-white/[0.06]">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                    >
                        <Github size={14} />
                        Source Code
                    </a>
                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                            <ExternalLink size={14} />
                            Live Demo
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

export default ProjectCard

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ProjectCard from './ProjectCard'
import { projects, ProjectCategory } from '../data/projects'
import { profile } from '../data/profile'

const categories: ProjectCategory[] = ['All', 'AI & Agents', 'Backend & Quant', 'Full-Stack & Data']

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')

    const filtered =
        activeCategory === 'All'
            ? projects
            : projects.filter((p) => p.category === activeCategory)

    return (
        <section id="projects" className="py-16 border-t border-white/[0.06]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                        01 / Selected Engineering Work
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        Featured Projects
                    </h2>
                </div>

                <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
                >
                    All 23+ Repositories
                    <ArrowUpRight size={14} />
                </a>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => {
                    const isActive = activeCategory === cat
                    return (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                                isActive
                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                                    : 'bg-white/[0.03] text-zinc-400 border border-white/[0.07] hover:text-white hover:border-white/15'
                            }`}
                        >
                            {cat}
                        </button>
                    )
                })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05, duration: 0.35 }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Projects

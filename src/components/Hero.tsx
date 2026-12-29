import { motion } from 'framer-motion'
import { ArrowUpRight, FileText, Github, Mail } from 'lucide-react'
import { profile } from '../data/profile'

const Hero = () => {
    return (
        <section id="top" className="pt-10 pb-20 sm:pt-16 sm:pb-24">
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10"
            >
                <div className="max-w-2xl">
                    {/* Availability Pill */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1 text-xs font-medium text-emerald-300 mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                        </span>
                        {profile.availability}
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                        {profile.name}
                    </h1>

                    <p className="mt-3 text-lg sm:text-xl font-medium text-emerald-400 font-mono">
                        {profile.headline}
                    </p>

                    <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">
                        {profile.subheadline}
                    </p>

                    {/* Primary CTAs */}
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            href={`${import.meta.env.BASE_URL}resume.pdf`}
                            download="Omii_Chauhan_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
                        >
                            <FileText size={16} />
                            Download Resume
                        </a>
                        <a
                            href={profile.contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.08] hover:border-white/20 transition-all"
                        >
                            <Github size={16} />
                            GitHub
                            <ArrowUpRight size={14} className="text-zinc-500" />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-2.5 text-sm font-medium text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                        >
                            <Mail size={16} />
                            Get in Touch
                        </a>
                    </div>
                </div>

                {/* Profile Portrait */}
                <div className="shrink-0">
                    <div className="relative h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44">
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-emerald-500/30 via-white/10 to-cyan-500/20 blur-md opacity-70" />
                        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-zinc-900">
                            <img
                                src={`${import.meta.env.BASE_URL}profile.jpg`}
                                alt="Omii Chauhan"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Engineering Proof Strip */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.45 }}
                className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3"
            >
                {profile.highlights.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all"
                    >
                        <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                            {item.label}
                        </p>
                        <p className="mt-1 text-sm font-medium text-zinc-200">
                            {item.value}
                        </p>
                    </div>
                ))}
            </motion.div>
        </section>
    )
}

export default Hero

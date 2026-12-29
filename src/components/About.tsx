import { motion } from 'framer-motion'
import { Award, Briefcase, GraduationCap, Layers } from 'lucide-react'
import { profile } from '../data/profile'

const About = () => {
    return (
        <div className="space-y-20">
            {/* Experience Section */}
            <section id="experience" className="py-16 border-t border-white/[0.06]">
                <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                    02 / Career & Open Source
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-10">
                    Experience
                </h2>

                <div className="space-y-6">
                    {profile.experience.map((exp, index) => (
                        <motion.div
                            key={`${exp.company}-${index}`}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.35 }}
                            className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 hover:border-white/[0.14] transition-colors"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <h3 className="text-lg font-semibold text-white">
                                            {exp.role}
                                        </h3>
                                        {exp.badge && (
                                            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-mono text-emerald-300">
                                                {exp.badge}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm font-medium text-emerald-400 mt-0.5">
                                        {exp.company} · <span className="text-zinc-500 font-normal">{exp.location}</span>
                                    </p>
                                </div>
                                <span className="text-xs font-mono text-zinc-400 shrink-0">
                                    {exp.period}
                                </span>
                            </div>

                            <ul className="space-y-2.5 text-sm text-zinc-400 leading-relaxed">
                                {exp.details.map((detail, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/70" />
                                        <span>{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Skills, Education & Credentials */}
            <section id="skills" className="py-16 border-t border-white/[0.06]">
                <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                    03 / Capabilities & Background
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-10">
                    Technical Stack & Education
                </h2>

                {/* Categorized Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
                    {profile.skillGroups.map((group) => (
                        <div
                            key={group.category}
                            className="rounded-2xl border border-white/[0.07] bg-[#111114] p-5"
                        >
                            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3.5">
                                <Layers size={14} className="text-emerald-400" />
                                {group.category}
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-mono text-zinc-200"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Education, Leadership & Certifications */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6">
                        <div className="flex items-center gap-2 text-sm font-semibold text-white mb-5">
                            <GraduationCap size={17} className="text-emerald-400" />
                            Education
                        </div>
                        <div className="space-y-5">
                            {profile.education.map((edu) => (
                                <div key={edu.institution} className="border-l-2 border-white/10 pl-4">
                                    <h4 className="text-sm font-semibold text-white">{edu.institution}</h4>
                                    <p className="text-sm text-zinc-400 mt-0.5">{edu.degree}</p>
                                    <p className="text-xs font-mono text-zinc-500 mt-1">
                                        {edu.year} · {edu.details}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6">
                            <div className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
                                <Briefcase size={17} className="text-emerald-400" />
                                Leadership
                            </div>
                            {profile.leadership.map((lead) => (
                                <div key={lead.role}>
                                    <h4 className="text-sm font-semibold text-white">{lead.role}</h4>
                                    <p className="text-xs font-mono text-emerald-400 mt-0.5">{lead.org}</p>
                                    <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{lead.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6">
                            <div className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
                                <Award size={17} className="text-emerald-400" />
                                Certifications
                            </div>
                            <ul className="space-y-2.5">
                                {profile.certifications.map((cert) => (
                                    <li
                                        key={cert.name}
                                        className="flex items-center justify-between text-sm border-b border-white/[0.05] pb-2 last:border-0 last:pb-0"
                                    >
                                        <span className="text-zinc-200 font-medium">{cert.name}</span>
                                        <span className="text-xs font-mono text-zinc-500">
                                            {cert.issuer} · {cert.date}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About

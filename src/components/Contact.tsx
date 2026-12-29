import { useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

const Contact = () => {
    const [copied, setCopied] = useState(false)

    const copyEmail = () => {
        navigator.clipboard.writeText(profile.contact.email)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <section id="contact" className="pt-16 pb-10 border-t border-white/[0.06]">
            <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#131318] to-[#0c0c0f] p-8 sm:p-12 text-center">
                <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
                    04 / Get In Touch
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                    Let&apos;s build something reliable.
                </h2>
                <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Open to Software Engineering, Backend, and AI/ML Engineering roles (internships &amp; remote contracts). Feel free to reach out directly.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href={`mailto:${profile.contact.email}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
                    >
                        <Mail size={16} />
                        Email Me
                    </a>

                    <button
                        onClick={copyEmail}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-mono text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                    >
                        {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                        {copied ? 'Copied!' : profile.contact.email}
                    </button>

                    <a
                        href={profile.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                        aria-label="GitHub"
                    >
                        <Github size={18} />
                    </a>
                    <a
                        href={profile.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={18} />
                    </a>
                </div>
            </div>

            <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-zinc-600">
                <span>© {new Date().getFullYear()} Omii Chauhan</span>
                <span>{profile.contact.location}</span>
            </footer>
        </section>
    )
}

export default Contact

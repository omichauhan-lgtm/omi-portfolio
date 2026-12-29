import { FileText, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'

const Navbar = () => {
    const navLinks = [
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Skills', href: '#skills' },
        { label: 'Contact', href: '#contact' },
    ]

    return (
        <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
                <a
                    href="#top"
                    className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white hover:text-emerald-400 transition-colors"
                >
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                    <span>omii.dev</span>
                </a>

                <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
                    {navLinks.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="hover:text-white transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2.5">
                    <a
                        href={profile.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
                    >
                        <Github size={17} />
                    </a>
                    <a
                        href={profile.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
                    >
                        <Linkedin size={17} />
                    </a>
                    <a
                        href={`${import.meta.env.BASE_URL}resume.pdf`}
                        download="Omii_Chauhan_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400/50 transition-all"
                    >
                        <FileText size={14} />
                        <span>Resume</span>
                    </a>
                </div>
            </div>
        </header>
    )
}

export default Navbar

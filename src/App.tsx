import Layout from './components/Layout'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'

function App() {
    return (
        <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
            {/* Subtle Ambient Engineering Backdrop */}
            <div className="pointer-events-none fixed inset-0 z-0 bg-grid-subtle" />
            <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(16,185,129,0.14),transparent_70%)]" />

            <Navbar />
            <Layout>
                <Hero />
                <Projects />
                <About />
                <Contact />
            </Layout>
        </div>
    )
}

export default App

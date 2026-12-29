import React from 'react'

interface LayoutProps {
    children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <main className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 pt-24 pb-20">
            {children}
        </main>
    )
}

export default Layout

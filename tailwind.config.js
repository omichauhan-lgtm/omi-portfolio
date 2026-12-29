/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                surface: {
                    950: '#09090b',
                    900: '#111114',
                    850: '#16161a',
                    800: '#1c1c21',
                },
                accent: {
                    DEFAULT: '#10b981',
                    soft: '#34d399',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            }
        },
    },
    plugins: [],
}

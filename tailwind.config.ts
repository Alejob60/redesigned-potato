import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { 
        "2xl": "1400px" 
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "#09090b", // Zinc-950
        foreground: "#ffffff",
        primary: {
          DEFAULT: "#06b6d4", // Cyan-500
          foreground: "#000000",
        },
        destructive: {
          DEFAULT: "#f43f5e", // Rose-500 (Alertas)
          foreground: "#ffffff",
        },
        success: {
          DEFAULT: "#10b981", // Emerald-500 (NVIDIA)
          foreground: "#ffffff",
        },
        // Paleta de colores Orbital Prime (Cyberpunk)
        orbital: {
          black: '#030303',
          dark: '#0f172a',
          medium: '#1e293b',
          light: '#334155',
          cyan: '#0ea5e9',
          blue: '#0284c7',
          red: '#ef4444',
          yellow: '#f59e0b',
          orange: '#f97316',
          purple: '#8b5cf6',
          green: '#10b981'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-critical': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
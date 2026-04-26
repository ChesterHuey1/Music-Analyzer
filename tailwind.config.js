/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F3F1EE',
        surface: '#FFFFFF',
        border: '#E4DFD9',
        'border-strong': '#CAC3BA',
        ink: '#18150F',
        'ink-2': '#46403A',
        'ink-3': '#78706A',
        'ink-4': '#ABA39A',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        bobble: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        bobble: 'bobble 3.5s ease-in-out infinite',
        blink: 'blink 2s ease-in-out infinite',
        fadeUp: 'fadeUp 0.4s cubic-bezier(0.16,1,0.3,1)',
        slideIn: 'slideIn 0.4s cubic-bezier(0.16,1,0.3,1)',
      },
    },
  },
  plugins: [],
};

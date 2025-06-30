const { fontFamily } = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-nunito-sans)', ...fontFamily.sans],
        serif: ['var(--font-lora)', ...fontFamily.serif],
      },
      colors: {
        // Paleta "Café Aconchegante"
        'latte': '#f4e8d8',        // Fundo principal, como a espuma do latte
        'coffee': '#6f4e37',       // Texto principal, cor de café forte
        'caramel': '#c68642',      // Destaques, botões primários
        'milk': '#fdfdfd',         // Fundo dos cards, branco suave
        'mint': '#a3bda3',         // Cor de acento, para sucesso ou toques de planta
        'rose': '#d9a8a4',         // Cor de alerta ou ênfase suave
        'shadow-light': 'rgba(111, 78, 55, 0.1)', // Sombra muito suave
        'shadow-dark': 'rgba(111, 78, 55, 0.2)',  // Sombra um pouco mais forte
      },
      backgroundImage: {
        // Textura sutil de papel/linho para o fundo
        'paper-texture': "url('/paper-texture.png')",
        // Gradiente para o efeito de brilho iridescente
        'iridescent-sheen': 'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.7) 45%, rgba(255,255,255,0.7) 55%, transparent 80%)',
      },
      boxShadow: {
        'subtle': '0 2px 8px var(--shadow-light)',
        'medium': '0 4px 12px var(--shadow-dark)',
      },
      keyframes: {
        'sheen': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      animation: {
        'sheen': 'sheen 2.5s infinite',
      }
    },
  },
  plugins: [],
};

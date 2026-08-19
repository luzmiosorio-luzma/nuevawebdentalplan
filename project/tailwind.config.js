/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: {
          50: '#FBF8F3',
          100: '#F6F1EA',
          200: '#EFE8DD',
          300: '#E5DCCD',
          400: '#D8CBBE',
          500: '#C9B9A8',
        },
        espresso: {
          700: '#3A2C20',
          800: '#2D2218',
          900: '#221A14',
          950: '#17110C',
        },
        coffee: {
          300: '#8C7361',
          400: '#6B5644',
          500: '#4A3829',
          600: '#3A2C20',
        },
        taupe: {
          200: '#D8CBBE',
          300: '#C9B9A8',
          400: '#B8A595',
          500: '#A8968A',
          600: '#8C7B6E',
        },
        mist: {
          200: '#D2DAE0',
          300: '#BCC9D2',
          400: '#A8B8C4',
          500: '#94A6B3',
          600: '#7B8E9C',
        },
        roasted: {
          400: '#A4724A',
          500: '#8B5E34',
          600: '#744A2C',
          700: '#5E3B22',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(3.5rem, 9vw, 8.75rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-xl': ['clamp(2.75rem, 6.5vw, 6rem)', { lineHeight: '1.0', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3.5vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
      },
      maxWidth: {
        editorial: '88rem',
      },
    },
  },
  plugins: [],
};

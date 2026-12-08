import daisyui from 'daisyui'

export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          base: '#2B2B2B',
          surface: '#404040',
          muted: '#5A5A5A',
          hover: '#7D7D7D',
          text: '#E0E0E0'
        }
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        // Matches the dark colors in main.css: near-black page, lavender accent.
        portfolio: {
          primary: '#C4B5FD',
          'primary-content': '#1C1C1C',
          secondary: '#262626',
          'secondary-content': '#E6E6E6',
          accent: '#C4B5FD',
          'accent-content': '#1C1C1C',
          neutral: '#1C1C1C',
          'neutral-content': '#E6E6E6',
          'base-100': '#1C1C1C',
          'base-200': '#262626',
          'base-300': '#363636',
          'base-content': '#E6E6E6'
        }
      },
      {
        // Light theme for the sun/moon button (ThemeToggle.vue).
        'portfolio-light': {
          primary: '#6D28D9',
          'primary-content': '#FFFFFF',
          secondary: '#FFFFFF',
          'secondary-content': '#2B2B2B',
          accent: '#6D28D9',
          'accent-content': '#FFFFFF',
          neutral: '#E0E0E0',
          'neutral-content': '#2B2B2B',
          'base-100': '#FFFFFF',
          'base-200': '#F0F0F0',
          'base-300': '#DCDCDC',
          'base-content': '#2B2B2B'
        }
      }
    ],
    darkTheme: 'portfolio'
  }
}

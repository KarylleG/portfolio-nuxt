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
        portfolio: {
          primary: '#7D7D7D',
          'primary-content': '#E0E0E0',
          secondary: '#404040',
          'secondary-content': '#E0E0E0',
          accent: '#E0E0E0',
          'accent-content': '#2B2B2B',
          neutral: '#2B2B2B',
          'neutral-content': '#E0E0E0',
          'base-100': '#2B2B2B',
          'base-200': '#404040',
          'base-300': '#5A5A5A',
          'base-content': '#E0E0E0'
        }
      },
      {
        // Light theme for the sun/moon button (ThemeToggle.vue).
        'portfolio-light': {
          primary: '#5A5A5A',
          'primary-content': '#FFFFFF',
          secondary: '#FFFFFF',
          'secondary-content': '#2B2B2B',
          accent: '#2B2B2B',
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

module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0b1326',
        surface: '#0b1326',
        primary: '#afecff',
        'primary-container': '#00d9ff',
        'on-primary-container': '#005b6c',
        secondary: '#d2bbff',
        tertiary: '#6ffcbe',
        error: '#ffb4ab',
        'on-surface': '#dae2fd',
        'on-surface-variant': '#bbc9ce',
        'surface-container': '#171f33',
        'surface-container-low': '#131b2e',
        'surface-container-lowest': '#060e20',
        accent: '#2563EB',
      },
      spacing: {
        'margin-desktop': '48px',
        'margin-mobile': '16px',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

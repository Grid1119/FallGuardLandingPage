module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1071b8',
        'primary-2': '#2fa4e6',
        dark: '#0b4f7a',
        muted: '#6e7e88'
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        'card-lg': '0 24px 50px rgba(12,36,66,0.08)'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')],
};
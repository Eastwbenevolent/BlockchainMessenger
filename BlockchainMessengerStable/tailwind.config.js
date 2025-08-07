/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3182F6',
        background: '#FFFFFF',
        surface: '#F8F9FA',
        text: '#1F2937',
        textSecondary: '#6B7280',
        border: '#E5E7EB',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444'
      },
      fontFamily: {
        sans: ['Pretendard', 'SF Pro Display', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px'
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        paper: { 50:'#fefdfb', 100:'#faf7f2', 200:'#f3ede4', 300:'#e8dfd2', 400:'#d4c9b8', 500:'#b5a898', 600:'#8c8074', 700:'#635952', 800:'#3e3731', 900:'#231f1b' },
        sage: { 50:'#f2f6f3', 100:'#dce6de', 200:'#b9cebe', 300:'#90b096', 400:'#6d9475', 500:'#4e7a56', 600:'#3b5e42', 700:'#2a4430', 800:'#1c2e20', 900:'#101b13' },
        terra: { 50:'#fdf5f2', 100:'#f9e4db', 200:'#f2c7b5', 300:'#e8a48a', 400:'#d9826a', 500:'#c06048', 600:'#964a38', 700:'#6e3628', 800:'#48231a', 900:'#2e160f' },
        lavender: { 50:'#f6f4fb', 100:'#e8e3f5', 200:'#d1c7ea', 300:'#b5a5da', 400:'#9a85c8', 500:'#7e66b0', 600:'#624f8b', 700:'#483a66', 800:'#302644', 900:'#1c1628' },
        gold: { 50:'#fdf9ef', 100:'#f9edc8', 200:'#f3db8e', 300:'#e9c44e', 400:'#d4a82a', 500:'#b18b15', 600:'#876a0f', 700:'#604b0a', 800:'#3d3006', 900:'#241c03' },
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        DEFAULT: '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
        'full': '9999px',
      },
    },
  },
  plugins: [],
}

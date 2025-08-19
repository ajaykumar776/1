/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js,jsx}"],
    theme: {
      extend: {
        animation: {
          "toast-in": "slideDown 0.3s ease-out, fadeIn 0.3s ease-out",
          "toast-out": "slideUp 0.3s ease-in, fadeOut 0.3s ease-in",
        },
        keyframes: {
          slideDown: {
            "0%": { transform: "translateY(-100%)" },
            "100%": { transform: "translateY(0)" },
          },
          slideUp: {
            "0%": { transform: "translateY(0)" },
            "100%": { transform: "translateY(-100%)" },
          },
          fadeIn: {
            "0%": { opacity: "0" },
            "100%": { opacity: "1" },
          },
          fadeOut: {
            "0%": { opacity: "1" },
            "100%": { opacity: "0" },
          },
        },
      },
    },
    plugins: [function ({ addUtilities }) {
      addUtilities({
        '.scrollbar-hide': {
          /* Firefox */
          'scrollbar-width': 'none',
          /* Chrome, Safari, Edge */
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
      });
    },],
  }
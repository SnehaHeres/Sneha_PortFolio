/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
    "./index.html",
    "./script.js",
],
    theme: {
    extend: {
        colors: {
        'gray-950': '#0a0a0d', // Even darker gray for backgrounds
        'teal-400': '#2dd4bf', // Teal for accents
        'teal-600': '#0d9488', // Darker teal for buttons/highlights
        'indigo-950': '#1a1a2e', // Deep indigo for gradients
        },
        fontFamily: {
        inter: ['Inter', 'sans-serif'], // Define custom font
        },
    },
    },
    plugins: [],
}
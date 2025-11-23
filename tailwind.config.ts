/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode:'class',
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./alignui/**/*.{js,ts,jsx,tsx}", // 👈 VERY IMPORTANT
    ],
    theme: {
        extend: {
            fontFamily: {
                outfit: ["Outfit", "sans-serif"],
            },
            colors: {
                primary: "#0053FF",
            },
        },
    },
    plugins: [],
};
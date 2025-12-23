/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#2563eb",
                background: "#ffffff",
                foreground: "#0f172a",
                border: "#e5e7eb",
                card: "#ffffff",
            },
        },
    },
    plugins: [],
};

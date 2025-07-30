/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#1E293B', // Update with PocketBase's primary color
        secondary: '#64748B', // Update with PocketBase's secondary color
        accent: '#3B82F6', // Accent color for buttons and links
        background: '#F1F5F9', // Background color
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'], // Use similar fonts to PocketBase
      },
      borderRadius: {
        lg: '12px', // Rounded corners for buttons and cards
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true, // Enable preflight for better Tailwind support
  },
  important: true, // Make Tailwind classes important to override Ant Design
};

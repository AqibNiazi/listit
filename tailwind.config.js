/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      screens: {
        xs: "480px",
        sm: "640px", // Small devices (landscape phones, 576px and up)
        md: "768px", // Medium devices (tablets, 768px and up)
        lg: "1024px", // Large devices (desktops, 1024px and up)
        xl: "1280px", // Extra large devices (large desktops, 1280px and up)
      },
      boxShadow: {
        cards: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
      },
      fontFamily: {
        Montserrat: ["Montserrat", "sans-serif"],
        Tajawal: ["Tajawal", "sans-serif"],
      },
      fontSize: {
        mobileTextSize: "14px",
      },
      backgroundColor: {
        primary: "#A2B615", // Base color
        lightGray: "#EAEBEC",

        darker: "#0099CC", // Darker shade
        darkest: "#006699", // Darkest shade
        light: "#33CCFF", // Lighter shade
        lightest: "#66CCFF", // Lightest shade
      },
      borderRadius: {
        base: "4px", // Default border radius
      },
      borderColor: {
        primary: "#A2B615", // Base color
        secondary: "#231F20", //black
        tertiary: "#626465", //gray
        lightGray: "#eef0f1",
      },
      colors: {
        primary: "#A2B615", // yellowish type color
        secondary: "#2b2d2e", // blackish type color
        tertiary: "#626465", // grayish type color
        lightPrimary: "var(--opacity-20, rgba(162, 182, 21, 0.20))",
        lightGreyColor: "var(--opacity-20, rgba(238, 240, 241))",
        lightGray: "#EAEBEC",
        danger: "#D11515",
        rgbgray: "rgb(70, 76, 85)",
        primaryLight: "#C7DA3D26",
      },
      plugins: [],
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};

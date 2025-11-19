import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "login-background": "url('/backgrounds/login-images.png')",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      boxShadow: {
        underline: "0px -2px 0px 0px #7240FD inset",
        "3xl": "0px 3.69px 55.28px 0px rgba(0, 0, 0, 0.3)",
        "quiz-modal": "0px 4px 55px 0px rgba(0, 0, 0, 0.0.1)",
        "custom-inner": "inset 0 4px 44px #F9FAFE",
        "custom-combined":
          "0 -4px 49px 0 rgb(252, 252, 255), inset 0 4px 20px 0 rgb(242, 240, 255)",
      },
      animation: {
        "pulse-once": "pulse 0.5s ease-in-out 2",
        "star-spin": "spin 5s linear infinite",
      },
    },
    fontSize: {
      xs: "0.875rem", // 14px
      sm: "1rem", // 16px
      base: "1.25rem", // 20px
      lg: "1.5rem", // 24px
      xl: "1.75rem", // 28px
      "2xl": "2rem", // 32px
      "3xl": "2.625rem", // 42px
      "4xl": "3.25rem", // 52px
      "5xl": "5rem", // 80px
    },
    colors: {
      transparent: "transparent",
      pink: {
        "200": "#F3A2D9",
        "300": "#FF6B6B",
        "500": "#FF75BB",
      },
      orange: {
        "500": "#FF7F04",
      },
      red: {
        "500": "#FF0000",
      },
      purple: {
        "500": "#7240FD",
        "600": "#6E61CE",
        "700": "#3A1A98",
        "900": "#411DA9",
      },
      green: {
        "500": "#4CDBC8",
        "600": "#3A8DAD",
        "700": "#17D48E",
      },
      yellow: {
        "200": "#FFBC7C",
        "300": "#FFB875",
        "500": "#FFBF1B",
        "600": "#FBBB00",
      },
      blue: {
        "100": "#F1F3FF",
        "200": "#F4FBFF",
        "300": "#798BA6",
        "500": "#4542FB",
        "700": "#6129FF",
      },
      white: "#FFFFFF",
      black: {
        "100": "#F6F7F9",
        "200": "#E5E5E5",
        "250": "#D9D9D9",
        "300": "#9D9D9D",
        "400": "#535353",
        "500": "#232B2B",
        "700": "#12141D",
        "800": "#1E1E1E",
        "900": "#000000",
      },
      gray: {
        "100": "#F9FAFE",
        "200": "#798CA6",
        "400": "#E3DFF4",
        "500": "#E9E5F6",
      },
    },
  },
  plugins: [],
};
export default config;

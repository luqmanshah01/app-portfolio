import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  // @ts-ignore - ignore type check for daisyui property
  daisyui: {
    themes: ["light", "dark", "cupcake"], // optional themes
  },
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        certia: {
          navy: "#1E3A5F",
          "navy-light": "#2A5080",
          "navy-dark": "#152D4A",
          cyan: "#0EA5E9",
          "cyan-light": "#38BDF8",
          "cyan-dark": "#0284C7",
          amber: "#F59E0B",
          "amber-light": "#FBBF24",
        },
      },
      backgroundImage: {
        "gradient-certia": "linear-gradient(135deg, #1E3A5F 0%, #0EA5E9 100%)",
        "gradient-certia-light": "linear-gradient(135deg, #2A5080 0%, #38BDF8 100%)",
        "gradient-amber": "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
        "gradient-navy": "linear-gradient(135deg, #1E3A5F 0%, #2A5080 100%)",
        "gradient-cyan": "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

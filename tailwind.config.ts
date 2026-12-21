import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10131D",
        paper: "#F5F6F8",
        violet: "#7568F6",
        cyan: "#6EDCE6"
      }
    }
  },
  plugins: []
};

export default config;

import sharedConfig from "@repo/tailwind-config";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",          // scan app components
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}", // scan shared UI lib
  ],
  presets: [sharedConfig],  // extend shared config
};

export default config;

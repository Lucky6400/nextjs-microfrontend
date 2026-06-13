import type { Config } from "tailwindcss";
import preset from "@repo/design-tokens";

const remoteContent = [
  "../shop/components/**/*.{js,ts,jsx,tsx}",
  "../cart/components/**/*.{js,ts,jsx,tsx}",
  "../checkout/components/**/*.{js,ts,jsx,tsx}",
  "../reviews/components/**/*.{js,ts,jsx,tsx}",
  "../account/components/**/*.{js,ts,jsx,tsx}",
  "../orders/components/**/*.{js,ts,jsx,tsx}",
  "../content/components/**/*.{js,ts,jsx,tsx}",
] as const;

const config: Config = {
  presets: [preset],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
    ...remoteContent,
  ],
};

export default config;

import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { ink: '#172522', moss: '#5C7666', lime: '#C7F36B', cream: '#F5F4EF' }, fontFamily: { sans: ['Arial', '"Noto Sans TC"', 'sans-serif'] } } }, plugins: [] };
export default config;

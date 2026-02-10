import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F7F9',
          100: '#D9EBF1',
          200: '#B3D7E3',
          300: '#8DC3D5',
          400: '#67AFC7',
          500: '#4A9BB5',
          600: '#3B7C91',
          700: '#2C5D6D',
          800: '#1D3E49',
          900: '#0E1F24',
        },
        secondary: {
          50: '#F5F8F7',
          100: '#E6EFEC',
          200: '#CDDFD9',
          300: '#B4CFC6',
          400: '#9BBFB3',
          500: '#7CA598',
          600: '#63847A',
          700: '#4A635B',
          800: '#31423D',
          900: '#19211E',
        },
        accent: {
          50: '#FDF8F4',
          100: '#F9EDE1',
          200: '#F3DBC3',
          300: '#EDC9A5',
          400: '#E7B787',
          500: '#D99C63',
          600: '#AE7D4F',
          700: '#825E3B',
          800: '#573E28',
          900: '#2B1F14',
        },
      },
    },
  },
  plugins: [],
};

export default config;

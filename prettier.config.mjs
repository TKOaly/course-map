/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
const config = {
    plugins: ["prettier-plugin-tailwindcss"],
    tailwindStylesheet: "./app/[locale]/globals.css",
    trailingComma: "es5",
    tabWidth: 4,
    semi: false,
    singleQuote: true
  };
  
  export default config;

export default defineConfig([
    { 
      files: ["**/*.{js,mjs,cjs}"], 
      plugins: { js }, 
      extends: ["js/recommended"], 
      languageOptions: { 
          globals: {
              ...globals.browser, // Includes browser globals
              ...globals.node     // Adds Node.js globals (like 'process')
          } 
      } 
    },
  ]);


export default [
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      "lab4-addons/**",
      ".lab3-backup-*/**",
      ".lab4-backup-*/**",
    ],
  },
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        localStorage: "readonly",
        fetch: "readonly",
        URL: "readonly",
        URLSearchParams: "readonly",
        FormData: "readonly",
        console: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        process: "readonly",
        structuredClone: "readonly",
        history: "readonly",
        location: "readonly",
      },
    },
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "error",
      eqeqeq: ["warn", "always"],
      curly: ["warn", "all"],
    },
  },
];

module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended",
    "airbnb",
  ],
  ignorePatterns: ["dist", ".eslintrc.cjs", "vite.config.ts"],
  parser: "@typescript-eslint/parser",
  plugins: ["react-refresh"],
  settings:{
    "import/resolver": {
      "node": {
        "extensions":[".js", ".jsx", ".ts", ".tsx"],
      },
    },
    "import/extensions": [
      ".js",
      ".jsx",
      ".tsx",
      ".ts",
    ]
  },
  rules: {
    "import/extensions": [
      "warn",

      "ignorePackages",
      {
        "js": "never",
        "jsx": "never",
        "ts": "never",
        "tsx": "never",
        "mjs":"never",
        "":"never"
       }
    ],
    'import/no-unresolved': [
    'error',
    {
      ignore: ['^@/'],
    },
  ],
    "import/no-extraneous-dependencies": ["warn", {"devDependencies": true, "optionalDependencies": true, "peerDependencies": true}],
    "react/jsx-filename-extension": [
      1,
      {
        extensions: [".tsx", ".jsx", ".ts", ".js"],
      },
    ],
    "linebreak-style": "off",
    "react/react-in-jsx-scope": "off",
    "quotes": "off",
    'no-underscore-dangle': 'off',
    'no-nested-ternary': 'off',
    "comma-dangle": ["error", "never"],
    "react/require-default-props": "off",
    "react/jsx-boolean-value": "off",
    "react-refresh/only-export-components": [
      "warn",
      { allowConstantExport: true },
    ],
    "react-hooks/exhaustive-deps": "off", // unncessary dependency errors off
    "no-unused-vars": ["error", { "argsIgnorePattern": "^_", "varsIgnorePattern": "^_" }],
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_", "varsIgnorePattern": "^_" }],
    "default-param-last": "off",
    "react/jsx-props-no-spreading": "off"
  },
};

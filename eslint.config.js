import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

// Minimal stand-in for eslint-plugin-react's jsx-uses-vars (which doesn't
// support ESLint 10 yet): marks components used in JSX as used, so
// no-unused-vars reports genuinely unused imports.
const jsxUsesVars = {
  rules: {
    "jsx-uses-vars": {
      create(context) {
        const mark = (name, node) => context.sourceCode.markVariableAsUsed(name, node);
        return {
          JSXOpeningElement(node) {
            let el = node.name;
            while (el.type === "JSXMemberExpression") el = el.object;
            if (el.type === "JSXIdentifier") mark(el.name, node);
          },
        };
      },
    },
  },
};

export default [
  { ignores: ["dist", "node_modules"] },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      local: jsxUsesVars,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "local/jsx-uses-vars": "error",
    },
  },
];

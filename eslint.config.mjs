import js from "@eslint/js";

const eslintConfig = [
  {
    ignores: ["node_modules/", ".next/", ".storybook/", "storybook-static/", "out/", "build/", ".vscode/"]
  },
  js.configs.recommended
];

export default eslintConfig;

import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import { flatConfigs as importConfigs } from "eslint-plugin-import-x";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import eslintPluginUnicorn from "eslint-plugin-unicorn";
import { configs as tseslintConfigs } from "typescript-eslint";

export default defineConfig([
  globalIgnores([
    ".cache",
    ".git",
    "dist",
    "docs",
    "eslint.config.mjs",
    "misc",
    "node_modules",
    "temp",
  ]),
  {
    plugins: {
      unicorn: eslintPluginUnicorn,
    },
    rules: {
      "@typescript-eslint/explicit-function-return-type": [
        "error",
        {
          allowExpressions: true,
        },
      ],
      "@typescript-eslint/no-deprecated": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-inferrable-types": [
        "error",
        {
          ignoreParameters: true,
        },
      ],
      "@typescript-eslint/no-misused-promises": "warn",
      "@typescript-eslint/no-unsafe-argument": "warn",
      "@typescript-eslint/no-unsafe-assignment": "warn",
      "@typescript-eslint/no-unsafe-call": "warn",
      "@typescript-eslint/no-unsafe-enum-comparison": "warn",
      "@typescript-eslint/no-unsafe-member-access": "warn",
      "@typescript-eslint/no-unsafe-return": "warn",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-var-requires": "off",
      "@typescript-eslint/only-throw-error": "off",
      "@typescript-eslint/require-await": "off",
      "@typescript-eslint/restrict-template-expressions": "off",
      "@typescript-eslint/return-await": ["error", "always"],
      "@typescript-eslint/typedef": [
        "error",
        {
          parameter: true,
          propertyDeclaration: true,
        },
      ],
      "@typescript-eslint/unbound-method": "off",
      "import-x/extensions": ["error", "ignorePackages"],
      "import-x/no-extraneous-dependencies": "error",
      "import-x/no-unresolved": "off",
      "import-x/no-useless-path-segments": "error",
      "import-x/order": [
        "error",
        {
          alphabetize: {
            caseInsensitive: true,
            order: "asc",
          },

          groups: [
            ["builtin", "external", "object", "type"],
            ["internal", "parent", "sibling", "index"],
          ],

          "newlines-between": "always",
        },
      ],
      "no-return-await": "off",
      "no-unused-vars": "off",
      "prefer-const": "off",
      "sort-imports": [
        "error",
        {
          allowSeparatedGroups: true,
          ignoreCase: true,
          ignoreDeclarationSort: true,
          ignoreMemberSort: false,
          memberSyntaxSortOrder: ["none", "all", "multiple", "single"],
        },
      ],
      "unicorn/prefer-node-protocol": "error",
    },
  },
]);

export default defineConfig(
  eslint.configs.recommended,
  tseslintConfigs.recommended,
  tseslintConfigs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ["eslint.config.js"],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  importConfigs.recommended,
  importConfigs.typescript,
  customConfig,
  eslintPluginPrettierRecommended
);

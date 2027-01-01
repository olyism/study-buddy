import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const boundary = (files, groups) => ({
  files,
  ignores: ["**/*.test.*"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: groups,
            message:
              "Keep learner presentation, evidence and transport separate.",
          },
        ],
      },
    ],
    "no-restricted-globals": [
      "error",
      "fetch",
      "XMLHttpRequest",
      "WebSocket",
      "localStorage",
      "sessionStorage",
      "indexedDB",
      "EventSource",
    ],
  },
});
export default [
  ...next,
  ...ts,
  boundary(
    ["src/worlds/**/*.{ts,tsx}"],
    ["**/learning/**", "**/app/**", "**/content/**", "postgres", "next/**"],
  ),
  boundary(
    ["src/learning/**/*.{ts,tsx}", "src/content/ratios/**/*.ts"],
    [
      "react",
      "react/**",
      "next",
      "next/**",
      "**/app/**",
      "**/worlds/**",
      "**/components/**",
      "postgres",
    ],
  ),
];

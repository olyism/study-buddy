import { readFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import ts from "typescript";
import { expect, it } from "vitest";

const root = process.cwd();
const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
const portable = (file: string) => relative(root, file).split(sep).join("/");
function audit(file: string, source: string) {
  const folder = file.split("/").slice(0, 3).join("/") + "/";
  const world = file.startsWith("src/worlds/");
  const errors: string[] = [];
  function check(name: string) {
    const resolved = ts.resolveModuleName(
      name,
      resolve(file),
      options,
      ts.sys,
    ).resolvedModule;
    if (!resolved && !(name.startsWith(".") && name.endsWith(".module.css"))) {
      errors.push(file + " unresolved " + name);
      return;
    }
    const path = resolved
      ? portable(resolved.resolvedFileName)
      : portable(resolve(file, "..", name));
    if (file.startsWith("src/components/learner/")) {
      if (
        name === "react" ||
        /^src\/(components\/(learner|ui)\/|learning\/|content\/ratios\/|i18n\/)/.test(
          path,
        )
      )
        return;
    } else if (world) {
      if (
        path.startsWith(folder) ||
        /^src\/(components\/(ui\/(Choices|icons)\.tsx?$|learner\/world\.ts$)|i18n\/(Language|messages)\.tsx?$)/.test(
          path,
        )
      )
        return;
      if (path.includes("node_modules/") && /^(react$|three($|\/))/.test(name))
        return;
    } else if (
      /^src\/(learning\/|content\/|i18n\/(locales|messages|zh-))/.test(path)
    )
      return;
    errors.push(file + " imports " + name);
  }
  function visit(n: ts.Node) {
    if (
      (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) &&
      n.moduleSpecifier &&
      ts.isStringLiteral(n.moduleSpecifier)
    )
      check(n.moduleSpecifier.text);
    if (
      ts.isCallExpression(n) &&
      (n.expression.kind === ts.SyntaxKind.ImportKeyword ||
        n.expression.getText(tree) === "require")
    ) {
      const arg = n.arguments[0];
      if (arg && ts.isStringLiteralLike(arg)) check(arg.text);
      else errors.push(file + " computed import");
    }
    if (ts.isImportEqualsDeclaration(n))
      errors.push(file + " import assignment");
    if (
      (ts.isIdentifier(n) || ts.isStringLiteral(n)) &&
      /^(localStorage|sessionStorage|indexedDB|fetch|sendBeacon|WebSocket|XMLHttpRequest|EventSource|cookie|caches)$/.test(
        n.text,
      )
    )
      errors.push(file + " uses " + n.text);
    ts.forEachChild(n, visit);
  }
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  visit(tree);
  return errors;
}
it("keeps worlds cosmetic and lesson logic independent of the browser", () => {
  const files = ts.sys.readDirectory(
    root,
    [".ts", ".tsx", ".js", ".jsx"],
    ["**/*.test.*"],
    [
      "src/worlds/**/*",
      "src/components/learner/**/*",
      "src/learning/**/*",
      "src/content/ratios/**/*",
      "src/content/cloud-club.ts",
    ],
  );
  expect(files.some((f) => f.includes("Mint.tsx"))).toBe(true);
  expect(
    files.flatMap((f) => audit(portable(f), readFileSync(f, "utf8"))),
  ).toEqual([]);
});
it("detects forbidden dependencies even through re-exports and dynamic paths", () => {
  for (const source of [
    'export * from "../../learning/pilot"',
    'import("../cloud-club/Mint")',
    'import("@/app/api/family")',
    "import(moduleName)",
    'window.fetch("/")',
    'window["localStorage"]',
    'navigator.sendBeacon("/")',
    'require("postgres")',
  ]) {
    expect(audit("src/worlds/sample/Test.tsx", source)).not.toEqual([]);
  }
  expect(
    audit(
      "src/components/learner/Shared.tsx",
      'import "../../worlds/cloud-club/Mint"',
    ),
  ).not.toEqual([]);
  expect(audit("src/learning/sample.ts", 'import "react"')).not.toEqual([]);
});

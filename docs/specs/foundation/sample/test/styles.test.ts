import { expect, test } from "bun:test";

const root = `${import.meta.dir}/../src/`;
const PRIMITIVE = /var\(--(?:orange|red|green|sky|slate)-/;
const COLOR =
  /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\((?!from )|:\s[^;]*\b(?:white|black)\b/i;

/** Devolve "arquivo:linha" de cada regra quebrada fora de tokens.css. */
function violations(file: string, css: string): string[] {
  const lines = css
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
    .split("\n");
  return lines.flatMap((line, index) => {
    const broken =
      line.includes("!important") || PRIMITIVE.test(line) || COLOR.test(line);
    return broken ? [`${file}:${index + 1}`] : [];
  });
}

test("fora de tokens.css, nenhum CSS tem cor direta, primitivo ou !important", async () => {
  const found: string[] = [];
  for await (const file of new Bun.Glob("**/*.css").scan(root)) {
    if (file.endsWith("tokens.css")) continue;
    found.push(...violations(file, await Bun.file(root + file).text()));
  }
  expect(found).toEqual([]);
});

test.each([
  "color: #fff;",
  "color: white;",
  "color: rgb(0 0 0 / 0.4);",
  "color: var(--orange-500);",
  "margin: 0 !important;",
])("aponta a linha de %p", (rule) =>
  expect(violations("a.css", `.a {\n  ${rule}\n}`)).toEqual(["a.css:2"]),
);

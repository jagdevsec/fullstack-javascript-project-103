import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import genDiff from "../src/index.js";

const getFixturePath = (filename) =>
  path.join(import.meta.dirname, "..", "__fixtures__", filename);

const readFixture = (filename) =>
  fs.readFileSync(getFixturePath(filename), "utf-8").trimEnd();

const inputs = [
  ["json", "file1.json", "file2.json"],
  ["yaml", "file1.yml", "file2.yaml"],
  ["json and yaml", "file1.json", "file2.yaml"],
];

const outputs = [
  ["stylish", "expected_stylish.txt"],
  ["plain", "expected_plain.txt"],
  ["json", "expected_json.json"],
];

const cases = inputs.flatMap((input) => outputs.map((output) => [...input, ...output]));

describe("genDiff", () => {
  test.each(cases)(
    "compares %s files in %s format",
    (_input, file1, file2, formatName, expectedFile) => {
      const actual = genDiff(getFixturePath(file1), getFixturePath(file2), formatName);

      expect(actual).toBe(readFixture(expectedFile));
    },
  );

  test.each(inputs)("uses stylish by default for %s files", (_input, file1, file2) => {
    const actual = genDiff(getFixturePath(file1), getFixturePath(file2));

    expect(actual).toBe(readFixture("expected_stylish.txt"));
  });

  test("returns valid json in json format", () => {
    const actual = genDiff(getFixturePath("file1.json"), getFixturePath("file2.json"), "json");

    expect(() => JSON.parse(actual)).not.toThrow();
  });

  test("works with relative paths", () => {
    const actual = genDiff("__fixtures__/file1.json", "__fixtures__/file2.json");

    expect(actual).toBe(readFixture("expected_stylish.txt"));
  });

  test("throws on unsupported input formats", () => {
    expect(() => genDiff(getFixturePath("expected_stylish.txt"), getFixturePath("file2.json")))
      .toThrow("Formato no soportado: txt");
  });

  test("throws on unknown output formats", () => {
    expect(() => genDiff(getFixturePath("file1.json"), getFixturePath("file2.json"), "unknown"))
      .toThrow("Formato de salida no soportado: unknown");
  });
});

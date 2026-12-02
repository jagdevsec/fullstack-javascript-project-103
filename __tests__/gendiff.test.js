import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import genDiff from "../src/index.js";

const getFixturePath = (filename) =>
  path.join(import.meta.dirname, "..", "__fixtures__", filename);

const readFixture = (filename) =>
  fs.readFileSync(getFixturePath(filename), "utf-8").trimEnd();

describe("genDiff", () => {
  const expectedStylish = readFixture("expected_stylish.txt");
  const expectedPlain = readFixture("expected_plain.txt");

  test.each([
    ["json", "file1.json", "file2.json"],
    ["yml and yaml", "file1.yml", "file2.yaml"],
    ["mixed json and yaml", "file1.json", "file2.yaml"],
  ])("compares nested %s files in stylish format", (_format, file1, file2) => {
    const filepath1 = getFixturePath(file1);
    const filepath2 = getFixturePath(file2);

    expect(genDiff(filepath1, filepath2)).toBe(expectedStylish);
    expect(genDiff(filepath1, filepath2, "stylish")).toBe(expectedStylish);
  });

  test.each([
    ["json", "file1.json", "file2.json"],
    ["yml and yaml", "file1.yml", "file2.yaml"],
  ])("compares nested %s files in plain format", (_format, file1, file2) => {
    expect(genDiff(getFixturePath(file1), getFixturePath(file2), "plain")).toBe(expectedPlain);
  });

  test("works with relative paths", () => {
    const actual = genDiff("__fixtures__/file1.json", "__fixtures__/file2.json");

    expect(actual).toBe(expectedStylish);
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

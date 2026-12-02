import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import genDiff from "../src/index.js";

const getFixturePath = (filename) =>
  path.join(import.meta.dirname, "..", "__fixtures__", filename);

const readFixture = (filename) =>
  fs.readFileSync(getFixturePath(filename), "utf-8").trim();

describe("genDiff", () => {
  const expected = readFixture("expected_flat.txt");

  test.each([
    ["json", "file1.json", "file2.json"],
    ["yml and yaml", "file1.yml", "file2.yaml"],
    ["mixed json and yaml", "file1.json", "file2.yaml"],
  ])("compares flat %s files", (_format, file1, file2) => {
    expect(genDiff(getFixturePath(file1), getFixturePath(file2))).toBe(expected);
  });

  test("works with relative paths", () => {
    const actual = genDiff("__fixtures__/file1.json", "__fixtures__/file2.json");

    expect(actual).toBe(expected);
  });

  test("throws on unsupported formats", () => {
    expect(() => genDiff(getFixturePath("expected_flat.txt"), getFixturePath("file2.json")))
      .toThrow("Formato no soportado: txt");
  });
});

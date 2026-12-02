import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import genDiff from "../src/index.js";

const getFixturePath = (filename) =>
  path.join(import.meta.dirname, "..", "__fixtures__", filename);

const readFixture = (filename) =>
  fs.readFileSync(getFixturePath(filename), "utf-8").trim();

describe("genDiff", () => {
  test("compares flat json files", () => {
    const expected = readFixture("expected_flat.txt");
    const actual = genDiff(getFixturePath("file1.json"), getFixturePath("file2.json"));

    expect(actual).toBe(expected);
  });

  test("works with relative paths", () => {
    const expected = readFixture("expected_flat.txt");
    const actual = genDiff("__fixtures__/file1.json", "__fixtures__/file2.json");

    expect(actual).toBe(expected);
  });

  test("throws on unsupported formats", () => {
    expect(() => genDiff(getFixturePath("expected_flat.txt"), getFixturePath("file2.json")))
      .toThrow("Formato no soportado: txt");
  });
});

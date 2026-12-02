import fs from "node:fs";
import path from "node:path";
import parse from "./parsers.js";

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase();

const readFile = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath);
  const content = fs.readFileSync(fullPath, "utf-8");

  return parse(content, getFormat(fullPath));
};

export default function genDiff(filepath1, filepath2) {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);

  return JSON.stringify({ data1, data2 }, null, 2);
}

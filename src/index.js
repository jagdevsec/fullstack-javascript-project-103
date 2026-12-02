import fs from "node:fs";
import path from "node:path";
import parse from "./parsers.js";
import buildDiff from "./buildDiff.js";
import format from "./formatters/index.js";

const formatsByExtension = {
  yml: "yaml",
};

const getFormat = (filepath) => {
  const extension = path.extname(filepath).slice(1).toLowerCase();

  return formatsByExtension[extension] ?? extension;
};

const readFile = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath);
  const content = fs.readFileSync(fullPath, "utf-8");

  return parse(content, getFormat(fullPath));
};

export default function genDiff(filepath1, filepath2, formatName = "stylish") {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);
  const tree = buildDiff(data1, data2);

  return format(tree, formatName);
}

import fs from "node:fs";
import path from "node:path";
import _ from "lodash";
import parse from "./parsers.js";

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

const buildLines = (data1, data2) => {
  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)));

  return keys.flatMap((key) => {
    if (!_.has(data2, key)) {
      return [`  - ${key}: ${data1[key]}`];
    }
    if (!_.has(data1, key)) {
      return [`  + ${key}: ${data2[key]}`];
    }
    if (_.isEqual(data1[key], data2[key])) {
      return [`    ${key}: ${data1[key]}`];
    }
    return [`  - ${key}: ${data1[key]}`, `  + ${key}: ${data2[key]}`];
  });
};

export default function genDiff(filepath1, filepath2) {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);

  return ["{", ...buildLines(data1, data2), "}"].join("\n");
}

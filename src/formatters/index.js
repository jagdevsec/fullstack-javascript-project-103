import formatStylish from "./stylish.js";
import formatPlain from "./plain.js";
import formatJson from "./json.js";

const formatters = {
  stylish: formatStylish,
  plain: formatPlain,
  json: formatJson,
};

export default function format(tree, formatName) {
  const formatter = formatters[formatName];

  if (!formatter) {
    throw new Error(`Formato de salida no soportado: ${formatName}`);
  }

  return formatter(tree);
}
